import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import {
  FinancialYearKey,
  getCpcbFeeSlab,
  PiboEntityType,
  PLASTIC_CATEGORIES,
} from '../data/eprStatutoryData';

interface CalculatorSectionProps {
  onOpenConsultation: (context?: string) => void;
}

const ENTITY_OPTIONS: { id: PiboEntityType; label: string; formula: string }[] = [
  { id: 'brand_owner', label: 'Brand Owner (BO)', formula: 'Q = Q1 + Q2' },
  { id: 'producer', label: 'Producer (P)', formula: 'Q = Q1 + Q2 − Q3' },
  { id: 'importer', label: 'Importer (I)', formula: 'Q = Q1 + Q2 − Q3' },
];

const FY_OPTIONS: { id: FinancialYearKey; label: string }[] = [
  { id: 'FY2024-25', label: 'FY 2024–25' },
  { id: 'FY2025-26', label: 'FY 2025–26' },
  { id: 'FY2026-27', label: 'FY 2026–27' },
  { id: 'FY2027-28', label: 'FY 2027–28+' },
];

const INITIAL_QUANTITIES = {
  cat1: 120,
  cat2: 85,
  cat3: 40,
  cat4: 0,
};

export function CalculatorSection({ onOpenConsultation }: CalculatorSectionProps) {
  const [entityType, setEntityType] = useState<PiboEntityType>('brand_owner');
  const [financialYear, setFinancialYear] = useState<FinancialYearKey>('FY2025-26');
  const [quantities, setQuantities] = useState(INITIAL_QUANTITIES);
  const [preConsumerQ2, setPreConsumerQ2] = useState<number>(0);
  const [brandOwnerSupplyQ3, setBrandOwnerSupplyQ3] = useState<number>(0);

  const supportsQ3Deduction = entityType === 'producer' || entityType === 'importer';

  const calculation = useMemo(() => {
    const grossQ1 =
      Math.max(0, quantities.cat1) +
      Math.max(0, quantities.cat2) +
      Math.max(0, quantities.cat3) +
      Math.max(0, quantities.cat4);

    const safeQ2 = Math.max(0, preConsumerQ2);
    const safeQ3 = supportsQ3Deduction ? Math.max(0, brandOwnerSupplyQ3) : 0;
    const netTotalQ = Math.max(0, grossQ1 + safeQ2 - safeQ3);

    const scaleFactor = grossQ1 > 0 ? netTotalQ / grossQ1 : 0;

    const rows = PLASTIC_CATEGORIES.map((cat) => {
      const rawInput = Math.max(0, quantities[cat.id]);
      const eligibleQ = grossQ1 > 0 ? rawInput * scaleFactor : 0;
      const recyclingPct = cat.recyclingRates[financialYear];
      const minRecyclingMt = (eligibleQ * recyclingPct) / 100;
      const eolAllowanceMt = Math.max(0, eligibleQ - minRecyclingMt);

      const pcrPct =
        financialYear === 'FY2024-25'
          ? null
          : cat.pcrRates[financialYear as 'FY2025-26' | 'FY2026-27' | 'FY2027-28'];
      const pcrMt = pcrPct !== null ? (eligibleQ * pcrPct) / 100 : 0;

      return {
        ...cat,
        eligibleQ,
        recyclingPct,
        minRecyclingMt,
        eolAllowanceMt,
        pcrPct,
        pcrMt,
      };
    });

    const totalRecyclingMt = rows.reduce((sum, r) => sum + r.minRecyclingMt, 0);
    const totalEolMt = rows.reduce((sum, r) => sum + r.eolAllowanceMt, 0);
    const totalPcrMt = rows.reduce((sum, r) => sum + r.pcrMt, 0);
    const feeSlab = getCpcbFeeSlab(netTotalQ);

    return {
      grossQ1,
      netTotalQ,
      totalRecyclingMt,
      totalEolMt,
      totalPcrMt,
      feeSlab,
      rows,
    };
  }, [quantities, preConsumerQ2, brandOwnerSupplyQ3, supportsQ3Deduction, financialYear]);

  const handleQuantityChange = (key: keyof typeof INITIAL_QUANTITIES, value: string) => {
    const parsed = value === '' ? 0 : Number(value);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setQuantities((prev) => ({ ...prev, [key]: parsed }));
    }
  };

  const handleReset = () => {
    setEntityType('brand_owner');
    setFinancialYear('FY2025-26');
    setQuantities(INITIAL_QUANTITIES);
    setPreConsumerQ2(0);
    setBrandOwnerSupplyQ3(0);
  };

  const activeEntityMeta = ENTITY_OPTIONS.find((e) => e.id === entityType)!;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0F766E]">
              Interactive Statutory Estimator · Schedule II PWM Rules
            </p>
            <h2
              id="calculator-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
            >
              Plastic Waste EPR Target Calculator
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Estimate your 100% category-wise EPR target (Metric Tonnes), minimum recycling
              certificates, mandatory PCR content quota, and CPCB registration fee slab.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] md:self-auto cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Inputs</span>
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            {/* PIBO Type Selector */}
            <div>
              <span className="block text-xs font-semibold text-slate-700">
                1. Select PIBO Entity Type
              </span>
              <div
                role="group"
                aria-label="PIBO Entity Type"
                className="mt-2 grid grid-cols-1 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-3"
              >
                {ENTITY_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setEntityType(option.id)}
                    aria-pressed={entityType === option.id}
                    className={`rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      entityType === option.id
                        ? 'bg-white text-[#065F46] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Statutory Formula:{' '}
                <span className="font-mono font-medium text-slate-800">
                  {activeEntityMeta.formula}
                </span>
              </p>
            </div>

            {/* Financial Year Selector */}
            <div className="mt-6">
              <span className="block text-xs font-semibold text-slate-700">
                2. Compliance Financial Year
              </span>
              <div
                role="group"
                aria-label="Compliance Financial Year"
                className="mt-2 grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 sm:grid-cols-4"
              >
                {FY_OPTIONS.map((fy) => (
                  <button
                    key={fy.id}
                    type="button"
                    onClick={() => setFinancialYear(fy.id)}
                    aria-pressed={financialYear === fy.id}
                    className={`rounded-md px-2.5 py-2 text-xs font-semibold whitespace-nowrap tabular-nums transition-colors cursor-pointer ${
                      financialYear === fy.id
                        ? 'bg-white text-[#065F46] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {fy.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Tonnage Inputs */}
            <div className="mt-6">
              <span className="block text-xs font-semibold text-slate-700">
                3. Average 2-Year Plastic Packaging Quantity (Q1, in Metric Tonnes)
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {PLASTIC_CATEGORIES.map((cat) => (
                  <label key={cat.id} className="block">
                    <span className="text-xs font-medium text-slate-700">
                      {cat.code} ({cat.shortName})
                    </span>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={quantities[cat.id]}
                        onChange={(e) => handleQuantityChange(cat.id, e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 font-mono text-sm text-[#0F172A] tabular-nums focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                        MT
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Optional Q2 / Q3 Statutory Adjustments */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <span className="block text-xs font-semibold text-slate-700">
                4. Statutory Adjustments (Optional)
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-slate-600">
                    Pre-Consumer Waste (Q2)
                  </span>
                  <div className="relative mt-1">
                    <input
                      type="number"
                      min={0}
                      step="0.5"
                      value={preConsumerQ2}
                      onChange={(e) =>
                        setPreConsumerQ2(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 font-mono text-sm text-[#0F172A] tabular-nums focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                      MT
                    </span>
                  </div>
                </label>

                {supportsQ3Deduction && (
                  <label className="block">
                    <span className="text-xs font-medium text-slate-600">
                      Supplied to Reg. BOs (Q3)
                    </span>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        min={0}
                        step="0.5"
                        value={brandOwnerSupplyQ3}
                        onChange={(e) =>
                          setBrandOwnerSupplyQ3(
                            e.target.value === '' ? 0 : Math.max(0, Number(e.target.value))
                          )
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-3 pr-10 font-mono text-sm text-[#0F172A] tabular-nums focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                      />
                      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                        MT
                      </span>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel: Statutory Breakdown Output */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div>
              {/* Top Summary Ledger */}
              <div className="grid grid-cols-1 gap-4 border-b border-slate-200 pb-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Total 100% EPR Obligation (Q)
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                    {calculation.netTotalQ.toFixed(1)}{' '}
                    <span className="text-sm font-medium text-slate-500">MT</span>
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Minimum Recycling Credits
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#065F46] tabular-nums">
                    {calculation.totalRecyclingMt.toFixed(1)}{' '}
                    <span className="text-sm font-medium text-slate-500">MT</span>
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Mandatory PCR Content ({financialYear})
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#0F766E] tabular-nums">
                    {financialYear === 'FY2024-25'
                      ? 'Starts FY25–26'
                      : `${calculation.totalPcrMt.toFixed(1)} MT`}
                  </p>
                </div>
              </div>

              {/* Category-wise Breakdown Table */}
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="pb-3 pr-4">Category</th>
                      <th className="pb-3 pr-4 text-right">Target (MT)</th>
                      <th className="pb-3 pr-4 text-right">Min. Recycling</th>
                      <th className="pb-3 pr-4 text-right">End-of-Life Cap</th>
                      <th className="pb-3 text-right">PCR Mandate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-xs tabular-nums sm:text-sm">
                    {calculation.rows.map((row) => (
                      <tr key={row.id} className="text-slate-700">
                        <td className="py-3 pr-4 font-sans font-medium text-[#0F172A]">
                          {row.code}{' '}
                          <span className="font-normal text-slate-500">· {row.shortName}</span>
                        </td>
                        <td className="py-3 pr-4 text-right font-medium text-[#0F172A]">
                          {row.eligibleQ.toFixed(1)}
                        </td>
                        <td className="py-3 pr-4 text-right text-[#065F46]">
                          {row.minRecyclingMt.toFixed(1)} MT{' '}
                          <span className="text-slate-400">({row.recyclingPct}%)</span>
                        </td>
                        <td className="py-3 pr-4 text-right text-slate-600">
                          {row.eolAllowanceMt.toFixed(1)} MT
                        </td>
                        <td className="py-3 text-right text-[#0F766E]">
                          {row.pcrPct === null ? (
                            <span className="font-sans text-xs text-slate-400">N/A</span>
                          ) : (
                            <>
                              {row.pcrMt.toFixed(1)} MT{' '}
                              <span className="text-slate-400">({row.pcrPct}%)</span>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CPCB Fee Slab + Action Bar */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
              <div className="text-xs text-slate-600">
                <p className="font-semibold text-[#0F172A]">
                  Estimated CPCB Portal Fee Slab ({calculation.feeSlab.rangeLabel})
                </p>
                <p className="mt-0.5 tabular-nums">
                  Registration:{' '}
                  <strong className="font-mono text-[#0F172A]">
                    ₹{calculation.feeSlab.registrationFeeInr.toLocaleString('en-IN')}
                  </strong>
                  <span aria-hidden="true" className="mx-2 text-slate-300">
                    ·
                  </span>
                  Annual Processing (25%):{' '}
                  <strong className="font-mono text-[#0F172A]">
                    ₹{calculation.feeSlab.annualProcessingFeeInr.toLocaleString('en-IN')}
                  </strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    `Calculator Quote: ${activeEntityMeta.label}, ${financialYear}, Total Q = ${calculation.netTotalQ.toFixed(1)} MT (Min Recycling: ${calculation.totalRecyclingMt.toFixed(1)} MT)`
                  )
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#065F46] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#044E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:text-sm cursor-pointer"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Get Credit Quote for {calculation.netTotalQ.toFixed(0)} MT</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
