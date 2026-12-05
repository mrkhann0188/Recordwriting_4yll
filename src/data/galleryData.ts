/**
 * Centralized Work & Diagram Gallery Data for Record Writing 4YLL.
 *
 * IMPORTANT:
 * - Only real business photos uploaded by Record Writing 4YLL have `isPlaceholder: false`.
 * - Categories awaiting uploaded photos use honest architectural blueprint slots (`isPlaceholder: true`)
 *   and are never misrepresented as completed customer orders.
 * - Includes all 12 real completed practical record photos + 23 real hand-drawn Anatomy,
 *   Medical Physiology, Botany, Zoology, and Engineering diagram & open-record photos.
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
  'Anatomy Diagrams',
  'Botany and Zoology',
  'Intermediate MPC',
  'Intermediate BiPC',
  'Engineering',
  'MBBS',
  'Physics and Chemistry',
  'Pharmacy',
  'Nursing',
  'Degree and PG',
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

export type DiagramShowcaseGroup = 'anatomy' | 'botany-zoology' | 'engineering';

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
  diagramGroup?: DiagramShowcaseGroup;
}

export const galleryItems: GalleryItem[] = [
  // =========================================================================
  // REAL HAND-DRAWN ANATOMY & MEDICAL PHYSIOLOGY DIAGRAMS (UPLOADED PHOTOS)
  // =========================================================================
  {
    id: 'diag-anatomy-heart-circulatory',
    title: 'Human Circulatory System (Heart) — Hand-Drawn Pencil Diagram',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Intermediate BiPC'],
    subtitle: 'Original Hand-Drawn Diagram · Inside Practical Record Book',
    description:
      'Detailed pencil sketch of the human heart and circulatory flow with right/left chamber arrows, neat pointer lines, and clear anatomical labels inside a practical record book.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.28_PM__1__7ed079fe.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-anatomy-digestive-record',
    title: 'Human Digestive System — Anatomy Diagram & Handwritten Record Page',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Intermediate BiPC', 'Botany and Zoology'],
    subtitle: 'Original Record Page · Diagram Paired with Neat Notes',
    description:
      'Complete labelled diagram of the human digestive tract drawn on the unruled page directly facing neatly handwritten experiment theory in blue ink.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.29_PM__1__21a181a0.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-anatomy-male-reproductive',
    title: 'Male Reproductive System — Labelled Anatomy Record Page',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Intermediate BiPC'],
    subtitle: 'Original Work · Clean Medical Labelling & Handwriting',
    description:
      'Neatly proportioned pencil anatomy illustration of male reproductive organs with straight horizontal labels beside structured handwritten practical notes.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.29_PM__2__8fa512bf.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-anatomy-female-reproductive',
    title: 'Female Reproductive System — Labelled Anatomy Record Page',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Intermediate BiPC'],
    subtitle: 'Original Work · MBBS, Nursing & BiPC Practical Standard',
    description:
      'Accurate anatomical diagram of female reproductive organs drawn cleanly in pencil opposite neatly ruled handwritten record text.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.29_PM_bc0b13cb.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-physio-sphygmomanometer',
    title: 'Sphygmomanometer (Recording of Blood Pressure) — Medical Physiology',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Pharmacy'],
    subtitle: 'Medical Physiology Lab Record · Apparatus & Handwritten Procedure',
    description:
      'Hand-drawn Sphygmomanometer apparatus diagram with cuff, mercury manometer, and inflation bulb paired with clean medical physiology record notes.',
    blueprintVariant: 'mbbs-anatomy',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.30_PM__1__21229015.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-physio-haemoglobinometer',
    title: "Sahli's Haemoglobinometer — Medical Physiology Practical Record",
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Nursing', 'Pharmacy'],
    subtitle: 'Medical Physiology Record · Pipette, Comparator & Tube Sketch',
    description:
      "Clean hand-drawn Sahli's Haemoglobinometer diagram including graduated tube, Hb pipette, and comparator box facing handwritten aim and procedure.",
    blueprintVariant: 'mbbs-anatomy',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.30_PM_e7c0ccf5.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-anatomy-squamous-epithelium',
    title: 'Squamous Epithelium — Histology Hand-Drawn Sheet',
    category: 'Anatomy Diagrams',
    additionalCategories: ['MBBS', 'Intermediate BiPC', 'Botany and Zoology'],
    subtitle: 'Original Histology Sheet · Nucleus & Cell Membrane Labels',
    description:
      'Crisp stippled pencil drawing of Squamous Epithelium tissue cells with neat borders and clear horizontal pointer labels.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.23_PM_1e9f796b.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },
  {
    id: 'diag-anatomy-digestive-viper-set',
    title: 'Human Digestive System & Viper Specimen — Practical Diagram Sheets',
    category: 'Anatomy Diagrams',
    additionalCategories: ['Botany and Zoology', 'Intermediate BiPC'],
    subtitle: 'Original Diagram Set · Zoology & Human Anatomy',
    description:
      'Dual practical diagram sheets showcasing detailed pencil shading on both Human Digestive System and Viper specimen drawings.',
    blueprintVariant: 'anatomy-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.26_PM__1__acb930d3.jpeg',
    isPlaceholder: false,
    diagramGroup: 'anatomy',
  },

  // =========================================================================
  // REAL HAND-DRAWN BOTANY & ZOOLOGY DIAGRAMS (UPLOADED PHOTOS)
  // =========================================================================
  {
    id: 'diag-botany-dicot-root-sector',
    title: 'T.S. of Dicot Root (Sector Enlarged) — Botany Diagram Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Botany Drawing · Root Hair, Epidermis, Xylem & Phloem',
    description:
      'Precision hand-drawn Botany transverse section of Dicot Root showing root hair, epidermis, cortex, endodermis, pericycle, metaxylem, protoxylem, and phloem.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.05_PM_a0093352.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-botany-pistia-offsets',
    title: 'Pistia Offsets (Rosette of Leaves & Balancing Root) — Botany Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Botany Practical · Clean Pencil Shading & Labels',
    description:
      'Neat hand-drawn Botany diagram of Pistia highlighting rosette of leaves, offset runner, stolon, and balancing root pockets.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.04_PM_6d1f5f99.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-aranea-spider',
    title: 'Aranea (Spider) — Labelled Zoology Diagram Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Zoology Drawing · Pedipalp, Chelicera & Prosoma',
    description:
      'Sharp pencil specimen drawing of Aranea (Spider) on bordered practical sheet with neat aligned labels for eyes, pedipalp, chelicera, prosoma, opisthosoma, and walking legs.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.04.59_PM__1__45539715.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-metridium-anemone',
    title: 'Metridium (Sea-Anemone) — Stippled Zoology Diagram Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Zoology Practical · Tentacles, Oral Disc & Column',
    description:
      'Detailed stipple-shaded Zoology diagram of Metridium (Sea-Anemone) labelling tentacles, oral disc, mouth, capitulum, collar, column, limbus, and pedal disc.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.04.59_PM_a63839bf.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-bee-castes',
    title: 'Worker Bee, Drones & Queen Bee — Comparative Zoology Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original 3-Specimen Sheet · Head, Thorax, Wings & Abdomen',
    description:
      'Comparative hand-drawn Zoology sheet depicting Worker Bee, Drone, and Queen Bee side by side with uniform labelling on a clean bordered record page.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.00_PM_c8c88717.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-honey-bee',
    title: 'Honey Bee — Detailed Entomology Zoology Diagram',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Practical Drawing · Clean Symmetry & Labels',
    description:
      'Fine-line pencil drawing of Honey Bee morphology prepared neatly for Intermediate BiPC and B.Sc Zoology practical record submission.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.01_PM_f50c2692.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-bio-four-sheet-set',
    title: '4-Sheet Biology Set — Amoeba, Euglena, Paramecium & Squamous Epithelium',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG', 'Anatomy Diagrams'],
    subtitle: 'Complete Practical Diagram Pack · Consistent Quality Across Sheets',
    description:
      'Four freshly completed biology practical sheets showing uniform pencil work, clean margins, and crisp labelling across Amoeba, Euglena, Paramecium, and Squamous Epithelium.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.28_PM_d53841a1.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-amoeba',
    title: 'Amoeba — Protozoa Labelled Practical Diagram',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC'],
    subtitle: 'Original Work · Pseudopodium, Nucleus & Contractile Vacuole',
    description:
      'Clean stippled pencil drawing of Amoeba with horizontal right and left labels for pseudopodium, ectoplasm, plasmalemma, food vacuole, nucleus, and contractile vacuole.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.22_PM_fa84ae13.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-euglena',
    title: 'Euglena — Labelled Biology Practical Sheet',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC'],
    subtitle: 'Original Work · Flagellum, Stigma, Chloroplasts & Nucleus',
    description:
      'Crisp pencil diagram of Euglena drawn cleanly inside a bordered practical sheet with straight pointer labels.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.20_PM_434d60e0.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-paramecium',
    title: 'Paramecium — Ciliate Protozoa Practical Diagram',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC'],
    subtitle: 'Original Work · Cilia, Oral Groove & Macronucleus Labels',
    description:
      'Accurate pencil illustration of Paramecium with uniform ciliary border and clear anatomical pointer lines.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.24_PM_7ca7daea.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-frog-pigeon',
    title: 'Frog (Rana tigrina) & Pigeon (Columba livia) — Zoology Sheets',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Vertebrate Diagrams · Neat Shading & Borders',
    description:
      'Hand-drawn vertebrate Zoology practical sheets featuring Frog and Pigeon specimen drawings with clean labels.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.24_PM__1__08fa64b8.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-labeo-catla-frog',
    title: 'Labeo, Catla Catla & Frog — Complete Zoology Specimen Sheets',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Work · Pisces & Amphibia Practical Drawings',
    description:
      'Completed set of Zoology specimen diagrams covering Labeo, Catla Catla, and Frog ready for practical file binding.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.24_PM__2__01e6d2b3.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-viper-labeo',
    title: 'Viper, Labeo & Frog — Vertebrate Zoology Record Sheets',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Work · Consistent Pencil Detailing',
    description:
      'Vertebrate specimen drawing set including Viper, Labeo, and Frog prepared on bordered practical record sheets.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.25_PM__1__ed97903e.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },
  {
    id: 'diag-zoology-palaemon-aranea',
    title: 'Palaemon (Prawn) & Aranea — Arthropoda Zoology Sheets',
    category: 'Botany and Zoology',
    additionalCategories: ['Intermediate BiPC', 'Degree and PG'],
    subtitle: 'Original Work · Arthropoda Practical Series',
    description:
      'Detailed Arthropoda specimen drawings of Palaemon (Freshwater Prawn) and Aranea drawn by hand with crisp labelling.',
    blueprintVariant: 'bio-diagram',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.25_PM_724f88d6.jpeg',
    isPlaceholder: false,
    diagramGroup: 'botany-zoology',
  },

  // =========================================================================
  // REAL ENGINEERING TECHNICAL DIAGRAMS & OPEN RECORD BOOKS
  // =========================================================================
  {
    id: 'diag-engg-open-circuits',
    title: 'Engineering Practical Records — Open Pages with Pencil Circuit Diagrams',
    category: 'Engineering',
    additionalCategories: ['Physics and Chemistry'],
    subtitle: 'Original Open Record Books · Neat Handwriting & Wiring Schematics',
    description:
      'Open Engineering practical record books showing ruler-drawn circuit & wiring diagrams on the left blank page paired with clean handwritten experiments on the right.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.27_PM_af07b8a6.jpeg',
    isPlaceholder: false,
    diagramGroup: 'engineering',
    featuredInRecords: true,
  },
  {
    id: 'diag-engg-completed-stacks',
    title: 'Completed Engineering Lab Record Book Stacks — Ready for Delivery',
    category: 'Engineering',
    subtitle: 'Original Batch · Starting at ₹400 per Record',
    description:
      'Freshly completed stacks of bound Engineering college practical record books checked and arranged for pickup and Rapido delivery in Hyderabad.',
    blueprintVariant: 'engineering-lab',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.05.27_PM__1__ce12a75b.jpeg',
    isPlaceholder: false,
    diagramGroup: 'engineering',
  },

  // =========================================================================
  // EXISTING 12 REAL PRACTICAL RECORD PHOTOS
  // =========================================================================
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
    diagramGroup: 'botany-zoology',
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

  // =========================================================================
  // HONEST CATEGORY PREVIEW SLOTS (ONLY FOR CATEGORIES WITHOUT UPLOADED PHOTOS)
  // =========================================================================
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

export const featuredDiagramPhotos = galleryItems.filter(
  (item) => Boolean(item.diagramGroup) && Boolean(item.imageUrl) && !item.isPlaceholder,
);

export const realPhotoCount = galleryItems.filter(
  (item) => Boolean(item.imageUrl) && !item.isPlaceholder,
).length;

export function matchesGalleryCategory(item: GalleryItem, category: GalleryCategory): boolean {
  if (category === 'All') return true;
  return item.category === category || Boolean(item.additionalCategories?.includes(category));
}
