import { Link } from 'react-router-dom';
import {
  MessageCircle,
  MapPin,
  ArrowRight,
  Users,
  Clock,
  ShieldCheck,
  Truck,
  Target,
  Eye,
  Award,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { AcademicSubpageHeader } from '../components/AcademicSubpageHeader';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { CustomerFeedbackSection } from '../components/CustomerFeedbackSection';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { realPhotoCount } from '../data/galleryData';

const stats = [
  { label: 'Experienced Writers Team', value: '100+', icon: Users, color: 'text-[#1D4ED8]', bg: 'bg-[#EEF4FA] border-[#BFDBFE]' },
  { label: 'Express Single Record', value: '24 Hrs', icon: Clock, color: 'text-[#0D9488]', bg: 'bg-[#EAF6F5] border-[#99F6E4]' },
  { label: 'Hyderabad Service Areas', value: '16+', icon: Truck, color: 'text-[#B45309]', bg: 'bg-[#FBF7F0] border-[#E6D5A9]' },
  { label: 'Real Portfolio Photos', value: `${realPhotoCount}`, icon: Award, color: 'text-[#0B1B34]', bg: 'bg-white border-[#CBD5E1]' },
];

const strengths = [
  '100+ Member Writing Team matched by stream',
  'Hyderabad-Wide Service across Tarnaka, Habsiguda & beyond',
  'Same-Day & 24-Hour Express Delivery Options',
  'Quality-Focused Academic Support & Neat Diagrams',
  'College Pickup & Doorstep Rapido Delivery',
  'Affordable, Reliable & Transparent Starting Rates',
];

export function AboutPage() {
  const waUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.businessName}! I visited your About page and would like to enquire about your academic services.`,
  );

  return (
    <>
      <SeoHead
        title="About Record Writing 4YLL – Story, Mission, Team & Quality Commitment"
        description="Learn about Record Writing 4YLL in Tarnaka, Habsiguda, Hyderabad: our 100+ member writing team, same-day & 24-hr delivery, college pickup & delivery, quality commitment, and authentic student testimonials."
        keywords="About Record Writing 4YLL, Habsiguda Record Writing, Tarnaka Record Writing, 100+ Writers Team Hyderabad, Student Academic Assistance Telangana"
      />

      <div id="about-overview">
        <AcademicSubpageHeader
          eyebrow={`Tarnaka · Habsiguda · ${siteConfig.tagline}`}
          breadcrumbLabel="About"
          title={
            <>
              About{' '}
              <span className="italic font-semibold text-[#D4AF37]">
                {siteConfig.businessName}
              </span>
            </>
          }
          description="An established academic record writing and documentation studio helping Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree, Postgraduate, and International students submit spotless work on time."
          actions={
            <>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-bold shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Message Our Team</span>
              </a>
              <Link
                to="/our-work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-xs sm:text-sm font-bold transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                <span>See Our Real Work</span>
              </Link>
            </>
          }
          aside={
            <Tilt3DCard
              maxTilt={6}
              className="rounded-2xl bg-white text-[#0F172A] border-2 border-[#D4AF37] shadow-2xl p-7 text-center max-w-xs mx-auto lg:ml-auto lg:mr-0"
            >
              <img
                src={siteConfig.logoPath}
                alt="Record Writing 4YLL official logo"
                className="w-24 h-24 mx-auto rounded-full object-cover border-2 border-[#D4AF37] bg-white shadow-sm"
              />
              <h2 className="mt-4 font-display text-xl font-bold text-[#0B1B34]">
                {siteConfig.businessName}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#0D9488]">{siteConfig.tagline}</p>
              <p className="mt-3 inline-flex items-start justify-center gap-1.5 text-xs text-[#475569]">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </p>
            </Tilt3DCard>
          }
        />
      </div>

      {/* Animated Stats Strip */}
      <section className="py-12 bg-[#F4F7FB] border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <ScrollReveal key={s.label} delay={idx * 0.05}>
                <Tilt3DCard maxTilt={5} className={`rounded-2xl border p-6 shadow-sm ${s.bg}`}>
                  <Icon className={`w-6 h-6 ${s.color} mb-3`} aria-hidden="true" />
                  <p className="font-display text-3xl font-bold text-[#0B1B34] tabular-nums">
                    {s.value}
                  </p>
                  <p className="text-xs font-semibold text-[#475569] mt-1">{s.label}</p>
                </Tilt3DCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="scroll-mt-24 py-16 bg-white border-b border-[#CBD5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              Our Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]">
              Built to Help Students Meet Deadlines Without Stress
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Started in <strong className="text-[#0B1B34]">Tarnaka, Habsiguda, Hyderabad</strong>,
              Record Writing 4YLL grew out of a simple observation: college students juggling labs,
              internal exams, projects, and part-time commitments needed trustworthy, neat,
              syllabus-accurate assistance for handwritten practical records and academic files.
            </p>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Today, with a dedicated 100+ member writing team and streamlined WhatsApp coordination,
              we serve Intermediate, Degree, Engineering, Pharmacy, MBBS, Nursing, Postgraduate, and
              International students with both handwritten work and digital formatting services.
            </p>
          </div>

          <div
            id="mission-vision"
            className="scroll-mt-24 lg:col-span-5 grid grid-cols-1 gap-4"
          >
            <div className="rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-6">
              <div className="flex items-center gap-2 text-[#1D4ED8] mb-2">
                <Target className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#0B1B34]">Our Mission</h3>
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                To deliver consistently neat, accurate, and syllabus-aligned academic record writing
                and documentation support with upfront starting rates and punctual deadlines.
              </p>
            </div>
            <div className="rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-6">
              <div className="flex items-center gap-2 text-[#0D9488] mb-2">
                <Eye className="w-5 h-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#0B1B34]">Our Vision</h3>
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                To remain Hyderabad’s most dependable student academic studio while expanding crisp,
                time-zone friendly digital documentation support globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us, Team & Quality Commitment */}
      <section className="py-16 bg-[#FBF7F0] border-b border-[#E6D5A9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <article id="why-choose-us" className="scroll-mt-24 rounded-2xl bg-white border border-[#CBD5E1] p-7 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] mb-2">
              Why Choose Us?
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0B1B34]">Core Strengths</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
              {strengths.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article id="our-team" className="scroll-mt-24 rounded-2xl bg-[#EEF4FA] border border-[#BFDBFE] p-7 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#0B1B34] text-[#2DD4BF] flex items-center justify-center mb-4">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1B34]">Our Team</h2>
            <p className="mt-3 text-sm text-[#334155] leading-relaxed">
              Our 100+ member writing and formatting team includes specialists comfortable with
              Engineering schematics, BiPC &amp; MBBS pencil diagrams, Pharmacy manuals, clean
              handwriting assignments, MS Word/PDF formatting, PowerPoint design, and SPSS table
              preparation.
            </p>
          </article>

          <article id="quality-commitment" className="scroll-mt-24 rounded-2xl bg-[#EAF6F5] border border-[#99F6E4] p-7 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0B1B34]">
              Our Quality Commitment
            </h2>
            <p className="mt-3 text-sm text-[#334155] leading-relaxed">
              Every completed practical record, assignment, diagram, and digital document undergoes
              a visual check for margins, page numbering, label clarity, index completeness, and
              strict confidentiality before dispatch.
            </p>
          </article>
        </div>
      </section>

      {/* Our Work Process */}
      <div id="our-work-process" className="scroll-mt-24">
        <HowItWorksSection />
      </div>

      {/* Student Testimonials */}
      <div id="student-testimonials" className="scroll-mt-24">
        <CustomerFeedbackSection />
      </div>

      {/* Bottom CTA */}
      <section className="py-12 bg-[#0B1B34] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Ready to Simplify Your Academic Submissions?
            </h2>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Reach us on WhatsApp ({siteConfig.displayPhone}) or explore our 8 dedicated sections.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#0B1B34] hover:bg-[#EAF6F5] text-xs font-bold"
            >
              <span>View Starting Rates</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
