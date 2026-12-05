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

export function CoursesSection({ compactHeader = false }: CoursesSectionProps) {
  return (
    <section
      id="courses-supported"
      aria-labelledby="courses-supported-heading"
      className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compactHeader && (
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold text-[#1d4ed8]">Courses We Support</p>
                <h2
                  id="courses-supported-heading"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071124] tracking-tight"
                >
                  Dedicated Academic Support Across 8 Core Streams
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Whether you are preparing Intermediate practical records, Engineering lab manuals,
                  Medical charts, or PG dissertations, pick your course below to explore matching
                  services or message us directly.
                </p>
              </div>
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8] hover:text-[#071124] whitespace-nowrap shrink-0"
              >
                <span>Open dedicated Courses page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        )}

        <div className={`${compactHeader ? '' : 'mt-10'} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}>
          {coursesList.map((course, idx) => {
            const Icon = iconMap[course.icon];
            const waUrl = buildWhatsAppUrl(
              `Hello ${siteConfig.businessName}, I am a ${course.name} student and would like to enquire about ${course.whatsappTopic}.`,
            );
            return (
              <ScrollReveal key={course.id} delay={Math.min(idx * 0.035, 0.24)}>
                <article className="h-full rounded-2xl bg-[#f8fafc] border border-slate-200 p-6 flex flex-col justify-between hover:border-[#1d4ed8]/45 hover:bg-white hover:shadow-md hover:shadow-slate-900/5 transition-all duration-200">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-11 h-11 rounded-xl bg-[#071124] text-[#f6c445] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 text-right">
                        {course.badgeText}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold text-[#071124]">
                      {course.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {course.description}
                    </p>

                    <ul className="mt-4 pt-3.5 border-t border-slate-200/80 space-y-1.5 text-xs text-slate-700">
                      {course.relevantServices.map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#1d4ed8] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col gap-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#071124] text-[#f6c445] text-xs font-semibold hover:bg-[#132952] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <Link
                      to={course.exploreTo}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-medium hover:border-slate-300 hover:text-[#071124] transition-colors whitespace-nowrap"
                    >
                      <span>Explore Services</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
