// Temporary internal page (step 2) to review design tokens & UI primitives.
// Strings here are dev-only and intentionally not translated.
import { ArrowRight, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import WindowFrame from '@/components/ui/WindowFrame';
import Image from '@/components/ui/Image';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import Quote from '@/components/ui/Quote';
import SectionTitle from '@/components/ui/SectionTitle';
import SubwayTilePattern from '@/components/ui/SubwayTilePattern';
import EncausticStrip from '@/components/ui/EncausticStrip';
import Reveal from '@/components/ui/Reveal';
import Logo from '@/components/brand/Logo';
import MoodIcon from '@/components/mood/MoodIcon';
import Seo from '@/components/layout/Seo';

const swatches = [
  ['green', 'bg-dayin-green text-dayin-cream', '#395F41'],
  ['cream', 'bg-dayin-cream text-dayin-ink', '#F0F1E3'],
  ['tile', 'bg-dayin-tile text-dayin-ink ring-1 ring-dayin-ink/10', '#FAF8F2'],
  ['ink', 'bg-dayin-ink text-dayin-tile', '#1E2B22'],
  ['sage', 'bg-dayin-sage text-dayin-ink', '#7E9C7A'],
  ['mist', 'bg-dayin-mist text-dayin-ink', '#E4EBD9'],
  ['cognac', 'bg-dayin-cognac text-dayin-tile', '#94532F'],
  ['oak', 'bg-dayin-oak text-dayin-ink', '#CDB48A'],
  ['lantern', 'bg-dayin-lantern text-dayin-ink', '#F6DDA8'],
];

const moods = ['Smile', 'PartyPopper', 'CloudRain', 'Wind', 'Flame', 'Compass'];

function Block({ title, children, className = '' }) {
  return (
    <section className={`py-12 ${className}`}>
      <Container>
        <h2 className="mb-6 text-2xl text-dayin-green">{title}</h2>
        {children}
      </Container>
    </section>
  );
}

export default function Styleguide() {
  return (
    <div>
      <Seo page="styleguide" noindex />
      <Block title="Colors">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map(([name, cls, hex]) => (
            <div key={name} className={`rounded-window p-4 ${cls}`}>
              <p className="font-heading font-bold">{name}</p>
              <p className="text-sm">{hex}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typography">
        <SectionTitle
          as="h1"
          eyebrow="coffee · matcha · brunch"
          title="enjoy your today's mood"
          description="quán cafe màu xanh lá để bạn tận hưởng một ngày thường nhật, thật bình yên"
        />
        <div className="mt-10">
          <SectionTitle eyebrow="mood menu" title="hôm nay bạn thấy thế nào?" />
        </div>
        <h3 className="mt-8 text-2xl text-dayin-green">H3 · Quicksand 700</h3>
        <p className="mt-4 max-w-2xl">
          Be Vietnam Pro 400. Tiếng Việt có dấu: ắ ằ ẳ ẵ ặ ơ ư đ. Không gian xanh lá, có góc làm
          việc, 4 kệ sách và board game.
        </p>
        <Quote className="mt-8" cite="day·in">
          một ô cửa kính nhiều màu xanh, lọt thỏm giữa hương thơm của những trang sách
        </Quote>
      </Block>

      <Block title="Buttons & badges">
        <div className="flex flex-wrap items-center gap-4">
          <Button icon={MapPin}>Chỉ đường</Button>
          <Button variant="outline-green" icon={ArrowRight}>
            Xem menu
          </Button>
          <Button variant="solid" size="sm">
            Solid sm
          </Button>
        </div>
        <div className="on-green mt-6 flex flex-wrap items-center gap-4 rounded-window bg-dayin-green p-6">
          <Button>Xem menu</Button>
          <Button variant="outline-cream" icon={MapPin}>
            Chỉ đường
          </Button>
          <Badge variant="open">đang mở · đến 22:00</Badge>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Badge variant="new">mới</Badge>
          <Badge variant="signature">signature</Badge>
          <Badge variant="best-seller">best seller</Badge>
          <Badge variant="mood">mood</Badge>
          <Badge variant="closed">đã đóng cửa</Badge>
        </div>
      </Block>

      <Block title="Window frames" className="relative">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <WindowFrame panes={1}>
            <ImagePlaceholder icon="CupSoda" label="Matcha Latte" />
          </WindowFrame>
          <WindowFrame panes={2}>
            <ImagePlaceholder icon="Croissant" label="Sourdough Cinnamon Bun" tone="sage" />
          </WindowFrame>
          <WindowFrame panes={4} aspect="3 / 4">
            <Image
              src="/images/goclamviec2.jpg"
              alt="Nội thất day·in"
              width="900"
              height="1200"
              fallbackIcon="Leaf"
            />
          </WindowFrame>
          <WindowFrame panes={1} glow aspect="1 / 1">
            <ImagePlaceholder icon="Leaf" label="glow lantern" />
          </WindowFrame>
        </div>
      </Block>

      <EncausticStrip />

      <section className="relative overflow-hidden bg-dayin-tile py-16">
        <SubwayTilePattern />
        <Container className="relative">
          <h2 className="text-2xl text-dayin-green">Subway tile pattern</h2>
        </Container>
      </section>

      <EncausticStrip height={12} />

      <Block title="Logo & mood icons" className="bg-dayin-mist">
        <div className="flex flex-wrap items-center gap-8">
          <div className="rounded-window bg-dayin-green p-4">
            <Logo variant="on-green" className="h-16" />
          </div>
          <Logo variant="on-light" className="h-16" />
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          {moods.map((m) => (
            <MoodIcon key={m} icon={m} label={m} />
          ))}
          <MoodIcon icon="Compass" size="lg" label="lost" />
        </div>
      </Block>

      <Block title="Reveal (fade-up)">
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 0.1, 0.2].map((d) => (
            <Reveal key={d} delay={d} className="rounded-window bg-dayin-mist p-8">
              delay {d}s
            </Reveal>
          ))}
        </div>
      </Block>
    </div>
  );
}
