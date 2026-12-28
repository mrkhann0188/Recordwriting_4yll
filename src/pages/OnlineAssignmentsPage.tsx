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

      {/* Dedicated Hero Split */}
      <section className="bg-[#0B1B34] text-white py-14 sm:py-18 border-b border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#EAF6F5]">
                Dedicated Digital Coursework Division · Separate from Handwritten Work
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12]">
                <span className="italic font-semibold text-[#D4AF37]">Online Assignment</span>{' '}
                Assistance
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#EEF4FA] leading-relaxed max-w-2xl">
                Need clean, submission-ready digital documents instead of handwritten sheets? Share
                your assignment prompt, rubric, and deadline online, and receive structured
                assistance directly through WhatsApp in Word, PDF, or code format.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F4F7FB] text-[#0B1B34] border-2 border-[#D4AF37] px-6 py-4 max-w-lg shadow-lg">
                <p className="font-display text-2xl font-bold text-[#0B1B34] tabular-nums">
                  Starting from <span className="text-[#0D9488]">₹50</span>
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0B1B34]">
                  Fast turnaround: assignments completed and delivered in hours via WhatsApp.
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  Final pricing depends on subject, word count, coding complexity, formatting, and
                  deadline.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={onlineWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/25 hover:border-[#D4AF37] text-white text-xs font-semibold transition-colors"
                >
                  <span>Use Enquiry Form</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#071224] shadow-xl">
                <EditorialImage
                  src={siteConfig.editorialImages.onlineWorkspace}
                  alt="Modern student desk with laptop displaying structured formatted document pages and evening study lamp"
                  className="w-full h-full object-cover"
                  fallbackTitle="Digital Assignment & Document Workspace"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B34]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#D4AF37]">
                    Remote WhatsApp Workflow · Word, PDF &amp; Code
                  </p>
                  <p className="mt-1 text-sm text-white font-semibold">
                    Share Requirements Online · Receive Formatted Files
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How Online Assistance Works */}
      <section className="py-14 bg-[#F4F7FB] text-[#0F172A] border-b border-[#0B1B34]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
              Simple Remote Process
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
              Share Requirements Online &amp; Get Assisted on WhatsApp
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-[#EEF4FA] border border-[#0B1B34]/12 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] inline-flex items-center justify-center">
                <Send className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                1. Send Prompt on WhatsApp
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]/85 leading-relaxed">
                Send photos, PDFs, or text of your assignment questions, required file format
                (Word/PDF), and submission date to{' '}
                <span className="text-[#0B1B34] font-bold tabular-nums">
                  {siteConfig.whatsappRawDisplay}
                </span>
                .
              </p>
            </div>
            <div className="rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/20 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] inline-flex items-center justify-center">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                2. Confirm Price &amp; Format
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]/85 leading-relaxed">
                Receive clear pricing (starting from ₹50) based on your subject, length, and
                technical requirements before work starts.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F1F5F9] border border-[#0B1B34]/12 shadow-sm p-6">
              <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] inline-flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0B1B34]">
                3. Receive Submission-Ready Files
              </h3>
              <p className="mt-2 text-sm text-[#0F172A]/85 leading-relaxed">
                Get neatly formatted digital files delivered directly via WhatsApp with guidance for
                smooth online portal submission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 13 Online Assignment Services */}
      <section
        aria-labelledby="online-services-list-heading"
        className="py-16 bg-[#F8F5EE] text-[#0F172A]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0B1B34]/10 pb-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                13 Online Support Services
              </p>
              <h2
                id="online-services-list-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
              >
                Digital, Typed &amp; Technical Assignment Services
              </h2>
            </div>
            <p className="text-xs font-bold text-[#0D9488] uppercase tracking-[0.08em] tabular-nums">
              Starting ₹50 / assignment
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {onlineAssignmentServices.map((service, idx) => (
              <article
                key={service.title}
                className={`rounded-2xl border shadow-sm hover:shadow-md p-6 flex flex-col justify-between transition-all ${
                  idx % 2 === 0
                    ? 'bg-[#EEF4FA] border-[#0B1B34]/15'
                    : 'bg-[#F1F5F9] border-[#0B1B34]/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D9488] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="w-9 h-9 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center">
                      <Laptop className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#0B1B34]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#0F172A]/85 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0B1B34]/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#0B1B34] tabular-nums">From ₹50</span>
                  <a
                    href={buildServiceEnquiryUrl(service.title, 'Online Assignment Assistance')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#EAF6F5] border border-[#0D9488]/25 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-bold text-[#0B1B34]">
                Looking for Handwritten Assignments Instead?
              </h3>
              <p className="mt-1 text-sm text-[#0F172A]/85">
                Handwritten assignments on A4 sheets and record books are listed separately in our
                Main Services section.
              </p>
            </div>
            <Link
              to="/services#handwritten-assignments"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#071224] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Handwritten Assignments</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
