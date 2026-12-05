import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, MessageCircle, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const COURSES = [
  'Intermediate',
  'Engineering',
  'Pharmacy',
  'MBBS',
  'Nursing',
  'Degree',
  'PG',
] as const;

const SERVICES = ['Record Writing', 'Assignment', 'Diagrams', 'Thesis', 'Project'] as const;

type FinderCourse = (typeof COURSES)[number];
type FinderService = (typeof SERVICES)[number];

const courseSubjectSuggestions: Record<FinderCourse, string[]> = {
  Intermediate: ['Physics', 'Chemistry', 'Botany', 'Zoology', 'Mathematics'],
  Engineering: ['CSE / Python / Java', 'ECE Circuits', 'EEE Lab', 'Mechanical', 'Civil'],
  Pharmacy: ['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Chemistry', 'Pharmacognosy'],
  MBBS: ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology'],
  Nursing: ['Nursing Care Plan', 'Medical-Surgical', 'Community Health', 'Anatomy'],
  Degree: ['B.Sc Physics / Chemistry', 'BCA / Computer Science', 'B.Com / Finance', 'BBA / Management'],
  PG: ['M.Sc Lab / Research', 'MBA Case Study', 'M.Pharm / Pharm.D', 'M.Tech / Dissertation'],
};

interface MatchedRecommendation {
  title: string;
  division: string;
  pricingGuidance: string;
  turnaround: string;
  deliverables: string[];
  linkTo: string;
  linkLabel: string;
}

function getRecommendations(course: FinderCourse, service: FinderService): MatchedRecommendation[] {
  if (service === 'Record Writing') {
    const list: MatchedRecommendation[] = [
      {
        title: `${course} Practical & Lab Record Writing`,
        division: 'Handwritten Record Writing Division',
        pricingGuidance: 'Starts at ₹400 per record · Final quote confirmed on WhatsApp',
        turnaround: 'Same-day / 24-hour delivery available for one 100-page record',
        deliverables: [
          'Neat, uniform handwriting from Index to Final Result',
          'Ruled page theory + left-page pencil diagrams, tables & graphs',
          'Rapido delivery across Hyderabad by our 100-member team',
        ],
        linkTo: '/services#record-writing',
        linkLabel: 'View Record Writing Details',
      },
    ];

    if (course === 'Intermediate') {
      list.push({
        title: 'Readymade Intermediate MPC & BiPC Practical Records',
        division: 'Ready-to-Book Intermediate Sets',
        pricingGuidance: 'Confirm current slot & pricing directly on WhatsApp',
        turnaround: 'Fast Hyderabad dispatch via Rapido or college pickup',
        deliverables: [
          'Available for TS & AP Inter 1st & 2nd Year (Physics, Chemistry, Botany, Zoology)',
          'Syllabus-aligned experiments with crisp labelled diagrams',
          'Checked page-by-page before handover',
        ],
        linkTo: '/#readymade-inter-records',
        linkLabel: 'See Readymade Inter Records',
      });
    } else {
      list.push({
        title: `${course} Lab Observation Book & Diagram Support`,
        division: 'Practical Lab Documentation',
        pricingGuidance: 'Quoted upfront based on pages & diagrams',
        turnaround: 'Scheduled to match your college internal date',
        deliverables: [
          'Observation notebooks aligned with your own lab readings',
          'Clean tabular calculations & labelled illustrations',
          'Two-pass quality review before dispatch',
        ],
        linkTo: '/services#diagrams-drawings',
        linkLabel: 'Explore Diagrams & Observations',
      });
    }
    return list;
  }

  if (service === 'Assignment') {
    return [
      {
        title: `${course} Handwritten Assignments`,
        division: 'Handwritten Assignment Division',
        pricingGuidance: 'Starts at ₹50 per assignment · Final quote confirmed on WhatsApp',
        turnaround: 'Completed within hours for urgent submissions',
        deliverables: [
          'Clean A4 ruled/unruled sheets or college assignment booklets',
          'Structured long-answer and short-answer formatting',
          'Convenient Hyderabad Rapido delivery or collection',
        ],
        linkTo: '/services#handwritten-assignments',
        linkLabel: 'Explore Handwritten Assignments',
      },
      {
        title: `${course} Online Assignment Assistance (Typed Word / PDF)`,
        division: 'Separate Online Assignment Division',
        pricingGuidance: 'Starts at ₹50 per assignment · Final quote confirmed on WhatsApp',
        turnaround: 'Digital delivery in hours via WhatsApp or email',
        deliverables: [
          'Typed Word (.docx) and print/LMS-ready PDF submissions',
          'Covers Management, Finance, Nursing, Law, Programming, SPSS & more',
          'Clean cover pages, headings, and referencing alignment',
        ],
        linkTo: '/online-assignments',
        linkLabel: 'Explore Online Assistance',
      },
    ];
  }

  if (service === 'Diagrams') {
    return [
      {
        title: `${course} Labelled Academic Diagrams & Drawings`,
        division: 'Diagrams & Illustrations Division',
        pricingGuidance: 'Custom quotation confirmed upfront on WhatsApp',
        turnaround: 'Confirmed with your diagram count & deadline',
        deliverables: [
          'Sharp HB/2B pencil drawings for Anatomy, Botany, Zoology, Physics & Engineering',
          'Ruler-straight right-side pointer lines & crisp labelling',
          'Drawn directly in your record book or on separate sheets/charts',
        ],
        linkTo: '/services#diagrams-drawings',
        linkLabel: 'View Diagrams & Drawings',
      },
    ];
  }

  if (service === 'Thesis') {
    return [
      {
        title: `${course} Thesis & Dissertation Formatting & Documentation`,
        division: 'Dedicated Thesis & Dissertation Division',
        pricingGuidance: 'Custom quotation based on chapters & university guidelines',
        turnaround: 'Milestone schedule confirmed before starting',
        deliverables: [
          'Chapter structuring, Roman/Arabic front matter, TOC & lists of figures',
          'Statistical/SPSS tables & data analysis layout presentation',
          'APA, MLA, IEEE, Harvard, Chicago & Vancouver referencing alignment',
        ],
        linkTo: '/thesis-dissertation',
        linkLabel: 'Open Thesis & Dissertation Page',
      },
    ];
  }

  return [
    {
      title: `${course} Academic Project Documentation & Reports`,
      division: 'Academic Projects & Charts Division',
      pricingGuidance: 'Custom quotation based on project scope & pages',
      turnaround: 'Confirmed upfront to match your review deadline',
      deliverables: [
        'Mini and major project reports formatted to college specifications',
        'Abstract, methodology, diagrams, results & clean binding layout',
        'Presentation slide structure, charts & models where needed',
      ],
      linkTo: '/services#academic-projects',
      linkLabel: 'Explore Academic Projects',
    },
  ];
}

export function SmartServiceFinder() {
  const [course, setCourse] = useState<FinderCourse>('Intermediate');
  const [service, setService] = useState<FinderService>('Record Writing');
  const [subject, setSubject] = useState('');
  const [quantity, setQuantity] = useState('1');

  const suggestions = courseSubjectSuggestions[course];
  const recommendations = useMemo(() => getRecommendations(course, service), [course, service]);

  const enquiryMessage = useMemo(() => {
    const lines = [
      `Hello ${siteConfig.businessName},`,
      'I used the Smart Service Finder on your website:',
      '',
      `*Course:* ${course}`,
      `*Service Needed:* ${service}`,
      subject.trim() ? `*Subject:* ${subject.trim()}` : null,
      `*Quantity:* ${quantity || '1'}`,
      '',
      'Please share availability and a clear quotation on WhatsApp.',
    ].filter(Boolean) as string[];
    return lines.join('\n');
  }, [course, service, subject, quantity]);

  return (
    <section
      id="service-finder"
      aria-labelledby="service-finder-heading"
      className="py-16 sm:py-20 bg-[#f8fafc] text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1d4ed8]">Smart Service Finder</p>
            <h2
              id="service-finder-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#071124] tracking-tight"
            >
              Find the Exact Academic Service for Your Course
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Select your course, service type, subject, and quantity below to see matching{' '}
              {siteConfig.businessName} divisions and send your exact requirement directly on
              WhatsApp.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.06}>
          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Interactive Selector Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
              {/* 1. Course Selector */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  1. Select Your Course
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2" role="group" aria-label="Course">
                  {COURSES.map((item) => {
                    const active = course === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setCourse(item);
                          setSubject('');
                        }}
                        className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap truncate border ${
                          active
                            ? 'bg-[#071124] text-[#f6c445] border-[#071124]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Service Selector */}
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  2. Select Service Type
                </span>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Service">
                  {SERVICES.map((item) => {
                    const active = service === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setService(item)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap border ${
                          active
                            ? 'bg-[#1d4ed8] text-white border-[#1d4ed8]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Subject & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="finder-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    3. Subject
                  </label>
                  <input
                    id="finder-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={`e.g., ${suggestions[0]}`}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1d4ed8] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="finder-qty"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    4. Quantity
                  </label>
                  <input
                    id="finder-qty"
                    type="number"
                    min={1}
                    max={100}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:border-[#1d4ed8] focus:bg-white tabular-nums"
                  />
                </div>
              </div>

              {/* Quick Subject Picks */}
              <div>
                <p className="text-[11px] font-medium text-slate-500 mb-1.5">
                  Common {course} subjects (click to fill):
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setSubject(sug)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors border ${
                        subject === sug
                          ? 'bg-amber-100 border-amber-400 text-[#071124]'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Matched Services Output */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#071124]">
                  <Compass className="w-4 h-4 text-[#1d4ed8]" aria-hidden="true" />
                  <span>
                    Matched Services for {course} · {service}
                    {subject.trim() ? ` · ${subject.trim()}` : ''} (Qty: {quantity || '1'})
                  </span>
                </span>
                <span className="text-slate-500">Confirmed quote shared on WhatsApp</span>
              </div>

              {recommendations.map((rec) => (
                <article
                  key={rec.title}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:border-[#1d4ed8]/40 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#1d4ed8]">{rec.division}</p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#071124]">
                        {rec.title}
                      </h3>
                    </div>
                    <Layers className="w-5 h-5 text-amber-500 shrink-0" aria-hidden="true" />
                  </div>

                  <p className="mt-2.5 text-xs sm:text-sm font-medium text-slate-800">
                    {rec.pricingGuidance}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700 font-medium">{rec.turnaround}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {rec.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `${enquiryMessage}\n*Selected Option:* ${rec.title}`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#16a34a] text-white text-xs sm:text-sm font-semibold hover:bg-[#15803d] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                    <Link
                      to={rec.linkTo}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 text-[#071124] text-xs sm:text-sm font-medium hover:bg-slate-200 transition-colors whitespace-nowrap"
                    >
                      <span>{rec.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
