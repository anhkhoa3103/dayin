import { useT } from '@/i18n/context';
import { ROUTES } from '@/constants/routes';
import Seo from '@/components/layout/Seo';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import LanternGlow from '@/components/ui/LanternGlow';
import MoodIcon from '@/components/mood/MoodIcon';

export default function NotFound() {
  const t = useT();
  return (
    <>
      <Seo page="notFound" noindex />
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <div className="relative isolate">
          <LanternGlow className="-inset-10" />
          <MoodIcon icon="Compass" size="lg" />
        </div>
        <h1 className="mt-8 text-h2 text-dayin-green">{t('notFound.title')}</h1>
        <p className="mt-4 max-w-md">{t('notFound.description')}</p>
        <Button to={ROUTES.home} className="mt-8">
          {t('notFound.home')}
        </Button>
      </Container>
    </>
  );
}
