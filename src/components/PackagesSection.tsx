import { useState } from "react";
import { samplePackages } from "../data/packages";
import type { Locale, ServiceId, SamplePackage } from "../types";
import { ArrowUpRight } from "./Icons";

type Props = {
  locale: Locale;
  onEnquire: (service?: ServiceId) => void;
  onViewItinerary?: (pkg: SamplePackage) => void;
};

export function PackagesSection({ locale, onEnquire, onViewItinerary }: Props) {
  const [filter, setFilter] = useState<"all" | "karnataka" | "panIndia" | "international">("all");
  const isKn = locale === "kn";

  const filtered = filter === "all" ? samplePackages : samplePackages.filter((p) => p.category === filter);

  const categories = [
    { id: "all", label: { en: "All Packages", kn: "ಎಲ್ಲಾ ಪ್ಯಾಕೇಜ್‌ಗಳು" } },
    { id: "karnataka", label: { en: "Karnataka & Malnad", kn: "ಕರ್ನಾಟಕ & ಮಲೆನಾಡು" } },
    { id: "panIndia", label: { en: "Pan-India Circuits", kn: "ರಾಷ್ಟ್ರೀಯ ಪಯಣಗಳು" } },
    { id: "international", label: { en: "International Escapes", kn: "ಅಂತರರಾಷ್ಟ್ರೀಯ ರಜೆಗಳು" } },
  ];

  return (
    <section className="packages-section section bg-[#FBF8F1] bg-kolam-subtle scroll-mt-24" id="packages" aria-labelledby="packages-title">
      <div className="shell">
        <div className="max-w-3xl mb-4 sm:mb-9 text-center mx-auto" data-reveal="up">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold tracking-widest text-[#9E3D28] uppercase mb-2">
            <span className="w-5 h-px bg-[#D4AF37]" />
            <span>✦</span>
            <span>{isKn ? "ವಿನ್ಯಾಸಗೊಳಿಸಿದ ಪ್ರವಾಸ ಯೋಜನೆಗಳು" : "CURATED HOLIDAY BLUEPRINTS"}</span>
            <span>✦</span>
            <span className="w-5 h-px bg-[#D4AF37]" />
          </div>
          <h2 id="packages-title" className={`text-xl sm:text-2xl lg:text-3xl font-serif-editorial font-bold text-[#162E22] tracking-tight leading-[1.18] ${isKn ? "font-kannada-serif" : ""}`}>
            {isKn ? (
              <>
                ಜನಪ್ರಿಯ ರಜಾದಿನಗಳ{" "}
                <em className="text-[#9E3D28] font-normal font-serif-editorial italic">
                  ಮಾದರಿ ಪ್ಯಾಕೇಜ್‌ಗಳು.
                </em>
              </>
            ) : (
              <>
                Curated Journeys Ready to{" "}
                <em className="text-[#9E3D28] font-normal font-serif-editorial italic">
                  Experience.
                </em>
              </>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-[#252923]/75 leading-relaxed font-normal mt-1.5 sm:mt-2">
            {isKn
              ? "ಹಂಪಿ, ಬಾದಾಮಿ, ಕೊಡಗಿನ ಕಾಫಿ ತೋಟಗಳಿಂದ ಹಿಡಿದು ರಾಜಸ್ಥಾನ ಮತ್ತು ಕೇರಳದ ಹಿನ್ನೀರವರೆಗೆ — ನಿಮ್ಮಿಷ್ಟಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಯಿಸಬಹುದಾದ ಮಾದರಿ ರೂಪರೇಷೆಗಳು."
              : "From the stone monoliths of Hampi and misty coffee estates of Coorg to royal desert circuits and serene backwaters — verified journeys tailored to your rhythm."}
          </p>
          <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-6 pb-1 sm:pb-0 sm:justify-center [scrollbar-width:none] [-ms-overflow-style:none]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`px-3 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                  filter === cat.id
                    ? "bg-[#162E22] text-[#F5D77F] border-[#D4AF37] shadow-sm"
                    : "bg-white text-[#162E22] border-[#162E22]/15 hover:border-[#D4AF37] hover:bg-[#F6F3EA]"
                }`}
                onClick={() => setFilter(cat.id as any)}
              >
                {cat.label[locale]}
              </button>
            ))}
          </div>
          {filtered.length > 1 && (
            <p className="sm:hidden text-[10px] font-semibold uppercase tracking-widest text-[#9E3D28]/80 mt-2.5">
              {isKn
                ? `← ${filtered.length} ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ನೋಡಲು ಬದಿಗೆ ಸರಿಸಿ →`
                : `← Swipe to explore ${filtered.length} blueprints →`}
            </p>
          )}
        </div>

        <div className="packages-grid">
          {filtered.map((pkg, idx) => (
            <article className="package-card" key={pkg.id} data-reveal="card" data-delay={40 + (idx % 3) * 50}>
              <div className="package-card__media">
                <img src={pkg.image} alt={pkg.imageAlt} loading="lazy" width="600" height="400" />
                <span className="package-card__badge">{isKn ? pkg.badgeKn : pkg.badgeEn}</span>
                <span className="package-card__duration">{isKn ? pkg.durationKn : pkg.durationEn}</span>
              </div>
              <div className="package-card__content">
                <h3 className="package-card__title">{isKn ? pkg.titleKn : pkg.titleEn}</h3>
                <ul className="space-y-1.5 my-2.5 sm:my-3 flex-1">
                  {(isKn ? pkg.highlightsKn : pkg.highlightsEn).slice(0, 3).map((hl) => (
                    <li key={hl} className="text-xs text-[#2b3a32] flex items-start gap-2">
                      <span className="text-[#D4AF37] font-bold mt-0.5">✦</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
                <div className="package-card__footer">
                  {onViewItinerary && (
                    <button
                      type="button"
                      className="text-xs font-semibold text-[#8a321f] hover:underline"
                      onClick={() => onViewItinerary(pkg)}
                    >
                      {isKn ? "ದಿನಚರಿ ನೋಡಿ" : "View Itinerary"}
                    </button>
                  )}
                  <button
                    className="gold-button !min-h-[40px] !py-2 !px-3.5 !text-[11px]"
                    type="button"
                    onClick={() => onEnquire("holidays")}
                  >
                    {isKn ? "ಪಯಣ ರೂಪಿಸಿ" : "Plan This Tour"}
                    <ArrowUpRight />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
