/**
 * Centralized Verified Student Testimonials Data for Record Writing 4YLL.
 *
 * IMPORTANT:
 * Only add genuine student feedback received on WhatsApp or Instagram.
 * Keep this array empty until verified reviews are supplied—never add fake names or ratings.
 *
 * Example entry format when adding a verified review:
 * {
 *   id: 'review-01',
 *   studentName: 'Verified Student Name',
 *   course: 'Intermediate BiPC · Hyderabad',
 *   serviceUsed: 'Practical Record Writing',
 *   rating: 5,
 *   feedback: 'Exact verified feedback shared by the student.',
 *   date: 'December 2026',
 * }
 */

export interface StudentTestimonial {
  id: string;
  studentName: string;
  course: string;
  serviceUsed: string;
  rating?: number; // 1 to 5, displayed only when supplied
  feedback: string;
  date?: string;
}

export const studentTestimonials: StudentTestimonial[] = [];
