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
    title: 'Handwritten Records',
    priceHighlight: 'From ₹400',
    description:
      'Neatly handwritten practical and lab records prepared to your college syllabus, with same-day / 24-hour delivery available for one 100-page record.',
    bullets: [
      'Consistent handwriting from index to final page',
      'Clean margins, observation tables & labelled diagrams',
      'Readymade Intermediate MPC & BiPC records also available',
    ],
    ctaText: 'Get Price Estimate',
    whatsappMessage:
      'Hello Record Writing 4YLL!\n\nI would like to request a price estimate for Handwritten Records (From ₹400).\n\nThank you!',
    featured: true,
  },
  {
    id: 'assignments-offer',
    label: 'Fast Turnaround',
    title: 'Assignments',
    priceHighlight: 'From ₹50',
    description:
      'Student-friendly starting rates for both handwritten college assignments and separate typed online assignment assistance, delivered in hours.',
    bullets: [
      'Handwritten A4 sheets or college assignment booklets',
      'Separate online Word/PDF & coding assistance',
      'Clear headings, step-by-step answers & fast dispatch',
    ],
    ctaText: 'Get Price Estimate',
    whatsappMessage:
      'Hello Record Writing 4YLL!\n\nI would like to request a price estimate for Assignments (From ₹50).\n\nThank you!',
  },
  {
    id: 'bulk-enquiry-offer',
    label: 'Classmates & Batches',
    title: 'Bulk & Group Enquiry Option',
    priceHighlight: 'Custom quotation',
    description:
      'Submitting multiple semester records or ordering together with classmates? Our 100+ member Hyderabad team handles bulk orders with coordinated pickup.',
    bullets: [
      'Ideal for 3+ records or full-semester subject sets',
      'Coordinated college pickup & Rapido delivery in Hyderabad',
      'Transparent quote shared upfront before starting',
    ],
    ctaText: 'Request a Quotation',
    whatsappMessage:
      'Hello Record Writing 4YLL!\n\nI would like to request a custom quotation for a bulk/multiple record or assignment order.\n\nThank you!',
  },
  {
    id: 'specialized-quote-offer',
    label: 'Research & Projects',
    title: 'Other Specialized Services',
    priceHighlight: 'Custom quotation',
    description:
      'Dedicated student-friendly quotations for Thesis & Dissertation formatting, Anatomy/Botany diagrams, Academic Projects, Charts, and Document Services.',
    bullets: [
      'Zero hidden fees—pricing confirmed upfront on WhatsApp',
      'University citation & formatting guideline alignment',
      'Proceed only after reviewing your exact quotation',
    ],
    ctaText: 'Request a Quotation',
    whatsappMessage:
      'Hello Record Writing 4YLL!\n\nI would like to request a custom quotation for Thesis / Diagrams / Project work.\n\nThank you!',
  },
];
