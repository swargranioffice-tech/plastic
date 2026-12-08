import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/eprStatutoryData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold text-[#0F766E]">
            Statutory Clarifications · PWM Rules 2016–2025
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            Plastic Waste EPR Frequently Asked Questions
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Direct, statute-grounded answers to common CPCB registration, Q1/Q2/Q3 target
            calculation, Rule 11(1A) labelling, and Environmental Compensation questions.
          </p>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <article key={item.question} className="px-6 py-5">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F46] sm:text-base cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`mt-0.5 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#065F46]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="mt-3 pr-8"
                  >
                    <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
                    <p className="mt-2.5 text-xs font-medium text-[#0F766E]">
                      Statutory Reference: {item.reference}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
