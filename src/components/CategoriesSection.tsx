import { useState } from 'react';
import { Layers } from 'lucide-react';
import { PLASTIC_CATEGORIES, REUSE_TARGETS_CAT_I } from '../data/eprStatutoryData';

type ScheduleTab = 'recycling' | 'pcr' | 'reuse';

const PACKAGING_IMAGE_PATH = '/src/assets/images/packaging_categories_studio_1795077151260.jpg';

export function CategoriesSection() {
  const [activeTab, setActiveTab] = useState<ScheduleTab>('recycling');
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#0F766E]">
              PWM Rules Packaging Taxonomy · Categories I–IV
            </p>
            <h2
              id="categories-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Plastic Packaging Categories &amp; Multi-Year Statutory Schedules
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              EPR targets are non-interchangeable across categories. Review exact definitions and
              statutory trajectories for recycling, Post-Consumer Recycled (PCR) content, and
              Category I rigid container reuse.
            </p>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Statutory Schedule View"
              className="inline-flex rounded-lg bg-slate-100 p-1"
            >
              {[
                { id: 'recycling' as const, label: 'Minimum Recycling' },
                { id: 'pcr' as const, label: 'PCR Content' },
                { id: 'reuse' as const, label: 'Cat-I Reuse' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-white text-[#065F46] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Statutory Table Panel */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
          {activeTab === 'recycling' && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Minimum Level of Recycling of Plastic Packaging Waste (% of EPR Target)
                </h3>
                <span className="text-xs text-slate-500">
                  Excluding End-of-Life disposal (co-processing / WTE)
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
                  <thead>
                    <tr className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="px-4 py-3">Plastic Packaging Category</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2024–25</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2025–26</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2026–27</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2027–28+</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {PLASTIC_CATEGORIES.map((cat) => (
                      <tr key={cat.id}>
                        <td className="px-4 py-3.5 font-medium text-[#0F172A]">
                          {cat.code} — {cat.name}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.recyclingRates['FY2024-25']}%
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#065F46]">
                          {cat.recyclingRates['FY2025-26']}%
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.recyclingRates['FY2026-27']}%
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.recyclingRates['FY2027-28']}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'pcr' && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Mandatory Use of Post-Consumer Recycled (PCR) Plastic Content
                </h3>
                <span className="text-xs text-slate-500">
                  Percentage of total plastic manufactured, imported, or used
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
                  <thead>
                    <tr className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="px-4 py-3">Plastic Packaging Category</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2025–26</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2026–27</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2027–28</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2028–29+</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {PLASTIC_CATEGORIES.map((cat) => (
                      <tr key={cat.id}>
                        <td className="px-4 py-3.5 font-medium text-[#0F172A]">
                          {cat.code} — {cat.name}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#0F766E]">
                          {cat.pcrRates['FY2025-26'] !== null ? `${cat.pcrRates['FY2025-26']}%` : 'Not Applicable'}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.pcrRates['FY2026-27'] !== null ? `${cat.pcrRates['FY2026-27']}%` : 'Not Applicable'}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.pcrRates['FY2027-28'] !== null ? `${cat.pcrRates['FY2027-28']}%` : 'Not Applicable'}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {cat.pcrRates['FY2028-29'] !== null ? `${cat.pcrRates['FY2028-29']}%` : 'Not Applicable'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reuse' && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <h3 className="text-base font-semibold text-[#0F172A]">
                  Mandatory Reuse Targets for Brand Owners (Category I Rigid Packaging)
                </h3>
                <span className="text-xs text-slate-500">
                  Applicable by rigid container volume or weight bracket
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
                  <thead>
                    <tr className="border-y border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="px-4 py-3">Category I Container Volume / Weight</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2025–26</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2026–27</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2027–28</th>
                      <th className="px-4 py-3 text-right tabular-nums">FY 2028–29+</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {REUSE_TARGETS_CAT_I.map((row) => (
                      <tr key={row.sizeBracket}>
                        <td className="px-4 py-3.5 font-medium text-[#0F172A]">
                          {row.sizeBracket}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#065F46]">
                          {row.fy2526}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {row.fy2627}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {row.fy2728}
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                          {row.fy2829}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Category Definitions Grid + Editorial Studio Visual */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {PLASTIC_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-semibold text-[#0F766E]">
                    {cat.code}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    FY 2025–26 Min. Recycling {cat.recyclingRates['FY2025-26']}%
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#0F172A]">{cat.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{cat.definition}</p>
                </div>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <strong className="font-semibold text-slate-700">Common Formats:</strong>{' '}
                  {cat.examples}
                </p>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <div className="relative flex-1 min-h-[220px] bg-slate-200">
                {!imgFailed ? (
                  <img
                    src={PACKAGING_IMAGE_PATH}
                    alt="Clean recyclable rigid PET packaging, recycled polymer resin pellets, and flexible packaging film archetypes"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-slate-100 p-6 text-center text-slate-600">
                    <Layers className="h-8 w-8 text-[#0F766E]" aria-hidden="true" />
                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      Categories I–IV Material Classification
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="border-t border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold text-[#065F46]">
                  Material Traceability &amp; PCR Audit
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Unsure whether laminated pouches qualify as Category II (plastic-only) or
                  Category III (MLP)? Our packaging engineers validate polymer composition before
                  portal filing.
                </p>
              </figcaption>
            </figure>
          </aside>
        </div>
      </div>
    </section>
  );
}
