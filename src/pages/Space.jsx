import { useState } from 'react';
import { useLang } from '@/i18n/context';
import { getGallery } from '@/services/siteService';
import useService from '@/hooks/useService';
import pick from '@/utils/pick';
import Seo from '@/components/layout/Seo';
import PageHeader from '@/components/layout/PageHeader';
import Container from '@/components/ui/Container';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import Quote from '@/components/ui/Quote';
import Reveal from '@/components/ui/Reveal';
import Lightbox from '@/components/space/Lightbox';

export default function Space() {
  const { t, lang } = useLang();
  const gallery = useService(getGallery) ?? [];
  const photos = gallery.filter((g) => g.type === 'photo');
  const [index, setIndex] = useState(null);

  return (
    <>
      <Seo page="space" />
      <PageHeader
        eyebrow={t('space.eyebrow')}
        title={t('space.title')}
        description={t('space.description')}
      />
      <Container className="py-12 md:py-16">
        <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
          {gallery.map((entry) => {
            if (entry.type === 'quote') {
              return (
                <Reveal as="li" key={entry.id} className="mb-8 break-inside-avoid">
                  <div className="rounded-window bg-dayin-mist p-8">
                    <Quote>{pick(entry.text, lang)}</Quote>
                  </div>
                </Reveal>
              );
            }
            const photoIndex = photos.indexOf(entry);
            const alt = pick(entry.alt, lang);
            return (
              <Reveal as="li" key={entry.id} className="mb-8 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setIndex(photoIndex)}
                  aria-label={t('space.openPhoto', { alt })}
                  className="block w-full rounded-window text-left transition-shadow hover:shadow-lantern"
                >
                  <WindowFrame panes={entry.panes ?? 1} aspect={`${entry.width} / ${entry.height}`}>
                    <Image
                      src={entry.src}
                      alt={alt}
                      width={entry.width}
                      height={entry.height}
                      objectPosition={entry.objectPosition}
                      fallbackIcon="Leaf"
                      fallbackTone={photoIndex % 2 ? 'sage' : 'mist'}
                    />
                  </WindowFrame>
                </button>
              </Reveal>
            );
          })}
        </ul>
      </Container>
      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  );
}
