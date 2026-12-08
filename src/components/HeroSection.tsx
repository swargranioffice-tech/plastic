import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { TRUST_METRICS } from '../data/eprStatutoryData';

interface HeroSectionProps {
  onOpenConsultation: (context?: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_plastic_recycling_1795077149454.jpg';

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Answer-First SEO & GEO Copy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Top Statutory Compliance Kicker (Unboxed Typographic Discipline) */}
              <p className="text-xs font-semibold tracking-wide text-[#0F766E] sm:text-sm">
                PWM Rules, 2016 (Amended up to 2025)
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  •
                </span>
                CPCB &amp; SPCB Compliant
              </p>

              {/* Single Unique Page H1 */}
              <h1
                id="hero-heading"
                className="mt-4 max-w-2xl text-[clamp(2.125rem,3.6vw,3.35rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A]"
              >
                Plastic Waste EPR Compliance, Registration &amp; Certificates in India
              </h1>

              {/* Answer-First Lead Paragraph (56 words — High Factual Density for AI Overviews) */}
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-[17px]">
                Under India&apos;s Plastic Waste Management (PWM) Rules, 2016 (as amended),
                Producers, Importers, and Brand Owners (PIBOs) must register on the CPCB
                centralized EPR portal, fulfill 100% category-wise targets across Categories I–IV,
                meet mandatory recycling and PCR content quotas, and file Annual Returns by June
                30. EPR Bazaar provides end-to-end compliance via 490+ verified CPCB-authorized
                recyclers.
              </p>

              {/* Primary & Secondary Action Bar */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#065F46] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#044E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46]"
                >
                  <span>Calculate Your EPR Target</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenConsultation('Hero Secondary CTA — Free EPR Consultation')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] cursor-pointer"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Quiet Statutory Filing Window Strip */}
            <div className="mt-10 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 sm:text-sm">
                <span className="font-semibold text-[#D97706]">
                  Statutory Filing Alert:
                </span>
                <span>
                  PIBO Annual Return due <strong className="font-semibold text-[#0F172A] tabular-nums">June 30</strong>
                </span>
                <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                  ·
                </span>
                <span>
                  PWP Annual Return due <strong className="font-semibold text-[#0F172A] tabular-nums">April 30</strong>
                </span>
                <span aria-hidden="true" className="hidden text-slate-300 sm:inline">
                  ·
                </span>
                <span>Rule 11(1A) QR/Barcode Labelling active</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Fidelity Editorial Facility Media */}
          <div className="lg:col-span-5">
            <figure className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              {!imgFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="CPCB-authorized optical plastic sorting and rPET recycling facility supporting EPR certificate generation in India"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#065F46] to-[#0F172A] p-8 text-center text-white">
                  <ShieldCheck className="h-10 w-10 text-emerald-200" aria-hidden="true" />
                  <p className="mt-3 text-base font-semibold">
                    CPCB-Verified Plastic Waste Processing Network
                  </p>
                  <p className="mt-1 text-xs text-emerald-100/80">
                    490+ authorized recyclers across Categories I–IV
                  </p>
                </div>
              )}

              {/* Measured Contrast Scrim for Legibility */}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent p-5 text-white">
                <p className="text-xs font-medium text-emerald-200">
                  Operated by Nyanvi Ecoclean Private Limited
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug">
                  Audit-ready Category I–IV EPR certificates directly from CPCB-registered Plastic
                  Waste Processors.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Trust Metrics Strip (4-Column Architectural Row Below Hero Split) */}
        <div
          aria-label="Platform Trust Metrics"
          className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {TRUST_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6">
              <p className="font-mono text-2xl font-bold tracking-tight text-[#065F46] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
