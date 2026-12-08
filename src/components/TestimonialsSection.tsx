import { ArrowUpRight } from 'lucide-react';
import { CLIENT_OUTCOMES } from '../data/eprStatutoryData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F766E]">
              Verified PIBO Compliance Outcomes · Pan-India Track Record
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Trusted by Producers, Importers &amp; Brand Owners Across India
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Measurable compliance execution across packaged foods, pharmaceuticals, and polymer
              converting operations—backed by direct CPCB-authorized PWP traceability.
            </p>
          </div>

          <a
            href="https://eprbazaar.com/tools/epr-plastic-registry"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#065F46] whitespace-nowrap shrink-0 transition-colors hover:border-[#065F46] hover:bg-emerald-50/40 md:self-auto"
          >
            <span>Explore EPR Plastic Registry</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLIENT_OUTCOMES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {item.sector}
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    ·
                  </span>
                  {item.entityType}
                </p>
                <p className="mt-2 font-mono text-xs font-semibold text-[#065F46] tabular-nums">
                  {item.headlineMetric}
                </p>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-sm font-bold text-[#0F172A]">{item.authorName}</p>
                <p className="text-xs text-slate-600">
                  {item.authorRole}, {item.companyName}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.location}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
