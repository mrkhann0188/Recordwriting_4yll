import type { ServiceIcon3DKey } from '../components/ServiceIcon3D';

export interface FeaturedServiceItem {
  id: string;
  title: string;
  icon: ServiceIcon3DKey;
  startingPrice: string;
  description: string;
  highlights: string[];
  accentBg: string;
  accentBorder: string;
  badgeColor: string;
  estimateServiceKey: string;
  detailLink: string;
  whatsappSubject: string;
}

export const featuredServices: FeaturedServiceItem[] = [
  {
    id: 'handwritten-records',
    title: 'Handwritten Records',
    icon: 'handwritten-records',
    startingPrice: 'From ₹400',
    description:
      'Neat, consistent handwritten academic records prepared carefully according to your college syllabus, margin rules, and submission deadline.',
    highlights: ['Uniform handwriting', 'Index & page numbering', '24-hr single record option'],
    accentBg: 'bg-[#FFFFFF]',
    accentBorder: 'border-[#CBD5E1] hover:border-[#0D9488]',
    badgeColor: 'bg-[#EAF6F5] text-[#0F766E] border-[#99F6E4]',
    estimateServiceKey: 'Handwritten Record',
    detailLink: '/services#record-writing',
    whatsappSubject: 'Handwritten Records',
  },
  {
    id: 'practical-lab-records',
    title: 'Practical Records & Lab Records',
    icon: 'practical-lab',
    startingPrice: 'From ₹400',
    description:
      'BiPC, MPC, Engineering, Pharmacy, MBBS, and Nursing lab records complete with structured readings, clean tables, and labeled diagrams.',
    highlights: ['Aim, procedure & observations', 'Crisp pencil diagrams', 'All academic streams'],
    accentBg: 'bg-[#EEF4FA]',
    accentBorder: 'border-[#BFDBFE] hover:border-[#1D4ED8]',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
    estimateServiceKey: 'Handwritten Record',
    detailLink: '/services#record-writing',
    whatsappSubject: 'Practical Records & Lab Records',
  },
  {
    id: 'assignments',
    title: 'Assignments',
    icon: 'assignments',
    startingPrice: 'From ₹50',
    description:
      'Clear handwritten and typed assignments for Inter, Degree, B.Tech, MBA, M.Sc, and PG subjects delivered neatly on time.',
    highlights: ['Ruled or A4 sheets', 'Same-day urgent delivery', 'Structured answers'],
    accentBg: 'bg-[#EAF6F5]',
    accentBorder: 'border-[#99F6E4] hover:border-[#0D9488]',
    badgeColor: 'bg-[#CCFBF1] text-[#0F766E] border-[#5EEAD4]',
    estimateServiceKey: 'Assignment',
    detailLink: '/assignment-help',
    whatsappSubject: 'Assignments',
  },
  {
    id: 'project-reports',
    title: 'Project Reports',
    icon: 'project-reports',
    startingPrice: 'Custom quotation',
    description:
      'Major and Minor project documentation with structured chapters, clean formatting, diagrams, annexures, and print-ready layouts.',
    highlights: ['B.Tech, MBA, Degree & PG', 'Table of contents & figures', 'Ready for spiral/hard bind'],
    accentBg: 'bg-[#F8F5EE]',
    accentBorder: 'border-[#E6D5A9] hover:border-[#D4AF37]',
    badgeColor: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    estimateServiceKey: 'Project Report',
    detailLink: '/services#major-minor-projects',
    whatsappSubject: 'Project Reports',
  },
  {
    id: 'thesis-research-papers',
    title: 'Thesis & Research Papers',
    icon: 'thesis-research',
    startingPrice: 'Custom quotation',
    description:
      'University-compliant thesis formatting, dissertation layout, citation styling (APA, MLA, IEEE, Vancouver), and research documentation.',
    highlights: ['PG, Medical & PhD division', 'Reference & citation styling', 'Confidential handling'],
    accentBg: 'bg-[#FFFFFF]',
    accentBorder: 'border-[#CBD5E1] hover:border-[#1D4ED8]',
    badgeColor: 'bg-[#EEF4FA] text-[#1E3A8A] border-[#BFDBFE]',
    estimateServiceKey: 'Thesis & Research',
    detailLink: '/thesis-dissertation',
    whatsappSubject: 'Thesis & Research Papers',
  },
  {
    id: 'ppt-presentations',
    title: 'PPT & Presentations',
    icon: 'ppt-presentations',
    startingPrice: 'Custom quotation',
    description:
      'Modern seminar, viva, and project defense PowerPoint decks featuring clear visual hierarchy, charts, and speaker-ready slides.',
    highlights: ['Custom academic themes', 'Clean charts & diagrams', 'Editable PPTX delivery'],
    accentBg: 'bg-[#EEF4FA]',
    accentBorder: 'border-[#BFDBFE] hover:border-[#0D9488]',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
    estimateServiceKey: 'PPT / Documentation',
    detailLink: '/online-assignments',
    whatsappSubject: 'PPT & Presentations',
  },
  {
    id: 'typing-documentation',
    title: 'Typing & Documentation',
    icon: 'typing-docs',
    startingPrice: 'Custom quotation',
    description:
      'Fast, accurate typing of handwritten notes, lab manuals, question banks, seminar files, and official academic Word documents.',
    highlights: ['Clean MS Word formatting', 'Tables & equations layout', 'Fast turnaround'],
    accentBg: 'bg-[#EAF6F5]',
    accentBorder: 'border-[#99F6E4] hover:border-[#1D4ED8]',
    badgeColor: 'bg-[#CCFBF1] text-[#0F766E] border-[#5EEAD4]',
    estimateServiceKey: 'PPT / Documentation',
    detailLink: '/online-assignments',
    whatsappSubject: 'Typing & Documentation',
  },
  {
    id: 'charts-models-creative',
    title: 'Charts, Models & Creative Projects',
    icon: 'charts-models',
    startingPrice: 'Custom quotation',
    description:
      'Poster charts, labeled biological/anatomical illustrations, science exhibition displays, and neatly finished creative academic models.',
    highlights: ['Biology, MBBS & School charts', 'Custom poster lettering', 'Neat presentation finish'],
    accentBg: 'bg-[#F8F5EE]',
    accentBorder: 'border-[#E6D5A9] hover:border-[#D4AF37]',
    badgeColor: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
    estimateServiceKey: 'Diagrams / Charts',
    detailLink: '/services#diagrams-drawings',
    whatsappSubject: 'Charts, Models & Creative Projects',
  },
  {
    id: 'pdf-to-word',
    title: 'PDF to Word Conversion',
    icon: 'pdf-to-word',
    startingPrice: 'Custom quotation',
    description:
      'Accurate conversion of scanned PDFs, handwritten sheets, or fixed documents into clean, fully editable Microsoft Word files.',
    highlights: ['Formatting preserved', 'Editable tables & text', 'Manual accuracy check'],
    accentBg: 'bg-[#FFFFFF]',
    accentBorder: 'border-[#CBD5E1] hover:border-[#0D9488]',
    badgeColor: 'bg-[#EAF6F5] text-[#0F766E] border-[#99F6E4]',
    estimateServiceKey: 'PDF to Word Conversion',
    detailLink: '/online-assignments',
    whatsappSubject: 'PDF to Word Conversion',
  },
  {
    id: 'proofreading-formatting',
    title: 'Proofreading & Formatting',
    icon: 'proofreading',
    startingPrice: 'Custom quotation',
    description:
      'Language polish, margin alignment, heading styles, auto-generated table of contents, page numbering, and final submission checks.',
    highlights: ['Grammar & clarity polish', 'Consistent fonts & margins', 'University guideline sync'],
    accentBg: 'bg-[#EEF4FA]',
    accentBorder: 'border-[#BFDBFE] hover:border-[#1D4ED8]',
    badgeColor: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD]',
    estimateServiceKey: 'Proofreading & Formatting',
    detailLink: '/thesis-dissertation',
    whatsappSubject: 'Proofreading & Formatting',
  },
];
