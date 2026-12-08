import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ContactFormState {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  entityType: string;
  annualVolume: string;
  notes: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  workEmail: '',
  phone: '',
  companyName: '',
  entityType: 'Brand Owner (BO)',
  annualVolume: 'Up to 1,000 TPA',
  notes: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!form.fullName.trim() || !form.companyName.trim()) {
      setError('Please enter your full name and company name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.workEmail.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit Indian phone or WhatsApp number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Corporate & Regulatory Desk Information */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-[#0F766E]">
                Direct Compliance Desk · Pan-India CPCB &amp; SPCB Support
              </p>
              <h2
                id="contact-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
              >
                Speak with a Plastic EPR Compliance Specialist
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Share your PIBO entity classification and approximate plastic packaging volume to
                receive a tailored CPCB registration roadmap, Category I–IV target audit, and
                verified PWP credit quote.
              </p>

              <dl className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-sm">
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Operating Entity</dt>
                  <dd className="mt-1 font-semibold text-[#0F172A]">
                    Nyanvi Ecoclean Private Limited (EPR Bazaar)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Headquarters &amp; Coverage</dt>
                  <dd className="mt-1 text-slate-700">
                    Kolkata, West Bengal, India · Serving all 28 States &amp; 8 UTs
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Compliance Scope</dt>
                  <dd className="mt-1 text-slate-700">
                    CPCB/SPCB PIBO Registration · Cat I–IV EPR Credits · PCR Sourcing · Rule
                    11(1A) Labelling · June 30 Annual Return Filing
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Parent Ecosystem</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-4">
                    <a
                      href="https://eprbazaar.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#065F46] hover:underline"
                    >
                      <span>eprbazaar.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="https://eprbazaar.com/tools/epr-plastic-registry"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                    >
                      <span>EPR Plastic Registry</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Validated B2B Inquiry Form */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-start py-6">
                <CheckCircle2 className="h-10 w-10 text-[#065F46]" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-[#0F172A]">
                  Compliance Consultation Request Received
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                  Thank you, <strong className="text-[#0F172A]">{form.fullName}</strong>. Our
                  Plastic EPR regulatory desk at Nyanvi Ecoclean Private Limited has logged your
                  inquiry for <strong className="text-[#0F172A]">{form.companyName}</strong> (
                  {form.entityType}, {form.annualVolume}) and will reach out to{' '}
                  <strong className="text-[#0F172A]">{form.workEmail}</strong> within 1 business
                  day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(INITIAL_FORM);
                  }}
                  className="mt-6 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A]">
                    Request a Free EPR Assessment
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    All fields marked with * are required for an accurate CPCB/SPCB review.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-[#92400E]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Full Name *</span>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Arjun Mehta"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Work Email *</span>
                    <input
                      type="email"
                      required
                      value={form.workEmail}
                      onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
                      placeholder="name@company.in"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Phone Number *</span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Company Name *</span>
                    <input
                      type="text"
                      required
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Registered legal entity name"
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">PIBO Entity Type</span>
                    <select
                      value={form.entityType}
                      onChange={(e) => setForm({ ...form, entityType: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    >
                      <option>Brand Owner (BO)</option>
                      <option>Producer (P)</option>
                      <option>Importer (I)</option>
                      <option>Multiple PIBO Categories</option>
                      <option>Plastic Waste Processor (PWP)</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">
                      Estimated Annual Plastic Volume
                    </span>
                    <select
                      value={form.annualVolume}
                      onChange={(e) => setForm({ ...form, annualVolume: e.target.value })}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                    >
                      <option>Up to 1,000 TPA</option>
                      <option>1,000 to 10,000 TPA</option>
                      <option>Above 10,000 TPA</option>
                      <option>Need Audit to Determine</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">
                    Compliance Requirement (Optional)
                  </span>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g., New CPCB registration, FY 2025–26 Cat I/II/III certificate procurement, June 30 Annual Return filing..."
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#065F46] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#044E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] sm:w-auto cursor-pointer"
                >
                  Schedule Free EPR Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
