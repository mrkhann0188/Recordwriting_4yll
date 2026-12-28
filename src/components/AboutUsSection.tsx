import { Link } from 'react-router-dom';
import {
  Users,
  Clock,
  ShieldCheck,
  Award,
  Truck,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { Tilt3DCard } from './Tilt3DCard';

const pillars = [
  {
    icon: Users,
    title: '100+ Experienced Writers',
    desc: 'Stream-matched writers for BiPC, MPC, Engineering, Pharmacy, MBBS, Nursing, Degree, MBA, and PG records.',
    bg: 'bg-[#EEF4FA] border-[#BFDBFE]',
    iconColor: 'text-[#1D4ED8]',
  },
  {
    icon: Clock,
    title: 'Fast 24-Hour Delivery',
    desc: 'One 100-page practical record completed within 24 hours, with urgent assignments delivered within hours.',
    bg: 'bg-[#EAF6F5] border-[#99F6E4]',
    iconColor: 'text-[#0D9488]',
  },
  {
    icon: Truck,
    title: 'Hyderabad Doorstep Pickup',
    desc: 'Fast local delivery via Rapido across Tarnaka, Habsiguda, Uppal, Secunderabad, Madhapur, and all areas.',
    bg: 'bg-[#F8F5EE] border-[#E6D5A9]',
    iconColor: 'text-[#B45309]',
  },
  {
    icon: ShieldCheck,
    title: 'Confidential & Neat Quality',
    desc: 'Every page, diagram, margin, and label is reviewed for legibility, accuracy, and privacy before handover.',
    bg: 'bg-white border-[#CBD5E1]',
    iconColor: 'text-[#0B1B34]',
  },
];

export function AboutUsSection() {
  return (
    <section
      id="about-us"
      className="py-16 sm:py-20 bg-white border-b border-[#CBD5E1]/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Narrative */}
          <ScrollReveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D9488]">
              About Record Writing 4YLL
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B1B34] leading-tight">
              Your Academic Work, Our Commitment to Quality.
            </h2>
            <p className="text-[#475569] text-base leading-relaxed">
              Based in <strong className="text-[#0B1B34]">VST Colony, Tarnaka, Habsiguda, Hyderabad</strong>,
              Record Writing 4YLL helps Intermediate, Degree, Engineering, Pharmacy, Medical, and
              Postgraduate students submit spotless academic work without last-minute stress.
            </p>
            <p className="text-[#475569] text-base leading-relaxed">
              We handle handwritten practical records, lab manuals, assignments, labeled diagrams,
              Major &amp; Minor project reports, PPT presentations, typing &amp; PDF-to-Word
              documentation, thesis formatting, and creative academic charts.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-[#0F172A]">
              {[
                'Consistent neat handwriting',
                'Exact syllabus & margin adherence',
                'Labeled pencil & ink diagrams',
                'Transparent starting pricing',
                'Manual final quality inspection',
                'Friendly WhatsApp coordination',
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1B34] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors shadow-md"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#2DD4BF]" aria-hidden="true" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#CBD5E1] bg-[#F4F7FB] text-[#0B1B34] text-sm font-semibold hover:border-[#0D9488] hover:text-[#0D9488] transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>View Sample Work</span>
              </Link>
            </div>
          </ScrollReveal>

          {/* Right CSS-3D Layered Highlights Stack */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={idx * 0.06} className="h-full">
                    <Tilt3DCard
                      maxTilt={6}
                      className={`rounded-2xl border p-6 shadow-sm hover:shadow-lg transition-shadow ${item.bg}`}
                    >
                      <div className="w-11 h-11 rounded-xl bg-white border border-[#CBD5E1]/70 shadow-sm flex items-center justify-center mb-4">
                        <Icon className={`w-5 h-5 ${item.iconColor}`} aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B1B34]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed mt-2">
                        {item.desc}
                      </p>
                    </Tilt3DCard>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Trust Strip Banner */}
            <ScrollReveal delay={0.2}>
              <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#0B1B34] via-[#112647] to-[#0F3A4A] p-5 border border-[#D4AF37]/40 text-white flex flex-wrap items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-[#FDE68A]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold">
                      Trusted by Students Across Hyderabad
                    </p>
                    <p className="text-xs text-[#CBD5E1]">
                      Neat presentation, accurate diagrams &amp; reliable deadlines.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#2DD4BF] whitespace-nowrap">
                  4YLL Quality Seal
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
