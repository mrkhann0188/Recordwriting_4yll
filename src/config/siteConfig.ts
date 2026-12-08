/**
 * Centralized Business & Contact Configuration for Record Writing 4YLL.
 * Update phone numbers, email, address, or social links here (or via VITE_* env vars)
 * and they automatically update across every button, form, header, and footer.
 */

import heroDeskImg from '../assets/images/hero_academic_desk_1796415433071.jpg';
import practicalRecordsImg from '../assets/images/practical_records_desk_1796415433521.jpg';
import thesisVolumesImg from '../assets/images/thesis_bound_volumes_1796415434096.jpg';
import onlineWorkspaceImg from '../assets/images/online_study_workspace_1796415435389.jpg';

const rawWhatsApp =
  import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '') || '918019612300';

export const siteConfig = {
  businessName: 'Record Writing 4YLL',
  shortHandle: '@recordwriting_4yll',
  tagline: 'Your Academic Work, Our Commitment to Quality.',
  streetAddress: 'VST Colony, Road No. 5, Tarnaka, Habsiguda',
  location: 'VST Colony, Road No. 5, Tarnaka, Habsiguda, Hyderabad, Telangana',
  cityRegion: 'Hyderabad, Telangana, India',
  city: 'Hyderabad',
  state: 'Telangana',
  country: 'India',
  logoPath: '/assets/aistudio/WhatsApp_Image_2026-12-05_at_12.33.08_AM_923b76ea.jpeg',

  // Contact & Social
  email: import.meta.env.VITE_CONTACT_EMAIL || 'recordwriting4yll@gmail.com',
  emailHref: `mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'recordwriting4yll@gmail.com'}`,
  whatsappNumber: rawWhatsApp,
  whatsappRawDisplay: '8019612300',
  displayPhone: import.meta.env.VITE_DISPLAY_PHONE || '+91 80196 12300',
  telHref: `tel:${import.meta.env.VITE_TEL_NUMBER || '+918019612300'}`,
  whatsappBaseUrl: `https://wa.me/${rawWhatsApp}`,
  instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '@recordwriting_4yll',
  instagramUrl:
    import.meta.env.VITE_INSTAGRAM_URL ||
    'https://www.instagram.com/recordwriting_4yll?fqnt=MXV3bDdsZHE4MmJpOA==',

  // Confirmed Starting Prices & Turnaround
  pricing: {
    recordWriting: {
      amount: '₹400',
      unit: 'per record',
      label: 'Starting at ₹400 per record',
      turnaround: 'Same-day / 24-hour delivery for one 100-page record',
    },
    assignmentWriting: {
      amount: '₹50',
      unit: 'per assignment',
      label: 'Starting at ₹50 per assignment',
      turnaround: 'Fast delivery in hours',
    },
    onlineAssignment: {
      amount: '₹50',
      unit: 'per assignment',
      label: 'Online Assignment Assistance Starting from ₹50',
      turnaround: 'Delivered online in hours via WhatsApp',
    },
    specializedLabel: 'Contact us for a quotation',
  },

  turnaround: {
    recordHeadline: 'Same-Day Delivery · 24 Hours',
    recordDetail: 'One 100-page practical record prepared and delivered within 24 hours.',
    assignmentHeadline: 'Assignments in Hours',
    assignmentDetail: 'Urgent handwritten and online assignments completed within hours.',
  },

  // Hyderabad service areas (availability confirmed on WhatsApp)
  hyderabadAreas: [
    'Habsiguda',
    'Tarnaka',
    'Madhapur',
    'Hitech City',
    'Kukatpally',
    'Ameerpet',
    'Himayatnagar',
    'Mehdipatnam',
    'Attapur',
    'Dilsukhnagar',
    'Secunderabad',
    'Uppal',
    'Gachibowli',
    'LB Nagar',
    'Malkajgiri',
    'Nacharam',
  ],

  // Referencing styles supported for documentation & thesis formatting
  referencingStyles: [
    'APA (6th & 7th)',
    'MLA',
    'IEEE',
    'Harvard',
    'Chicago',
    'Vancouver',
    'Oxford',
    'Custom University Format',
  ],

  // Editorial visual assets bundled cleanly via Vite (never presented as customer orders)
  editorialImages: {
    heroDesk: heroDeskImg,
    practicalRecords: practicalRecordsImg,
    thesisVolumes: thesisVolumesImg,
    onlineWorkspace: onlineWorkspaceImg,
  },
} as const;

/**
 * Generates a WhatsApp enquiry URL with a pre-filled message.
 */
export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return siteConfig.whatsappBaseUrl;
  }
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Generates a standardized enquiry message for a specific service.
 */
export function buildServiceEnquiryUrl(serviceName: string, category?: string): string {
  const lines = [
    `Hello ${siteConfig.businessName},`,
    `I would like to enquire about: ${serviceName}${category ? ` (${category})` : ''}.`,
    'Please share the pricing details and requirements.',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
