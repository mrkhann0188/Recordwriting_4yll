import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle2,
  ExternalLink,
  Calculator,
  Building2,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { DocumentUploadCard } from '../components/DocumentUploadCard';
import { OrderTrackingCard } from '../components/OrderTrackingCard';
import { FaqSection } from '../components/FaqSection';
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LINK_URL,
} from '../components/ContactPreviewSection';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { buildQuickEstimationWhatsAppUrl } from '../data/navigationData';
import { useEstimateModal } from '../context/EstimateModalContext';

export function ContactPage() {
  const { openEstimateModal } = useEstimateModal();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [service, setService] = useState('Record Writing (From ₹400)');
  const [pages, setPages] = useState('');
  const [deadline, setDeadline] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hello ${siteConfig.businessName}!`,
      '',
      'New Academic Quote Request:',
      `• Student Name: ${name.trim()}`,
      `• Phone / WhatsApp: ${phone.trim()}`,
      course.trim() ? `• Course / Subject: ${course.trim()}` : null,
      `• Service Required: ${service}`,
      pages.trim() ? `• Number of Pages: ${pages.trim()}` : null,
      deadline.trim() ? `• Submission Date: ${deadline.trim()}` : null,
      details.trim() ? `• Special Requirements: ${details.trim()}` : null,
      '',
      'Please confirm timeline and quotation. Thank you!',
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(msg);
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us – WhatsApp, Email, Upload Requirements & Track Order | Record Writing 4YLL"
        description="Contact Record Writing 4YLL in VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad. WhatsApp +91 80196 12300, email recordwriting4yll@gmail.com, upload requirement files, or check live order status."
        keywords="Contact Record Writing 4YLL, WhatsApp +91 80196 12300, Tarnaka Habsiguda Record Writing, Upload Requirements Record Writing, Track Order Record Writing 4YLL"
      />

      <AcademicSubpageHeader
        eyebrow="Direct Support Desk · Tarnaka, Habsiguda, Hyderabad"
        breadcrumbLabel="Contact"
        title={
          <>
            Contact{' '}
            <span className="italic font-semibold text-[#D4AF37]">
              {siteConfig.businessName}
            </span>
          </>
        }
        description="Reach us directly on WhatsApp or Email, submit a detailed quote enquiry, prepare your requirement documents, check live order status, or visit our Hyderabad location."
        actions={
          <>
            <a
              href={buildQuickEstimationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <button
              type="button"
              onClick={() => openEstimateModal()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-[#2DD4BF]/50 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4 text-[#FDE68A]" aria-hidden="true" />
              <span>Quick Estimate Popup</span>
            </button>
          </>
        }
      />

      {/* Contact Information Cards */}
      <section id="contact-info" className="scroll-mt-24 py-12 bg-[#F4F7FB] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-white border border-[#CBD5E1] p-5 shadow-sm">
            <Building2 className="w-6 h-6 text-[#1D4ED8] mb-3" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">Business Name</p>
            <p className="font-display text-lg font-bold text-[#0B1B34] mt-1">{siteConfig.businessName}</p>
            <p className="text-xs text-[#475569] mt-1">{siteConfig.tagline}</p>
          </Tilt3DCard>

          <div id="whatsapp-enquiry" className="scroll-mt-24 h-full">
            <Tilt3DCard maxTilt={5} className="rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-5 shadow-sm">
              <MessageCircle className="w-6 h-6 text-[#0D9488] mb-3" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">WhatsApp Enquiry</p>
              <p className="font-display text-lg font-bold text-[#0B1B34] mt-1 tabular-nums">
                {siteConfig.displayPhone}
              </p>
              <a
                href={buildQuickEstimationWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0D9488] hover:text-[#0B1B34] mt-2"
              >
                <span>Open WhatsApp Chat</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </Tilt3DCard>
          </div>

          <div id="email-support" className="scroll-mt-24 h-full">
            <Tilt3DCard maxTilt={5} className="rounded-2xl bg-[#FBF7F0] border border-[#E6D5A9] p-5 shadow-sm">
              <Mail className="w-6 h-6 text-[#B45309] mb-3" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#92400E]">Email Support</p>
              <p className="text-sm font-bold text-[#0B1B34] mt-1 break-all">{siteConfig.email}</p>
              <a
                href={siteConfig.emailHref}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] hover:text-[#0B1B34] mt-2"
              >
                <span>Send Email</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </Tilt3DCard>
          </div>

          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-5 shadow-sm">
            <MapPin className="w-6 h-6 text-[#1D4ED8] mb-3" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E40AF]">Location</p>
            <p className="text-sm font-semibold text-[#0B1B34] mt-1 leading-snug">
              VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad
            </p>
            <a
              href={GOOGLE_MAPS_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:text-[#0B1B34] mt-2"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Tilt3DCard>
        </div>
      </section>

      {/* Request a Quote Form + Upload & Tracking */}
      <section className="py-14 bg-white border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Request a Quote Form */}
          <div id="request-quote" className="scroll-mt-24 lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#F4F7FB] border border-[#CBD5E1] shadow-md p-6 sm:p-8 space-y-4"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
                  Direct WhatsApp Handover
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0B1B34]">
                  Request a Quote
                </h2>
                <p className="text-xs text-[#475569] mt-1">
                  Submit your details to open WhatsApp with a pre-filled quotation request.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Student Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="c-course" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Subject / Course
                  </label>
                  <input
                    id="c-course"
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder="e.g., B.Tech CSE / BiPC"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-pages" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Number of Pages
                  </label>
                  <input
                    id="c-pages"
                    type="number"
                    min={1}
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                    placeholder="e.g., 100"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-service" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Service Required *
                  </label>
                  <select
                    id="c-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                  >
                    <option>Record Writing (From ₹400)</option>
                    <option>Assignment Support (From ₹50)</option>
                    <option>Online Academic Support</option>
                    <option>Thesis &amp; Dissertation Support</option>
                    <option>International Student Support</option>
                    <option>Project Reports &amp; PPT</option>
                    <option>PDF to Word Conversion</option>
                    <option>Diagrams, Charts &amp; Models</option>
                    <option>Proofreading &amp; Formatting</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-date" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                    Submission Date
                  </label>
                  <input
                    id="c-date"
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-details" className="block text-xs font-semibold text-[#0B1B34] mb-1">
                  Special Requirements
                </label>
                <textarea
                  id="c-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Mention diagrams needed, readymade set, citation style, delivery area, etc."
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] hover:from-[#0F766E] hover:to-[#1E40AF] text-white text-sm font-bold shadow-md cursor-pointer transition-all"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Quote Request on WhatsApp</span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold pt-1">
                <a href={siteConfig.telHref} className="inline-flex items-center gap-1.5 text-[#0B1B34] hover:text-[#1D4ED8]">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Call {siteConfig.displayPhone}</span>
                </a>
                <a href={siteConfig.emailHref} className="inline-flex items-center gap-1.5 text-[#0B1B34] hover:text-[#0D9488]">
                  <Mail className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0B1B34] hover:text-[#1D4ED8]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
              </div>

              {submitted && (
                <p className="flex items-start gap-2 rounded-xl bg-[#EAF6F5] border border-[#99F6E4] px-3.5 py-2.5 text-xs text-[#0F766E]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    WhatsApp opened with your enquiry! Please tap <strong>Send</strong> manually
                    inside WhatsApp to deliver it.
                  </span>
                </p>
              )}
            </form>
          </div>

          {/* Right Column: Upload Requirements + Track Your Order */}
          <div className="lg:col-span-6 space-y-6">
            <DocumentUploadCard id="upload-requirements" />
            <OrderTrackingCard id="track-order" />
          </div>
        </div>
      </section>

      {/* Business Location Google Maps */}
      <section id="business-location" className="scroll-mt-24 py-14 bg-[#EEF4FA] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-[#CBD5E1] bg-white shadow-lg">
            <div className="px-6 py-4 bg-[#0B1B34] text-white flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                <span>VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad</span>
              </div>
              <a
                href={GOOGLE_MAPS_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Record Writing 4YLL Location — VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] border-0"
            />
          </div>
        </div>
      </section>

      {/* Contact FAQs */}
      <div id="contact-faq" className="scroll-mt-24">
        <FaqSection />
      </div>
    </>
  );
}
