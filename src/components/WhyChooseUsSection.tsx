import {
  GraduationCap,
  IndianRupee,
  BookOpenCheck,
  Compass,
  FileText,
  MapPin,
  MessageCircle,
  Layers,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const strengthItems = [
  {
    icon: GraduationCap,
    title: 'Multiple Academic Course Categories',
    description:
      'Dedicated coverage across Intermediate MPC & BiPC, Engineering, Pharmacy, MBBS, Nursing, Degree, and Post-Graduation streams.',
  },
  {
    icon: IndianRupee,
    title: 'Student-Friendly Starting Prices',
    description:
      'Transparent starting rates with handwritten records From ₹400 and assignments From ₹50. Final quote shared upfront on WhatsApp.',
  },
  {
    icon: BookOpenCheck,
    title: 'Handwritten Record Services',
    description:
      'Consistent, legible handwriting from index to last page, plus readymade Intermediate records for TS & AP MPC/BiPC students.',
  },
  {
    icon: Compass,
    title: 'Neatly Prepared Diagrams',
    description:
      'Clean pencil-drawn Anatomy, Botany, Zoology, Physics, Chemistry, and Engineering diagrams with ruler-aligned right-side labelling.',
  },
  {
    icon: FileText,
    title: 'Different Assignment Formats',
    description:
      'Separate divisions for handwritten A4/booklet assignments and typed digital Word/PDF or coding assignments completed in hours.',
  },
  {
    icon: MapPin,
    title: 'Hyderabad-Based Service',
    description:
      'Anchored at Habsiguda, Tarnaka with 100+ writers working across Hyderabad for rapid Rapido dispatch and college pickup/delivery.',
  },
  {
    icon: MessageCircle,
    title: 'Easy WhatsApp Communication',
    description:
      'Direct coordination on WhatsApp (8019612300) to share syllabus photos, check availability, and confirm exact quotes without friction.',
  },
  {
    icon: Layers,
    title: 'Support for Varied Academic Needs',
    description:
      'Beyond records and assignments, request custom quotations for Thesis & Dissertation formatting, Mini/Major Projects, Charts, and Typing.',
  },
];

// Contrast cleanly against the Sage Green (#EAF6F5) section background
const cardColors = [
  'bg-[#EEF4FA] border-[#0B1B34]/15',
  'bg-[#F8F5EE] border-[#0B1B34]/15',
  'bg-[#F1F5F9] border-[#0B1B34]/15',
  'bg-[#F4F7FB] border-[#D4AF37]/40',
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="py-16 sm:py-20 bg-[#EAF6F5] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
              Why Students Choose {siteConfig.businessName}
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
            >
              Built Around Student Deadlines, Neat Presentation &amp; Honest Pricing
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every service is structured for real college evaluation standards—with clear upfront
              quotes and no invented claims.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {strengthItems.map((item, idx) => {
            const Icon = item.icon;
            const cardTint = cardColors[idx % cardColors.length];
            return (
              <ScrollReveal key={item.title} delay={Math.min(idx * 0.03, 0.2)}>
                <article
                  className={`h-full rounded-2xl border p-6 shadow-sm hover:shadow-md transition-all ${cardTint}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-[#475569] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0B1B34]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#0F172A]/85 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
