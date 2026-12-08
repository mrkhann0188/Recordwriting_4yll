export interface ServiceGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  pricingText: string;
  pricingNote: string;
  isStartingPrice: boolean;
  items: {
    name: string;
    detail: string;
  }[];
}

export const mainServiceGroups: ServiceGroup[] = [
  {
    id: 'record-writing',
    code: '01',
    title: 'Record Writing Services',
    subtitle:
      'Neatly handwritten practical records, lab observation books, and academic records formatted according to college syllabus requirements.',
    pricingText: 'Starting from ₹400 per record',
    pricingNote:
      'Same-day / 24-hour delivery for one 100-page record. Final price depends on subject, diagrams, and timeline.',
    isStartingPrice: true,
    items: [
      {
        name: 'Intermediate MPC Records',
        detail: 'Structured practical lab records for Mathematics, Physics, and Chemistry streams.',
      },
      {
        name: 'Intermediate BiPC Records',
        detail: 'Complete Botany, Zoology, Physics, and Chemistry practical records with diagrams.',
      },
      {
        name: 'Physics Records',
        detail: 'Neat derivations, circuit schematics, tabular observations, and graph plotting.',
      },
      {
        name: 'Chemistry Records',
        detail: 'Salt analysis tables, volumetric titration records, and organic chemistry logs.',
      },
      {
        name: 'Botany Records',
        detail: 'Detailed plant taxonomy notes paired with pencil-drawn anatomical diagrams.',
      },
      {
        name: 'Zoology Records',
        detail: 'Specimen classification sheets, biological observations, and labelled sketches.',
      },
      {
        name: 'Engineering Lab Records',
        detail: 'Branch-specific practical laboratory manuals for B.Tech and Diploma courses.',
      },
      {
        name: 'Pharmacy Records',
        detail: 'B.Pharm and Pharm.D pharmaceutics, pharmacology, and chemistry lab records.',
      },
      {
        name: 'MBBS Records',
        detail: 'Anatomy, Physiology, Biochemistry, Pathology, and clinical practical records.',
      },
      {
        name: 'Medical Practical Records',
        detail: 'Organized allied health, dental, and paramedical laboratory record books.',
      },
      {
        name: 'Nursing Records',
        detail: 'Clinical logbooks, nursing care plan records, and practical lab documentation.',
      },
      {
        name: 'Degree Records',
        detail: 'B.Sc, B.Com, BCA, and BBA practical records prepared neatly to syllabus format.',
      },
      {
        name: 'Post-Graduation Records',
        detail: 'M.Sc, M.Pharm, and M.Tech laboratory practical records and observation sheets.',
      },
      {
        name: 'Practical Observation Books',
        detail: 'Cleanly written daily lab observation books ready for college faculty verification.',
      },
      {
        name: 'Handwritten Practical Records',
        detail: 'Consistent, legible handwriting across single or multiple practical record books.',
      },
      {
        name: 'Record Diagrams and Illustrations',
        detail: 'Cleanly proportioned pencil drawings and labelled figures drawn inside records.',
      },
    ],
  },
  {
    id: 'handwritten-assignments',
    code: '02',
    title: 'Handwritten Assignments',
    subtitle:
      'Clean, legible handwritten assignments prepared on A4 ruled sheets, unruled sheets, or college assignment booklets across courses.',
    pricingText: 'Starting from ₹50 per assignment',
    pricingNote:
      'Fast turnaround: completed in hours. Final price depends on subject, length, diagrams, and submission date.',
    isStartingPrice: true,
    items: [
      {
        name: 'Intermediate Assignments',
        detail: 'MPC, BiPC, CEC, and MEC handwritten subject assignments.',
      },
      {
        name: 'Engineering Assignments',
        detail: 'Semester assignments with neat formulas, circuit diagrams, and step-by-step solutions.',
      },
      {
        name: 'Pharmacy Assignments',
        detail: 'Pharmacology, medicinal chemistry, and pharmaceutics handwritten work.',
      },
      {
        name: 'MBBS Assignments',
        detail: 'Structured medical subject assignments with clearly labelled anatomical sketches.',
      },
      {
        name: 'Nursing Assignments',
        detail: 'Case studies, health education notes, and nursing subject assignments.',
      },
      {
        name: 'Degree Assignments',
        detail: 'Undergraduate assignments for B.Sc, B.Com, BA, BBA, and BCA curricula.',
      },
      {
        name: 'PG Assignments',
        detail: 'Post-graduation subject assignments structured for university internal assessment.',
      },
      {
        name: 'Subject-wise Handwritten Assignments',
        detail: 'Individual or bundled subject assignments matched to your syllabus questions.',
      },
      {
        name: 'Long-answer and Short-answer Assignments',
        detail: 'Well-organized answers with clear headings, bullet points, and margin formatting.',
      },
    ],
  },
  {
    id: 'diagrams-drawings',
    code: '03',
    title: 'Diagrams and Drawings',
    subtitle:
      'Accurate, cleanly labelled pencil and ink academic illustrations prepared for records, assignments, and practical files.',
    pricingText: 'Contact us for a quotation',
    pricingNote: 'Quotation provided based on complexity, count, and sheet format.',
    isStartingPrice: false,
    items: [
      {
        name: 'Anatomy Diagrams',
        detail: 'Human organ systems, histology slides, and osteology sketches with clear labels.',
      },
      {
        name: 'Botany Diagrams',
        detail: 'Plant anatomy cross-sections, floral diagrams, and cellular illustrations.',
      },
      {
        name: 'Zoology Diagrams',
        detail: 'Specimen morphology, dissections, and physiological system diagrams.',
      },
      {
        name: 'Biology Diagrams',
        detail: 'Neat school and intermediate biological diagrams shaded cleanly in pencil.',
      },
      {
        name: 'Physics Diagrams',
        detail: 'Ray optics, electronic circuits, waveforms, and experimental apparatus layouts.',
      },
      {
        name: 'Chemistry Diagrams',
        detail: 'Apparatus setups, molecular structures, and laboratory instrumentation drawings.',
      },
      {
        name: 'Engineering Technical Diagrams',
        detail: 'Orthographic views, block diagrams, flowcharts, and mechanical schematics.',
      },
      {
        name: 'Labelled Academic Illustrations',
        detail: 'Custom academic visual diagrams drawn neatly with aligned labelling.',
      },
    ],
  },
  {
    id: 'art-craft',
    code: '04',
    title: 'Art and Craft Services',
    subtitle:
      'Presentation-ready visual charts, exhibition models, and creative academic work for school and college submissions.',
    pricingText: 'Contact us for a quotation',
    pricingNote: 'Quotation provided based on materials, dimensions, and deadline.',
    isStartingPrice: false,
    items: [
      {
        name: 'Academic Charts',
        detail: 'Neat full-sheet visual charts with crisp lettering and diagrams for classroom display.',
      },
      {
        name: 'School Projects',
        detail: 'Organized subject projects and visual display sheets for school assessments.',
      },
      {
        name: 'College Projects',
        detail: 'Visual posters, seminar display charts, and creative presentation materials.',
      },
      {
        name: 'Art and Craft Work',
        detail: 'Handcrafted decorative borders, project covers, and thematic academic craft work.',
      },
      {
        name: 'Models',
        detail: 'Static and demonstrative academic working or display models tailored to topic.',
      },
      {
        name: 'Creative Academic Presentations',
        detail: 'Visual layouts and neatly assembled files for viva and classroom presentations.',
      },
    ],
  },
  {
    id: 'academic-projects',
    code: '05',
    title: 'Academic Projects',
    subtitle:
      'Complete documentation, structured report formatting, and presentation preparation for college mini and major projects.',
    pricingText: 'Contact us for a quotation',
    pricingNote: 'Quotation provided based on project scope and college guidelines.',
    isStartingPrice: false,
    items: [
      {
        name: 'Mini Project Documentation',
        detail: 'Structured documentation covering abstract, methodology, results, and references.',
      },
      {
        name: 'Major Project Documentation',
        detail: 'Comprehensive final-year project report preparation aligned to university format.',
      },
      {
        name: 'Project Reports',
        detail: 'Cleanly organized printed or soft-copy project reports with index and chapters.',
      },
      {
        name: 'Project Formatting',
        detail: 'Margin alignment, typography consistency, table of contents, and figure lists.',
      },
      {
        name: 'Academic Documentation',
        detail: 'Internship reports, seminar reports, and industrial training documentation.',
      },
      {
        name: 'Project Presentation Support',
        detail: 'Clean slide deck structuring and summary handouts for project reviews.',
      },
    ],
  },
  {
    id: 'document-services',
    code: '06',
    title: 'Document Services',
    subtitle:
      'Accurate typing, layout formatting, proofreading, and referencing support for academic papers and college submissions.',
    pricingText: 'Contact us for a quotation',
    pricingNote: 'Quotation provided based on page count and formatting specifications.',
    isStartingPrice: false,
    items: [
      {
        name: 'Document Formatting',
        detail: 'Consistent spacing, headings, numbering, tables, and university margin standards.',
      },
      {
        name: 'Document Editing',
        detail: 'Structural clarity, layout clean-up, and content organization for academic files.',
      },
      {
        name: 'Proofreading',
        detail: 'Careful grammar, spelling, punctuation, and typographical review before submission.',
      },
      {
        name: 'Typing Services',
        detail: 'Accurate transcription of handwritten notes, equations, and tables into Word or PDF.',
      },
      {
        name: 'PDF Formatting',
        detail: 'Clean export, bookmarking, page sequencing, and print-ready PDF preparation.',
      },
      {
        name: 'Academic Referencing Support',
        detail: 'Organized bibliographies and citations in APA, MLA, IEEE, Harvard, or Vancouver style.',
      },
    ],
  },
];

export interface AssignmentHelpCategory {
  id: string;
  name: string;
  summary: string;
  subjects: string[];
}

export const assignmentHelpCategories: AssignmentHelpCategory[] = [
  {
    id: 'management',
    name: 'Management',
    summary: 'MBA, BBA, and business administration coursework and case analysis.',
    subjects: [
      'Principles of Management',
      'Human Resource Management (HRM)',
      'Marketing Management',
      'Operations & Supply Chain Management',
      'Organizational Behaviour',
      'Strategic Management & Business Policy',
      'Project Management & Entrepreneurship',
    ],
  },
  {
    id: 'finance-accounting',
    name: 'Finance and Accounting',
    summary: 'Financial reporting, corporate finance, taxation, and analytical coursework.',
    subjects: [
      'Financial Accounting & Cost Accounting',
      'Corporate Finance & Financial Management',
      'Management Accounting',
      'Auditing & Taxation',
      'Investment & Portfolio Analysis',
      'Banking & Financial Markets',
    ],
  },
  {
    id: 'nursing',
    name: 'Nursing',
    summary: 'B.Sc Nursing, GNM, and Post-Basic Nursing assignments and care documentation.',
    subjects: [
      'Nursing Care Plans & Case Presentations',
      'Medical-Surgical Nursing',
      'Community Health Nursing',
      'Obstetrics & Gynaecological Nursing',
      'Paediatric & Mental Health Nursing',
      'Nursing Foundations & Pharmacology Notes',
    ],
  },
  {
    id: 'law',
    name: 'Law',
    summary: 'LLB and BA LLB structured legal assignments and case briefs.',
    subjects: [
      'Constitutional Law',
      'Contract Law & Law of Torts',
      'Criminal Law & Evidence',
      'Corporate & Commercial Law',
      'Jurisprudence & Legal Methods',
      'Case Study Briefs & Statutory Summaries',
    ],
  },
  {
    id: 'psychology',
    name: 'Psychology',
    summary: 'Undergraduate and postgraduate psychology coursework and theoretical reviews.',
    subjects: [
      'General & Cognitive Psychology',
      'Developmental & Social Psychology',
      'Abnormal & Clinical Psychology',
      'Counselling Psychology',
      'Research Methods in Psychology',
      'Psychological Assessment Reports',
    ],
  },
  {
    id: 'programming',
    name: 'Programming',
    summary: 'Structured lab exercises, algorithms, and documented code assignments.',
    subjects: [
      'C & C++ Programming',
      'Python Programming & Scripting',
      'Java & Object-Oriented Programming',
      'Web Development (HTML, CSS, JavaScript, React)',
      'SQL & Database Queries',
      'Data Structures & Algorithm Explanations',
    ],
  },
  {
    id: 'statistics-spss',
    name: 'Statistics and SPSS',
    summary: 'Applied statistical analysis, hypothesis testing, and SPSS interpretation sheets.',
    subjects: [
      'Descriptive & Inferential Statistics',
      'Probability Distributions & Sampling',
      'Hypothesis Testing (t-test, ANOVA, Chi-Square)',
      'Regression & Correlation Analysis',
      'SPSS Output Tables & Interpretation',
      'Biostatistics for Medical & Pharmacy Courses',
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    summary: 'Core B.Tech, BE, and Diploma assignments across engineering disciplines.',
    subjects: [
      'Computer Science & IT Engineering',
      'Electronics & Communication (ECE)',
      'Electrical & Electronics (EEE)',
      'Mechanical & Civil Engineering',
      'Engineering Drawing & Mechanics',
      'Control Systems & Signal Processing',
    ],
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    summary: 'Theoretical and applied CS coursework for B.Sc, BCA, B.Tech, and MCA.',
    subjects: [
      'Operating Systems & Computer Networks',
      'Database Management Systems (DBMS)',
      'Software Engineering & UML Diagrams',
      'Artificial Intelligence & Machine Learning Fundamentals',
      'Cloud Computing & Cybersecurity Concepts',
      'Theory of Computation & Compiler Design',
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    summary: 'Step-by-step solved problem sets for Intermediate, Degree, and Engineering math.',
    subjects: [
      'Calculus & Differential Equations',
      'Linear Algebra & Matrices',
      'Discrete Mathematics',
      'Engineering Mathematics (M1, M2, M3, M4)',
      'Numerical Methods & Transforms',
      'Intermediate MPC Mathematics (IA, IB, IIA, IIB)',
    ],
  },
  {
    id: 'science',
    name: 'Science',
    summary: 'Pure and applied science coursework for Intermediate, B.Sc, and M.Sc students.',
    subjects: [
      'Physics & Applied Physics',
      'Organic, Inorganic & Physical Chemistry',
      'Botany & Plant Sciences',
      'Zoology & Animal Biology',
      'Biotechnology & Microbiology',
      'Environmental Science & Biochemistry',
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce',
    summary: 'B.Com, M.Com, and CEC academic assignments aligned to university syllabi.',
    subjects: [
      'Business Economics & Micro/Macro Economics',
      'Business Law & Company Law',
      'E-Commerce & Business Communication',
      'Income Tax & GST Basics',
      'Corporate Accounting & Financial Services',
      'Intermediate CEC & MEC Commerce Subjects',
    ],
  },
  {
    id: 'all-subjects',
    name: 'All Subjects',
    summary: 'General academic subjects, humanities, languages, and interdisciplinary coursework.',
    subjects: [
      'English Literature & Communication Skills',
      'History, Political Science & Sociology',
      'Public Administration & Economics',
      'Pharmacy & Medical Allied Subjects',
      'Elective & Foundation Course Assignments',
      'Custom Subject Requirements (Share via WhatsApp)',
    ],
  },
];

export interface ThesisServiceItem {
  title: string;
  description: string;
  deliverables: string;
}

export const thesisServices: ThesisServiceItem[] = [
  {
    title: 'Thesis Documentation Support',
    description:
      'Organized compilation and structuring of complete thesis chapters in alignment with your university guidelines and departmental templates.',
    deliverables: 'Chapter structuring, title pages, declarations, and complete document assembly.',
  },
  {
    title: 'Dissertation Formatting',
    description:
      'Precision layout preparation covering margins, typography hierarchy, page numbering, Roman/Arabic front matter, and automated lists.',
    deliverables: 'Table of contents, list of figures, list of tables, and print-ready PDF/DOCX.',
  },
  {
    title: 'PhD Thesis Support',
    description:
      'Comprehensive editorial, structural, and documentation assistance tailored for doctoral scholars across science, engineering, and humanities.',
    deliverables: 'Multi-chapter alignment, appendix organization, and submission readiness check.',
  },
  {
    title: 'Medical Thesis Support',
    description:
      'Dedicated formatting and documentation support for MD, MS, MDS, Pharm.D, and allied medical postgraduate dissertations.',
    deliverables: 'Clinical proforma alignment, master charts, Vancouver referencing, and structured tables.',
  },
  {
    title: 'Thesis Data Analysis',
    description:
      'Structured presentation of statistical findings, charts, cross-tabulations, and clear interpretation sections for research datasets.',
    deliverables: 'Cleanly formatted statistical tables, graphs, and results commentary.',
  },
  {
    title: 'Research Proposal Support',
    description:
      'Clear articulation of background, problem statement, objectives, methodology outline, and timeline for synopsis or proposal review.',
    deliverables: 'Formatted synopsis document ready for departmental review committees.',
  },
  {
    title: 'Literature Review Formatting',
    description:
      'Systematic organization of thematic literature reviews, summary matrices, and accurate chronological or conceptual synthesis.',
    deliverables: 'Cohesive review chapter with consistent in-text citations.',
  },
  {
    title: 'Journal Publication Support',
    description:
      'Manuscript formatting and editorial preparation tailored to target academic journal author guidelines and submission checklists.',
    deliverables: 'Journal-formatted manuscript, structured abstract, and figure/table compliance.',
  },
  {
    title: 'Thesis Writing Support',
    description:
      'Guided academic writing assistance and drafting support based on your research outline, notes, and departmental objectives.',
    deliverables: 'Coherent academic prose structured chapter-by-chapter.',
  },
  {
    title: 'Dissertation Documentation',
    description:
      'Complete documentation assembly for master’s dissertations including certificates, acknowledgements, annexures, and binding layout.',
    deliverables: 'Submission-ready final dissertation package.',
  },
  {
    title: 'Research Document Editing',
    description:
      'Detailed line editing for academic tone, clarity, flow, grammar, and consistency across headings, terminology, and abbreviations.',
    deliverables: 'Polished, error-checked academic manuscript.',
  },
  {
    title: 'Referencing and Citation Support',
    description:
      'Verification and consistent formatting of in-text citations and reference lists across APA, MLA, IEEE, Harvard, Chicago, and Vancouver.',
    deliverables: 'Accurate bibliography aligned to required citation standard.',
  },
];

export interface OnlineAssignmentService {
  title: string;
  description: string;
}

export const onlineAssignmentServices: OnlineAssignmentService[] = [
  {
    title: 'Online Assignment Assistance',
    description:
      'End-to-end remote support for digital college and university coursework shared directly via WhatsApp.',
  },
  {
    title: 'Typed Assignments',
    description:
      'Cleanly typed digital assignments prepared with structured headings, clear formatting, and readable typography.',
  },
  {
    title: 'Subject-wise Online Assignments',
    description:
      'Dedicated subject support across undergraduate, postgraduate, and diploma digital coursework.',
  },
  {
    title: 'Programming Assignments',
    description:
      'Well-commented source code, logic explanations, and execution documentation for programming coursework.',
  },
  {
    title: 'Coding and Technical Assignment Support',
    description:
      'Structured technical write-ups, flowcharts, pseudocode, and debugging explanations for lab submissions.',
  },
  {
    title: 'Engineering Online Assignments',
    description:
      'Typed engineering problem sets, technical reports, and diagram-supported digital submissions.',
  },
  {
    title: 'Computer Science Assignments',
    description:
      'DBMS schemas, networking diagrams, OS concepts, software engineering models, and CS theory files.',
  },
  {
    title: 'Management Assignments',
    description:
      'Case study reports, business frameworks, SWOT analyses, and structured management essays.',
  },
  {
    title: 'Finance and Accounting Assignments',
    description:
      'Cleanly tabulated financial statements, ratio calculations, and analytical finance workbooks.',
  },
  {
    title: 'Research and Academic Assignments',
    description:
      'Well-organized literature summaries, term papers, and citation-ready academic coursework.',
  },
  {
    title: 'PDF and Word Document Preparation',
    description:
      'Ready-to-upload `.docx` and `.pdf` files formatted with clean cover pages, headers, and page numbers.',
  },
  {
    title: 'Assignment Formatting',
    description:
      'Alignment of existing drafts to rubric specifications including spacing, fonts, tables, and reference lists.',
  },
  {
    title: 'Online Submission Guidance',
    description:
      'Clear file naming, PDF compression, layout checks, and organization for smooth LMS portal uploads.',
  },
];

export const whyChooseUsItems = [
  {
    number: '01',
    title: 'Multiple Academic Courses',
    description:
      'Structured support spanning Intermediate (MPC & BiPC), Engineering, Pharmacy, MBBS, Nursing, Degree, and Post-Graduation streams.',
  },
  {
    number: '02',
    title: 'Student-Friendly Starting Prices',
    description:
      'Transparent starting pricing with practical records starting from ₹400 per record and assignments starting from ₹50 per assignment.',
  },
  {
    number: '03',
    title: 'Handwritten Record Services',
    description:
      'Clean, legible handwritten practical records and observation books arranged systematically as per college format.',
  },
  {
    number: '04',
    title: 'Practical Diagrams',
    description:
      'Neat pencil illustrations and properly labelled academic diagrams for Anatomy, Botany, Zoology, Physics, Chemistry, and Engineering.',
  },
  {
    number: '05',
    title: 'Multiple Subject Categories',
    description:
      'Broad subject coverage across Science, Engineering, Medical, Pharmacy, Commerce, Management, Law, Psychology, and Computer Science.',
  },
  {
    number: '06',
    title: 'Easy WhatsApp Enquiries',
    description:
      'Direct, straightforward communication on WhatsApp so you can share syllabus pages, instructions, and deadlines without friction.',
  },
  {
    number: '07',
    title: 'Hyderabad-Based Service',
    description:
      'Conveniently based in Hyderabad, Telangana, supporting local students as well as remote online documentation enquiries.',
  },
  {
    number: '08',
    title: 'Support for Different Academic Requirements',
    description:
      'Dedicated workflows separating handwritten records, online typed assignments, academic projects, and thesis documentation.',
  },
];

export const courseCategoriesOverview = [
  {
    name: 'Intermediate (MPC & BiPC)',
    focus: 'Physics, Chemistry, Botany & Zoology practical records and assignments.',
  },
  {
    name: 'Engineering (B.Tech / Diploma)',
    focus: 'Lab manuals, observation books, technical diagrams, and project reports.',
  },
  {
    name: 'Pharmacy (B.Pharm / Pharm.D)',
    focus: 'Pharmacology, pharmaceutics, chemistry records, and subject assignments.',
  },
  {
    name: 'MBBS & Medical',
    focus: 'Anatomy, physiology, pathology records, clinical diagrams, and medical thesis formatting.',
  },
  {
    name: 'Nursing',
    focus: 'Clinical practical records, care plans, logbooks, and handwritten assignments.',
  },
  {
    name: 'Degree & Post-Graduation',
    focus: 'B.Sc, B.Com, BBA, BCA, MBA, M.Sc records, assignments, and dissertation support.',
  },
];

export interface ProjectSupportTrack {
  id: 'major' | 'minor';
  label: string;
  title: string;
  subtitle: string;
  idealFor: string;
  items: {
    name: string;
    detail: string;
  }[];
  whatsappMessage: string;
}

export const projectSupportTracks: ProjectSupportTrack[] = [
  {
    id: 'major',
    label: 'Final-Year & Postgraduate Projects',
    title: 'Major Project Support',
    subtitle:
      'Structured academic guidance, research documentation, formatting, and presentation preparation for major college and university capstone projects.',
    idealFor: 'B.Tech Final Year · M.Tech · B.Pharm / Pharm.D · MBA · M.Sc · Degree Final Year',
    items: [
      {
        name: 'Complete research guidance',
        detail: 'Step-by-step roadmap covering problem framing, methodology planning, and milestone reviews.',
      },
      {
        name: 'Research paper formatting',
        detail: 'Formatting manuscripts to IEEE, Springer, Elsevier, or departmental conference templates.',
      },
      {
        name: 'Thesis documentation',
        detail: 'Structured multi-chapter compilation with front matter, declarations, TOC, and appendices.',
      },
      {
        name: 'PPT designing',
        detail: 'Clean, structured review and final-defense slide decks highlighting objectives and results.',
      },
      {
        name: 'Project report formatting',
        detail: 'Consistent typography, margins, figure/table numbering, and print-ready PDF assembly.',
      },
      {
        name: 'Referencing support',
        detail: 'Accurate citations and bibliographies aligned with APA, IEEE, MLA, Harvard, or Vancouver.',
      },
      {
        name: 'Presentation preparation',
        detail: 'Clear talking-point summaries and slide flow support to help you present confidently.',
      },
    ],
    whatsappMessage:
      'Hello Record Writing 4YLL, I would like to request a customized quotation for Major Project Support (research guidance, report formatting, PPT & documentation).',
  },
  {
    id: 'minor',
    label: 'Pre-Final & Semester Mini Projects',
    title: 'Minor Project Support',
    subtitle:
      'Focused topic planning, clean documentation, and slide preparation for semester mini projects and departmental reviews.',
    idealFor: 'Diploma · B.Tech 2nd/3rd Year · BCA / B.Sc · BBA / B.Com · Pharmacy Mini Projects',
    items: [
      {
        name: 'Project topic guidance',
        detail: 'Shortlisting practical, syllabus-relevant project topics suited to your stream and timeframe.',
      },
      {
        name: 'Research documentation',
        detail: 'Organized compilation of abstract, literature notes, methodology, and observed findings.',
      },
      {
        name: 'Research paper formatting',
        detail: 'Clean layout and template alignment for college seminar papers and mini-project summaries.',
      },
      {
        name: 'PPT designing',
        detail: 'Crisp, readable presentation slides tailored for internal review panels and viva sessions.',
      },
      {
        name: 'Project report formatting',
        detail: 'Uniform headings, index, spacing, diagrams, and clean binding-ready PDF export.',
      },
      {
        name: 'Presentation preparation',
        detail: 'Structured slide cues and concise project summary sheets for confident demonstration.',
      },
    ],
    whatsappMessage:
      'Hello Record Writing 4YLL, I would like to request a customized quotation for Minor Project Support (topic guidance, documentation, report formatting & PPT).',
  },
];

