import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { StudioNote } from '@/types/site';
import { useRouter } from '@/context/RouterContext';
import { setScrollLock } from '@/utils/smoothScroll';

interface StudioNoteModalProps {
  note: StudioNote | null;
  onClose: () => void;
}

export function StudioNoteModal({ note, onClose }: StudioNoteModalProps) {
  const { navigate } = useRouter();

  useEffect(() => {
    if (!note) return;
    setScrollLock('studio-note-modal', true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      setScrollLock('studio-note-modal', false);
      window.removeEventListener('keydown', onKey);
    };
  }, [note, onClose]);

  if (!note) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={note.title}
      className="fixed inset-0 z-[130] flex items-center justify-end bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <article
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full bg-surface text-primary border-l border-hairline overflow-y-auto px-6 sm:px-12 py-8 sm:py-10 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-4 pb-6 border-b border-hairline">
            <p className="font-mono-data text-xs text-muted">
              Studio Note · {note.category} · {note.readTime}
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio note"
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-primary hover:bg-elevated transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <header className="pt-10 pb-8 space-y-5">
            <p className="font-mono-data text-xs text-brand-red-safe">
              {note.date} · By {note.author}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.03] text-balance">
              {note.title}
            </h2>
            <p className="font-editorial italic text-xl text-secondary leading-snug">
              {note.excerpt}
            </p>
          </header>

          <div className="space-y-6 text-base text-secondary leading-[1.72]">
            {note.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-muted">Studio note · CircleHq</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate('/contact');
            }}
            className="inline-flex items-center gap-2 px-5 h-10 rounded-full bg-[#FF0000] text-white text-xs font-medium hover:bg-[#cc0000] transition-colors"
          >
            <span>Discuss a project</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </article>
    </div>
  );
}
