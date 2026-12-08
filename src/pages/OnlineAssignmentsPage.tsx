import { Link } from 'react-router-dom';
import { MessageCircle, Laptop, FileText, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialImage } from '../components/EditorialImage';
import { onlineAssignmentServices } from '../data/servicesData';
import { siteConfig, buildServiceEnquiryUrl, buildWhatsAppUrl } from '../config/siteConfig';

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

      {/* Dedicated Hero Split — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                Dedicated Digital Coursework Division · Separate from Handwritten Assignments
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight leading-[1.1]">
                <span className="text-[#F2DCE6]">Online Assignment</span> Assistance
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#DDE5F1] leading-relaxed max-w-2xl">
                Need clean, submission-ready digital documents instead of handwritten sheets? Share
                your assignment prompt, rubric, and deadline online, and receive structured
                assistance directly through WhatsApp in Word, PDF, or code format.
              </p>

              {/* Prominent Starting Price & Fast Turnaround Highlight */}
              <div className="mt-6 rounded-2xl bg-[#F7F0E8] text-[#302B32] border-2 border-[#C5A46D] px-5 py-4 max-w-lg shadow-md">
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#17243D] tabular-nums">
                  Online Assignment Assistance Starting from{' '}
                  <span className="text-[#D94F87]">₹50</span>.
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#17243D]">
                  Fast turnaround: assignments completed and delivered in hours via WhatsApp.
                </p>
                <p className="mt-1 text-xs text-[#625966]">
                  Final pricing depends on subject, word count, coding complexity, formatting, and
                  deadline.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={onlineWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#F7F0E8] text-[#17243D] text-sm font-semibold hover:bg-[#F2DCE6] transition-colors"
                >
                  <span>Use Enquiry Form</span>
                  <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-[#C5A46D]/40 bg-[#17243D] shadow-xl">
                <EditorialImage
                  src={siteConfig.editorialImages.onlineWorkspace}
                  alt="Modern student desk with laptop displaying structured formatted document pages and evening study lamp"
                  className="w-full h-full object-cover"
                  fallbackTitle="Digital Assignment & Document Workspace"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17243D]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs text-[#C5A46D] font-semibold">
                    Remote WhatsApp Workflow · Word, PDF &amp; Code
                  </p>
                  <p className="mt-0.5 text-sm text-[#F7F0E8] font-medium">
                    Share Requirements Online · Receive Formatted Files
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Assistance Works — Warm Cream (#F7F0E8) Section with Powder Blue Cards */}
      <section className="py-14 bg-[#F7F0E8] text-[#302B32] border-b border-[#17243D]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
              Simple Remote Process
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#17243D]">
              Share Requirements Online &amp; Get Assisted on WhatsApp
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#17243D] text-[#C5A46D] inline-flex items-center justify-center">
                <Send className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 font-display text-lg font-semibold text-[#17243D]">
                01. Send Prompt on WhatsApp
              </h3>
              <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                Send photos, PDFs, or text of your assignment questions, required file format
                (Word/PDF), and submission date to{' '}
                <span className="text-[#17243D] font-semibold tabular-nums">
                  {siteConfig.whatsappRawDisplay}
                </span>
                .
              </p>
            </div>
            <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#17243D] text-[#C5A46D] inline-flex items-center justify-center">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 font-display text-lg font-semibold text-[#17243D]">
                02. Confirm Price &amp; Format
              </h3>
              <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                Receive clear pricing (starting from ₹50) based on your subject, length, and
                technical requirements before work starts.
              </p>
            </div>
            <div className="rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#17243D] text-[#C5A46D] inline-flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 font-display text-lg font-semibold text-[#17243D]">
                03. Receive Submission-Ready Files
              </h3>
              <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                Get neatly formatted digital files delivered directly via WhatsApp with guidance for
                smooth online portal submission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 13 Online Assignment Services — Soft Blush (#FAF1F5) with Powder Blue (#DDE5F1) assignment cards */}
      <section
        aria-labelledby="online-services-list-heading"
        className="py-16 bg-[#FAF1F5] text-[#302B32]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                13 Online Support Services
              </p>
              <h2
                id="online-services-list-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
              >
                Digital, Typed &amp; Technical Assignment Services
              </h2>
            </div>
            <p className="text-sm font-bold text-[#17243D] tabular-nums">
              Starting from <span className="text-[#D94F87]">₹50</span> per assignment
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {onlineAssignmentServices.map((service, idx) => (
              <article
                key={service.title}
                className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 hover:border-[#C5A46D] shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#17243D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="w-9 h-9 rounded-xl bg-[#17243D] text-[#C5A46D] flex items-center justify-center shadow-xs">
                      <Laptop className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#17243D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#302B32] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#17243D]/12 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#17243D] tabular-nums">
                    Starting from ₹50
                  </span>
                  <a
                    href={buildServiceEnquiryUrl(service.title, 'Online Assignment Assistance')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] shadow-xs transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Separation pointer — Warm Stone (#E7E0D5) */}
          <div className="mt-12 rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#17243D]">
                Looking for Handwritten Assignments Instead?
              </h3>
              <p className="mt-1 text-sm text-[#302B32]">
                Handwritten assignments on A4 sheets and record books are listed separately in our
                Main Services section.
              </p>
            </div>
            <Link
              to="/services#handwritten-assignments"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Handwritten Assignments</span>
              <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
