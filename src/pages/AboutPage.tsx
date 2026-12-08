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

      {/* Header Band — Deep Navy (#17243D) */}
      <section className="bg-[#17243D] text-[#F7F0E8] py-14 sm:py-18 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
                Habsiguda, Tarnaka · {siteConfig.tagline}
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F7F0E8] tracking-tight">
                About <span className="text-[#F2DCE6]">{siteConfig.businessName}</span>
              </h1>

              <div className="mt-6 space-y-4 text-base text-[#DDE5F1] leading-relaxed max-w-3xl">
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
              <div className="rounded-2xl bg-[#F7F0E8] text-[#302B32] border-2 border-[#C5A46D] shadow-xl p-7 text-center w-full max-w-xs">
                <img
                  src={siteConfig.logoPath}
                  alt="Record Writing 4YLL official logo"
                  className="w-28 h-28 mx-auto rounded-full object-cover ring-2 ring-[#C5A46D] bg-white"
                />
                <h2 className="mt-4 font-display text-xl font-semibold text-[#17243D]">
                  {siteConfig.businessName}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#D94F87]">{siteConfig.tagline}</p>
                <p className="mt-3 inline-flex items-start justify-center gap-1.5 text-xs text-[#625966]">
                  <MapPin className="w-3.5 h-3.5 text-[#17243D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Structured Pillars — Warm Cream (#F7F0E8) with 4 Distinct Palette Cards */}
      <section className="py-16 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-sm p-7">
            <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#17243D] text-[#C5A46D] text-xs font-bold">
              01
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#17243D]">Our Services</h2>
            <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
              We keep each category neatly separated so students find exactly what they need:
              practical record writing starting from ₹400 per record, handwritten assignments
              starting from ₹50 per assignment, separate online assignment assistance starting from
              ₹50, custom-quoted academic diagrams, charts, mini/major projects, document formatting,
              and a dedicated Thesis &amp; Dissertation division.
            </p>
          </article>

          <article className="rounded-2xl bg-[#DDE5F1] border border-[#17243D]/15 shadow-sm p-7">
            <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#17243D] text-[#C5A46D] text-xs font-bold">
              02
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#17243D]">Our Approach</h2>
            <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
              Every order starts with reviewing your exact college manual, subject guidelines,
              diagram requirements, and submission date. We confirm pricing transparently before
              starting work and keep communication direct and responsive on WhatsApp.
            </p>
          </article>

          <article className="rounded-2xl bg-[#E9DFF0] border border-[#17243D]/15 shadow-sm p-7">
            <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#17243D] text-[#C5A46D] text-xs font-bold">
              03
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#17243D]">
              Our Commitment
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
              Neatness, legibility, and adherence to your course instructions are central to every
              record book, handwritten sheet, diagram, or typed document we prepare. We aim to reduce
              academic workload stress through dependable organization and honest pricing.
            </p>
          </article>

          <article className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-sm p-7">
            <span className="inline-flex px-2.5 py-1 rounded-lg bg-[#17243D] text-[#C5A46D] text-xs font-bold">
              04
            </span>
            <h2 className="mt-3 font-display text-2xl font-semibold text-[#17243D]">
              Why Students Can Contact Us
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#302B32] leading-relaxed">
              Whether you need a single Intermediate practical record, multiple Engineering or
              Medical lab records, labelled Anatomy or Botany diagrams, urgent typed online
              assignments, or postgraduate dissertation formatting, you can enquire directly with
              zero obligation and receive clear price details on WhatsApp.
            </p>
          </article>
        </div>
      </section>

      {/* Bottom Action Row — Warm Stone (#E7E0D5) with Blush Pink Card */}
      <section className="py-14 bg-[#E7E0D5] border-t border-[#17243D]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F2DCE6] border border-[#17243D]/15 shadow-sm p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#17243D]">
                Have Questions About Your Course or Record Format?
              </h2>
              <p className="mt-1.5 text-sm text-[#302B32]">
                Message {siteConfig.businessName} on WhatsApp ({siteConfig.whatsappRawDisplay}),
                email{' '}
                <a href={siteConfig.emailHref} className="text-[#17243D] font-semibold underline hover:text-[#D94F87]">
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-sm font-semibold hover:bg-[#BE3B72] shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#17243D] hover:text-[#D94F87] transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-[#D94F87]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
