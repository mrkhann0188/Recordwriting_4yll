import { Link } from 'react-router-dom';
import { MessageCircle, Laptop, FileText, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { onlineAssignmentServices } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

/**
 * Online Assignment Assistance styled per official specification:
 * Warm Cream (#FFF6E8) service section with Pure White (#FFFFFF) cards, Deep Navy (#142B52) headings,
 * and Gold (#D5A642) CTA buttons.
 */
export function OnlineAssignmentsPage() {
  const onlineWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I would like Online Assignment Assistance (Starting from ₹50). Here are my details:`,
  );

  return (
    <>
      <SeoHead
        title="Online Assignment Assistance – Starting from ₹50 | Record Writing 4YLL"
        description="Dedicated Online Assignment Assistance starting from ₹50. Share your requirements online via WhatsApp for typed assignments, programming, coding, Word/PDF preparation, and formatting."
        keywords="Online Assignment Assistance, Typed Assignments Hyderabad, Programming Assignments, Computer Science Assignments, Engineering Online Assignments, PDF and Word Document Preparation, Online Submission Guidance"
      />

      {/* Dedicated Hero Split — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#D5A642]">
                Dedicated Digital Coursework Division · Separate from Handwritten Assignments
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight leading-[1.1]">
                <span className="text-[#D5A642]">Online Assignment</span> Assistance
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EAF1FA]/90 leading-relaxed max-w-2xl">
                Need clean, submission-ready digital documents instead of handwritten sheets? Share
                your assignment prompt, rubric, and deadline online, and receive structured
                assistance directly through WhatsApp in Word, PDF, or code format.
              </p>

              {/* Prominent Starting Price & Fast Turnaround Highlight */}
              <div className="mt-6 rounded-xl bg-[#FFFFFF] text-[#202938] border border-[#D5A642] px-5 py-4 max-w-lg shadow-md">
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#142B52] tabular-nums">
                  Online Assignment Assistance Starting from{' '}
                  <span className="text-[#D5A642]">₹50</span>.
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#244A7C]">
                  Fast turnaround: assignments completed and delivered in hours via WhatsApp.
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Final pricing depends on subject, word count, coding complexity, formatting, and
                  deadline.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={onlineWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FFFFFF] text-[#142B52] text-sm font-semibold hover:bg-[#FFF6E8] transition-colors"
                >
                  <span>Use Enquiry Form</span>
                  <ArrowRight className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-white/20 bg-[#142B52] shadow-xl">
                <EditorialImage
                  src={siteConfig.editorialImages.onlineWorkspace}
                  alt="Modern student desk with laptop displaying structured formatted document pages and evening study lamp"
                  className="w-full h-full object-cover"
                  fallbackTitle="Digital Assignment & Document Workspace"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B52]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs text-[#D5A642] font-semibold">
                    Remote WhatsApp Workflow · Word, PDF &amp; Code
                  </p>
                  <p className="mt-0.5 text-sm text-[#FFFFFF] font-medium">
                    Share Requirements Online · Receive Formatted Files
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Assistance Works — Pure White Section */}
      <section className="py-14 bg-[#FFFFFF] text-[#202938] border-b border-[#142B52]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D5A642]">Simple Remote Process</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#142B52]">
              Share Requirements Online &amp; Get Assisted on WhatsApp
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/10 p-6">
              <Send className="w-5 h-5 text-[#142B52]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#142B52]">
                01. Send Prompt on WhatsApp
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                Send photos, PDFs, or text of your assignment questions, required file format
                (Word/PDF), and submission date to{' '}
                <span className="text-[#142B52] font-semibold tabular-nums">
                  {siteConfig.whatsappRawDisplay}
                </span>
                .
              </p>
            </div>
            <div className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/10 p-6">
              <FileText className="w-5 h-5 text-[#142B52]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#142B52]">
                02. Confirm Price &amp; Format
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                Receive clear pricing (starting from ₹50) based on your subject, length, and
                technical requirements before work starts.
              </p>
            </div>
            <div className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/10 p-6">
              <CheckCircle2 className="w-5 h-5 text-[#142B52]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#142B52]">
                03. Receive Submission-Ready Files
              </h3>
              <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                Get neatly formatted digital files delivered directly via WhatsApp with guidance for
                smooth online portal submission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 13 Online Assignment Services — Warm Cream (#FFF6E8) with Pure White cards & Gold CTAs */}
      <section
        aria-labelledby="online-services-list-heading"
        className="py-16 bg-[#FFF6E8] text-[#202938]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D5A642]">13 Online Support Services</p>
              <h2
                id="online-services-list-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#142B52] tracking-tight"
              >
                Digital, Typed &amp; Technical Assignment Services
              </h2>
            </div>
            <p className="text-sm font-bold text-[#D5A642] tabular-nums">
              Starting from ₹50 per assignment
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {onlineAssignmentServices.map((service, idx) => (
              <article
                key={service.title}
                className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] hover:border-[#D5A642] shadow-sm hover:shadow-md transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#D5A642] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-[#EAF1FA] text-[#142B52] flex items-center justify-center">
                      <Laptop className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#142B52]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F5EBDD] flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[#244A7C] tabular-nums">
                    Starting from ₹50
                  </span>
                  <a
                    href={buildServiceEnquiryUrl(service.title, 'Online Assignment Assistance')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D5A642] text-[#142B52] text-xs font-semibold hover:bg-[#c69734] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Separation pointer */}
          <div className="mt-12 rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#142B52]">
                Looking for Handwritten Assignments Instead?
              </h3>
              <p className="mt-1 text-sm text-[#667085]">
                Handwritten assignments on A4 sheets and record books are listed separately in our
                Main Services section.
              </p>
            </div>
            <Link
              to="/services#handwritten-assignments"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Handwritten Assignments</span>
              <ArrowRight className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
