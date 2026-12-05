import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, FileCheck2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { thesisServices } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

/**
 * Thesis & Dissertation Page styled per official specification:
 * Deep Navy (#142B52) & Royal Blue (#244A7C) combination with crisp Pure White (#FFFFFF) cards
 * and high-contrast dark text (#202938 / #667085) inside every card.
 */
export function ThesisDissertationPage() {
  const thesisQuoteUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like to request a quotation for Thesis & Dissertation Support.`,
  );

  return (
    <>
      <SeoHead
        title="Thesis & Dissertation Support in Hyderabad | Record Writing 4YLL"
        description="Dedicated PhD thesis support, medical thesis support, dissertation formatting, data analysis presentation, literature review formatting, and citation support in Hyderabad. Request a quotation."
        keywords="Thesis and Dissertation Support, PhD Thesis Support Hyderabad, Medical Thesis Support, Dissertation Formatting, Research Proposal Support, Literature Review Formatting, Journal Publication Support"
      />

      {/* Dedicated Hero Split — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-18 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#D5A642]">
                Dedicated Research &amp; Postgraduate Division · Quotation Only
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight leading-[1.1]">
                <span className="text-[#D5A642]">Thesis &amp; Dissertation</span> Support Services
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EAF1FA]/90 leading-relaxed max-w-2xl">
                Thesis and dissertation documentation requires structured formatting, university
                template compliance, and careful editorial precision. {siteConfig.businessName}{' '}
                maintains this dedicated division separately from standard practical records and
                everyday assignments.
              </p>

              <div className="mt-6 rounded-xl bg-[#FFFFFF] text-[#202938] border border-[#D5A642] p-5 max-w-xl shadow-md">
                <p className="text-xs font-bold text-[#142B52]">Custom Project Quotation</p>
                <p className="mt-1 text-sm text-[#667085] leading-relaxed">
                  Because thesis requirements vary by degree (PG, MD/MS, PhD), university guidelines,
                  chapter volume, and analysis scope, all services on this page are quoted
                  individually after reviewing your requirements.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={thesisQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Request a Thesis Quotation</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FFFFFF] text-[#142B52] text-sm font-semibold hover:bg-[#FFF6E8] transition-colors"
                >
                  <span>Submit Detailed Brief</span>
                  <ArrowRight className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-white/20 bg-[#142B52] shadow-xl">
                <EditorialImage
                  src={siteConfig.editorialImages.thesisVolumes}
                  alt="Hardcover navy academic thesis and dissertation volumes with neatly formatted research manuscript pages on a study desk"
                  className="w-full h-full object-cover"
                  fallbackTitle="Academic Thesis & Dissertation Volumes"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B52]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs text-[#D5A642] font-semibold">
                    PG · Medical (MD / MS / MDS) · PhD Scholars
                  </p>
                  <p className="mt-0.5 text-sm text-[#FFFFFF] font-medium">
                    Structured Formatting, Editing &amp; Referencing Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 12 Thesis & Dissertation Services — Deep Navy Background with Pure White Cards */}
      <section aria-labelledby="thesis-services-heading" className="py-16 bg-[#142B52] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D5A642]">12 Specialized Support Areas</p>
            <h2
              id="thesis-services-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#FFFFFF] tracking-tight"
            >
              Comprehensive Research &amp; Documentation Assistance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#EAF1FA]/85 leading-relaxed">
              Select any service below to request a tailored quotation directly via WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thesisServices.map((service, index) => (
              <article
                key={service.title}
                className="rounded-2xl bg-[#FFFFFF] text-[#202938] border border-white/20 hover:ring-2 hover:ring-[#D5A642] transition-all p-6 flex flex-col justify-between shadow-lg shadow-black/15"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#D5A642] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#EAF1FA] text-[#142B52] flex items-center justify-center">
                      <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#142B52]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#667085] leading-relaxed">
                    {service.description}
                  </p>
                  <p className="mt-4 text-xs text-[#667085] border-t border-[#142B52]/10 pt-3">
                    <span className="text-[#142B52] font-semibold">Focus:</span>{' '}
                    {service.deliverables}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#142B52]/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#667085]">Quotation on Enquiry</span>
                  <a
                    href={buildServiceEnquiryUrl(service.title, 'Thesis & Dissertation Support')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D5A642] text-[#142B52] text-xs font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Request Quote</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Process — Warm Cream band for crisp visual contrast before Deep Navy Footer */}
      <section className="py-14 bg-[#FFF6E8] text-[#202938] border-t border-[#F5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D5A642]">Consultation Process</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#142B52]">
            How to Request a Thesis &amp; Dissertation Quotation
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-6">
              <span className="text-xs font-bold text-[#D5A642]">Step 01</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#142B52]">
                Share University Guidelines
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                Send your degree level, department formatting guide, citation style (APA, IEEE,
                Vancouver, etc.), and draft status via WhatsApp.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-6">
              <span className="text-xs font-bold text-[#D5A642]">Step 02</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#142B52]">
                Review Scope &amp; Quotation
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                We assess page volume, formatting complexity, analysis requirements, and your target
                submission date before sharing a clear quotation.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-6">
              <span className="text-xs font-bold text-[#D5A642]">Step 03</span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#142B52]">
                Structured Delivery &amp; Updates
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                Stay updated through clear WhatsApp communication as chapters, tables, and
                references are formatted for review.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
