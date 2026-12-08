import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand & Corporate Identity */}
          <div className="md:col-span-4">
            <a href="#top" className="text-base font-bold tracking-tight text-white">
              EPR Bazaar <span className="text-slate-500 font-normal">|</span> Plastic EPR
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Dedicated Plastic Waste EPR compliance portal by{' '}
              <strong className="font-semibold text-slate-200">
                Nyanvi Ecoclean Private Limited
              </strong>{' '}
              (Kolkata, West Bengal, India). End-to-end CPCB &amp; SPCB registration, Category I–IV
              target fulfillment, and June 30 Annual Return filing.
            </p>
          </div>

          {/* Platform Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-slate-200">Platform Sections</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#calculator" className="text-slate-400 hover:text-white">
                  EPR Target Calculator
                </a>
              </li>
              <li>
                <a href="#categories" className="text-slate-400 hover:text-white">
                  Categories I–IV &amp; PCR
                </a>
              </li>
              <li>
                <a href="#process" className="text-slate-400 hover:text-white">
                  Compliance Process
                </a>
              </li>
              <li>
                <a href="#fees-penalties" className="text-slate-400 hover:text-white">
                  CPCB Fees &amp; EC Penalties
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-400 hover:text-white">
                  Statutory FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem & Technical SEO/GEO Directories */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-slate-200">EPR Bazaar Ecosystem &amp; Docs</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://eprbazaar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>Parent Portal (eprbazaar.com)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://eprbazaar.com/tools/epr-plastic-registry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>EPR Plastic Registry Tool</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="/llms.txt" className="text-slate-400 hover:text-white">
                  LLM Directory (llms.txt)
                </a>
              </li>
              <li>
                <a href="/llms-full.txt" className="text-slate-400 hover:text-white">
                  Statutory Knowledge Base (llms-full.txt)
                </a>
              </li>
              <li>
                <a href="/sitemap.xml" className="text-slate-400 hover:text-white">
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold text-slate-200">Connect</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://eprbazaar.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>eprbazaar.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://chatgpt.com/b/epr-bazaar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>ChatGPT</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@Eprbazaar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://in.linkedin.com/company/eprbazaar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Nyanvi Ecoclean Private Limited. All rights reserved.
          </p>
          <p>
            eprplastic.eprbazaar.com · Aligned with PWM Rules, 2016 (Amended up to 2025)
          </p>
        </div>
      </div>
    </footer>
  );
}
