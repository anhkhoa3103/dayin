import { useT } from '@/i18n/context';
import useOpenStatus from '@/hooks/useOpenStatus';
import Badge from '@/components/ui/Badge';

export default function OpenStatusBadge({ hours, className = '' }) {
  const t = useT();
  const { isOpen, until } = useOpenStatus(hours);
  if (!until) return null;
  return (
    <Badge variant={isOpen ? 'open' : 'closed'} className={`text-sm ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${isOpen ? 'bg-dayin-lantern' : 'bg-dayin-oak'}`}
      />
      {t(isOpen ? 'status.open' : 'status.closed', { time: until })}
    </Badge>
  );
}
