import { useState, useMemo } from 'react';
import { MessageCircle, Copy, Check } from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const serviceChoices = [
  'Practical Record Writing (From ₹400)',
  'Readymade Intermediate Record (MPC / BiPC)',
  'Handwritten Assignment (From ₹50)',
  'Online Assignment Assistance (From ₹50)',
  'Academic Diagrams & Drawings',
  'Thesis or Dissertation Support',
  'Mini / Major Academic Project',
  'Art, Craft, Charts or Models',
  'Document Formatting / Typing',
];

const levelChoices = [
  'Intermediate (MPC / BiPC)',
  'Diploma',
  'Engineering (B.Tech / BE)',
  'Pharmacy (B.Pharm / Pharm.D)',
  'MBBS / Medical',
  'Nursing',
  'Degree (B.Sc / B.Com / BBA / BCA)',
  'Post-Graduation / PhD',
];

export function QuickQuoteBuilder() {
  const [selectedService, setSelectedService] = useState(serviceChoices[0]);
  const [selectedLevel, setSelectedLevel] = useState(levelChoices[0]);
  const [subject, setSubject] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [numberOfPages, setNumberOfPages] = useState('100');
  const [deadline, setDeadline] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const liveMessage = useMemo(() => {
    const lines = [
      `Hello ${siteConfig.businessName}, I would like a fixed quote for an enquiry.`,
      `Service: ${selectedService}`,
      `Course / Level: ${selectedLevel}`,
      subject.trim() ? `Subject: ${subject.trim()}` : null,
      quantity.trim() ? `No. of Records / Assignments: ${quantity.trim()}` : null,
      numberOfPages.trim() ? `Approx. No. of Pages: ${numberOfPages.trim()}` : null,
      deadline.trim() ? `Required Date: ${deadline.trim()}` : null,
      notes.trim() ? `Details: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [selectedService, selectedLevel, subject, quantity, numberOfPages, deadline, notes]);

  const waUrl = buildWhatsAppUrl(liveMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(liveMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted context; direct WhatsApp link remains active
    }
  };

  return (
    <section
      id="quick-quote"
      aria-labelledby="quick-quote-heading"
      className="py-16 sm:py-20 bg-[#0a1730] border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-amber-300">Instant WhatsApp Quote Builder</p>
          <h2
            id="quick-quote-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
          >
            Get Your Clear Price Details on WhatsApp
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Pick what you need below and watch your WhatsApp message prepare automatically. Send it
            directly to{' '}
            <span className="text-white font-semibold tabular-nums">
              {siteConfig.whatsappRawDisplay}
            </span>{' '}
            along with photos of your syllabus or instructions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Controls */}
          <div className="lg:col-span-7 rounded-2xl bg-[#071124] border border-white/10 p-6 sm:p-7 space-y-6">
            {/* Service selector */}
            <div>
              <p className="text-xs font-semibold text-slate-200 mb-2.5">What do you need?</p>
              <div className="flex flex-wrap gap-2">
                {serviceChoices.map((service) => {
                  const active = selectedService === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                        active
                          ? 'bg-[#f6c445] text-[#071124] font-semibold'
                          : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white hover:border-white/25'
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Course level selector */}
            <div>
              <p className="text-xs font-semibold text-slate-200 mb-2.5">Course / Academic Level</p>
              <div className="flex flex-wrap gap-2">
                {levelChoices.map((level) => {
                  const active = selectedLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedLevel(level)}
                      aria-pressed={active}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                        active
                          ? 'bg-white text-[#071124] font-semibold'
                          : 'bg-[#0d1d3a] text-slate-300 border border-white/10 hover:text-white'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subject, Quantity, No. of Pages, Deadline inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="qq-subject" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="qq-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Physics, Botany"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-amber-400"
                />
              </div>

              <div>
                <label htmlFor="qq-qty" className="block text-xs font-medium text-slate-300 mb-1.5">
                  No. of Records
                </label>
                <input
                  id="qq-qty"
                  type="number"
                  min={1}
                  max={50}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white focus:border-amber-400 tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="qq-pages" className="block text-xs font-medium text-slate-300 mb-1.5">
                  No. of Pages
                </label>
                <input
                  id="qq-pages"
                  type="number"
                  min={1}
                  max={1000}
                  value={numberOfPages}
                  onChange={(e) => setNumberOfPages(e.target.value)}
                  placeholder="e.g., 100"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="qq-date" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Submission Date
                </label>
                <input
                  id="qq-date"
                  type="date"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white focus:border-amber-400 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label htmlFor="qq-notes" className="block text-xs font-medium text-slate-300 mb-1.5">
                Any Specific Notes (diagrams, format, locality in Hyderabad)
              </label>
              <input
                id="qq-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., 12 experiments with pencil diagrams, Tarnaka pickup"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0d1d3a] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-amber-400"
              />
            </div>
          </div>

          {/* Live WhatsApp Message Preview Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#071124] border border-amber-400/35 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400 pb-3 border-b border-white/10">
                <span className="font-semibold text-amber-300">Your WhatsApp Message Preview</span>
                <span className="tabular-nums text-slate-300">{siteConfig.whatsappRawDisplay}</span>
              </div>

              <pre className="mt-4 p-4 rounded-xl bg-[#0d1d3a] border border-white/10 text-xs sm:text-sm text-slate-200 whitespace-pre-wrap font-sans leading-relaxed min-h-[170px]">
                {liveMessage}
              </pre>

              <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                Opens WhatsApp with your details pre-filled. You can attach lab manual photos or
                question PDFs directly in the chat.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#f6c445] text-[#071124] text-sm font-semibold hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-white/8 border border-white/15 text-slate-200 text-xs font-medium hover:bg-white/15 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
