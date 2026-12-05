/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * INCHARA HOLIDAYS — SERVER-SIDE OWNER AUTHENTICATION & TOKEN VERIFICATION
 */

import { createClient } from '@supabase/supabase-js';
import { getSupabase, isSupabaseConfigured } from './supabase.js';

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const EPHEMERAL_FALLBACK_KEY = '__inchara_ephemeral_token_key__';

export interface VerifiedAdminUser {
  id: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'operations_manager' | 'travel_consultant';
}

function toBase64Url(bytes: Uint8Array): string {
  return Buffer.from(bytes)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(str: string): string {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  return Buffer.from(padded, 'base64').toString('utf8');
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const encoded = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  return new Uint8Array(digest);
}

async function getSigningSecretBytes(): Promise<Uint8Array> {
  const configured =
    process.env.ADMIN_TOKEN_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY;

  if (configured && configured.length > 0) {
    return sha256Bytes(`inchara-admin-token:${configured}`);
  }

  // Fallback for zero-env local Vite development (process-scoped ephemeral secret)
  const g = globalThis as Record<string, any>;
  if (!g[EPHEMERAL_FALLBACK_KEY]) {
    const random = new Uint8Array(32);
    crypto.getRandomValues(random);
    g[EPHEMERAL_FALLBACK_KEY] = random;
  }
  return g[EPHEMERAL_FALLBACK_KEY] as Uint8Array;
}

async function hmacSha256(message: string): Promise<string> {
  const secretBytes = await getSigningSecretBytes();
  const key = await crypto.subtle.importKey(
    'raw',
    secretBytes as unknown as BufferSource,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return toBase64Url(new Uint8Array(sigBuffer));
}

export function isAuthorizedOwnerEmail(email: string): boolean {
  const cleanEmail = email.toLowerCase().trim();
  if (!cleanEmail) return false;

  const masterEmail = (process.env.ADMIN_EMAIL || 'incharaholidays@gmail.com').toLowerCase().trim();
  const allowed = new Set<string>([
    masterEmail,
    'incharaholidays@gmail.com',
    'admin@incharaholidays.com',
    'ravindra@incharaholidays.com',
  ]);

  return allowed.has(cleanEmail);
}

/**
 * Constant-time SHA-256 digest comparison to prevent password timing side-channels.
 */
export async function verifyPasswordSafe(inputPassword: string, expectedPassword: string): Promise<boolean> {
  if (!inputPassword || !expectedPassword) return false;
  const [inputHash, expectedHash] = await Promise.all([
    sha256Bytes(inputPassword),
    sha256Bytes(expectedPassword),
  ]);
  return constantTimeEqual(inputHash, expectedHash);
}

export async function signAdminToken(user: VerifiedAdminUser): Promise<string> {
  const payload = {
    sub: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS,
  };

  const encodedPayload = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmacSha256(encodedPayload);

  return `ih_${encodedPayload}.${sig}`;
}

export async function verifySignedAdminToken(token: string): Promise<VerifiedAdminUser | null> {
  if (!token || !token.startsWith('ih_')) return null;

  const raw = token.slice(3);
  const parts = raw.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = await hmacSha256(encodedPayload);
  const enc = new TextEncoder();
  if (!constantTimeEqual(enc.encode(providedSig), enc.encode(expectedSig))) {
    return null;
  }

  try {
    const parsed = JSON.parse(fromBase64Url(encodedPayload));
    if (!parsed || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    if (!parsed.email || !isAuthorizedOwnerEmail(String(parsed.email))) {
      return null;
    }
    return {
      id: String(parsed.sub || 'admin_root'),
      email: String(parsed.email),
      fullName: String(parsed.fullName || 'Ravindra S (Owner & Lead Curator)'),
      role: parsed.role || 'super_admin',
    };
  } catch {
    return null;
  }
}

/**
 * Verifies Authorization: Bearer <token> against both signed HMAC owner tokens
 * and Supabase Auth JWTs on all protected /api/admin/* endpoints.
 */
export async function verifyAdminRequest(req: any): Promise<{ valid: boolean; user?: VerifiedAdminUser }> {
  const authHeader = req?.headers?.authorization || req?.headers?.Authorization;
  if (!authHeader || typeof authHeader !== 'string') {
    return { valid: false };
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  if (!token || token === 'null' || token === 'undefined' || token === 'anonymous') {
    return { valid: false };
  }

  // 1. Check HMAC-signed owner session token
  const signedUser = await verifySignedAdminToken(token);
  if (signedUser) {
    return { valid: true, user: signedUser };
  }

  // 2. Check Supabase Auth JWT (if Supabase is configured)
  const supabase = getSupabase();
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.auth.getUser(token);
      const userEmail = data?.user?.email;
      if (!error && userEmail && isAuthorizedOwnerEmail(userEmail)) {
        return {
          valid: true,
          user: {
            id: data.user.id,
            email: userEmail.toLowerCase(),
            fullName: 'Ravindra S (Owner & Lead Curator)',
            role: 'super_admin',
          },
        };
      }
    } catch {
      // Invalid Supabase token
    }
  }

  return { valid: false };
}

/**
 * Authenticates email + password via Supabase Auth using a stateless per-request client
 * so shared service-role singletons are never mutated.
 */
export async function authenticateWithSupabasePassword(
  email: string,
  password: string
): Promise<{
  authenticated: boolean;
  token?: string;
  user?: VerifiedAdminUser;
  hasAnyAuthUsers?: boolean;
}> {
  const supabase = getSupabase();
  if (!isSupabaseConfigured() || !supabase) {
    return { authenticated: false, hasAnyAuthUsers: false };
  }

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const authKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    '';

  if (!supabaseUrl || !authKey) {
    return { authenticated: false, hasAnyAuthUsers: false };
  }

  try {
    const authClient = createClient(supabaseUrl, authKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data, error } = await authClient.auth.signInWithPassword({ email, password });

    if (!error && data?.session?.access_token && data?.user?.email) {
      const userEmail = data.user.email.toLowerCase();
      if (!isAuthorizedOwnerEmail(userEmail)) {
        return { authenticated: false, hasAnyAuthUsers: true };
      }

      const { data: profile } = await supabase
        .from('admin_profiles')
        .select('*')
        .eq('email', userEmail)
        .maybeSingle();

      return {
        authenticated: true,
        token: data.session.access_token,
        user: {
          id: data.user.id,
          email: userEmail,
          fullName: profile?.full_name || 'Ravindra S (Owner & Lead Curator)',
          role: profile?.role || 'super_admin',
        },
        hasAnyAuthUsers: true,
      };
    }

    // Determine whether Supabase Auth has any users configured at all
    let hasAnyAuthUsers = true;
    try {
      const { data: userList } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1 });
      hasAnyAuthUsers = Boolean(userList?.users && userList.users.length > 0);
    } catch {
      // Non-admin key; keep conservative default
    }

    return { authenticated: false, hasAnyAuthUsers };
  } catch {
    return { authenticated: false, hasAnyAuthUsers: true };
  }
}
