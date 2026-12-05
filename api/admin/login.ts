/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * INCHARA HOLIDAYS — OWNER AUTHENTICATION HANDLER
 */

import {
  authenticateWithSupabasePassword,
  isAuthorizedOwnerEmail,
  signAdminToken,
  verifyPasswordSafe,
} from '../_shared/auth.js';

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const email = typeof rawBody.email === 'string' ? rawBody.email : '';
    const password = typeof rawBody.password === 'string' ? rawBody.password : '';

    if (!email.trim() || !password) {
      return res.status(400).json({
        success: false,
        error: 'Please enter both owner email and password.',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    if (!isAuthorizedOwnerEmail(cleanEmail)) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    // 1. Primary: Supabase Auth email/password verification
    const sbAuth = await authenticateWithSupabasePassword(cleanEmail, password);
    if (sbAuth.authenticated && sbAuth.token && sbAuth.user) {
      return res.status(200).json({
        success: true,
        token: sbAuth.token,
        user: sbAuth.user,
      });
    }

    // 2. Server Environment Password verification (Vercel ADMIN_PASSWORD / local .env)
    const configuredPassword = process.env.ADMIN_PASSWORD || '';
    if (configuredPassword) {
      if (await verifyPasswordSafe(password, configuredPassword)) {
        const user = {
          id: 'admin_root',
          email: cleanEmail,
          fullName: 'Ravindra S (Owner & Lead Curator)',
          role: 'super_admin' as const,
        };
        return res.status(200).json({
          success: true,
          token: await signAdminToken(user),
          user,
        });
      }

      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    // 3. No password source configured yet when Supabase has zero auth users
    if (!sbAuth.hasAnyAuthUsers) {
      return res.status(503).json({
        success: false,
        error:
          'Owner password is not configured on the server. Set ADMIN_PASSWORD in Vercel Environment Variables (or create your owner user in Supabase Auth) and redeploy.',
      });
    }

    return res.status(401).json({
      success: false,
      error: 'Invalid email or password.',
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err?.message || 'Authentication service error',
    });
  }
}
