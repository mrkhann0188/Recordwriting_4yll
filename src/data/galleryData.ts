/**
 * Centralized Work Gallery Data for Record Writing 4YLL.
 *
 * IMPORTANT:
 * - Only real business photos uploaded by Record Writing 4YLL have `isPlaceholder: false`.
 * - Categories awaiting uploaded photos use honest architectural blueprint slots (`isPlaceholder: true`)
 *   and are never misrepresented as completed customer orders.
 * - To add a new photo: drop the image into /public/assets/aistudio/ and add an entry below.
 */

export type GalleryCategory =
  | 'All'
  | 'Intermediate MPC'
  | 'Intermediate BiPC'
  | 'Engineering'
  | 'Pharmacy'
  | 'MBBS'
  | 'Nursing'
  | 'Degree and PG'
  | 'Anatomy Diagrams'
  | 'Botany and Zoology'
  | 'Physics and Chemistry'
  | 'Handwritten Assignments'
  | 'Projects';

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Intermediate MPC',
  'Intermediate BiPC',
  'Engineering',
  'Pharmacy',
  'MBBS',
  'Nursing',
  'Degree and PG',
  'Anatomy Diagrams',
  'Botany and Zoology',
  'Physics and Chemistry',
  'Handwritten Assignments',
  'Projects',
];

export type BlueprintVariant =
  | 'record-book'
  | 'mpc-physics'
  | 'bipc-botany'
  | 'engineering-lab'
  | 'pharmacy-lab'
  | 'mbbs-anatomy'
  | 'anatomy-diagram'
  | 'bio-diagram'
  | 'handwritten-sheet'
  | 'project-report';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  additionalCategories?: Exclude<GalleryCategory, 'All'>[];
  subtitle: string;
  description: string;
  blueprintVariant: BlueprintVariant;
  imageUrl?: string;
  isPlaceholder: boolean;
  featuredInRecords?: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'inter-bipc-diagrams-01',
    title: 'Intermediate BiPC & MPC Records with Hand-Drawn Diagrams',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Intermediate MPC'],
    subtitle: 'Original Work · Neat Pencil Diagrams & Labelling',
    description:
      'Authentic Intermediate practical record pages prepared by Record Writing 4YLL featuring crisp hand-drawn Botany & Biology diagrams (Phyllode, T.S. Flower, T.S. Ovary, and plant anatomy sections).',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__2__48c4986c.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'inter-readymade-spread-01',
    title: 'Intermediate All-Subjects Practical Record Books',
    category: 'Intermediate BiPC',
    additionalCategories: ['Intermediate MPC', 'Physics and Chemistry', 'Botany and Zoology'],
    subtitle: 'Readymade & Custom · Physics, Chemistry, Botany & Zoology',
    description:
      'Complete Intermediate 1st and 2nd Year practical record books across MPC and BiPC streams—well-prepared, neat, and written strictly as per board syllabus.',
    blueprintVariant: 'record-book',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM__1__b3dd19ac.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'inter-bipc-set-01',
    title: 'All Types of Practical Records — Physics, Chemistry, Botany & Zoology',
    category: 'Intermediate BiPC',
    additionalCategories: ['Botany and Zoology', 'Physics and Chemistry'],
    subtitle: 'Original Work · Complete Lab Manual Alignment',
    description:
      'Practical record sets covering Physics, Chemistry, Botany, and Zoology along with observation books, assignments, and labelled diagrams.',
    blueprintVariant: 'bipc-botany',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.09_PM_1865319c.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'inter-mpc-set-01',
    title: 'Intermediate 1st Year Chemistry & Physics Practical Records',
    category: 'Intermediate MPC',
    additionalCategories: ['Physics and Chemistry'],
    subtitle: 'Starting at ₹400 per Record · Syllabus Compliant',
    description:
      'Neatly written Intermediate 1st Year Chemistry and Physics practical record books ready for college submission.',
    blueprintVariant: 'mpc-physics',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM_3bb3a686.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'mbbs-medical-records-01',
    title: 'Medical Practical Records — Department of Physiology Charts & Cases',
    category: 'MBBS',
    subtitle: 'Original Medical College Records · Starting at ₹400',
    description:
      'Completed MBBS and Medical practical records for Human Clinical Charts & Cases prepared neatly to departmental specifications.',
    blueprintVariant: 'mbbs-anatomy',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.06_PM_5a5b0f4b.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'engg-records-bulk-01',
    title: 'Engineering Lab Record Books — Completed Batch Stacks',
    category: 'Engineering',
    subtitle: '100+ Writers Team · Starting at ₹400 per Record',
    description:
      'Completed stacks of Engineering practical laboratory record books ready for college pickup and Rapido delivery across Hyderabad.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.08_PM_23e10c2a.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'engg-records-shadan-01',
    title: 'Engineering Practical Record Books — Multiple Branch Manuals',
    category: 'Engineering',
    subtitle: 'Original Work · Neat & Professional Handwriting',
    description:
      'Engineering college practical record books completed by our Hyderabad team with clean margins, tables, and structured experiments.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM__2__f3e7c620.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'engg-records-lords-01',
    title: 'Engineering Lab Records — Semester Orders Ready for Delivery',
    category: 'Engineering',
    subtitle: 'College Pickup & Delivery · Starting at ₹400',
    description:
      'Bound engineering laboratory manuals prepared for semester submission with consistent handwriting from first page to last.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.08_PM__2__5d1d598b.jpeg',
    isPlaceholder: false,
    featuredInRecords: false,
  },
  {
    id: 'engg-records-orders-02',
    title: 'Engineering Practical Records — New Orders in Progress',
    category: 'Engineering',
    subtitle: '100+ Writers Working Across Hyderabad',
    description:
      'Freshly completed engineering lab record books arranged for verification and doorstep or college delivery.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.06_PM__1__0d7bd7e3.jpeg',
    isPlaceholder: false,
    featuredInRecords: false,
  },
  {
    id: 'engg-records-stacks-03',
    title: 'Semester Bulk Record Stacks — 150+ Records Handled Smoothly',
    category: 'Engineering',
    subtitle: 'Fast Turnaround · Starting at ₹400 per Record',
    description:
      'Organized stacks of completed college practical record books showing our team capacity for individual and batch orders.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.07_PM__1__19e80433.jpeg',
    isPlaceholder: false,
    featuredInRecords: false,
  },
  {
    id: 'inter-physics-chem-02',
    title: 'Physics & Chemistry Practical Record Books — Clean Sets',
    category: 'Physics and Chemistry',
    additionalCategories: ['Intermediate MPC'],
    subtitle: 'Intermediate & College Science Practicals',
    description:
      'Neat Physics and Chemistry practical record books prepared for on-time submission with college pickup and delivery.',
    blueprintVariant: 'mpc-physics',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.08_PM__1__1ba18571.jpeg',
    isPlaceholder: false,
    featuredInRecords: true,
  },
  {
    id: 'inter-all-subjects-03',
    title: 'Junior Intermediate Practical Record Books — Physics, Chemistry, Math, Botany & Zoology',
    category: 'Intermediate MPC',
    additionalCategories: ['Intermediate BiPC', 'Physics and Chemistry', 'Botany and Zoology'],
    subtitle: 'Readymade & Custom Sets · Starting at ₹400',
    description:
      'Practical record books and lab manuals across all Junior & Senior Intermediate subjects ready for Hyderabad students.',
    blueprintVariant: 'record-book',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.02.06_PM__2__cd52b6eb.jpeg',
    isPlaceholder: false,
    featuredInRecords: false,
  },
  {
    id: 'pharm-record-slot',
    title: 'Pharmacy Practical Record Layout',
    category: 'Pharmacy',
    subtitle: 'Category Preview · Ask on WhatsApp for Latest Photos',
    description:
      'B.Pharm and Pharm.D laboratory records covering pharmaceutics, pharmacology, and analytical chemistry.',
    blueprintVariant: 'pharmacy-lab',
    isPlaceholder: true,
  },
  {
    id: 'nursing-record-slot',
    title: 'Nursing Practical Record & Care Plan Format',
    category: 'Nursing',
    subtitle: 'Category Preview · Ask on WhatsApp for Latest Photos',
    description:
      'B.Sc Nursing and GNM clinical logbooks, care plans, and subject practical records neatly prepared to college guidelines.',
    blueprintVariant: 'record-book',
    isPlaceholder: true,
  },
  {
    id: 'degree-pg-slot',
    title: 'Degree & Post-Graduation Practical Records',
    category: 'Degree and PG',
    subtitle: 'Category Preview · Ask on WhatsApp for Latest Photos',
    description:
      'B.Sc, BCA, B.Com, M.Sc, and M.Tech practical records and documentation formatted to university standards.',
    blueprintVariant: 'record-book',
    isPlaceholder: true,
  },
  {
    id: 'anatomy-diag-slot',
    title: 'Labelled Anatomy Diagram Sheet',
    category: 'Anatomy Diagrams',
    subtitle: 'Category Preview · Ask on WhatsApp for Latest Photos',
    description:
      'Hand-drawn anatomy illustrations with clean proportions and aligned right-side labelling for medical and nursing records.',
    blueprintVariant: 'anatomy-diagram',
    isPlaceholder: true,
  },
  {
    id: 'handwritten-sheet-slot',
    title: 'Handwritten A4 Assignment Sample',
    category: 'Handwritten Assignments',
    subtitle: 'Category Preview · Starting at ₹50 per Assignment',
    description:
      'Neat handwritten subject assignments prepared in hours with clear margins, headings, and legible handwriting.',
    blueprintVariant: 'handwritten-sheet',
    isPlaceholder: true,
  },
  {
    id: 'projects-slot',
    title: 'Academic Project & Chart Showcase',
    category: 'Projects',
    subtitle: 'Category Preview · Quotation on Enquiry',
    description:
      'Bound mini and major project reports, academic charts, and visual models prepared to college guidelines.',
    blueprintVariant: 'project-report',
    isPlaceholder: true,
  },
];

export const featuredRecordPhotos = galleryItems.filter(
  (item) => item.featuredInRecords && item.imageUrl && !item.isPlaceholder,
);

export function matchesGalleryCategory(item: GalleryItem, category: GalleryCategory): boolean {
  if (category === 'All') return true;
  return item.category === category || Boolean(item.additionalCategories?.includes(category));
}
