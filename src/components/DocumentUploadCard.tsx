import { useState, useRef, type ChangeEvent, type DragEvent } from 'react';
import {
  Upload,
  FileText,
  Image as ImageIcon,
  X,
  ShieldCheck,
  MessageCircle,
  Mail,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const ACCEPTED_TYPES = [
  '.pdf',
  '.doc',
  '.docx',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
];
const MAX_SIZE_MB = 25;

interface SelectedFileInfo {
  name: string;
  sizeLabel: string;
  type: string;
  isImage: boolean;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function DocumentUploadCard({ id = 'upload-requirements' }: { id?: string }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [files, setFiles] = useState<SelectedFileInfo[]>([]);
  const [notes, setNotes] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    const next: SelectedFileInfo[] = [];

    for (let i = 0; i < fileList.length; i++) {
      const f = fileList[i];
      const ext = `.${f.name.split('.').pop()?.toLowerCase() ?? ''}`;
      if (!ACCEPTED_TYPES.includes(ext)) {
        setError(`Unsupported file "${f.name}". Please upload PDF, DOC, DOCX, or image files.`);
        continue;
      }
      if (f.size > MAX_SIZE_MB * 1024 * 1024) {
        setError(`"${f.name}" exceeds the ${MAX_SIZE_MB} MB limit.`);
        continue;
      }
      next.push({
        name: f.name,
        sizeLabel: formatFileSize(f.size),
        type: ext.replace('.', '').toUpperCase(),
        isImage: ['.jpg', '.jpeg', '.png', '.webp'].includes(ext),
      });
    }

    if (next.length > 0) {
      setFiles((prev) => [...prev, ...next].slice(0, 6));
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    processFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const preparedSummary = [
    `Hello ${siteConfig.businessName}!`,
    '',
    'I have prepared my academic documents to share for a quotation:',
    files.length > 0
      ? `• Selected Files (${files.length}): ${files.map((f) => `${f.name} (${f.sizeLabel})`).join(', ')}`
      : '• Documents: Ready to attach in chat',
    notes.trim() ? `• Requirements / Deadline: ${notes.trim()}` : '• Requirements: Please advise timeline and pricing.',
    '',
    '(I will attach the file(s) directly in this chat.)',
  ].join('\n');

  const emailSubject = encodeURIComponent(`Document Requirements – ${siteConfig.businessName}`);
  const emailBody = encodeURIComponent(preparedSummary);

  return (
    <div
      id={id}
      className="scroll-mt-24 rounded-2xl bg-white border border-[#CBD5E1] shadow-md overflow-hidden"
    >
      <div className="bg-gradient-to-r from-[#0B1B34] to-[#12326B] text-white px-6 py-5 border-b border-[#14B8A6]/40">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2DD4BF]">
          Prepare &amp; Share Files
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-white">
          Upload Your Requirements
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#CBD5E1]">
          Select PDF, DOC, DOCX, or photo files of your syllabus, manual, or assignment prompt to
          prepare a direct WhatsApp or email handover.
        </p>
      </div>

      <div className="p-6 space-y-5">
        {/* Drop Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`rounded-2xl border-2 border-dashed p-7 text-center transition-all cursor-pointer ${
            dragActive
              ? 'border-[#0D9488] bg-[#EAF6F5]'
              : 'border-[#94A3B8] bg-[#F4F7FB] hover:border-[#1D4ED8] hover:bg-[#EEF4FA]'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_TYPES.join(',')}
            onChange={handleChange}
            className="hidden"
            aria-label="Upload PDF, DOC, DOCX, or image requirement files"
          />
          <div className="w-12 h-12 rounded-2xl bg-[#0B1B34] text-[#2DD4BF] flex items-center justify-center mx-auto mb-3 shadow-sm">
            <Upload className="w-5 h-5" aria-hidden="true" />
          </div>
          <p className="text-sm font-bold text-[#0B1B34]">
            Click to choose files or drag &amp; drop here
          </p>
          <p className="text-xs text-[#475569] mt-1">
            Supports PDF, DOC, DOCX, JPG, PNG, WEBP · Up to {MAX_SIZE_MB} MB each (max 6 files)
          </p>
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-xl bg-[#F8F5EE] border border-[#D4AF37] px-4 py-2.5 text-xs text-[#0B1B34]">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Selected Files List */}
        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
              Selected Files ({files.length})
            </p>
            <ul className="space-y-2">
              {files.map((file, idx) => (
                <li
                  key={`${file.name}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#EAF6F5] border border-[#99F6E4] px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {file.isImage ? (
                      <ImageIcon className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                    ) : (
                      <FileText className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    )}
                    <span className="font-semibold text-[#0B1B34] truncate">{file.name}</span>
                    <span className="text-[#475569] shrink-0">
                      {file.type} · {file.sizeLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="text-[#475569] hover:text-[#0B1B34] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Optional Notes */}
        <div>
          <label
            htmlFor={`${id}-notes`}
            className="block text-xs font-semibold uppercase tracking-wider text-[#0B1B34] mb-1.5"
          >
            Notes / Subject / Deadline (Optional)
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., B.Tech CSE 120-page lab record with diagrams, needed by Monday"
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none resize-none"
          />
        </div>

        {/* Clear Privacy Notice */}
        <div className="rounded-xl bg-[#EEF4FA] border border-[#BFDBFE] p-3.5 flex items-start gap-2.5 text-xs text-[#334155]">
          <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#0B1B34]">Privacy &amp; Direct Transfer Notice:</strong> Files
            selected here stay privately on your device—this browser preview does not upload files
            to a public server. After tapping WhatsApp or Email below, attach your selected file(s)
            directly in the chat or email for secure handling.
          </p>
        </div>

        {/* Direct Actions */}
        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(preparedSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Share Details via WhatsApp</span>
          </a>
          <a
            href={`mailto:${siteConfig.email}?subject=${emailSubject}&body=${emailBody}`}
            className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B1B34] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Mail className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Send via Email</span>
          </a>
        </div>

        {files.length > 0 && (
          <p className="flex items-center gap-1.5 text-xs text-[#0D9488] font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>File list added to your message summary — remember to attach the files in WhatsApp or Email.</span>
          </p>
        )}
      </div>
    </div>
  );
}
