const variants = {
  new: 'bg-dayin-lantern text-dayin-ink',
  'must-try': 'bg-dayin-lantern text-dayin-ink',
  signature: 'bg-dayin-green text-dayin-cream',
  'best-seller': 'bg-dayin-cognac text-dayin-tile',
  mood: 'bg-dayin-mist text-dayin-green',
  neutral: 'bg-dayin-mist text-dayin-ink',
  open: 'bg-dayin-green text-dayin-cream',
  closed: 'bg-dayin-ink text-dayin-tile',
};

export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold lowercase leading-none ${variants[variant] ?? variants.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
