/**
 * Centralized Frequently Asked Questions for Record Writing 4YLL.
 * Edit, add, or reorder questions here and they automatically update on the site.
 */

export interface FaqItem {
  id: string;
  category: 'General' | 'Pricing' | 'Courses' | 'Delivery' | 'Ordering';
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'services-provided',
    category: 'General',
    question: 'What services do you provide?',
    answer:
      'Record Writing 4YLL provides handwritten practical & lab record writing, readymade Intermediate records, handwritten assignments, separate online assignment assistance (Word/PDF/coding), academic diagrams & drawings, art & craft charts/models, mini/major project documentation, document formatting/typing, and dedicated thesis & dissertation support.',
  },
  {
    id: 'courses-supported',
    category: 'Courses',
    question: 'Which courses do you support?',
    answer:
      'We support Intermediate (MPC & BiPC), Engineering (B.Tech, BE & Diploma), Pharmacy (B.Pharm, Pharm.D & M.Pharm), MBBS & Medical, Nursing (B.Sc Nursing & GNM), Degree (B.Sc, B.Com, BBA, BCA, BA), and Post-Graduation (M.Sc, MBA, MCA, M.Tech & PhD) students.',
  },
  {
    id: 'record-starting-price',
    category: 'Pricing',
    question: 'What is the starting price of record writing?',
    answer:
      'Record writing starts at ₹400 per record. Same-day / 24-hour delivery is available for one 100-page practical record. Final pricing depends on your subject, number of pages or experiments, diagrams required, and submission date—and is always confirmed upfront on WhatsApp.',
  },
  {
    id: 'assignment-starting-price',
    category: 'Pricing',
    question: 'What is the starting price of assignments?',
    answer:
      'Assignments start at ₹50 per assignment for both handwritten assignments and separate online assignment assistance, with fast turnaround completed in hours. Final pricing varies based on length, subject complexity, diagrams, and deadline.',
  },
  {
    id: 'inter-mpc-bipc',
    category: 'Courses',
    question: 'Do you provide Intermediate MPC and BiPC records?',
    answer:
      'Yes. We write custom Intermediate 1st and 2nd Year MPC (Physics, Chemistry) and BiPC (Botany, Zoology, Physics, Chemistry) records from your manual, and we also offer readymade handwritten Intermediate practical record books aligned to TS & AP board syllabi.',
  },
  {
    id: 'engineering-pharmacy',
    category: 'Courses',
    question: 'Do you provide Engineering and Pharmacy records?',
    answer:
      'Yes. We prepare Engineering lab records across CSE, ECE, EEE, Mechanical, and Civil branches as well as B.Pharm, Pharm.D, and M.Pharm practical records including observation tables, circuit schematics, titration logs, and chemical structures.',
  },
  {
    id: 'mbbs-nursing',
    category: 'Courses',
    question: 'Do you provide MBBS and Nursing records?',
    answer:
      'Yes. We support MBBS and Medical practical records (Anatomy, Physiology, Biochemistry, Pathology, clinical charts) with cleanly labelled pencil diagrams, as well as Nursing practical records, clinical logbooks, care plans, and case presentations.',
  },
  {
    id: 'handwritten-assignments',
    category: 'General',
    question: 'Do you provide handwritten assignments?',
    answer:
      'Yes. We prepare neat, legible handwritten assignments on A4 ruled/unruled sheets or college assignment booklets across Intermediate, Engineering, Pharmacy, MBBS, Nursing, Degree, and PG courses—often completed within hours.',
  },
  {
    id: 'online-assignment-assistance',
    category: 'General',
    question: 'Do you provide online assignment assistance?',
    answer:
      'Yes. Online Assignment Assistance is handled as a separate digital service starting from ₹50, covering typed Word/PDF coursework, programming and coding assignments, management, finance, SPSS/statistics, and LMS-ready formatting delivered on WhatsApp or email.',
  },
  {
    id: 'thesis-dissertation',
    category: 'General',
    question: 'Do you provide thesis and dissertation support?',
    answer:
      'Yes. Thesis & Dissertation Support is maintained as a dedicated division for PG, Medical, and PhD scholars—covering thesis documentation, chapter formatting, literature review layout, statistical data presentation, proposals, editing, and APA/IEEE/Vancouver referencing via custom quotation.',
  },
  {
    id: 'whatsapp-requirements',
    category: 'Ordering',
    question: 'Can I share my requirements through WhatsApp?',
    answer:
      'Yes. Sharing requirements on WhatsApp (8019612300) is the fastest way to get started. Simply send your course, subject, number of pages or records, deadline, and photos/PDFs of your syllabus or lab manual.',
  },
  {
    id: 'hyderabad-delivery',
    category: 'Delivery',
    question: 'Is Hyderabad delivery available?',
    answer:
      'Yes. We have a team of 100 members working all over Hyderabad, so once your record or assignment is ready, we can dispatch it by Rapido to your nearby location or coordinate college pickup/delivery (subject to location confirmation). Our base is at VST Colony, Road No. 5, Tarnaka, Habsiguda.',
  },
  {
    id: 'request-quotation',
    category: 'Pricing',
    question: 'How can I request a quotation?',
    answer:
      'Use our interactive Quick Price Estimator, Smart Service Finder, or Contact Enquiry Form on this website—or message us directly on WhatsApp at 8019612300 or email recordwriting4yll@gmail.com with your details to receive a clear upfront quote.',
  },
  {
    id: 'reference-images',
    category: 'Ordering',
    question: 'Can I share reference images?',
    answer:
      'Yes! Sending clear photos or PDFs of your lab manual, observation readings, index page, college format guidelines, or diagram list on WhatsApp helps us match your exact college standard accurately.',
  },
  {
    id: 'check-availability',
    category: 'Ordering',
    question: 'How can I check availability?',
    answer:
      'Message us on WhatsApp at 8019612300 (or call +91 80196 12300) with your subject, page count, and submission date. Our team will confirm writer availability, turnaround time, and delivery options right away.',
  },
];
