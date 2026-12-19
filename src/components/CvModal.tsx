import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export default function CvModal({ open, onClose, onDownload }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0C0C0F] text-zinc-900 dark:text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0C0C0F] px-6 py-4">
          <div>
            <h2 id="cv-modal-title" className="font-display text-lg font-bold">
              Curriculum Vitae — {PROFILE.fullName}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Preview or download the official PDF document.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-700 transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </button>
            {PROFILE.cvUrl && (
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Exact PDF Document Viewer */}
        <div className="bg-zinc-100 dark:bg-zinc-950">
          {PROFILE.cvUrl ? (
            <iframe
              src={`${PROFILE.cvUrl}#view=FitH`}
              title={`${PROFILE.fullName} Curriculum Vitae PDF`}
              className="h-[75vh] w-full border-0 bg-white"
            />
          ) : (
            <div className="p-10 text-center text-sm text-zinc-600 dark:text-zinc-400">
              No CV PDF file configured yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
