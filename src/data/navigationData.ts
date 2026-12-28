export interface NavSubItem {
  label: string;
  to: string;
  description?: string;
}

export interface NavSectionItem {
  id: string;
  label: string;
  shortLabel?: string;
  to: string;
  tagline: string;
  ctaLabel: string;
  megaMenu?: boolean;
  items: NavSubItem[];
  matchPaths: string[];
}

export const mainNavigation: NavSectionItem[] = [
  {
    id: 'record-writing',
    label: 'Record Writing',
    to: '/record-writing',
    tagline: 'Handwritten records, lab manuals, diagrams & express 24-hr completion',
    ctaLabel: 'Explore Record Writing',
    megaMenu: true,
    matchPaths: ['/record-writing', '/services'],
    items: [
      { label: 'Engineering Practical Records', to: '/record-writing#engineering-practical-records', description: 'All B.Tech, BE & Diploma manuals' },
      { label: 'Intermediate Practical Records (MPC & BiPC)', to: '/record-writing#intermediate-practical-records', description: 'Custom & readymade Inter sets' },
      { label: 'Degree & University Records', to: '/record-writing#degree-university-records', description: 'B.Sc, BCA, B.Com & PG records' },
      { label: 'Pharmacy & Medical Records', to: '/record-writing#pharmacy-medical-records', description: 'B.Pharm, Pharm.D, MBBS & Nursing' },
      { label: 'Lab Records & Observation Books', to: '/record-writing#lab-records-observation-books', description: 'Readings, tables & neat logs' },
      { label: 'Handwritten Assignments', to: '/record-writing#handwritten-assignments', description: 'Starting from ₹50, fast turnaround' },
      { label: 'Project Files & Documentation', to: '/record-writing#project-files-documentation', description: 'Formatted files ready for binding' },
      { label: 'Diagrams, Graphs & Illustrations', to: '/record-writing#diagrams-graphs-illustrations', description: 'Crisp pencil & ink labeled drawings' },
      { label: 'Record Correction & Completion', to: '/record-writing#record-correction-completion', description: 'Finish incomplete records neatly' },
      { label: 'Custom Handwritten Work', to: '/record-writing#custom-handwritten-work', description: 'Tailored to college specifications' },
    ],
  },
  {
    id: 'online-academic-support',
    label: 'Online Academic Support',
    shortLabel: 'Online Support',
    to: '/online-academic-support',
    tagline: 'Digital assignments, Word/PDF formatting, PPTs, SPSS & admissions docs',
    ctaLabel: 'Explore Online Support',
    megaMenu: true,
    matchPaths: ['/online-academic-support', '/online-assignments', '/assignment-help'],
    items: [
      { label: 'Assignment Writing Support', to: '/online-academic-support#assignment-writing-support', description: 'Structured digital guidance' },
      { label: 'PDF to Word Conversion', to: '/online-academic-support#pdf-to-word-conversion', description: 'Editable DOCX with layout preserved' },
      { label: 'Document Typing & Formatting', to: '/online-academic-support#document-typing-formatting', description: 'Clean MS Word & PDF files' },
      { label: 'PPT & Presentation Designing', to: '/online-academic-support#ppt-presentation-designing', description: 'Seminar & project defense decks' },
      { label: 'Research Paper Formatting', to: '/online-academic-support#research-paper-formatting', description: 'APA, MLA, IEEE & Vancouver' },
      { label: 'Proofreading & Grammar Correction', to: '/online-academic-support#proofreading-grammar-correction', description: 'Clarity, flow & polish review' },
      { label: 'Excel & SPSS Data Analysis', to: '/online-academic-support#excel-spss-data-analysis', description: 'Charts, tables & output formatting' },
      { label: 'Charts, Models & Creative Projects', to: '/online-academic-support#charts-models-creative-projects', description: 'Posters, visuals & displays' },
      { label: 'Project Reports & Documentation', to: '/online-academic-support#project-reports-documentation', description: 'Major & Minor report layouts' },
      { label: 'SOP & Admission Documentation', to: '/online-academic-support#sop-admission-documentation', description: 'Application formatting & polish' },
    ],
  },
  {
    id: 'thesis-dissertation',
    label: 'Thesis & Dissertation',
    shortLabel: 'Thesis',
    to: '/thesis-dissertation',
    tagline: 'Academic guidance, editing, formatting & printing support for PG/PhD scholars',
    ctaLabel: 'Explore Thesis Division',
    megaMenu: true,
    matchPaths: ['/thesis-dissertation'],
    items: [
      { label: 'Thesis Writing Assistance', to: '/thesis-dissertation#thesis-writing-assistance', description: 'Structured research guidance' },
      { label: 'Dissertation Formatting', to: '/thesis-dissertation#dissertation-formatting', description: 'University template compliance' },
      { label: 'Research Proposal Preparation', to: '/thesis-dissertation#research-proposal-preparation', description: 'Outline & synopsis formatting' },
      { label: 'Literature Review Assistance', to: '/thesis-dissertation#literature-review-assistance', description: 'Source organization & citations' },
      { label: 'Research Methodology Support', to: '/thesis-dissertation#research-methodology-support', description: 'Framework & table structuring' },
      { label: 'Data Analysis & Interpretation', to: '/thesis-dissertation#data-analysis-interpretation', description: 'Charts, tables & SPSS outputs' },
      { label: 'Research Paper Formatting', to: '/thesis-dissertation#research-paper-formatting', description: 'Journal-ready manuscript layout' },
      { label: 'Plagiarism & Similarity Review', to: '/thesis-dissertation#plagiarism-similarity-review', description: 'Originality & citation checks' },
      { label: 'Editing & Proofreading', to: '/thesis-dissertation#editing-proofreading', description: 'Academic tone & language polish' },
      { label: 'Final Thesis Printing & Binding', to: '/thesis-dissertation#final-thesis-printing-binding', description: 'Print-ready PDF & local bind guide' },
    ],
  },
  {
    id: 'international-students',
    label: 'International Students',
    shortLabel: 'International',
    to: '/international-students',
    tagline: 'Dedicated digital academic support across UK, USA, Canada, Australia & UAE',
    ctaLabel: 'International Services',
    megaMenu: true,
    matchPaths: ['/international-students'],
    items: [
      { label: 'International Assignment Support', to: '/international-students#international-assignment-support', description: 'Aligned with global university rubrics' },
      { label: 'Online Academic Assistance', to: '/international-students#online-academic-assistance', description: 'Direct WhatsApp & email workflow' },
      { label: 'Research Paper Formatting', to: '/international-students#research-paper-formatting', description: 'APA 7th, Harvard, IEEE & Chicago' },
      { label: 'Thesis & Dissertation Support', to: '/international-students#thesis-dissertation-support', description: 'Masters & doctoral documentation' },
      { label: 'Document Formatting & Editing', to: '/international-students#document-formatting-editing', description: 'Grammar polish & layout clean-up' },
      { label: 'PPT & Presentation Designing', to: '/international-students#ppt-presentation-designing', description: 'Clean academic slide decks' },
      { label: 'PDF to Word Conversion', to: '/international-students#pdf-to-word-conversion', description: 'Accurate digital conversion' },
      { label: 'Online Project Documentation', to: '/international-students#online-project-documentation', description: 'Reports, diagrams & appendices' },
      { label: 'University Application Documentation', to: '/international-students#university-application-documentation', description: 'SOP & CV formatting polish' },
      { label: 'International Delivery & Digital Services', to: '/international-students#international-delivery-digital', description: 'Time-zone friendly delivery' },
    ],
  },
  {
    id: 'our-work',
    label: 'Our Work',
    to: '/our-work',
    tagline: '36 real photos of practical records, diagrams & academic work samples',
    ctaLabel: 'View Full Gallery',
    megaMenu: true,
    matchPaths: ['/our-work', '/gallery'],
    items: [
      { label: 'Handwritten Practical Records', to: '/our-work?cat=Handwritten+Practical+Records' },
      { label: 'Intermediate MPC & BiPC Records', to: '/our-work?cat=Intermediate+MPC+%26+BiPC+Records' },
      { label: 'Engineering Practical Records', to: '/our-work?cat=Engineering+Practical+Records' },
      { label: 'Pharmacy & Medical Records', to: '/our-work?cat=Pharmacy+%26+Medical+Records' },
      { label: 'Handwritten Assignments', to: '/our-work?cat=Handwritten+Assignments' },
      { label: 'Lab Records & Observation Books', to: '/our-work?cat=Lab+Records+%26+Observation+Books' },
      { label: 'Academic Diagrams & Illustrations', to: '/our-work?cat=Academic+Diagrams+%26+Illustrations' },
      { label: 'Project Files & Documentation', to: '/our-work?cat=Project+Files+%26+Documentation' },
      { label: 'PPT & Presentation Samples', to: '/our-work?cat=PPT+%26+Presentation+Samples' },
      { label: 'Thesis & Dissertation Samples', to: '/our-work?cat=Thesis+%26+Dissertation+Samples' },
      { label: 'Research Paper Formatting Samples', to: '/our-work?cat=Research+Paper+Formatting+Samples' },
      { label: 'Charts, Models & Creative Projects', to: '/our-work?cat=Charts%2C+Models+%26+Creative+Projects' },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing',
    to: '/pricing',
    tagline: 'Transparent starting indicators & instant custom WhatsApp quotations',
    ctaLabel: 'Get Price Estimation',
    megaMenu: false,
    matchPaths: ['/pricing'],
    items: [
      { label: 'Record Writing – Starting from ₹400', to: '/pricing#record-writing-pricing' },
      { label: 'Assignment Support – Starting from ₹50', to: '/pricing#assignment-support-pricing' },
      { label: 'Project Documentation', to: '/pricing#project-documentation-pricing' },
      { label: 'PPT & Presentation Designing', to: '/pricing#ppt-designing-pricing' },
      { label: 'Thesis & Dissertation Services', to: '/pricing#thesis-pricing' },
      { label: 'International Student Pricing', to: '/pricing#international-pricing' },
      { label: 'Bulk Order Discounts', to: '/pricing#bulk-discounts-pricing' },
      { label: 'Custom Price Estimation', to: '/pricing#custom-estimation-pricing' },
    ],
  },
  {
    id: 'about',
    label: 'About',
    to: '/about',
    tagline: '100+ writers team, Hyderabad delivery & commitment to academic quality',
    ctaLabel: 'About Record Writing 4YLL',
    megaMenu: false,
    matchPaths: ['/about', '/courses'],
    items: [
      { label: 'About Record Writing 4YLL', to: '/about#about-overview' },
      { label: 'Our Story', to: '/about#our-story' },
      { label: 'Our Mission & Vision', to: '/about#mission-vision' },
      { label: 'Why Choose Us?', to: '/about#why-choose-us' },
      { label: 'Our Team', to: '/about#our-team' },
      { label: 'Our Quality Commitment', to: '/about#quality-commitment' },
      { label: 'Our Work Process', to: '/about#our-work-process' },
      { label: 'Student Testimonials', to: '/about#student-testimonials' },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    to: '/contact',
    tagline: 'WhatsApp, Email, Upload Requirements, Track Order & Hyderabad Map',
    ctaLabel: 'Contact Us',
    megaMenu: false,
    matchPaths: ['/contact'],
    items: [
      { label: 'Contact Information', to: '/contact#contact-info' },
      { label: 'WhatsApp Enquiry', to: '/contact#whatsapp-enquiry' },
      { label: 'Email Support', to: '/contact#email-support' },
      { label: 'Request a Quote', to: '/contact#request-quote' },
      { label: 'Upload Your Requirements', to: '/contact#upload-requirements' },
      { label: 'Track Your Order', to: '/contact#track-order' },
      { label: 'Business Location', to: '/contact#business-location' },
      { label: 'Frequently Asked Questions', to: '/contact#contact-faq' },
    ],
  },
];

export function buildQuickEstimationWhatsAppUrl(serviceLabel = 'Record Writing / Assignment'): string {
  const text = [
    'Hello Record Writing 4YLL!',
    '',
    'I would like to request a FREE PRICE ESTIMATION:',
    '',
    `• Service Required: ${serviceLabel}`,
    '• Number of Pages: ',
    '• Subject / Course: ',
    '• Submission Date: ',
    '• Special Requirements: ',
    '',
    'Please share your quotation and timeline.',
  ].join('\n');
  return `https://wa.me/918019612300?text=${encodeURIComponent(text)}`;
}
