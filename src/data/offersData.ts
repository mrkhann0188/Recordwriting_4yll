/**
 * Centralized Student Offers & Pricing Highlights for Record Writing 4YLL.
 * Update titles, highlights, or WhatsApp prompts here anytime without editing UI components.
 * Note: Never invent fake discounts or artificial expiry dates.
 */

export interface StudentOffer {
  id: string;
  label: string;
  title: string;
  priceHighlight: string;
  description: string;
  bullets: string[];
  ctaText: string;
  whatsappMessage: string;
  featured?: boolean;
}

export const studentOffers: StudentOffer[] = [
  {
    id: 'record-writing-offer',
    label: 'Practical Records',
    title: 'Record Writing Starting at ₹400',
    priceHighlight: '₹400 / record',
    description:
      'Neatly handwritten practical and lab records prepared to your college syllabus, with same-day / 24-hour delivery available for one 100-page record.',
    bullets: [
      'Consistent handwriting from index to final page',
      'Clean margins, observation tables & labelled diagrams',
      'Readymade Intermediate MPC & BiPC records also available',
    ],
    ctaText: 'Enquire for Records',
    whatsappMessage:
      'Hello Record Writing 4YLL, I would like to enquire about Record Writing (starting at ₹400 per record).',
    featured: true,
  },
  {
    id: 'assignments-offer',
    label: 'Fast Turnaround',
    title: 'Assignments Starting at ₹50',
    priceHighlight: '₹50 / assignment',
    description:
      'Student-friendly starting rates for both handwritten college assignments and separate typed online assignment assistance, delivered in hours.',
    bullets: [
      'Handwritten A4 sheets or college assignment booklets',
      'Separate online Word/PDF & coding assistance',
      'Clear headings, step-by-step answers & fast dispatch',
    ],
    ctaText: 'Enquire for Assignments',
    whatsappMessage:
      'Hello Record Writing 4YLL, I would like to enquire about Assignments (starting at ₹50 per assignment).',
  },
  {
    id: 'bulk-enquiry-offer',
    label: 'Classmates & Batches',
    title: 'Bulk & Group Enquiry Option',
    priceHighlight: 'Custom Batch Quote',
    description:
      'Submitting multiple semester records or ordering together with classmates? Our 100+ member Hyderabad team handles bulk orders with coordinated pickup.',
    bullets: [
      'Ideal for 3+ records or full-semester subject sets',
      'Coordinated college pickup & Rapido delivery in Hyderabad',
      'Transparent quote shared upfront before starting',
    ],
    ctaText: 'Request Bulk Quote',
    whatsappMessage:
      'Hello Record Writing 4YLL, I want to request a quote for a bulk/multiple record or assignment order.',
  },
  {
    id: 'specialized-quote-offer',
    label: 'Research & Projects',
    title: 'Custom Quotations for Specialized Work',
    priceHighlight: 'Tailored Quotation',
    description:
      'Dedicated student-friendly quotations for Thesis & Dissertation formatting, Anatomy/Botany diagrams, Academic Projects, Charts, and Document Services.',
    bullets: [
      'Zero hidden fees—pricing confirmed upfront on WhatsApp',
      'University citation & formatting guideline alignment',
      'Pay and proceed only after reviewing your exact quote',
    ],
    ctaText: 'Request Custom Quote',
    whatsappMessage:
      'Hello Record Writing 4YLL, I would like to request a custom quotation for Thesis / Diagrams / Project work.',
  },
];
