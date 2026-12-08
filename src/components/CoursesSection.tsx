import { Link } from 'react-router-dom';
import {
  Atom,
  Dna,
  Cpu,
  Pill,
  Stethoscope,
  HeartPulse,
  BookOpen,
  GraduationCap,
  ArrowRight,
  MessageCircle,
  Check,
} from 'lucide-react';
import { coursesList, type CourseIconKey } from '../data/coursesData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const iconMap: Record<CourseIconKey, typeof BookOpen> = {
  mpc: Atom,
  bipc: Dna,
  engineering: Cpu,
  pharmacy: Pill,
  mbbs: Stethoscope,
  nursing: HeartPulse,
  degree: BookOpen,
  pg: GraduationCap,
};

interface CoursesSectionProps {
  compactHeader?: boolean;
}

const courseCardTones = [
  'bg-[#F2DCE6]',
  'bg-[#DDE5F1]',
  'bg-[#E9DFF0]',
  'bg-[#E7E0D5]',
];

/**
 * Courses We Support styled on Warm Cream (#F7F0E8) background with alternating
 * Blush Pink, Powder Blue, Soft Lavender, and Warm Stone course cards.
 */
export function CoursesSection({ compactHeader = false }: CoursesSectionProps) {
  return (
    <section
      id="courses-supported"
      aria-labelledby="courses-supported-heading"
      className="py-16 sm:py-20 bg-[#F7F0E8] text-[#302B32]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#D94F87] uppercase tracking-wider">
                  Courses We Support
                </p>
                <h2
                  id="courses-supported-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#17243D] tracking-tight"
                >
                  Dedicated Academic Support Across 8 Core Streams
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#625966] leading-relaxed">
                  Whether you are preparing Intermediate practical records, Engineering lab manuals,
                  Medical charts, or PG dissertations, pick your course below to explore matching
                  services or message us directly.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17243D] text-[#F7F0E8] text-sm font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open dedicated Courses page</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        )}

        <div className={`${compactHeader ? '' : 'mt-10'} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}>
          {coursesList.map((course, idx) => {
            const Icon = iconMap[course.icon];
            const cardTone = courseCardTones[idx % courseCardTones.length];
            const waUrl = buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}, I am a ${course.name} student and would like to enquire about ${course.whatsappTopic}.`,
            );
            return (
              <ScrollReveal key={course.id} delay={Math.min(idx * 0.035, 0.24)}>
                <article
                  className={`h-full rounded-2xl p-6 flex flex-col justify-between border border-[#17243D]/15 shadow-md shadow-[#17243D]/8 transition-all duration-200 hover:shadow-lg hover:border-[#D94F87] hover:-translate-y-0.5 ${cardTone}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[#17243D] text-[#C5A46D] flex items-center justify-center shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#D94F87] text-right">
                        {course.badgeText}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-[#17243D]">
                      {course.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#302B32] leading-relaxed">
                      {course.description}
                    </p>

                    <ul className="mt-4 pt-3.5 border-t border-[#17243D]/15 space-y-1.5 text-xs text-[#302B32]">
                      {course.relevantServices.map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#D94F87] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#17243D]/15 flex flex-col gap-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#D94F87] text-[#FFFFFF] text-xs font-semibold hover:bg-[#BE3B72] transition-colors whitespace-nowrap shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#FFFFFF]" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <Link
                      to={course.exploreTo}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#17243D] text-[#F7F0E8] text-xs font-semibold hover:bg-[#233558] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
