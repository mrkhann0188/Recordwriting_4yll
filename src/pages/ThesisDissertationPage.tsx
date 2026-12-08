import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, FileCheck2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { thesisServices } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

const consultationStepCardBgs = [
  'bg-[#E7E0D5]',
  'bg-[#F2DCE6]',
  'bg-[#DDE5F1]',
];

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

      {/* Dedicated Hero Split — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                Dedicated Research &amp; Postgraduate Division · Quotation Only
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight leading-[1.1]">
                <span className="text-[#F2DCE6]">Thesis &amp; Dissertation</span> Support Services
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] leading-relaxed max-w-2xl">
                Thesis and dissertation documentation requires structured formatting, university
                template compliance, and careful editorial precision. {siteConfig.businessName}{' '}
                maintains this dedicated division separately from standard practical records and
                everyday assignments.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F7F0E8] text-[#302B32] border-2 border-[#C5A46D] p-5 max-w-xl shadow-md">
                <p className="text-xs font-bold text-[#17243D] uppercase tracking-wider">
                  Custom Project Quotation
                </p>
                <p className="mt-1.5 text-sm text-[#625966] leading-relaxed">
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Request a Thesis Quotation</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F7F0E8] text-[#17243D] text-sm font-semibold hover:bg-[#F2DCE6] transition-colors"
                >
                  <span>Submit Detailed Brief</span>
                  <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-[#C5A46D]/40 bg-[#17243D] shadow-xl">
                <EditorialImage
                  src={siteConfig.editorialImages.thesisVolumes}
                  alt="Hardcover navy academic thesis and dissertation volumes with neatly formatted research manuscript pages on a study desk"
                  className="w-full h-full object-cover"
                  fallbackTitle="Academic Thesis & Dissertation Volumes"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17243D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs text-[#C5A46D] font-semibold">
                    PG · Medical (MD / MS / MDS) · PhD Scholars
                  </p>
                  <p className="mt-0.5 text-sm text-[#F7F0E8] font-medium">
                    Structured Formatting, Editing &amp; Referencing Support
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 12 Thesis & Dissertation Services — Warm Cream (#F7F0E8) with Warm Stone (#E7E0D5) Documentation Cards */}
      <section
        aria-labelledby="thesis-services-heading"
        className="py-16 bg-[#F7F0E8] text-[#302B32] border-b border-[#17243D]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              12 Specialized Documentation &amp; Research Areas
            </p>
            <h2
              id="thesis-services-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
            >
              Comprehensive Research &amp; Documentation Assistance
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
              Select any service below to request a tailored quotation directly via WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {thesisServices.map((service, index) => (
              <article
                key={service.title}
                className="rounded-2xl bg-[#E7E0D5] text-[#302B32] border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#17243D] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="w-9 h-9 rounded-xl bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                      <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#17243D]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#302B32] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 rounded-xl bg-[#F7F0E8] border border-[#17243D]/12 px-3.5 py-2.5 text-xs text-[#625966]">
                    <span className="text-[#17243D] font-semibold">Focus:</span>{' '}
                    {service.deliverables}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#17243D]/12 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#625966]">Quotation on Enquiry</span>
                  <a
                    href={buildServiceEnquiryUrl(service.title, 'Thesis & Dissertation Support')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] shadow-xs transition-colors whitespace-nowrap shrink-0"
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

      {/* Consultation Process — Soft Lavender (#E9DFF0) band before Deep Navy Footer */}
      <section className="py-14 bg-[#E9DFF0] text-[#302B32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
            Consultation Process
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#17243D]">
            How to Request a Thesis &amp; Dissertation Quotation
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: 'Step 01',
                title: 'Share University Guidelines',
                body: 'Send your degree level, department formatting guide, citation style (APA, IEEE, Vancouver, etc.), and draft status via WhatsApp.',
              },
              {
                step: 'Step 02',
                title: 'Review Scope & Quotation',
                body: 'We assess page volume, formatting complexity, analysis requirements, and your target submission date before sharing a clear quotation.',
              },
              {
                step: 'Step 03',
                title: 'Structured Delivery & Updates',
                body: 'Stay updated through clear WhatsApp communication as chapters, tables, and references are formatted for review.',
              },
            ].map((item, idx) => (
              <div
                key={item.step}
                className={`rounded-2xl ${consultationStepCardBgs[idx % consultationStepCardBgs.length]} border border-[#17243D]/15 shadow-sm p-6`}
              >
                <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#17243D] text-[#C5A46D] text-xs font-bold">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#17243D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#302B32] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
