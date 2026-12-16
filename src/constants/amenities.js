import { Wifi, PlugZap, LampDesk, Sofa, Library, Dices, PencilLine, Trees } from 'lucide-react';

/** Amenity ids from site.json -> icon + bilingual label. */
export const AMENITIES = {
  wifi: { icon: Wifi, label: { vi: 'Wifi miễn phí', en: 'Free wifi' } },
  'o-dien': { icon: PlugZap, label: { vi: 'Ổ điện sát bàn', en: 'Power outlets by the table' } },
  'ban-rong': { icon: LampDesk, label: { vi: 'Bàn rộng làm việc', en: 'Roomy work tables' } },
  sofa: { icon: Sofa, label: { vi: 'Sofa có gối tựa', en: 'Sofas with cushions' } },
  'ke-sach': { icon: Library, label: { vi: '4 kệ sách', en: '4 bookshelves' } },
  'board-game': { icon: Dices, label: { vi: 'Board game', en: 'Board games' } },
  'van-phong-pham': {
    icon: PencilLine,
    label: { vi: 'Văn phòng phẩm miễn phí', en: 'Free stationery' },
  },
  'ngoi-ngoai-troi': { icon: Trees, label: { vi: 'Chỗ ngồi ngoài trời', en: 'Outdoor seating' } },
};
