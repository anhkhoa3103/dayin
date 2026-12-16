# Prompt build Frontend website day·in Cafe & Brunch (React)

> Dán toàn bộ nội dung dưới đây vào CLI. Trước khi chạy, đặt các ảnh ở mục 0 vào đúng thư mục.

---

## 0. Chuẩn bị asset (làm tay trước khi chạy)
Tạo thư mục `public/images/` và đặt ảnh theo đúng tên sau:

| File | Nội dung |
|---|---|
| `logo-dayin.png` | Logo "day·in" chữ kem trên nền xanh |
| `storefront.jpg` | Mặt tiền: tường sage, cửa sổ khung trắng, mái hiên kem, bàn ghế sắt ngoài trời |
| `interior-window.jpg` | Nội thất: tường xanh, dãy cửa sổ nhìn ra vườn, đèn lồng giấy, sàn gạch bông, bàn có cờ vua (dùng cho hero) |
| `bar-counter.jpg` | Quầy bar gỗ sáng, đèn cầu, tường gạch thẻ trắng |
| `mood-mural.jpg` | Tường mural "Enjoy your today's mood" và sofa da cognac (ảnh đang có chữ chèn ở góc dưới) |
| `bookshelf.jpg` | Góc kệ sách, cửa kính nhìn ra lá cọ (ảnh đang có chữ chèn) |

Hai ảnh `mood-mural.jpg` và `bookshelf.jpg` đang có caption chèn đè lên. Khi dùng, crop bằng `object-position` để giấu phần chữ, hoặc chỉ dùng trong gallery. **Không** dùng hai ảnh này cho hero.

Còn thiếu các asset sau, giai đoạn này dùng placeholder và chừa sẵn đường dẫn:
- Ảnh món: `public/images/menu/*.jpg`
- Line-art nhân vật tâm trạng: `public/images/moods/*.svg`
- Logo SVG: `public/images/logo-dayin.svg`

---

## 1. Bối cảnh
Bạn là senior frontend engineer. Hãy build **frontend website giới thiệu** cho **day·in Cafe & Brunch**, một quán café và brunch ở Phú Mỹ Hưng, TP.HCM.
- Chủ lực của quán là **matcha**, có bánh cinnamon bun và brunch.
- Không gian xanh lá, có góc làm việc, 4 kệ sách, board game.
- Slogan: **"Enjoy your today's mood"**. Câu phụ: "Whatever your mood the drink is here for you". Bio: "quán cafe màu xanh lá để bạn tận hưởng một ngày thường nhật, thật bình yên".
- Quán hiện chưa có website. Kênh chính là Instagram/TikTok/Threads `@dayincafe` và Facebook.

Phạm vi giai đoạn này:
- **Chỉ làm FE**, không có backend. Mọi dữ liệu đọc từ JSON tĩnh trong `src/data/`, đặt sau một lớp service để sau này đổi sang API mà không phải sửa UI.
- **Song ngữ Việt và Anh ngay từ đầu.** Tiếng Việt là mặc định. Khu Phú Mỹ Hưng có nhiều khách nước ngoài.
- Chỉ có **một địa điểm**.

## 2. Tech stack (đã chốt)
- **React 18 + Vite**, viết bằng **JavaScript (JSX)**.
- **React Router v6**, routes ở mục 5.
- **Tailwind CSS v3**. Design token khai báo trong `tailwind.config.js` theo mục 3.
- **Framer Motion** cho animation nhẹ.
- **lucide-react** cho icon.
- **react-helmet-async** cho meta/SEO.
- Font load bằng `<link>` trong `index.html` từ Google Fonts, kèm `display=swap` và subset `vietnamese`:
  - **Quicksand** 600/700 cho tiêu đề.
  - **Be Vietnam Pro** 400/500/600 cho nội dung, kể cả chữ nghiêng 400 italic.
- ESLint + Prettier.
- Không dùng UI kit (MUI, Antd...). Không dùng thư viện i18n nặng, tự viết context nhỏ (xem mục 4).

## 3. Design system: "day·in Green Window"
**Tinh thần:** café bistro châu Âu đặt trong một khu vườn nhiệt đới.
- Chủ đạo là **xanh lá đậm và trắng kem**.
- Điểm thêm gạch thẻ trắng, sàn gạch bông đen trắng, gỗ ấm, da cognac và ánh đèn lồng giấy.
- Cảm giác bình yên, chậm, nhiều ánh sáng ban ngày. Chất vui đến từ tranh line-art tâm trạng.
- **Không** dùng pastel dễ thương, neon, glassmorphism hay gradient sặc sỡ.

### Màu (khai báo trong `theme.extend.colors.dayin`)
```js
green:   '#395F41', // màu thương hiệu: nền logo, footer, header khi scroll, mảng lớn
cream:   '#F0F1E3', // chữ trên nền green (màu chữ logo)
tile:    '#FAF8F2', // nền chính (gạch thẻ trắng)
ink:     '#1E2B22', // chữ chính
sage:    '#7E9C7A', // nền phụ, viền, tông mặt tiền
mist:    '#E4EBD9', // nền section nhạt
cognac:  '#94532F', // CTA, hover, link (da sofa)
oak:     '#CDB48A', // nhấn gỗ, viền thẻ
lantern: '#F6DDA8', // glow đèn lồng, highlight
```

Quy tắc phối màu (tỉ lệ tương phản đã kiểm tra, đều đạt WCAG AA):
| Chữ | Nền | Tỉ lệ |
|---|---|---|
| `cream` | `green` | 6,4 |
| `ink` | `tile` | 13,9 |
| `tile` | `cognac` (nút CTA) | 5,6 |
| `green` | `tile` | 6,9 |
| `ink` | `sage` | 4,9 |

**Không** đặt chữ `sage` hoặc `oak` trên nền sáng.

### Typography
- **Tiêu đề H1–H3:** Quicksand 700, `tracking-tight`. Scale:
  - H1: `clamp(2.5rem, 6vw, 4.75rem)`
  - H2: `clamp(1.75rem, 3.5vw, 2.75rem)`
- **Nội dung:** Be Vietnam Pro 400, `leading-relaxed`, cỡ 16–18px.
- **Nhãn, eyebrow, tagline:** viết **chữ thường**, dùng dấu "·" như logo. Ví dụ: "coffee · matcha · brunch".
- **Trích dẫn kiểu caption:** Be Vietnam Pro italic, màu `green`, có dấu ngoặc kép. Ví dụ: *"một ô cửa kính nhiều màu xanh, lọt thỏm giữa hương thơm của những trang sách"*. Component `Quote`.

### Hoạ tiết lấy từ quán (bắt buộc dùng nhất quán)
1. **Khung cửa sổ (`WindowFrame`), motif chính.** Ảnh nằm trong khung viền `tile`/trắng dày khoảng 10–14px, bo góc nhỏ 6px, đổ bóng mềm. Có prop `panes` (1 | 2 | 4) để vẽ thanh chia ô mảnh màu trắng đè lên ảnh, giống cửa sổ chia ô của quán.
2. **Gạch thẻ trắng (`SubwayTilePattern`).** Pattern SVG gạch subway (xếp so le), nét `sage` opacity khoảng 12%. Làm nền cho 1–2 section.
3. **Gạch bông (`EncausticStrip`).** Dải pattern caro/hoa nhỏ đen trắng, cao 12–16px, làm divider giữa vài section. Dùng tối đa 2–3 lần trên Home.
4. **Glow đèn lồng.** Vòng tròn mờ màu `lantern` (blur lớn, opacity 30–40%) phía sau ảnh nổi bật. Nút có glow `lantern` khi hover.
5. **Line-art tâm trạng (`MoodIcon`).**
   - Chưa có file gốc. Dùng icon lucide nét mảnh màu `cream` trên nền `green` làm placeholder: Smile, PartyPopper, CloudRain, Wind, Flame.
   - Component nhận prop `src` để sau này thay bằng SVG thật trong `public/images/moods/`.
   - **Tuyệt đối không tự vẽ lại hay mô phỏng các nhân vật của quán.**
6. **Dải xanh.** Footer và header khi scroll dùng nền `green`, chữ `cream`.

Animation tiết chế: fade-up khi phần tử vào viewport, glow sáng dần khi hover. Tôn trọng `prefers-reduced-motion`.

### Logo
Component `Logo`:
- Mặc định dùng ảnh `/images/logo-dayin.svg`, nếu không có thì fallback sang `/images/logo-dayin.png`.
- Prop `variant`: `on-green` (giữ nguyên ảnh) hoặc `on-light`.
  - Khi chưa có SVG: biến thể `on-light` hiển thị logo PNG trong một ô vuông bo góc nền `green`.
  - Khi đã có SVG: đổi `fill` sang `green`.
- **Không** dựng lại wordmark bằng font. Chữ "d" có nét vẽ riêng.
- Alt: "day·in cafe & brunch".

## 4. Dữ liệu và i18n

### i18n
- `src/i18n/vi.js` và `src/i18n/en.js` chứa toàn bộ string UI.
- `LanguageContext` lưu ngôn ngữ đang chọn trong `localStorage`, có try/catch. Hook `useT()` trả về hàm `t('key')`.
- Nút chuyển "VI / EN" đặt trên header.
- Gắn `<html lang>` theo ngôn ngữ đang chọn.
- Các trường nội dung trong JSON có dạng `{ "vi": "...", "en": "..." }`. Helper `pick(field, lang)` lấy đúng ngôn ngữ.

### `site.json`
```json
{
  "name": "day·in cafe & brunch",
  "slogan": { "vi": "enjoy your today's mood", "en": "enjoy your today's mood" },
  "bio": { "vi": "quán cafe màu xanh lá để bạn tận hưởng một ngày thường nhật, thật bình yên",
           "en": "a little green café for a calm, ordinary day" },
  "address": "Đ. Tôn Dật Tiên, Khu đô thị Phú Mỹ Hưng, Tân Hưng, Hồ Chí Minh 700000, Việt Nam",
  "wayfinding": { "vi": "Tầng trệt chung cư Garden Court, mặt tiền xanh lá có mái hiên kem",
                  "en": "Ground floor of Garden Court, look for the green front with cream awnings" },
  "lat": 10.723054, "lng": 106.7157649,
  "hours": { "open": "07:00", "close": "22:00", "days": "Mo-Su" },
  "phone": "0904 108 896", "zalo": "0904108896", "phoneAlt": "0335 415 988",
  "social": {
    "instagram": "https://www.instagram.com/dayincafe/",
    "tiktok": "https://www.tiktok.com/@dayincafe",
    "threads": "https://www.threads.com/@dayincafe",
    "facebook": "https://www.facebook.com/profile.php?id=61565016307224"
  },
  "amenities": ["wifi", "o-dien", "ban-rong", "sofa", "ke-sach", "board-game", "van-phong-pham", "ngoi-ngoai-troi"]
}
```
- Nút "Chỉ đường" dùng `https://www.google.com/maps/search/?api=1&query={lat},{lng}`.
- Nhúng bản đồ bằng iframe `https://www.google.com/maps?q={lat},{lng}&z=17&output=embed`, đặt `loading="lazy"`.
- Map `amenities` sang nhãn hai ngôn ngữ kèm icon lucide trong `src/constants/amenities.js`.
- Trạng thái "Đang mở / Đã đóng cửa" tính phía client theo giờ `Asia/Ho_Chi_Minh`, viết trong `src/utils/openStatus.js`.

### `moods.json` (lấy từ mural trong quán)
```json
[
  { "id": "happy",   "label": { "vi": "Vui",       "en": "Happy" },   "drinkId": "mixnut-coffee",         "icon": "Smile",       "image": null },
  { "id": "excited", "label": { "vi": "Phấn khích", "en": "Excited" }, "drinkId": "cold-brew-lychee-rose", "icon": "PartyPopper", "image": null },
  { "id": "sad",     "label": { "vi": "Buồn",      "en": "Sad" },     "drinkId": "matcha-latte",          "icon": "CloudRain",   "image": null },
  { "id": "anxious", "label": { "vi": "Lo lắng",   "en": "Anxious" }, "drinkId": "yuzu-tea",              "icon": "Wind",        "image": null },
  { "id": "angry",   "label": { "vi": "Bực bội",   "en": "Angry" },   "drinkId": "dark-choco",            "icon": "Flame",       "image": null }
]
```
Mỗi mood có thêm trường `line`, là một câu ngắn hai ngôn ngữ, giọng thân mật, chữ thường. Bạn tự viết, ví dụ "hôm nay hơi buồn? một ly matcha latte êm êm nhé". Đánh dấu `"sample": true` để quán duyệt lại.

### `menu.json`
Gồm 4 nhóm: **Matcha**, **Coffee**, **Non-coffee**, **Bakes & Brunch**. Mỗi món có các trường `id, name, description {vi,en}, price, image, tags`. `tags` nhận các giá trị `signature`, `best-seller`, `new`, `mood`.

Các món thật đã biết (bắt buộc có, giữ nguyên tên):
- **Matcha:** Matcha Latte, Matcha Biscoff (`new`), Matcha Strawberry (`new`), Matcha Caramel (`new`)
- **Coffee:** Mixnut Coffee, Cold Brew, Cold Brew Lychee Rose
- **Non-coffee:** Yuzu Tea, Dark Choco
- **Bakes & Brunch:** Sourdough Cinnamon Bun, Cheesecake

Bạn bổ sung thêm vài món brunch mẫu hợp lý. Quy tắc cho dữ liệu menu:
- Giá trong khoảng 50.000–139.000đ.
- **Mọi món đều có `"sample": true`** cho tới khi có menu thật.
- Món có tag `mood` phải khớp với `drinkId` trong `moods.json`.
- Thêm trường `partner: "gardenkisses.bakeshop"` cho Cinnamon Bun. UI chỉ hiển thị credit này khi cờ `showPartnerCredit` trong `site.json` là `true`. Mặc định để `false`, chờ quán đồng ý.

Service đặt trong `src/services/` gồm `siteService.js`, `menuService.js`, `moodService.js`. Mỗi hàm trả về Promise để sau này thay bằng API.

## 5. Routes và trang
| Route | Trang | Nội dung chính |
|---|---|---|
| `/` | Home | 9 section theo thứ tự bên dưới |
| `/menu` | Menu | Tab hoặc filter theo nhóm, card món, badge signature/new, filter nhanh "theo tâm trạng" |
| `/khong-gian` | Space | Gallery ảnh trong `WindowFrame` (masonry), có lightbox đơn giản điều khiển được bằng bàn phím, xen các đoạn `Quote` |
| `/ghe-quan` | Visit | Địa chỉ, wayfinding, ảnh mặt tiền, giờ mở và trạng thái, bản đồ, gọi điện / Zalo / chỉ đường, tiện ích |
| `*` | 404 | Một `MoodIcon` "lạc đường", câu "hình như bạn đi lạc rồi", nút về trang chủ |

### Home: chi tiết từng section
1. **Header**
   - Bên trái là `Logo`. Menu gồm Menu · Không gian · Ghé quán. Có nút VI/EN và nút CTA "Chỉ đường" (nền cognac).
   - Khi ở trên hero: nền trong suốt, chữ `cream`. Khi đã scroll: nền `green`.
   - Mobile dùng drawer full màn hình nền `green`.
2. **Hero**
   - Full viewport. Ảnh `interior-window.jpg`, overlay gradient xanh đậm từ dưới lên để chữ dễ đọc.
   - Logo `on-green`. H1: "enjoy your today's mood". Dòng bio. Eyebrow "coffee · matcha · brunch".
   - Hai nút: "Xem menu" (nền cognac) và "Chỉ đường" (viền cream).
   - Badge nhỏ "Đang mở · đến 22:00", lấy từ `openStatus`.
3. **Mood Menu: "hôm nay bạn thấy thế nào?"**, tính năng chủ đạo.
   - Nền `green`, chữ `cream`. Câu phụ "whatever your mood, the drink is here for you".
   - Hàng 5 nút tâm trạng (`MoodIcon` + nhãn), dạng `role="radiogroup"` điều khiển được bằng phím mũi tên.
   - Khi chọn một tâm trạng, card đồ uống gợi ý hiện ra với ảnh trong `WindowFrame` (placeholder nếu chưa có ảnh), tên món, câu `line` và nút "Xem trong menu" (dẫn tới `/menu?mood=…`).
   - Chuyển cảnh crossfade. Mặc định chọn sẵn "happy".
4. **Matcha signature**
   - Nền `tile` có `SubwayTilePattern`. Lưới 4 card matcha (badge "mới" cho 3 vị mới).
   - Link "Xem toàn bộ menu".
5. **Bánh và brunch**
   - Chia 2 cột. Một bên là cinnamon bun lớn trong `WindowFrame` có glow `lantern`, bên kia là danh sách cheesecake và các món brunch.
   - Hiển thị credit đối tác theo cờ `showPartnerCredit`.
6. **Một ngày ở day·in**
   - Timeline ngang trên desktop, dọc trên mobile. Các mốc: 7:00 cà phê sáng → 10:00 brunch → 14:00 làm việc → 19:00 đọc sách → 22:00 hẹn mai gặp lại.
   - Mỗi mốc có icon, một dòng mô tả và món gợi ý.
   - Nền `mist`, có `EncausticStrip` phía trên.
7. **Góc làm việc**
   - Chia 2 cột. Bên trái là ảnh `bar-counter.jpg` hoặc `interior-window.jpg` trong `WindowFrame panes={2}`.
   - Bên phải là các điểm: bàn rộng đủ cho 2 laptop, ổ điện sát bàn, rổ đựng đồ, sofa có gối tựa, wifi.
8. **Đọc và chơi**
   - Ảnh `bookshelf.jpg`, crop để giấu phần chữ chèn.
   - Một `Quote` về ô cửa kính và trang sách.
   - Ba điểm nổi bật: 4 kệ sách với hàng trăm đầu sách, board game, văn phòng phẩm miễn phí.
9. **Ghé quán (rút gọn)**
   - Ảnh `storefront.jpg` kèm câu "tìm mặt tiền xanh lá có mái hiên kem", địa chỉ, giờ mở, các nút gọi / Zalo / chỉ đường.
   - Link sang `/ghe-quan`.

**Footer** nền `green`:
- Logo, slogan, địa chỉ, giờ mở, điện thoại.
- Icon Instagram, TikTok, Threads, Facebook.
- © năm hiện tại.
- Một `EncausticStrip` mảnh ở mép trên.

## 6. Cấu trúc thư mục
```
src/
  assets/            # svg pattern: subway tile, encaustic
  components/
    layout/          # Header, Footer, Layout, MobileNav, LanguageSwitch
    ui/              # Button, Badge, WindowFrame, SectionTitle, Quote, SubwayTilePattern, EncausticStrip, LanternGlow, Container, ImagePlaceholder
    menu/            # MenuCard, MenuFilter
    mood/            # MoodIcon, MoodPicker, MoodResult
    brand/           # Logo
  pages/             # Home, Menu, Space, Visit, NotFound
  sections/home/     # Hero, MoodMenu, MatchaSignature, BakesBrunch, DayTimeline, WorkCorner, ReadPlay, VisitPreview
  data/              # site.json, menu.json, moods.json, gallery.json
  services/          # siteService.js, menuService.js, moodService.js
  constants/         # amenities.js, routes.js
  hooks/             # useScrolled, useReducedMotion, useOpenStatus
  i18n/              # vi.js, en.js, LanguageContext.jsx
  utils/             # openStatus.js, pick.js, mapsUrl.js
  styles/            # index.css (Tailwind base + pattern)
```

## 7. Yêu cầu chất lượng
**Responsive**
- Thiết kế mobile-first, dùng breakpoint chuẩn của Tailwind.
- Kiểm tra ở 375px, 768px, 1280px và 1536px.
- Hàng nút Mood trên mobile cuộn ngang được, có snap.

**Hiệu năng**
- Ảnh dùng `loading="lazy"` (trừ ảnh hero, ảnh hero đặt `fetchpriority="high"`).
- Ảnh luôn có `width/height` hoặc `aspect-ratio` để không bị nhảy layout.
- Lazy-load route bằng `React.lazy`.
- Mục tiêu Lighthouse ≥ 90 cho Performance, Accessibility và SEO.

**SEO**
- Mỗi trang có title và description riêng qua Helmet, theo ngôn ngữ đang chọn, kèm Open Graph image (dùng `interior-window.jpg`).
- Home và Visit có JSON-LD `CafeOrCoffeeShop`: name, address, geo, openingHours `Mo-Su 07:00-22:00`, telephone, servesCuisine, sameAs (các link mạng xã hội).
- Thêm `robots.txt` và `sitemap.xml` tĩnh.

**Accessibility**
- HTML ngữ nghĩa, alt hai ngôn ngữ cho mọi ảnh.
- Focus ring màu `cognac` (khi trên nền `green` thì dùng `lantern`).
- Drawer, lightbox và Mood Picker điều khiển được hoàn toàn bằng bàn phím, có quản lý focus và đóng bằng phím Esc.
- Đạt chuẩn tương phản AA.

**Code**
- Component nhỏ.
- Không hardcode string UI trong JSX, lấy qua `t()`.
- Không hardcode màu ngoài token Tailwind.

**Ảnh**
- Không dùng ảnh stock hay ảnh AI.
- Chỗ thiếu ảnh dùng `ImagePlaceholder`: nền `mist` hoặc `sage`, icon lucide (CupSoda, Croissant, Leaf) và tên món, vẫn nằm trong `WindowFrame`.

## 8. Cách làm
1. Scaffold Vite + React. Cài dependencies, cấu hình Tailwind, font, ESLint/Prettier.
2. Dựng design token. Sau đó dựng các component `ui/`, `Logo` và `MoodIcon`. Tạo route tạm `/styleguide` để xem toàn bộ màu, chữ, khung cửa sổ, pattern và nút.
3. Làm i18n (context, vi/en), Layout (Header, Footer) và router.
4. Làm Home theo đúng thứ tự section. Sau đó làm Menu (kể cả `?mood=`), Space, Visit, 404.
5. Thêm SEO, JSON-LD, sitemap. Kiểm tra responsive, a11y và đủ hai ngôn ngữ. Chạy `npm run build` không có lỗi hay warning.
6. Viết `README.md` gồm:
   - Cách chạy dự án và cấu trúc thư mục.
   - Cách sửa menu, mood, giờ mở (sửa JSON).
   - Cách thay logo SVG, line-art nhân vật và ảnh món.
   - Danh sách asset còn thiếu.
   - Mục "Giả định".

Sau mỗi bước lớn, dừng lại tóm tắt những gì đã làm và liệt kê file đã tạo. Nếu gặp điểm chưa rõ, chọn phương án hợp lý nhất theo design system ở trên, ghi vào mục "Giả định" trong README, rồi làm tiếp.

## 9. Định nghĩa hoàn thành
- `npm run dev` chạy được, đủ 5 route cộng `/styleguide`, không có lỗi console.
- Home đúng thứ tự 9 section, đúng palette và đúng các hoạ tiết: khung cửa sổ, gạch thẻ, gạch bông, glow đèn lồng, dải xanh.
- Mood Menu hoạt động: chọn được bằng chuột và bàn phím, có link sang `/menu?mood=…` và menu lọc đúng.
- Chuyển VI/EN đổi toàn bộ UI và nội dung, ngôn ngữ được nhớ khi tải lại trang.
- Dữ liệu lấy hoàn toàn từ JSON qua service. Món và câu mood mẫu đều có `sample: true`.
- `npm run build` thành công. README ghi đủ các giả định và asset còn thiếu.
