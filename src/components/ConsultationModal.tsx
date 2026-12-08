import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  contextNote?: string;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  contextNote,
  onClose,
}: ConsultationModalProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [entityType, setEntityType] = useState('Brand Owner (BO)');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setError(null);
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !companyName.trim()) {
      setError('Please enter your name and company name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7">
        <button
          type="button"
          aria-label="Close consultation modal"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F46] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-4">
            <CheckCircle2 className="h-10 w-10 text-[#065F46]" aria-hidden="true" />
            <h2
              id="consultation-modal-title"
              className="mt-4 text-xl font-bold text-[#0F172A]"
            >
              Consultation Request Confirmed
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you, <strong className="text-[#0F172A]">{fullName}</strong>. An EPR Bazaar
              compliance specialist will contact{' '}
              <strong className="text-[#0F172A]">{companyName}</strong> at{' '}
              <strong className="text-[#0F172A]">{workEmail}</strong> within 1 business day with a
              CPCB registration and certificate execution plan.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-lg bg-[#065F46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#044E3A] cursor-pointer"
            >
              Return to Platform
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="pr-8">
              <p className="text-xs font-semibold text-[#0F766E]">
                EPR Bazaar · Nyanvi Ecoclean Private Limited
              </p>
              <h2
                id="consultation-modal-title"
                className="mt-1 text-xl font-bold text-[#0F172A]"
              >
                Get a Free Plastic EPR Consultation
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Receive category-wise target verification, CPCB registration support, and verified
                PWP certificate pricing.
              </p>
            </div>

            {contextNote && (
              <p className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2 font-mono text-[11px] text-slate-600">
                Context: {contextNote}
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-[#92400E]"
              >
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Full Name *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Company Name *</span>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Legal entity name"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Work Email *</span>
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@company.in"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold text-slate-700">Phone / WhatsApp *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">PIBO Entity Category</span>
              <select
                value={entityType}
                onChange={(e) => setEntityType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F172A] focus:border-[#065F46] focus:outline-none focus:ring-2 focus:ring-[#065F46]/15"
              >
                <option>Brand Owner (BO)</option>
                <option>Producer (P)</option>
                <option>Importer (I)</option>
                <option>Producer + Brand Owner / Importer</option>
                <option>Plastic Waste Processor (PWP)</option>
              </select>
            </label>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#065F46] px-5 py-2 text-sm font-semibold text-white hover:bg-[#044E3A] cursor-pointer"
              >
                Request Callback
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
