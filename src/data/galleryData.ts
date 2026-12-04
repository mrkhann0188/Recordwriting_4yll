/**
 * Gallery Data Configuration for RecordWriting_4YLL.
 *
 * HOW TO ADD YOUR ACTUAL BUSINESS PHOTOS:
 * 1. Place your real photo files inside `/public/gallery/` (e.g., `/public/gallery/mpc-record-1.jpg`).
 * 2. Set the `imageUrl` property below to that path (e.g., `imageUrl: '/gallery/mpc-record-1.jpg'`).
 * 3. Update `isPlaceholder: false` and refine the title/caption as needed.
 *
 * Until real business photos are provided, items intentionally render structured
 * sample preview blueprints so stock images are never presented as real customer orders.
 */

export type GalleryCategory =
  | 'All'
  | 'Intermediate Records'
  | 'MPC Records'
  | 'BiPC Records'
  | 'Engineering Records'
  | 'Pharmacy Records'
  | 'MBBS Records'
  | 'Anatomy Diagrams'
  | 'Botany and Zoology Diagrams'
  | 'Handwritten Assignments'
  | 'Completed Projects';

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Intermediate Records',
  'MPC Records',
  'BiPC Records',
  'Engineering Records',
  'Pharmacy Records',
  'MBBS Records',
  'Anatomy Diagrams',
  'Botany and Zoology Diagrams',
  'Handwritten Assignments',
  'Completed Projects',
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
  subtitle: string;
  description: string;
  blueprintVariant: BlueprintVariant;
  /** Set to your actual photo path (e.g. '/gallery/photo1.jpg') when ready */
  imageUrl?: string;
  isPlaceholder: boolean;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'inter-record-01',
    title: 'Intermediate Practical Record Format',
    category: 'Intermediate Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original RecordWriting_4YLL Intermediate practical record photographs showing index, neat ruling, and experiment layout.',
    blueprintVariant: 'record-book',
    isPlaceholder: true,
  },
  {
    id: 'mpc-record-01',
    title: 'MPC Physics & Chemistry Record Layout',
    category: 'MPC Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for actual MPC practical records featuring tabular readings, circuit schematics, and graph sheets.',
    blueprintVariant: 'mpc-physics',
    isPlaceholder: true,
  },
  {
    id: 'bipc-record-01',
    title: 'BiPC Botany & Zoology Record Layout',
    category: 'BiPC Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for actual BiPC practical records pairing neat written observations with pencil-shaded biological diagrams.',
    blueprintVariant: 'bipc-botany',
    isPlaceholder: true,
  },
  {
    id: 'engg-record-01',
    title: 'Engineering Laboratory Manual Format',
    category: 'Engineering Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original B.Tech and Diploma lab records with structured aim, apparatus, procedure, and result sections.',
    blueprintVariant: 'engineering-lab',
    isPlaceholder: true,
  },
  {
    id: 'pharm-record-01',
    title: 'Pharmacy Practical Record Layout',
    category: 'Pharmacy Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for B.Pharm and Pharm.D laboratory records covering pharmaceutics, pharmacology, and analytical chemistry.',
    blueprintVariant: 'pharmacy-lab',
    isPlaceholder: true,
  },
  {
    id: 'mbbs-record-01',
    title: 'MBBS Practical & Histology Record Format',
    category: 'MBBS Records',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original MBBS practical record pages with structured clinical observations and diagrams.',
    blueprintVariant: 'mbbs-anatomy',
    isPlaceholder: true,
  },
  {
    id: 'anatomy-diag-01',
    title: 'Labelled Anatomy Diagram Sheet',
    category: 'Anatomy Diagrams',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original hand-drawn anatomy illustrations with clean proportions and aligned labelling.',
    blueprintVariant: 'anatomy-diagram',
    isPlaceholder: true,
  },
  {
    id: 'botany-zoology-01',
    title: 'Botany & Zoology Practical Diagrams',
    category: 'Botany and Zoology Diagrams',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original specimen sketches, plant tissue cross-sections, and zoological illustrations.',
    blueprintVariant: 'bio-diagram',
    isPlaceholder: true,
  },
  {
    id: 'handwritten-01',
    title: 'Handwritten A4 Assignment Sample',
    category: 'Handwritten Assignments',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original handwritten subject assignments showing neat margins, headings, and clear penmanship.',
    blueprintVariant: 'handwritten-sheet',
    isPlaceholder: true,
  },
  {
    id: 'projects-01',
    title: 'Academic Project & Chart Showcase',
    category: 'Completed Projects',
    subtitle: 'Sample Preview Slot · Photo Coming Soon',
    description:
      'Reserved showcase slot for original bound project reports, academic charts, and model photographs from RecordWriting_4YLL.',
    blueprintVariant: 'project-report',
    isPlaceholder: true,
  },
];
