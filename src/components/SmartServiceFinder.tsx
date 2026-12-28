import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Layers,
  CalendarClock,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const ACADEMIC_LEVELS = [
  'Intermediate (11th / 12th)',
  'Diploma / Polytechnic',
  'Undergraduate (Degree / B.Tech)',
  'Medical / Pharmacy / Nursing',
  'Postgraduate / PhD',
] as const;

type AcademicLevel = (typeof ACADEMIC_LEVELS)[number];

const COURSES_BY_LEVEL: Record<AcademicLevel, string[]> = {
  'Intermediate (11th / 12th)': [
    'Intermediate MPC',
    'Intermediate BiPC',
    'Intermediate CEC / MEC',
  ],
  'Diploma / Polytechnic': [
    'Diploma Engineering (ECE / EEE / CSE / Mech / Civil)',
    'D.Pharm / Paramedical Diploma',
  ],
  'Undergraduate (Degree / B.Tech)': [
    'Engineering (B.Tech / BE)',
    'B.Sc / BCA',
    'B.Com / BBA / BA',
    'LLB / Psychology',
  ],
  'Medical / Pharmacy / Nursing': [
    'MBBS / Medical',
    'Pharmacy (B.Pharm / Pharm.D)',
    'Nursing (B.Sc Nursing / GNM)',
  ],
  'Postgraduate / PhD': [
    'M.Sc / M.Tech / MCA',
    'MBA / M.Com',
    'M.Pharm / MD / MS / MDS',
    'PhD / Research Scholar',
  ],
};

const YEAR_SEMESTERS_BY_LEVEL: Record<AcademicLevel, string[]> = {
  'Intermediate (11th / 12th)': ['1st Year (Junior Inter)', '2nd Year (Senior Inter)'],
  'Diploma / Polytechnic': ['1st Year', '2nd Year', '3rd Year / Final Sem'],
  'Undergraduate (Degree / B.Tech)': [
    '1st Year (Sem 1–2)',
    '2nd Year (Sem 3–4)',
    '3rd Year (Sem 5–6)',
    '4th / Final Year (Sem 7–8)',
  ],
  'Medical / Pharmacy / Nursing': [
    '1st Year (Pre-Clinical)',
    '2nd Year',
    '3rd Year',
    'Final Year / Internship',
  ],
  'Postgraduate / PhD': ['1st Year (Sem 1–2)', '2nd Year (Sem 3–4)', 'Thesis / Dissertation Stage'],
};

const REQUIRED_SERVICES = [
  'Record Writing',
  'Handwritten Assignment',
  'Online Assignment',
  'Diagrams & Drawings',
  'Major / Minor Project',
  'Thesis & Dissertation',
] as const;

type FinderService = (typeof REQUIRED_SERVICES)[number];

const DEADLINES = [
  'Urgent (Within 24 Hours)',
  'In 2–3 Days',
  'Within This Week',
  'Flexible / Custom Date',
] as const;

type FinderDeadline = (typeof DEADLINES)[number];

function getSubjectSuggestions(course: string): string[] {
  if (course.includes('BiPC')) return ['Botany', 'Zoology', 'Physics', 'Chemistry'];
  if (course.includes('MPC')) return ['Physics', 'Chemistry', 'Mathematics'];
  if (course.includes('Engineering'))
    return ['CSE / Python / Java', 'ECE Circuits', 'EEE Lab', 'Mechanical', 'Civil'];
  if (course.includes('Pharm'))
    return ['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Chemistry', 'Pharmacognosy'];
  if (course.includes('MBBS')) return ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology'];
  if (course.includes('Nursing'))
    return ['Nursing Care Plan', 'Medical-Surgical', 'Community Health', 'Anatomy'];
  if (course.includes('MBA') || course.includes('BBA') || course.includes('Com'))
    return ['Financial Accounting', 'HRM / Marketing', 'Business Economics', 'Statistics / SPSS'];
  return ['Physics / Chemistry', 'Computer Science', 'Research Methodology', 'Custom Subject'];
}

interface MatchedRecommendation {
  title: string;
  division: string;
  pricingGuidance: string;
  turnaround: string;
  deliverables: string[];
  linkTo: string;
  linkLabel: string;
}

function getRecommendations(
  level: AcademicLevel,
  course: string,
  service: FinderService,
): MatchedRecommendation[] {
  if (service === 'Record Writing') {
    const list: MatchedRecommendation[] = [
      {
        title: `${course} Practical & Lab Record Writing`,
        division: 'Handwritten Record Writing Division',
        pricingGuidance: 'Starting from ₹400 per record · Final quote confirmed on WhatsApp',
        turnaround: 'Same-day / 24-hour delivery available for one 100-page record',
        deliverables: [
          'Neat, uniform handwriting from Index to Final Result',
          'Ruled page theory paired with left-page pencil diagrams, tables & graphs',
          'Rapido delivery across Hyderabad by our 100+ member team',
        ],
        linkTo: '/services#record-writing',
        linkLabel: 'View Record Writing Services',
      },
    ];

    if (level === 'Intermediate (11th / 12th)') {
      list.push({
        title: 'Readymade Intermediate MPC & BiPC Practical Records',
        division: 'Ready-to-Book Intermediate Sets',
        pricingGuidance: 'Confirm current slot & pricing directly on WhatsApp',
        turnaround: 'Fast Hyderabad dispatch via Rapido or college pickup',
        deliverables: [
          'TS & AP Inter 1st & 2nd Year (Physics, Chemistry, Botany, Zoology)',
          'Board syllabus-aligned experiments with crisp labelled pencil diagrams',
          'Verified page-by-page before handover',
        ],
        linkTo: '/#readymade-inter-records',
        linkLabel: 'See Readymade Inter Records',
      });
    } else {
      list.push({
        title: `${course} Observation Books & Diagram Drawings`,
        division: 'Practical Lab Documentation',
        pricingGuidance: 'Custom quotation confirmed upfront based on scope',
        turnaround: 'Scheduled around your college internal exam date',
        deliverables: [
          'Observation notebooks aligned with your own lab readings',
          'Clean tabular calculations & labelled pencil illustrations',
          'Two-pass quality review before Rapido dispatch',
        ],
        linkTo: '/services#diagrams-drawings',
        linkLabel: 'Explore Diagrams & Observations',
      });
    }
    return list;
  }

  if (service === 'Handwritten Assignment') {
    return [
      {
        title: `${course} Handwritten Assignments`,
        division: 'Physical Handwritten Assignment Division',
        pricingGuidance: 'Starting from ₹50 per assignment · Final quote confirmed on WhatsApp',
        turnaround: 'Fast turnaround completed within hours',
        deliverables: [
          'Clean A4 ruled/unruled sheets or college assignment booklets',
          'Structured long-answer and short-answer margin formatting',
          'Convenient Hyderabad Rapido delivery or pickup',
        ],
        linkTo: '/services#handwritten-assignments',
        linkLabel: 'Explore Handwritten Assignments',
      },
    ];
  }

  if (service === 'Online Assignment') {
    return [
      {
        title: `${course} Online Assignment Assistance (Typed Word / PDF)`,
        division: 'Separate Online Assignment Division',
        pricingGuidance: 'Starting from ₹50 per assignment · Final quote confirmed on WhatsApp',
        turnaround: 'Digital files delivered in hours via WhatsApp or email',
        deliverables: [
          'Typed Word (.docx) and LMS-ready PDF formatting',
          'Covers Management, Finance, Nursing, Law, Programming, SPSS & more',
          'Clean cover pages, structured headings, and referencing alignment',
        ],
        linkTo: '/online-assignments',
        linkLabel: 'Open Online Assignment Assistance',
      },
    ];
  }

  if (service === 'Diagrams & Drawings') {
    return [
      {
        title: `${course} Hand-Drawn Labelled Academic Diagrams`,
        division: 'Diagrams & Illustrations Division',
        pricingGuidance: 'Custom quotation confirmed upfront on WhatsApp',
        turnaround: 'Confirmed based on diagram count & deadline',
        deliverables: [
          'Sharp HB/2B pencil drawings for Anatomy, Botany, Zoology, Physics & Engineering',
          'Ruler-straight right-side pointer lines & crisp anatomical labelling',
          'Drawn directly in your record book or on bordered practical sheets',
        ],
        linkTo: '/services#diagrams-drawings',
        linkLabel: 'View Diagrams & Drawings',
      },
    ];
  }

  if (service === 'Major / Minor Project') {
    return [
      {
        title: `${course} Major Project Academic Support`,
        division: 'Major Project Guidance & Documentation',
        pricingGuidance: 'Custom quotation based on project scope & guidelines',
        turnaround: 'Milestone schedule agreed upfront on WhatsApp',
        deliverables: [
          'Complete research guidance, thesis documentation & project report formatting',
          'Research paper formatting, PPT designing & referencing support (APA/IEEE)',
          'Academic guidance, editing & documentation support—not ghostwritten submissions',
        ],
        linkTo: '/services#major-minor-projects',
        linkLabel: 'View Major Project Support',
      },
      {
        title: `${course} Minor Project Academic Support`,
        division: 'Minor Project Guidance & Documentation',
        pricingGuidance: 'Custom quotation based on page count & slides',
        turnaround: 'Quick turnaround aligned with your review date',
        deliverables: [
          'Project topic guidance, research documentation & report formatting',
          'Clean PPT designing, research paper formatting & presentation preparation',
          'Structured editing & formatting tailored to college templates',
        ],
        linkTo: '/services#major-minor-projects',
        linkLabel: 'View Minor Project Support',
      },
    ];
  }

  return [
    {
      title: `${course} Thesis & Dissertation Documentation Support`,
      division: 'Dedicated Thesis & Dissertation Division',
      pricingGuidance: 'Custom quotation based on chapters & university template',
      turnaround: 'Structured milestones confirmed upfront on WhatsApp',
      deliverables: [
        'Chapter structuring, Roman/Arabic front matter, automated TOC & figure lists',
        'Statistical/SPSS data analysis presentation & literature review formatting',
        'APA, MLA, IEEE, Harvard, Chicago & Vancouver referencing alignment',
      ],
      linkTo: '/thesis-dissertation',
      linkLabel: 'Open Thesis & Dissertation Page',
    },
  ];
}

export function SmartServiceFinder() {
  const [level, setLevel] = useState<AcademicLevel>('Intermediate (11th / 12th)');
  const [course, setCourse] = useState<string>(COURSES_BY_LEVEL['Intermediate (11th / 12th)'][0]);
  const [yearSem, setYearSem] = useState<string>(
    YEAR_SEMESTERS_BY_LEVEL['Intermediate (11th / 12th)'][0],
  );
  const [service, setService] = useState<FinderService>('Record Writing');
  const [deadline, setDeadline] = useState<FinderDeadline>('Urgent (Within 24 Hours)');
  const [subject, setSubject] = useState('');
  const [quantity, setQuantity] = useState('1');

  const availableCourses = COURSES_BY_LEVEL[level];
  const availableYearSems = YEAR_SEMESTERS_BY_LEVEL[level];
  const suggestions = useMemo(() => getSubjectSuggestions(course), [course]);
  const recommendations = useMemo(
    () => getRecommendations(level, course, service),
    [level, course, service],
  );

  const handleLevelChange = (nextLevel: AcademicLevel) => {
    setLevel(nextLevel);
    setCourse(COURSES_BY_LEVEL[nextLevel][0]);
    setYearSem(YEAR_SEMESTERS_BY_LEVEL[nextLevel][0]);
    setSubject('');
  };

  const enquiryMessage = useMemo(() => {
    const lines = [
      `Hello ${siteConfig.businessName},`,
      'I used the Smart Service Finder on your website:',
      '',
      `*Academic Level:* ${level}`,
      `*Course:* ${course}`,
      `*Year / Semester:* ${yearSem}`,
      `*Required Service:* ${service}`,
      `*Deadline:* ${deadline}`,
      subject.trim() ? `*Subject:* ${subject.trim()}` : null,
      `*Quantity:* ${quantity || '1'}`,
      '',
      'Please share availability and a clear quotation on WhatsApp.',
    ].filter(Boolean) as string[];
    return lines.join('\n');
  }, [level, course, yearSem, service, deadline, subject, quantity]);

  return (
    <section
      id="service-finder"
      aria-labelledby="service-finder-heading"
      className="py-16 sm:py-20 bg-[#F4F7FB] text-[#0F172A] border-b border-[#0B1B34]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D9488]">
              Smart Service Finder
            </p>
            <h2
              id="service-finder-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B1B34]"
            >
              Find the Exact Academic Service for Your Course &amp; Deadline
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Choose your academic level, course, year or semester, required service, and deadline
              to see tailored recommendations and send a pre-filled WhatsApp enquiry instantly.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Interactive Selector Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#EEF4FA] border border-[#0B1B34]/15 shadow-sm p-5 sm:p-7 space-y-5">
              <div>
                <label
                  htmlFor="finder-level"
                  className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5"
                >
                  1. Academic Level
                </label>
                <select
                  id="finder-level"
                  value={level}
                  onChange={(e) => handleLevelChange(e.target.value as AcademicLevel)}
                  className="w-full h-11 px-3 rounded-xl bg-white border border-[#0B1B34]/15 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#D4AF37]"
                >
                  {ACADEMIC_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="finder-course"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5"
                  >
                    2. Course
                  </label>
                  <select
                    id="finder-course"
                    value={course}
                    onChange={(e) => {
                      setCourse(e.target.value);
                      setSubject('');
                    }}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-[#0B1B34]/15 text-sm text-[#0F172A] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {availableCourses.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="finder-year"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5"
                  >
                    3. Year / Semester
                  </label>
                  <select
                    id="finder-year"
                    value={yearSem}
                    onChange={(e) => setYearSem(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-[#0B1B34]/15 text-sm text-[#0F172A] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {availableYearSems.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-2">
                  4. Required Service
                </span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Required Service">
                  {REQUIRED_SERVICES.map((item) => {
                    const active = service === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setService(item)}
                        className={`px-3 py-2.5 min-h-[40px] rounded-xl text-xs font-semibold transition-colors text-left border cursor-pointer ${
                          active
                            ? 'bg-[#0B1B34] text-white border-[#0B1B34] shadow-sm'
                            : 'bg-white text-[#0F172A] border-[#0B1B34]/12 hover:border-[#D4AF37]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-2">
                  5. Submission Deadline
                </span>
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Deadline">
                  {DEADLINES.map((dl) => {
                    const active = deadline === dl;
                    return (
                      <button
                        key={dl}
                        type="button"
                        onClick={() => setDeadline(dl)}
                        className={`px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition-colors border text-left cursor-pointer ${
                          active
                            ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-sm'
                            : 'bg-white text-[#0F172A] border-[#0B1B34]/12 hover:border-[#D4AF37]'
                        }`}
                      >
                        {dl}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="finder-subject"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5"
                  >
                    Subject <span className="font-normal text-[#475569]">(optional)</span>
                  </label>
                  <input
                    id="finder-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={`e.g., ${suggestions[0]}`}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-[#0B1B34]/15 text-sm text-[#0F172A] placeholder:text-[#475569]/70 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="finder-qty"
                    className="block text-xs font-bold uppercase tracking-[0.06em] text-[#0B1B34] mb-1.5"
                  >
                    Qty
                  </label>
                  <input
                    id="finder-qty"
                    type="number"
                    min={1}
                    max={100}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl bg-white border border-[#0B1B34]/15 text-sm font-semibold text-[#0F172A] focus:outline-none focus:border-[#D4AF37] tabular-nums"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#475569] mb-1.5">Quick subject fill:</p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setSubject(sug)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border cursor-pointer ${
                        subject === sug
                          ? 'bg-[#0B1B34] border-[#0B1B34] text-white'
                          : 'bg-white border-[#0B1B34]/15 text-[#0F172A] hover:border-[#D4AF37]'
                      }`}
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Matched Services Output */}
            <div className="lg:col-span-7 space-y-5">
              <div className="rounded-xl bg-[#0B1B34] text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-medium shadow-sm">
                <span className="inline-flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                  <span>
                    {course} · {yearSem} · {service}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#EAF6F5]">
                  <CalendarClock className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{deadline}</span>
                </span>
              </div>

              {recommendations.map((rec, i) => (
                <article
                  key={rec.title}
                  className={`rounded-2xl border shadow-sm hover:shadow-md transition-shadow p-6 sm:p-7 ${
                    i % 2 === 0
                      ? 'bg-[#EAF6F5] border-[#0D9488]/20'
                      : 'bg-[#F1F5F9] border-[#0B1B34]/12'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0D9488]">
                        {rec.division}
                      </p>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#0B1B34]">
                        {rec.title}
                      </h3>
                    </div>
                    <span className="w-10 h-10 rounded-xl bg-[#0B1B34] text-[#D4AF37] flex items-center justify-center shrink-0">
                      <Layers className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-bold text-[#0B1B34]">{rec.pricingGuidance}</p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">{rec.turnaround}</p>

                  <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                    {rec.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-[#0B1B34]/10 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `${enquiryMessage}\n*Recommended Option:* ${rec.title}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <Link
                      to={rec.linkTo}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white border border-[#0B1B34]/15 hover:border-[#D4AF37] text-[#0B1B34] text-xs font-semibold transition-colors"
                    >
                      <span>{rec.linkLabel}</span>
                      <ArrowRight className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
