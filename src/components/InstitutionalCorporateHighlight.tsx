/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Language } from '../types';
import { LotusIcon, AmbariElephant, SikkuKolamMandala } from './SouthIndianMotifs';
import { GraduationCap, Briefcase, ShieldCheck, Bus, Factory, Award, ArrowRight } from 'lucide-react';

interface InstitutionalCorporateHighlightProps {
  language: Language;
  onOpenEducational: () => void;
  onOpenCorporate: () => void;
}

export const InstitutionalCorporateHighlight: React.FC<InstitutionalCorporateHighlightProps> = ({
  language,
  onOpenEducational,
  onOpenCorporate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const kn = language === 'kn';

  return (
    <section id="education" className="scroll-mt-20 py-7 sm:py-14 bg-[#FBF8F1] bg-kolam-subtle relative overflow-hidden border-b border-[#263F32]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-5 sm:mb-9"
        >
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-[#9E3D28] uppercase mb-2.5">
            <span className="w-5 h-px bg-[#D4AF37]" />
            <LotusIcon className="w-4 h-4 text-[#D4AF37]" />
            <span>{kn ? 'ಸಾಂಸ್ಥಿಕ & ಕಾರ್ಪೊರೇಟ್ ಪರಿಣತಿ' : 'Institutional & Corporate Excellence'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif-editorial text-[#162E22] tracking-tight leading-[1.18]">
            {kn ? (
              <>
                ಶೈಕ್ಷಣಿಕ ಶಿಸ್ತು ಮತ್ತು{' '}
                <em className="text-[#9E3D28] font-normal">ಕಾರ್ಪೊರೇಟ್ ವೃತ್ತಿಪರತೆ.</em>
              </>
            ) : (
              <>
                Academic Rigor &{' '}
                <em className="text-[#9E3D28] font-normal">Executive Precision.</em>
              </>
            )}
          </h2>
          <p className="mt-3.5 text-xs sm:text-sm text-[#252923]/75 leading-relaxed font-normal">
            {kn
              ? 'ಶಾಲೆಗಳ ಶೈಕ್ಷಣಿಕ ಪಯಣಗಳು, ಎಂಜಿನಿಯರಿಂಗ್-ಮ್ಯಾನೇಜ್‌ಮೆಂಟ್ ಕಾಲೇಜುಗಳ ಕೈಗಾರಿಕಾ ಭೇಟಿಗಳು (IV) ಹಾಗೂ ಪ್ರಮುಖ ಕಂಪನಿಗಳ ಲೀಡರ್‌ಶಿಪ್ ಆಫ್‌ಸೈಟ್‌ಗಳು — ನಿಖರ ಸುರಕ್ಷತಾ ಮಾನದಂಡಗಳೊಂದಿಗೆ.'
              : 'School learning expeditions, verified industrial visits (IV) for higher education, and rejuvenating leadership offsites for corporate teams — executed with uncompromising safety.'}
          </p>
        </motion.div>

        {/* Dual Pillar Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Card 1: Educational & Industrial Tours */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl sm:rounded-3xl bg-white border border-[#263F32]/12 hover:border-[#D4AF37] p-4 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1"
          >
                        <div>
              <div className="flex items-center justify-between mb-3.5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#162E22] text-[#F5D77F] border border-[#D4AF37]/40 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#162E22]/5 text-[#162E22] text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/40">
                  {kn ? 'ಶೈಕ್ಷಣಿಕ & ಕೈಗಾರಿಕಾ' : 'Schools & Colleges'}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-serif-editorial text-[#162E22] mb-1.5 sm:mb-2">
                {kn ? 'ಶಾಲಾ-ಕಾಲೇಜು ಪ್ರವಾಸಗಳು & ಕೈಗಾರಿಕಾ ಭೇಟಿಗಳು (IV)' : 'Educational Study Tours & Industrial Visits'}
              </h3>
              <p className="text-xs text-[#252923]/75 leading-relaxed font-normal mb-3.5 sm:mb-5">
                {kn
                  ? 'ಪಠ್ಯಕ್ರಮಕ್ಕೆ ಪೂರಕವಾದ ತಾಣಗಳು, ಅಧಿಕೃತ ಕೈಗಾರಿಕಾ ಪ್ರವೇಶ ಅನುಮತಿಗಳು, ಜಿಪಿಎಸ್ ಆಧಾರಿತ ಸುರಕ್ಷಿತ ಕೋಚ್‌ಗಳು ಮತ್ತು ಪೌಷ್ಟಿಕ ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಊಟ.'
                  : 'Syllabus-aligned field destinations, verified plant permissions, speed-governed GPS coaches, and dedicated teacher chaperone accommodations.'}
              </p>

              <div className="space-y-2 sm:space-y-3 mb-5 sm:mb-8">
                {[
                  {
                    icon: ShieldCheck,
                    textKn: '೧೫ ಅಂಶಗಳ ವಾಹನ ಸುರಕ್ಷತಾ ಆಡಿಟ್ & ನುರಿತ ಅನುಭವಿ ಚಾಲಕರು',
                    textEn: '15-point mechanical safety audit and vetted institutional drivers',
                  },
                  {
                    icon: Factory,
                    textKn: 'ಉತ್ಪಾದನಾ, ಐಟಿ & ಕೃಷಿ ಘಟಕಗಳ ಅಧಿಕೃತ ಪ್ರವೇಶ ಲೈಸನ್',
                    textEn: 'Official entry permits for manufacturing, IT, and agro facilities',
                  },
                  {
                    icon: Bus,
                    textKn: 'ಪ್ರತ್ಯೇಕ ಶಿಕ್ಷಕ ಕೊಠಡಿಗಳು & ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆಟ್‌ವರ್ಕ್ ಬೆಂಬಲ',
                    textEn: 'Dedicated faculty rooms and on-call regional doctor network',
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-[#162E22] font-medium">
                      <div className="w-6 h-6 rounded-full bg-[#F6F3EA] text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span>{kn ? item.textKn : item.textEn}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenEducational}
              className="w-full py-3 px-5 min-h-[40px] rounded-xl text-xs bg-[#162E22] hover:bg-[#263F32] text-[#F5D77F] text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-md active:scale-95 cursor-pointer border border-[#D4AF37]/60 hover:border-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>{kn ? 'ಶೈಕ್ಷಣಿಕ ಪ್ರವಾಸ ವಿಚಾರಣೆ' : 'Plan Educational Tour'}</span>
              <ArrowRight className="w-4 h-4 text-[#F5D77F]" />
            </button>
          </motion.div>

          {/* Card 2: Corporate & Event Tours */}
          <motion.div
            id="corporate"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="scroll-mt-28 rounded-2xl sm:rounded-3xl bg-white border border-[#263F32]/12 hover:border-[#D4AF37] p-4 sm:p-7 flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300 relative overflow-hidden group hover:-translate-y-1"
          >
                        <div>
              <div className="flex items-center justify-between mb-3.5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#162E22] text-[#F5D77F] border border-[#D4AF37]/40 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <span className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#162E22]/5 text-[#162E22] text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/40">
                  {kn ? 'ಕಾರ್ಪೊರೇಟ್ & ಈವೆಂಟ್ಸ್' : 'Offsites & Retreats'}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-serif-editorial text-[#162E22] mb-1.5 sm:mb-2">
                {kn ? 'ಕಾರ್ಪೊರೇಟ್ ಆಫ್‌ಸೈಟ್‌ಗಳು & ಸಮ್ಮೇಳನಗಳು' : 'Corporate Offsites & Leadership Retreats'}
              </h3>
              <p className="text-xs text-[#252923]/75 leading-relaxed font-normal mb-3.5 sm:mb-5">
                {kn
                  ? 'ಪಶ್ಚಿಮ ಘಟ್ಟಗಳ ಪ್ರಶಾಂತ ಪ್ಲಾಂಟೇಶನ್ ರೆಸಾರ್ಟ್‌ಗಳು, ಹೈ-ಸ್ಪೀಡ್ ವೈಫೈ ಕಾನ್ಫರೆನ್ಸ್ ಸಭಾಂಗಣಗಳು, ಟೀಮ್ ಬಿಲ್ಡಿಂಗ್ ಹಾಗೂ ಗೌರ್ಮೆ ಕ್ಯಾಟರಿಂಗ್ ನಿರ್ವಹಣೆ.'
                  : 'Distraction-free coffee estate retreats, conference-ready AV halls, structured team building activities, and seamless executive transfers.'}
              </p>

              <div className="space-y-2 sm:space-y-3 mb-5 sm:mb-8">
                {[
                  {
                    icon: Award,
                    textKn: 'ಪೂರ್ಣ ಗೌಪ್ಯತೆಯ ಲೀಡರ್‌ಶಿಪ್ ಕಾನ್ಫರೆನ್ಸ್ ಸೌಲಭ್ಯಗಳು',
                    textEn: 'Private conference spaces with verified high-speed internet & AV',
                  },
                  {
                    icon: Bus,
                    textKn: 'ಕಚೇರಿಯ ಬಾಗಿಲಿನಿಂದಲೇ ಎಸಿ ಕೋಚ್ ಪಿಕ್-ಅಪ್ ಮತ್ತು ಡ್ರಾಪ್',
                    textEn: 'Corporate doorstep executive coach pickup and return transfers',
                  },
                  {
                    icon: ShieldCheck,
                    textKn: 'ಅಧಿಕೃತ ಪಾರದರ್ಶಕ ಬಿಲ್ಲಿಂಗ್ & ಕಾರ್ಪೊರೇಟ್ ದಾಖಲೆಗಳು',
                    textEn: 'Itemized commercial billing and institutional procurement settlement documentation',
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-[#162E22] font-medium">
                      <div className="w-6 h-6 rounded-full bg-[#F6F3EA] text-[#D4AF37] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span>{kn ? item.textKn : item.textEn}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenCorporate}
              className="w-full py-3 px-5 min-h-[42px] sm:min-h-[46px] rounded-xl bg-[#162E22] hover:bg-[#263F32] text-[#F5D77F] text-xs sm:text-sm font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-md active:scale-95 cursor-pointer border border-[#D4AF37]/60 hover:border-[#D4AF37] focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>{kn ? 'ಕಾರ್ಪೊರೇಟ್ ಈವೆಂಟ್ ರೂಪಿಸಿ' : 'Plan Corporate Event'}</span>
              <ArrowRight className="w-4 h-4 text-[#F5D77F]" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
