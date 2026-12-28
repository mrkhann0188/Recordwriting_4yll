import type { GalleryItem } from './galleryData';

export interface RegionalAreaGroup {
  id: string;
  region: string;
  summary: string;
  areas: string[];
}

export const RECORD_WRITING_OFFICE = {
  name: 'Record Writing 4YLL',
  address:
    'VST Colony Park, VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad, Telangana, India',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=VST%20Colony%20Park%20VST%20Colony%20Road%20No%205%20Tarnaka%20Habsiguda%20Hyderabad&t=&z=15&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=VST+Colony+Park+VST+Colony+Road+No+5+Tarnaka+Habsiguda+Hyderabad+Telangana+India',
};

/**
 * 9 Regional Groups across Hyderabad & Secunderabad.
 * Includes every locality referenced in siteConfig.hyderabadAreas & ServiceAreasSection
 * alongside surrounding Hyderabad/Secunderabad neighborhoods for student pickup & Rapido lookup.
 */
export const hyderabadRegionalGroups: RegionalAreaGroup[] = [
  {
    id: 'north-hyderabad-secunderabad',
    region: 'North Hyderabad and Secunderabad',
    summary: 'Fast pickup & Rapido drop near our Tarnaka–Habsiguda corridor and Secunderabad.',
    areas: [
      'Secunderabad',
      'Malkajgiri',
      'Alwal',
      'Sainikpuri',
      'AS Rao Nagar',
      'ECIL',
      'Kapra',
      'Neredmet',
      'Moula Ali',
      'Safilguda',
      'Karkhana',
      'Tirumalagiri',
      'Bowenpally',
      'Trimulgherry',
      'Marredpally',
      'West Marredpally',
      'East Marredpally',
      'Kompally',
      'Bolarum',
      'Suchitra',
    ],
  },
  {
    id: 'kukatpally-north-west',
    region: 'Kukatpally and North-West',
    summary: 'Strong coverage across JNTUH, KPHB, Miyapur, and North-West student hostels.',
    areas: [
      'Kukatpally',
      'KPHB Colony',
      'JNTU Hyderabad',
      'Miyapur',
      'Nizampet',
      'Bachupally',
      'Pragathi Nagar',
      'Moosapet',
      'Balanagar',
      'Chintal',
      'Jeedimetla',
      'Quthbullapur',
      'Chandanagar',
      'Lingampally',
      'BHEL',
      'Hafeezpet',
      'Allwyn Colony',
      'IDPL Colony',
    ],
  },
  {
    id: 'hitec-city-it-corridor',
    region: 'HITEC City and IT Corridor',
    summary: 'Reliable writer coordination & Rapido dispatch for IT corridor colleges & PGs.',
    areas: [
      'Hitech City',
      'Madhapur',
      'Gachibowli',
      'Kondapur',
      'Manikonda',
      'Nanakramguda',
      'Financial District',
      'Raidurg',
      'Kokapet',
      'Narsingi',
      'Tellapur',
      'Nallagandla',
      'Gopanpally',
      'Khajaguda',
      'Serilingampally',
      'Puppalaguda',
    ],
  },
  {
    id: 'jubilee-banjara-hills',
    region: 'Jubilee Hills and Banjara Hills',
    summary: 'Doorstep & campus coordination across West-Central educational zones.',
    areas: [
      'Jubilee Hills',
      'Banjara Hills',
      'Panjagutta',
      'Somajiguda',
      'Ameerpet',
      'SR Nagar',
      'Yousufguda',
      'Film Nagar',
      'Shaikpet',
      'Madhura Nagar',
      'Vengal Rao Nagar',
      'Balkampet',
      'Sanath Nagar',
      'Erragadda',
      'Borabanda',
      'Jubilee Hills Check Post',
    ],
  },
  {
    id: 'golconda-south-west',
    region: 'Golconda and South-West',
    summary: 'Dedicated student delivery support across Mehdipatnam, Tolichowki, and Attapur.',
    areas: [
      'Golconda',
      'Mehdipatnam',
      'Attapur',
      'Tolichowki',
      'Masab Tank',
      'Humayun Nagar',
      'Asif Nagar',
      'Karwan',
      'Langar Houz',
      'Rethibowli',
      'Gudimalkapur',
      'Rajendranagar',
      'Bandlaguda Jagir',
      'Sun City',
      'Upperpally',
      'Kismatpur',
    ],
  },
  {
    id: 'central-hyderabad',
    region: 'Central Hyderabad',
    summary: 'Close to our hub — quick campus pickup across Osmania, Himayatnagar & Narayanguda.',
    areas: [
      'Tarnaka',
      'Habsiguda',
      'Himayatnagar',
      'Narayanguda',
      'Basheerbagh',
      'Abids',
      'Koti',
      'Nampally',
      'Khairatabad',
      'Lakdikapul',
      'RTC X Roads',
      'Chikkadpally',
      'Vidyanagar',
      'Nallakunta',
      'Osmania University',
      'Adikmet',
      'Barkatpura',
      'Kachiguda',
      'Amberpet',
      'Ramanthapur',
      'Begumpet',
      'Padmarao Nagar',
      'Musheerabad',
    ],
  },
  {
    id: 'east-hyderabad-lb-nagar',
    region: 'East Hyderabad and LB Nagar',
    summary: 'Direct access from Habsiguda/Uppal belt to Dilsukhnagar, LB Nagar & Nagole.',
    areas: [
      'Uppal',
      'Nacharam',
      'Dilsukhnagar',
      'LB Nagar',
      'Nagole',
      'Kothapet',
      'Chaitanyapuri',
      'Malakpet',
      'Moosarambagh',
      'Saroornagar',
      'Vanasthalipuram',
      'Hayathnagar',
      'Boduppal',
      'Peerzadiguda',
      'Ghatkesar',
      'Medipally',
      'Mallapur',
      'HMT Nagar',
      'Mansoorabad',
      'BN Reddy Nagar',
      'Karmanghat',
      'Chilkanagar',
    ],
  },
  {
    id: 'south-hyderabad-shamshabad',
    region: 'South Hyderabad and Shamshabad',
    summary: 'Scheduled pickup & Rapido delivery confirmed per exact drop pin on WhatsApp.',
    areas: [
      'Shamshabad',
      'Santosh Nagar',
      'Champapet',
      'Saidabad',
      'IS Sadan',
      'Midhani',
      'Kanchanbagh',
      'Balapur',
      'Meerpet',
      'Badangpet',
      'Hastinapuram',
      'Shivarampally',
      'Aramghar',
      'Mylardevpally',
      'Tukkuguda',
      'Maheshwaram',
      'Pahadi Shareef',
    ],
  },
  {
    id: 'old-city',
    region: 'Old City',
    summary: 'Trusted student coordination across Charminar, Falaknuma & surrounding areas.',
    areas: [
      'Charminar',
      'Old City',
      'Falaknuma',
      'Chandrayangutta',
      'Barkas',
      'Shalibanda',
      'Yakutpura',
      'Dabeerpura',
      'Chanchalguda',
      'Pathergatti',
      'Afzalgunj',
      'Begum Bazar',
      'Goshamahal',
      'Bahadurpura',
      'Kalapather',
      'Engine Bowli',
      'Moghalpura',
      'Rein Bazar',
      'Purani Haveli',
      'Jahanuma',
    ],
  },
];

export interface CourseYearRow {
  id: string;
  stream: string;
  years: string[];
  subjects: string;
  recordTypes: string;
  turnaround: string;
}

export const courseYearMatrix: CourseYearRow[] = [
  {
    id: 'inter-mpc',
    stream: 'Intermediate MPC',
    years: ['1st Year', '2nd Year'],
    subjects: 'Physics, Chemistry & Mathematics (IA, IB, IIA, IIB)',
    recordTypes: 'Custom Handwritten & Readymade Practical Records, Observation Books, Assignments',
    turnaround: 'Same-day / 24 hrs (100 pages)',
  },
  {
    id: 'inter-bipc',
    stream: 'Intermediate BiPC',
    years: ['1st Year', '2nd Year'],
    subjects: 'Botany, Zoology, Physics & Chemistry',
    recordTypes: 'Custom & Readymade Practical Records with Pencil-Shaded Diagrams',
    turnaround: 'Same-day / 24 hrs (100 pages)',
  },
  {
    id: 'engineering',
    stream: 'Engineering (B.Tech / BE / Diploma)',
    years: ['1st Year (Sem 1–2)', '2nd Year (Sem 3–4)', '3rd Year (Sem 5–6)', '4th Year (Sem 7–8)'],
    subjects: 'CSE, IT, ECE, EEE, Mechanical, Civil & Applied Sciences',
    recordTypes: 'Lab Manuals, Observation Books, Circuit/Block Diagrams, Assignments & Project Files',
    turnaround: '24 hrs express option',
  },
  {
    id: 'degree',
    stream: 'Degree (UG)',
    years: ['1st Year', '2nd Year', '3rd Year'],
    subjects: 'B.Sc, BCA, B.Com, BBA, BA (Science, CS & Commerce)',
    recordTypes: 'Practical Records, Subject Assignments, Observation Books & Project Documentation',
    turnaround: '24 hrs express / Assignments in hrs',
  },
  {
    id: 'pharmacy',
    stream: 'Pharmacy',
    years: ['B.Pharm (Sem 1–8)', 'Pharm.D (1st–6th Yr)', 'M.Pharm (Sem 1–4)'],
    subjects: 'Pharmaceutics, Pharmacology, Pharm. Chemistry, Pharmacognosy, Analysis',
    recordTypes: 'Lab Records, Titration Logs, Structural Diagrams & Case Assignments',
    turnaround: 'Confirmed on WhatsApp',
  },
  {
    id: 'medical-nursing',
    stream: 'Medical & Nursing',
    years: ['MBBS (Pre/Para/Clinical)', 'B.Sc Nursing / GNM', 'Allied Health / Paramedical'],
    subjects: 'Anatomy, Physiology, Biochemistry, Pathology, Nursing Care Plans',
    recordTypes: 'Physiology Case Charts, Anatomy Pencil Diagrams, Clinical Logbooks & Records',
    turnaround: 'Confirmed on WhatsApp',
  },
  {
    id: 'pg',
    stream: 'Post-Graduation (PG)',
    years: ['1st Year (Sem 1–2)', '2nd Year (Sem 3–4)'],
    subjects: 'M.Sc, M.Tech, MCA, MBA & M.Com',
    recordTypes: 'Practical Lab Records, Assignments, Observation Sheets & Documentation Files',
    turnaround: 'Custom quotation & schedule',
  },
];

export const qualityStandards = [
  {
    number: '01',
    title: 'Consistent Single-Hand Style',
    description:
      'Every record book is assigned to a dedicated writer so handwriting weight, spacing, and neatness stay uniform from the index page to the final experiment.',
  },
  {
    number: '02',
    title: 'Clean Margins & Structured Format',
    description:
      'Ruler-straight borders, clear Aim / Apparatus / Procedure / Observation / Result headings, dates, page numbers, and neat tabular alignments matching your manual.',
  },
  {
    number: '03',
    title: 'Sharp Pencil-Shaded Diagrams',
    description:
      'Anatomy, Botany, Zoology, Physics, and circuit diagrams drawn with balanced HB/2B pencil detailing and clean horizontal right-side labels on unruled pages.',
  },
  {
    number: '04',
    title: 'Pre-Dispatch Verification',
    description:
      'Before packing for Rapido dispatch or pickup, we verify experiment counts, index entries, missing diagrams, and overall neatness against your WhatsApp checklist.',
  },
];

export const materialsAndSpecs = [
  {
    title: 'Practical Record Books',
    detail: 'Hardbound & softbound college-issued record books (ruled + unruled facing pages) handled carefully without ink bleed.',
  },
  {
    title: 'A4 Ruled & Unruled Sheets',
    detail: 'Clean ruled sheets for assignments and unruled drawing sheets for Biology, Zoology, Anatomy, and Technical diagrams.',
  },
  {
    title: 'Observation Books & Manuals',
    detail: 'Rough/fair observation notebooks written with clear readings, calculations, units, and graph sheet plotting.',
  },
  {
    title: 'Blue, Black & Pencil Finish',
    detail: 'Standard legible blue ink body text, bold black headings, neat underlining, and crisp HB/2B pencil drawings (custom pen preference accepted).',
  },
];

export const orderingSteps = [
  {
    step: '01',
    title: 'Share Your Manual & Details',
    detail:
      'Send your course, subject, page count, deadline, and photos/PDFs of your syllabus or lab manual on WhatsApp (+91 80196 12300).',
  },
  {
    step: '02',
    title: 'Receive Clear Quotation',
    detail:
      'We confirm writer availability, delivery timeline (including 24-hr express or Buy 4 Get 1 Free bulk eligibility), and final upfront price.',
  },
  {
    step: '03',
    title: 'Writing & Diagram Check',
    detail:
      'Our subject-matched writer completes your record with uniform handwriting and labeled diagrams, followed by a neatness check.',
  },
  {
    step: '04',
    title: 'Pickup, Rapido or Dispatch',
    detail:
      'Collect from our Tarnaka/Habsiguda base, arrange college pickup & Rapido delivery across Hyderabad, or coordinate pan-India courier/digital delivery.',
  },
];

export const recordWritingFaqs = [
  {
    id: 'rw-faq-price',
    question: 'What is the starting price for handwritten records and assignments?',
    answer:
      'Handwritten practical records start from ₹400 per record, and handwritten assignments start from ₹50 per assignment. Final pricing depends on page count, subject complexity, diagrams required, and submission urgency — always confirmed upfront on WhatsApp before work begins.',
  },
  {
    id: 'rw-faq-bulk',
    question: 'How does the BUY 4 GET 1 FREE bulk record-writing offer work?',
    answer:
      'When ordering multiple records together for yourself or classmates in a single bulk order, you can enquire for the BUY 4 GET 1 FREE bulk record-writing offer. Exact eligibility and comparable page/subject scope are confirmed directly on WhatsApp (+91 80196 12300) before booking.',
  },
  {
    id: 'rw-faq-urgent',
    question: 'Can you complete a record in 24 hours or an assignment the same day?',
    answer:
      'Yes. Same-day / 24-hour express completion is available for one 100-page practical record (subject to slot availability), and urgent handwritten assignments can be completed within hours.',
  },
  {
    id: 'rw-faq-readymade',
    question: 'Do you provide readymade Intermediate MPC and BiPC practical records?',
    answer:
      'Yes. We offer both custom handwritten records written from your college manual and readymade Intermediate 1st & 2nd Year MPC (Physics, Chemistry) and BiPC (Botany, Zoology, Physics, Chemistry) practical record books.',
  },
  {
    id: 'rw-faq-own-book',
    question: 'Can I send my own blank college record book?',
    answer:
      'Yes. You can drop off your college-issued record book at our VST Colony, Road No. 5, Tarnaka, Habsiguda office or arrange pickup/Rapido transfer after confirming your slot on WhatsApp.',
  },
  {
    id: 'rw-faq-delivery',
    question: 'How do delivery and pickup work in Hyderabad and outside Hyderabad?',
    answer:
      'Across Hyderabad and Secunderabad, our 100+ member writing team coordinates college pickup, office collection, and Rapido delivery to your nearby drop pin. Students across India can coordinate courier dispatch for physical records or instant digital delivery for typed/online files.',
  },
  {
    id: 'rw-faq-payment',
    question: 'How do I pay for my record writing order?',
    answer:
      'Payment options and advance/balance milestones are shared transparently on WhatsApp (+91 80196 12300) along with your quotation before we start writing. We never charge hidden fees.',
  },
  {
    id: 'rw-faq-incomplete',
    question: 'Can you finish half-written or incomplete practical records?',
    answer:
      'Yes. Our Record Correction & Completion service covers pending experiments, missing Anatomy/Botany/circuit diagrams, calculations, and unfinished index tables cleanly.',
  },
];

export const RECORD_GALLERY_CATEGORIES = [
  'All',
  'Intermediate MPC',
  'Intermediate BiPC',
  'Engineering',
  'Degree',
  'Pharmacy and Medical',
  'Handwritten Assignments',
  'Lab Records',
  'Diagrams and Charts',
  'Art and Craft',
  'Academic Projects',
] as const;

export type RecordGalleryCategory = (typeof RECORD_GALLERY_CATEGORIES)[number];

export interface RecordGalleryEntry {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  categories: Exclude<RecordGalleryCategory, 'All'>[];
  imageUrl?: string;
  isPlaceholder: boolean;
  blueprintVariant: GalleryItem['blueprintVariant'];
  badge: string;
}

export function mapToRecordGalleryCategories(
  item: GalleryItem,
): Exclude<RecordGalleryCategory, 'All'>[] {
  const cats = new Set<Exclude<RecordGalleryCategory, 'All'>>();
  const old = [item.category, ...(item.additionalCategories ?? [])];

  old.forEach((c) => {
    if (c === 'Intermediate MPC') {
      cats.add('Intermediate MPC');
      cats.add('Lab Records');
    }
    if (c === 'Intermediate BiPC') {
      cats.add('Intermediate BiPC');
      cats.add('Lab Records');
    }
    if (c === 'Engineering') {
      cats.add('Engineering');
      cats.add('Lab Records');
    }
    if (c === 'Degree and PG') {
      cats.add('Degree');
      cats.add('Lab Records');
    }
    if (c === 'Pharmacy' || c === 'MBBS' || c === 'Nursing') {
      cats.add('Pharmacy and Medical');
      cats.add('Lab Records');
    }
    if (c === 'Physics and Chemistry') {
      cats.add('Lab Records');
    }
    if (c === 'Anatomy Diagrams' || c === 'Botany and Zoology') {
      cats.add('Diagrams and Charts');
    }
    if (c === 'Handwritten Assignments') {
      cats.add('Handwritten Assignments');
    }
    if (c === 'Projects') {
      cats.add('Academic Projects');
      cats.add('Art and Craft');
    }
  });

  if (cats.size === 0) cats.add('Lab Records');
  return Array.from(cats);
}

export const honestCategoryPreviews: RecordGalleryEntry[] = [
  {
    id: 'rw-preview-art-craft',
    title: 'Academic Charts, Borders & Craft Display',
    subtitle: 'Category Preview · Request Latest Photos on WhatsApp',
    description:
      'Neat display charts, decorative practical covers, and creative presentation sheets. Message us on WhatsApp to see our most recent completed samples.',
    categories: ['Art and Craft'],
    isPlaceholder: true,
    blueprintVariant: 'project-report',
    badge: 'Category Preview',
  },
];
