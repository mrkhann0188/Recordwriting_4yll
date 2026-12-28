import { useState, type FormEvent } from 'react';
import {
  MapPin,
  MessageCircle,
  Mail,
  Phone,
  ExternalLink,
  Send,
  CheckCircle2,
  Building2,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';
import { Tilt3DCard } from './Tilt3DCard';

export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=VST%20Colony%20Road%20No%205%20Tarnaka%20Habsiguda%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed';
export const GOOGLE_MAPS_LINK_URL =
  'https://www.google.com/maps/search/?api=1&query=VST+Colony+Road+No+5+Tarnaka+Habsiguda+Hyderabad';

export function ContactPreviewSection() {
  const [name, setName] = useState('');
  const [service, setService] = useState('Handwritten Records');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${siteConfig.businessName}!`,
      '',
      `Name: ${name.trim() || 'Student'}`,
      `Service Needed: ${service}`,
      message.trim() ? `Details: ${message.trim()}` : 'Please share timeline and quotation details.',
    ];
    const url = buildWhatsAppUrl(lines.join('\n'));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    setSubmitted(true);
  };

  return (
    <section
      id="contact-us"
      className="py-16 sm:py-20 bg-[#EEF4FA] border-t border-[#CBD5E1]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488] mb-2">
            Reach Out Anytime
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
            Contact Record Writing 4YLL
          </h2>
          <p className="text-[#475569] mt-3 text-base leading-relaxed">
            Share your syllabus, record type, or deadline for a clear quotation via WhatsApp or
            email. Local pickup &amp; Rapido delivery available across Hyderabad.
          </p>
        </ScrollReveal>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-white border border-[#CBD5E1] p-5 shadow-sm">
            <Building2 className="w-6 h-6 text-[#1D4ED8] mb-3" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B]">Business</p>
            <p className="font-display text-lg font-bold text-[#0B1B34] mt-1">
              {siteConfig.businessName}
            </p>
            <p className="text-xs text-[#475569] mt-1">Trusted Hyderabad Academic Desk</p>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-5 shadow-sm">
            <MessageCircle className="w-6 h-6 text-[#0D9488] mb-3" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">WhatsApp</p>
            <p className="font-display text-lg font-bold text-[#0B1B34] mt-1 tabular-nums">
              {siteConfig.whatsappRawDisplay}
            </p>
            <a
              href={buildWhatsAppUrl(`Hello ${siteConfig.businessName}! I would like to enquire about your services.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D9488] hover:text-[#0B1B34] mt-2 transition-colors"
            >
              <span>Message on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-[#F8F5EE] border border-[#E6D5A9] p-5 shadow-sm">
            <Mail className="w-6 h-6 text-[#B45309] mb-3" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#92400E]">Email</p>
            <p className="text-sm font-bold text-[#0B1B34] mt-1 break-all">
              {siteConfig.email}
            </p>
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309] hover:text-[#0B1B34] mt-2 transition-colors"
            >
              <span>Send Email</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-2xl bg-white border border-[#BFDBFE] p-5 shadow-sm">
            <MapPin className="w-6 h-6 text-[#1D4ED8] mb-3" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-wider text-[#1E40AF]">Location</p>
            <p className="text-sm font-semibold text-[#0B1B34] mt-1 leading-snug">
              VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad
            </p>
            <a
              href={GOOGLE_MAPS_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#0B1B34] mt-2 transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </Tilt3DCard>
        </div>

        {/* Simple Enquiry Form + Embedded Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-2xl bg-white border border-[#CBD5E1] shadow-md p-6 sm:p-7 flex flex-col gap-4"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[#0B1B34]">
                  Quick Enquiry Form
                </h3>
                <p className="text-xs text-[#475569] mt-1">
                  Submitting opens WhatsApp with your pre-filled enquiry message.
                </p>
              </div>

              <div>
                <label
                  htmlFor="home-contact-name"
                  className="block text-xs font-semibold text-[#0B1B34] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="home-contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="home-contact-service"
                  className="block text-xs font-semibold text-[#0B1B34] mb-1.5"
                >
                  Service Required
                </label>
                <select
                  id="home-contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
                >
                  <option>Handwritten Records</option>
                  <option>Practical &amp; Lab Records</option>
                  <option>Assignments</option>
                  <option>Project Reports</option>
                  <option>Thesis &amp; Research Papers</option>
                  <option>PPT &amp; Presentations</option>
                  <option>Typing &amp; Documentation</option>
                  <option>Charts, Models &amp; Creative Projects</option>
                  <option>PDF to Word Conversion</option>
                  <option>Proofreading &amp; Formatting</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-contact-msg"
                  className="block text-xs font-semibold text-[#0B1B34] mb-1.5"
                >
                  Brief Details (Pages, Deadline, Subject)
                </label>
                <textarea
                  id="home-contact-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Example: 100-page BiPC record with diagrams, needed by Friday"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none resize-none"
                />
              </div>

              <div className="mt-auto pt-2 flex flex-col gap-2.5">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0D9488] to-[#1D4ED8] text-white text-sm font-semibold hover:from-[#0F766E] hover:to-[#1E40AF] transition-all shadow-md cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs font-semibold">
                  <a
                    href={siteConfig.telHref}
                    className="inline-flex items-center gap-1.5 text-[#0B1B34] hover:text-[#1D4ED8]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={siteConfig.emailHref}
                    className="inline-flex items-center gap-1.5 text-[#0B1B34] hover:text-[#0D9488]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                    <span>Email Us</span>
                  </a>
                </div>
                {submitted && (
                  <p className="flex items-start gap-2 rounded-xl bg-[#EAF6F5] border border-[#99F6E4] px-3 py-2 text-xs text-[#0F766E]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      WhatsApp opened with your enquiry! Please tap <strong>Send</strong> manually
                      inside WhatsApp to deliver your message.
                    </span>
                  </p>
                )}
              </div>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-white shadow-md flex flex-col">
              <div className="px-5 py-3.5 bg-[#0B1B34] text-white flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
                  <span>VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad</span>
                </div>
                <a
                  href={GOOGLE_MAPS_LINK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDE68A] hover:text-[#2DD4BF] transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="Record Writing 4YLL Location — VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[300px] border-0"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
