import Container from '@/components/ui/Container';
import SectionTitle from '@/components/ui/SectionTitle';
import SubwayTilePattern from '@/components/ui/SubwayTilePattern';

/** Top banner for inner pages (h1). */
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <div className="relative isolate overflow-hidden border-b border-dayin-sage/30 bg-dayin-mist py-14 md:py-20">
      <SubwayTilePattern className="-z-10" />
      <Container>
        <SectionTitle as="h1" eyebrow={eyebrow} title={title} description={description} />
        {children}
      </Container>
    </div>
  );
}
