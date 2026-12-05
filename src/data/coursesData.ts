/**
 * Centralized Courses Data for Record Writing 4YLL.
 * Edit course descriptions, included services, or WhatsApp prompts here.
 */

export type CourseIconKey =
  | 'mpc'
  | 'bipc'
  | 'engineering'
  | 'pharmacy'
  | 'mbbs'
  | 'nursing'
  | 'degree'
  | 'pg';

export interface CourseItem {
  id: string;
  name: string;
  shortName: string;
  icon: CourseIconKey;
  badgeText: string;
  description: string;
  relevantServices: string[];
  exploreTo: string;
  whatsappTopic: string;
}

export const coursesList: CourseItem[] = [
  {
    id: 'intermediate-mpc',
    name: 'Intermediate MPC',
    shortName: 'Inter MPC',
    icon: 'mpc',
    badgeText: 'TS & AP 1st & 2nd Year',
    description:
      'Complete Physics and Chemistry practical record books, readymade Inter records, observation notebooks, circuit diagrams, and Mathematics assignments.',
    relevantServices: [
      'Physics & Chemistry Practical Records',
      'Readymade Inter MPC Records',
      'Graphs, Ray & Circuit Diagrams',
      'Handwritten MPC Assignments',
    ],
    exploreTo: '/services#record-writing',
    whatsappTopic: 'Intermediate MPC Practical Records & Assignments',
  },
  {
    id: 'intermediate-bipc',
    name: 'Intermediate BiPC',
    shortName: 'Inter BiPC',
    icon: 'bipc',
    badgeText: 'TS & AP 1st & 2nd Year',
    description:
      'Neat Botany, Zoology, Physics, and Chemistry practical records with clean pencil-shaded biological diagrams, right-side labelling, and readymade Inter options.',
    relevantServices: [
      'Botany & Zoology Practical Records',
      'Readymade Inter BiPC Records',
      'Labelled Specimen & Plant Diagrams',
      'Physics & Chemistry Lab Records',
    ],
    exploreTo: '/services#record-writing',
    whatsappTopic: 'Intermediate BiPC Practical Records & Diagrams',
  },
  {
    id: 'engineering',
    name: 'Engineering',
    shortName: 'B.Tech / Diploma',
    icon: 'engineering',
    badgeText: 'CSE, ECE, EEE, Mech, Civil',
    description:
      'Branch-specific lab manuals, observation books, technical schematics, handwritten and online coding assignments, and mini/major project reports.',
    relevantServices: [
      'Engineering Lab Manuals & Records',
      'Technical & Circuit Diagrams',
      'Handwritten & Online Assignments',
      'Mini & Major Project Reports',
    ],
    exploreTo: '/services#record-writing',
    whatsappTopic: 'Engineering Lab Records, Assignments & Projects',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    shortName: 'B.Pharm / Pharm.D',
    icon: 'pharmacy',
    badgeText: 'B.Pharm, Pharm.D, M.Pharm',
    description:
      'Pharmaceutics, Pharmacology, Pharmaceutical Chemistry, and Pharmacognosy practical records, titration tables, structural diagrams, and assignments.',
    relevantServices: [
      'Pharmacy Practical Lab Records',
      'Chemical & Botanical Diagrams',
      'Subject Handwritten Assignments',
      'Pharm.D / M.Pharm Project & Thesis',
    ],
    exploreTo: '/services#record-writing',
    whatsappTopic: 'Pharmacy Practical Records & Assignments',
  },
  {
    id: 'mbbs',
    name: 'MBBS',
    shortName: 'MBBS & Medical',
    icon: 'mbbs',
    badgeText: 'Pre-Clinical & Clinical',
    description:
      'Anatomy, Physiology, Biochemistry, Pathology, and clinical chart records with accurate anatomical pencil diagrams, plus medical dissertation formatting.',
    relevantServices: [
      'MBBS Practical & Physiology Records',
      'Labelled Anatomy & Histology Diagrams',
      'Medical Subject Assignments',
      'Medical Thesis Formatting Support',
    ],
    exploreTo: '/services#record-writing',
    whatsappTopic: 'MBBS Practical Records & Anatomy Diagrams',
  },
  {
    id: 'nursing',
    name: 'Nursing',
    shortName: 'B.Sc Nursing / GNM',
    icon: 'nursing',
    badgeText: 'B.Sc, GNM & Post-Basic',
    description:
      'Clinical logbooks, nursing care plans, case presentations, practical lab records, health education charts, and neat handwritten assignments.',
    relevantServices: [
      'Nursing Practical Records & Logbooks',
      'Care Plans & Case Presentations',
      'Anatomy & Health Charts',
      'Nursing Subject Assignments',
    ],
    exploreTo: '/assignment-help',
    whatsappTopic: 'Nursing Records, Care Plans & Assignments',
  },
  {
    id: 'degree',
    name: 'Degree',
    shortName: 'B.Sc / B.Com / BBA / BCA',
    icon: 'degree',
    badgeText: 'Undergraduate Streams',
    description:
      'Structured practical records for B.Sc science labs, computer science lab manuals, commerce & management assignments, and final-year project reports.',
    relevantServices: [
      'B.Sc & BCA Practical Lab Records',
      'Handwritten & Typed Assignments',
      'Statistics, Finance & Commerce Help',
      'Degree Project Documentation',
    ],
    exploreTo: '/assignment-help',
    whatsappTopic: 'Degree Practical Records & Assignments',
  },
  {
    id: 'post-graduation',
    name: 'Post-Graduation',
    shortName: 'M.Sc / MBA / MCA / M.Tech',
    icon: 'pg',
    badgeText: 'Master’s & Research',
    description:
      'Postgraduate lab records, subject assignments, SPSS/statistical output formatting, research proposals, and dedicated thesis and dissertation support.',
    relevantServices: [
      'PG Lab Records & Documentation',
      'Thesis & Dissertation Formatting',
      'SPSS & Data Analysis Presentation',
      'Referencing (APA, IEEE, Vancouver)',
    ],
    exploreTo: '/thesis-dissertation',
    whatsappTopic: 'Post-Graduation Records, Assignments & Thesis Support',
  },
];
