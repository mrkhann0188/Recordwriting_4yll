import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, ArrowRight, Instagram } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export function AboutPage() {
  const aboutWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}, I visited your About page and would like to enquire about your academic services.`,
  );

  return (
    <>
      <SeoHead
        title="About Record Writing 4YLL – Academic & Record Writing Services in Hyderabad"
        description="Learn about Record Writing 4YLL, based in Habsiguda, Tarnaka, Hyderabad, supporting Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree, and PG courses."
        keywords="About Record Writing 4YLL, Habsiguda Record Writing, Tarnaka Record Writing, Hyderabad Record Writing Service, Student Academic Assistance Telangana"
      />

      {/* Header Band — Deep Navy to Royal Blue */}
      <section className="bg-gradient-to-br from-[#142B52] via-[#1b3a6b] to-[#244A7C] text-[#FFFFFF] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#D5A642]">
                Habsiguda, Tarnaka · {siteConfig.tagline}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-tight">
                About <span className="text-[#D5A642]">{siteConfig.businessName}</span>
              </h1>

              <div className="mt-6 space-y-4 text-base text-[#EAF1FA]/90 leading-relaxed max-w-3xl">
                <p>
                  {siteConfig.businessName} is an academic record writing and student assistance
                  service based at {siteConfig.location}. We provide support across Intermediate,
                  Engineering, Pharmacy, MBBS, Nursing, Degree and Post-Graduation courses.
                </p>
                <p>
                  Our services include practical record writing, handwritten assignments, academic
                  diagrams, project documentation, thesis support and online assignment assistance.
                </p>
                <p>
                  Our goal is to make academic work more convenient for students through organized
                  services, clear communication and student-friendly pricing.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
              <div className="rounded-2xl bg-[#FFFFFF] text-[#202938] border border-[#D5A642] shadow-xl p-7 text-center w-full max-w-xs">
                <img
                  src={siteConfig.logoPath}
                  alt="Record Writing 4YLL official logo"
                  className="w-28 h-28 mx-auto rounded-full object-cover ring-2 ring-[#D5A642] bg-white"
                />
                <h2 className="mt-4 font-display text-xl font-semibold text-[#142B52]">
                  {siteConfig.businessName}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#D5A642]">{siteConfig.tagline}</p>
                <p className="mt-3 inline-flex items-start justify-center gap-1.5 text-xs text-[#667085]">
                  <MapPin className="w-3.5 h-3.5 text-[#D5A642] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Structured Pillars — Pure White (#FFFFFF) with alternating Warm Cream & Soft Blue cards */}
      <section className="py-16 bg-[#FFFFFF] text-[#202938]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-2xl bg-[#FFF6E8] border border-[#F5EBDD] p-7">
            <span className="text-xs font-bold text-[#D5A642]">01</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#142B52]">Our Services</h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              We keep each category neatly separated so students find exactly what they need:
              practical record writing starting from ₹400 per record, handwritten assignments
              starting from ₹50 per assignment, separate online assignment assistance starting from
              ₹50, custom-quoted academic diagrams, charts, mini/major projects, document formatting,
              and a dedicated Thesis &amp; Dissertation division.
            </p>
          </article>

          <article className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/10 p-7">
            <span className="text-xs font-bold text-[#244A7C]">02</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#142B52]">Our Approach</h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              Every order starts with reviewing your exact college manual, subject guidelines,
              diagram requirements, and submission date. We confirm pricing transparently before
              starting work and keep communication direct and responsive on WhatsApp.
            </p>
          </article>

          <article className="rounded-2xl bg-[#EAF1FA] border border-[#142B52]/10 p-7">
            <span className="text-xs font-bold text-[#244A7C]">03</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#142B52]">
              Our Commitment
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              Neatness, legibility, and adherence to your course instructions are central to every
              record book, handwritten sheet, diagram, or typed document we prepare. We aim to reduce
              academic workload stress through dependable organization and honest pricing.
            </p>
          </article>

          <article className="rounded-2xl bg-[#FFF6E8] border border-[#F5EBDD] p-7">
            <span className="text-xs font-bold text-[#D5A642]">04</span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#142B52]">
              Why Students Can Contact Us
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#667085] leading-relaxed">
              Whether you need a single Intermediate practical record, multiple Engineering or
              Medical lab records, labelled Anatomy or Botany diagrams, urgent typed online
              assignments, or postgraduate dissertation formatting, you can enquire directly with
              zero obligation and receive clear price details on WhatsApp.
            </p>
          </article>
        </div>
      </section>

      {/* Bottom Action Row — Warm Cream (#FFF6E8) */}
      <section className="py-14 bg-[#FFF6E8] border-t border-[#F5EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#F5EBDD] shadow-sm p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#142B52]">
                Have Questions About Your Course or Record Format?
              </h2>
              <p className="mt-1.5 text-sm text-[#667085]">
                Message {siteConfig.businessName} on WhatsApp ({siteConfig.whatsappRawDisplay}),
                email{' '}
                <a href={siteConfig.emailHref} className="text-[#142B52] font-semibold underline">
                  {siteConfig.email}
                </a>
                , or connect on Instagram ({siteConfig.instagramHandle}).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={aboutWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D5A642] text-[#142B52] text-sm font-semibold hover:bg-[#c69734] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#142B52] text-[#FFFFFF] text-sm font-semibold hover:bg-[#244A7C] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#142B52] hover:text-[#D5A642] transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-[#D5A642]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
