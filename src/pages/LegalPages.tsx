import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { siteConfig } from '../config/siteConfig';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Record Writing 4YLL Hyderabad"
        description="Privacy Policy for Record Writing 4YLL academic and record writing services in Hyderabad."
      />
      <section className="bg-[#17243D] text-[#F7F0E8] py-12 border-b border-[#C5A46D]/25">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
            Legal · {siteConfig.businessName}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F7F0E8]">
            Privacy Policy
          </h1>
        </div>
      </section>
      <section className="py-14 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-sm p-6 sm:p-9 space-y-6">
            <p className="text-sm sm:text-base text-[#302B32] leading-relaxed">
              {siteConfig.businessName}, based at {siteConfig.location}, respects your privacy. This
              policy explains how information shared through our website enquiry form, email, or
              WhatsApp communication is handled.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#302B32] leading-relaxed">
              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                1. Information You Provide
              </h2>
              <p className="text-[#302B32]">
                When you fill out the Student Enquiry Form, details such as your name, phone number,
                course, optional college name, subject, quantity, and submission date are formatted in
                your browser solely to prepare a WhatsApp message addressed to{' '}
                {siteConfig.businessName}. Our website does not store or sell your personal data to
                third parties.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                2. How We Use Enquiry Details
              </h2>
              <p className="text-[#302B32]">
                Details shared via WhatsApp, email, or phone are used strictly to calculate accurate
                service quotations, clarify syllabus or formatting instructions, and coordinate
                delivery of your requested academic materials.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                3. Confidentiality of Academic Files
              </h2>
              <p className="text-[#302B32]">
                Course materials, lab manuals, draft documents, and personal contact numbers shared
                with us are kept confidential and are not published without explicit student consent.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                4. Contact Regarding Privacy
              </h2>
              <p className="text-[#302B32]">
                For any privacy questions, contact {siteConfig.businessName} via WhatsApp at{' '}
                <span className="text-[#17243D] font-semibold tabular-nums">
                  {siteConfig.displayPhone}
                </span>
                , email{' '}
                <a
                  href={siteConfig.emailHref}
                  className="text-[#D94F87] font-semibold underline hover:text-[#17243D]"
                >
                  {siteConfig.email}
                </a>
                , or visit our{' '}
                <Link
                  to="/contact"
                  className="text-[#D94F87] font-semibold underline hover:text-[#17243D]"
                >
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsConditionsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Record Writing 4YLL Hyderabad"
        description="Terms and Conditions governing academic record writing, assignment assistance, and thesis documentation enquiries at Record Writing 4YLL."
      />
      <section className="bg-[#17243D] text-[#F7F0E8] py-12 border-b border-[#C5A46D]/25">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#C5A46D] uppercase tracking-wider">
            Legal · {siteConfig.businessName}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F7F0E8]">
            Terms &amp; Conditions
          </h1>
        </div>
      </section>
      <section className="py-14 bg-[#F7F0E8] text-[#302B32]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#E7E0D5] border border-[#17243D]/15 shadow-sm p-6 sm:p-9 space-y-6">
            <p className="text-sm sm:text-base text-[#302B32] leading-relaxed">
              By enquiring about or availing services from {siteConfig.businessName} (
              {siteConfig.location}), you agree to the following service terms.
            </p>

            <div className="space-y-4 text-sm sm:text-base text-[#302B32] leading-relaxed">
              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                1. Pricing &amp; Quotations
              </h2>
              <p className="text-[#302B32]">
                Starting prices displayed on this website—₹400 per practical record and ₹50 per
                assignment (handwritten or online)—indicate baseline rates. Final pricing depends on
                the subject, number of pages/experiments, diagram requirements, formatting standards,
                and urgency. Specialized services including Thesis &amp; Dissertation support,
                Academic Projects, Diagrams, Art &amp; Craft, and Document Services are confirmed via
                individual quotation.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                2. Requirements &amp; Accuracy
              </h2>
              <p className="text-[#302B32]">
                Students are responsible for providing clear syllabus instructions, lab manuals,
                college format rules, and accurate submission deadlines prior to order confirmation.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                3. Delivery &amp; Revisions
              </h2>
              <p className="text-[#302B32]">
                Timelines and handover arrangements (local Hyderabad coordination or digital WhatsApp
                delivery) are agreed upon during WhatsApp confirmation. Any formatting adjustments
                aligned with the original brief should be communicated promptly upon review.
              </p>

              <h2 className="font-display text-xl font-semibold text-[#17243D] pt-2">
                4. Contact
              </h2>
              <p className="text-[#302B32]">
                Questions regarding these terms can be directed to {siteConfig.businessName} at{' '}
                <span className="text-[#17243D] font-semibold tabular-nums">
                  {siteConfig.displayPhone}
                </span>
                , via email at{' '}
                <a
                  href={siteConfig.emailHref}
                  className="text-[#D94F87] font-semibold underline hover:text-[#17243D]"
                >
                  {siteConfig.email}
                </a>
                , or via{' '}
                <Link
                  to="/contact"
                  className="text-[#D94F87] font-semibold underline hover:text-[#17243D]"
                >
                  our Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
