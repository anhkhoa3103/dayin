import { CupSoda, Croissant, Leaf } from 'lucide-react';

const icons = { CupSoda, Croissant, Leaf };

const tones = {
  mist: 'bg-dayin-mist text-dayin-green',
  sage: 'bg-dayin-sage text-dayin-ink', // ink on sage: 4.9:1
};

/**
 * Stand-in for missing photos (menu items etc). No stock or AI imagery.
 */
export default function ImagePlaceholder({ icon = 'Leaf', label, tone = 'mist', className = '' }) {
  const Icon = icons[icon] ?? Leaf;
  return (
    <div
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      className={`flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center ${tones[tone]} ${className}`}
    >
      <Icon aria-hidden="true" className="h-10 w-10 md:h-12 md:w-12" strokeWidth={1.25} />
      {label && <span className="font-heading text-sm font-semibold md:text-base">{label}</span>}
    </div>
  );
}
