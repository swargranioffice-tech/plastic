import { AlertTriangle, ArrowRight } from 'lucide-react';
import {
  COMPLIANCE_PROCESS_STEPS,
  CPCB_FEE_SLABS,
  EC_REFUND_SCHEDULE,
} from '../data/eprStatutoryData';

interface ComplianceSectionProps {
  onOpenConsultation: (context?: string) => void;
}

export function ComplianceSection({ onOpenConsultation }: ComplianceSectionProps) {
  return (
    <section
      id="compliance"
      aria-labelledby="compliance-heading"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: 4-Stage Process (#process) */}
        <div id="process" className="scroll-mt-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F766E]">
              End-to-End Execution · CPCB Centralized Portal
            </p>
            <h2
              id="compliance-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Four-Step Plastic Waste EPR Compliance Process
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              From initial two-year invoice reconciliation to June 30 Annual Return filing, EPR
              Bazaar manages every regulatory milestone with verifiable documentation.
            </p>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMPLIANCE_PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#065F46] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#0F172A]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <strong className="font-semibold text-slate-700">Deliverable:</strong>{' '}
                  {step.deliverable}
                </p>
              </li>
            ))}
          </ol>

          {/* Rule 11(1A) Compliance Highlight */}
          <aside
            aria-label="Rule 11(1A) Mandatory Packaging Labelling"
            className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-3xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#D97706]">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>PWM (Amendment) Rules, 2025 · Rule 11(1A) Labelling Mandate</span>
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">
                  Mandatory Barcode, QR Code, or Unique Number Traceability (Effective July 1, 2025)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  All obligated PIBOs must print or link their CPCB/SPCB EPR Registration Number,
                  packaging category, and compliance disclosures on rigid, flexible, and
                  multi-layered plastic packaging via direct print, Barcode, QR Code, Product
                  Information Brochure, or CPCB Unique Number.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenConsultation('Rule 11(1A) Packaging Labelling Advisory')}
                className="inline-flex items-center gap-1.5 self-start rounded-lg border border-amber-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:bg-amber-50 lg:self-center cursor-pointer"
              >
                <span>Request Labelling Audit</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>

        {/* Part 2: CPCB Registration Fees & EC Penalties (#fees-penalties) */}
        <div id="fees-penalties" className="mt-16 scroll-mt-24 border-t border-slate-200 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F766E]">
              Statutory Fee Structure &amp; Polluter Pays Framework
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              CPCB Registration Fees &amp; Environmental Compensation (EC)
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Understand official CPCB portal fee slabs by annual plastic tonnage, escalating
              Environmental Compensation penalties, and the three-year EC refund mechanism.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* CPCB Registration Fee Slabs Table */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <h3 className="text-base font-bold text-[#0F172A]">
                CPCB PIBO Registration &amp; Annual Fee Slabs
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Based on annual plastic packaging waste generation (Tonnes Per Annum — TPA)
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="pb-2.5 pr-3">Annual Volume</th>
                      <th className="pb-2.5 pr-3 text-right">Registration</th>
                      <th className="pb-2.5 text-right">Annual (25%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {CPCB_FEE_SLABS.map((slab) => (
                      <tr key={slab.rangeLabel}>
                        <td className="py-3.5 pr-3 font-medium text-[#0F172A]">
                          {slab.rangeLabel}
                        </td>
                        <td className="py-3.5 pr-3 text-right font-mono font-semibold tabular-nums text-[#065F46]">
                          ₹{slab.registrationFeeInr.toLocaleString('en-IN')}
                        </td>
                        <td className="py-3.5 text-right font-mono tabular-nums text-slate-700">
                          ₹{slab.annualProcessingFeeInr.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500">
                PIBOs operating in 1–2 States pay aligned SPCB/PCC portal fees; entities operating
                in more than 2 States register centrally with CPCB.
              </p>
            </div>

            {/* Environmental Compensation & Refund Table */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Environmental Compensation (EC) &amp; 3-Year Refund Schedule
                </h3>
                <span className="text-xs font-semibold text-[#D97706]">
                  EC payment does not cancel EPR shortfall
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Unfulfilled EPR targets incur escalating EC per Metric Tonne (1st default ₹5,000/MT
                benchmark · 2nd default ₹10,000/MT · 3rd+ default ₹20,000/MT) and carry forward to
                subsequent years. Fulfilling carried-forward targets qualifies for statutory EC
                refunds:
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="pb-2.5 pr-4">Shortfall Fulfillment Window</th>
                      <th className="pb-2.5 pr-4 text-right">EC Refund</th>
                      <th className="pb-2.5">Regulatory Treatment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {EC_REFUND_SCHEDULE.map((row) => (
                      <tr key={row.window}>
                        <td className="py-3 pr-4 font-medium text-[#0F172A]">{row.window}</td>
                        <td
                          className={`py-3 pr-4 text-right font-mono font-semibold tabular-nums ${
                            row.refundPercent === '0%' ? 'text-[#D97706]' : 'text-[#065F46]'
                          }`}
                        >
                          {row.refundPercent}
                        </td>
                        <td className="py-3 text-xs leading-relaxed text-slate-600">{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
