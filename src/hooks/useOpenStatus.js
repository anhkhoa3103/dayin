import { useEffect, useState } from 'react';
import { getOpenStatus } from '@/utils/openStatus';

/** Open/closed status in Asia/Ho_Chi_Minh, refreshed every minute. */
export default function useOpenStatus(hours) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  return getOpenStatus(hours, now);
}
