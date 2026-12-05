import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Instagram, Mail } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#142B52] border-t border-[#D5A642]/30 text-[#EAF1FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={siteConfig.logoPath}
                alt="Record Writing 4YLL logo"
                className="w-11 h-11 rounded-full object-cover ring-2 ring-[#D5A642]/70 bg-white shrink-0"
              />
              <div>
                <span className="block font-display text-lg font-semibold text-[#FFFFFF]">
                  {siteConfig.businessName}
                </span>
                <span className="block text-xs text-[#D5A642]">Habsiguda, Tarnaka · Hyderabad</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#EAF1FA]/80">
              {siteConfig.tagline} Practical record writing, handwritten assignments, hand-drawn
              diagrams, academic projects, online assignment assistance, and thesis support in
              Hyderabad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#FFFFFF] tracking-wide mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  Courses We Support
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  Work &amp; Diagram Gallery
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  Academic Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors">
                  Contact &amp; Enquiry Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Main Services */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#FFFFFF] tracking-wide mb-4">
              Our Main Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/services#record-writing"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Record Writing (From ₹400)
                </Link>
              </li>
              <li>
                <Link
                  to="/services#handwritten-assignments"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Handwritten Assignments (From ₹50)
                </Link>
              </li>
              <li>
                <Link
                  to="/assignment-help"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Subject-Wise Assignment Help
                </Link>
              </li>
              <li>
                <Link
                  to="/thesis-dissertation"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Thesis &amp; Dissertation Support
                </Link>
              </li>
              <li>
                <Link
                  to="/online-assignments"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Online Assignment Assistance
                </Link>
              </li>
              <li>
                <Link
                  to="/services#diagrams-drawings"
                  className="text-[#EAF1FA]/80 hover:text-[#D5A642] transition-colors"
                >
                  Diagrams, Charts &amp; Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h2 className="font-display text-sm font-semibold text-[#FFFFFF] tracking-wide mb-4">
              Contact &amp; Social Links
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-[#EAF1FA]/85">
                <MapPin className="w-4 h-4 text-[#D5A642] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${siteConfig.businessName}, please share pricing details for your services.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#D5A642] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.whatsappRawDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.telHref}
                  className="flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#D5A642] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D5A642] shrink-0" aria-hidden="true" />
                  <span>Phone: {siteConfig.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#D5A642] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#D5A642] shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-[#FFFFFF] hover:text-[#D5A642] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#D5A642] shrink-0" aria-hidden="true" />
                  <span>Instagram: {siteConfig.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF1FA]/75 pb-14 sm:pb-8">
          <p>
            © {year} {siteConfig.businessName}. All rights reserved. {siteConfig.location}.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#D5A642] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#D5A642] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
