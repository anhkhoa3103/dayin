import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLang } from '@/i18n/context';
import useFocusTrap from '@/hooks/useFocusTrap';
import pick from '@/utils/pick';
import Image from '@/components/ui/Image';

const ctrl =
  'flex h-12 w-12 items-center justify-center rounded-full border border-dayin-cream/40 text-dayin-cream transition-shadow hover:shadow-lantern';

/**
 * Keyboard-friendly photo viewer: Esc closes, ←/→ navigate, focus is trapped and restored.
 * `index` null = closed.
 */
export default function Lightbox({ photos, index, onClose, onIndex }) {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const open = index != null && photos.length > 0;
  useFocusTrap(ref, open, onClose);

  const n = photos.length;
  const go = (delta) => onIndex((index + delta + n) % n);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % n);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, index, n, onIndex]);

  if (!open) return null;
  const photo = photos[index];
  const alt = pick(photo.alt, lang);

  return (
    <div
      ref={ref}
      role="dialog"
      tabIndex={-1}
      aria-modal="true"
      aria-label={t('space.lightbox')}
      className="on-green fixed inset-0 z-50 flex flex-col bg-dayin-ink/95 text-dayin-cream"
    >
      <div className="flex items-center justify-between p-4 md:p-6">
        <p aria-live="polite" className="text-sm">
          {t('space.counter', { i: index + 1, n })}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('space.close')}
          className={ctrl}
          data-autofocus
        >
          <X aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      <figure className="flex min-h-0 flex-1 flex-col items-center justify-center px-4 md:px-20">
        <div className="relative h-full max-h-[75vh] w-full max-w-5xl">
          <Image
            key={photo.id}
            src={photo.src}
            alt={alt}
            width={photo.width}
            height={photo.height}
            fit="contain"
            fallbackIcon="Leaf"
            className="rounded-window"
          />
        </div>
        <figcaption className="mt-4 max-w-2xl text-center text-base">{alt}</figcaption>
      </figure>

      <div className="flex items-center justify-center gap-4 p-4 md:p-6">
        <button type="button" onClick={() => go(-1)} aria-label={t('space.prev')} className={ctrl}>
          <ChevronLeft aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t('space.next')} className={ctrl}>
          <ChevronRight aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
