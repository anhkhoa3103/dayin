import { Coffee, Croissant, Laptop, BookOpen, Moon } from 'lucide-react';

/** "a day at day·in" milestones. Text lives in i18n under `day.items.<key>`. */
export const TIMELINE = [
  { key: 'morning', time: '07:00', icon: Coffee, itemId: 'day-in-special' },
  { key: 'brunch', time: '10:00', icon: Croissant, itemId: 'avocado-toast' },
  { key: 'work', time: '14:00', icon: Laptop, itemId: 'matcha-latte' },
  { key: 'read', time: '19:00', icon: BookOpen, itemId: 'yuzu-tea' },
  { key: 'night', time: '22:00', icon: Moon, itemId: 'sourdough-cinnamon-bun' },
];
