# day·in cafe & brunch — website (frontend)

Website giới thiệu cho **day·in Cafe & Brunch** (Phú Mỹ Hưng, TP.HCM). Chỉ có frontend, dữ liệu đọc từ JSON tĩnh qua lớp service. Song ngữ Việt (mặc định) / Anh.

Stack: React 18 + Vite 5 (JSX), React Router v6, Tailwind CSS v3, Framer Motion, lucide-react, react-helmet-async.

## Chạy dự án

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build ra dist/
npm run preview   # xem bản build
npm run lint      # ESLint
npm run format    # Prettier
```

Routes: `/` · `/menu` (hỗ trợ `?mood=happy|excited|sad|anxious|angry`) · `/khong-gian` · `/ghe-quan` · `/styleguide` (trang nội bộ, noindex) · mọi đường dẫn khác → 404.

> Khi deploy lên static hosting, cần cấu hình **SPA fallback** (mọi đường dẫn trả về `index.html`), ví dụ `_redirects` trên Netlify hoặc `rewrites` trên Vercel.

## Cấu trúc thư mục

```
public/
  images/            # ảnh thật của quán (xem "Asset")
  favicon.svg, robots.txt, sitemap.xml
src/
  components/
    layout/          # Header, Footer, Layout, MobileNav, LanguageSwitch, SocialLinks, Seo, PageHeader
    ui/              # Button, Badge, WindowFrame, SectionTitle, Quote, SubwayTilePattern, EncausticStrip,
                     # LanternGlow, Container, ImagePlaceholder, Image, Reveal
    menu/            # MenuCard (trang chủ), MenuRow, CategoryCard, CeremonialMatcha (trang Menu)
    mood/            # MoodIcon, MoodPicker, MoodResult
    brand/           # Logo
    visit/           # OpenStatusBadge, ContactActions
    space/           # Lightbox
  pages/             # Home, Menu, Space, Visit, NotFound, Styleguide
  sections/home/     # MoodHero, MatchaSignature, BakesBrunch, DayTimeline, WorkCorner, ReadPlay, VisitPreview
  data/              # site.json, menu.json, moods.json, gallery.json
  services/          # siteService.js, menuService.js, moodService.js (trả Promise)
  constants/         # amenities.js, routes.js, timeline.js
  hooks/             # useScrolled, useReducedMotion, useOpenStatus, useService, useFocusTrap
  i18n/              # vi.js, en.js, LanguageContext.jsx, context.js (useT, useLang), translate.js
  utils/             # openStatus.js, pick.js, mapsUrl.js, formatPrice.js, jsonLd.js, menu.js, assets.js
  styles/index.css   # Tailwind base, focus ring, reduced-motion
```

Design token nằm trong `tailwind.config.js` (`colors.dayin.*`, `font-heading`, `font-body`, `text-h1`, `text-h2`, `shadow-window`, `shadow-lantern`). Mở `/styleguide` để xem toàn bộ.

## Sửa nội dung (chỉ cần sửa JSON)

Mọi trường hai ngôn ngữ có dạng `{ "vi": "...", "en": "..." }`.

### Menu — `src/data/menu.json`
- `categories`: theo menu giấy: `matcha` (Matcha Daily Menu), `ceremonial` (Ceremonial Grade), `coffee`, `tea`, `cold-brew`, `chocolate`, `kombucha`, cộng `bakes-brunch` (chưa có trên menu giấy). `note` là dòng phụ dưới tên nhóm.
- `items[]`: `id`, `category`, `name` (đúng như menu giấy), `subtitle` (dòng chữ nhỏ in dưới tên, ví dụ "Coconut Coffee"), `description {vi,en}`, `price` (số, VND), `image`, `tags`, `sample`, và `imageTemp: true` nếu đang mượn ảnh món khác.
- `tags`: `must-try` (nhãn MUST TRY trên menu giấy), `signature`, `best-seller`, `new` (hiện badge) và `mood` (món được gợi ý theo tâm trạng).
- Món chép từ menu giấy có `sample: false` (tên, giá thật). Món `sample: true` (Mixnut Coffee, Yuzu Tea, Dark Choco từ tường mood; bánh/brunch) hiện dấu `*` và ghi chú "giá tham khảo" trên trang Menu.
- `ceremonial`: 7 loại matcha ceremonial (`matchas`: tên, nhà sản xuất, cách pha, mô tả) và 2 gợi ý MUST TRY (`recommendations`).
- `paperMenu`: 3 ảnh menu giấy gốc, hiện ở cuối trang Menu.
- Cinnamon Bun có `"partner": "gardenkisses.bakeshop"`. Credit chỉ hiện khi `showPartnerCredit: true` trong `site.json`.

### Mood — `src/data/moods.json`
- Mỗi mood: `id`, `label`, `drinkId`, `icon` (tên icon lucide tạm), `image` (line-art thật), `line` (câu gợi ý), `sample`.
- `drinkId` phải trùng `id` một món trong `menu.json`, và món đó phải có tag `mood`.
- Các câu `line` hiện là câu mẫu (`"sample": true`), cần quán duyệt.

### Giờ mở, địa chỉ, liên hệ — `src/data/site.json`
- `hours`: `{ "open": "07:00", "close": "22:00", "days": "Mo-Su" }`. Trạng thái "Đang mở / Đã đóng cửa" tự tính theo giờ `Asia/Ho_Chi_Minh` (hỗ trợ cả giờ đóng sau nửa đêm).
- `address`, `wayfinding`, `lat`, `lng`, `phone`, `phoneAlt`, `zalo`, `social`, `amenities`, `showPartnerCredit`.
- Nhãn và icon của tiện ích nằm trong `src/constants/amenities.js`.

### Gallery — `src/data/gallery.json`
Danh sách theo thứ tự hiển thị, gồm `photo` (`src`, `alt`, `width`, `height`, `panes`, `objectPosition`) và `quote` (`text`).

### Chữ giao diện — `src/i18n/vi.js`, `src/i18n/en.js`
Hai file phải có cùng bộ key. Dùng trong component: `const t = useT(); t('mood.title')`, có biến: `t('status.open', { time: '22:00' })`.

### Đổi sang API sau này
Chỉ cần sửa thân hàm trong `src/services/*.js` (đang `Promise.resolve(json)`) thành `fetch(...)`, giữ nguyên dạng dữ liệu. UI không phải sửa.

## Asset

**Ảnh tự nhận:** danh sách file trong `public/images/` do plugin `virtual:public-images` trong `vite.config.js` cung cấp. Khi `npm run dev` đang chạy, thêm hoặc xoá ảnh là trang tự tải lại với ảnh mới, không cần khởi động lại. Ảnh chưa có thì hiện `ImagePlaceholder`, không gửi request 404.

### Ảnh quán (trong `public/images/`)
Đường dẫn ảnh chung khai báo ở `src/utils/assets.js` (`IMAGES`). Muốn đổi ảnh thì sửa đường dẫn ở đó.

| File | Dùng ở |
|---|---|
| `goclamviec2.jpg` | Hero, gallery, ảnh Open Graph / JSON-LD |
| `main.png` | Ảnh tường mural trong section Mood Menu, gallery (đã xoá nút ">" của ảnh chụp màn hình) |
| `goclamviec1-crop.jpg` | Góc làm việc, gallery. Cắt từ `goclamviec1.jpg` để bỏ dòng chữ chèn ở dưới, file gốc vẫn giữ |
| `gockesach.png` | Đọc và chơi, gallery |
| `mattien.jpg` | Ghé quán (Home + trang Visit), gallery |
| `logo-dayin.png` | Logo (header, hero, footer, drawer). Tách từ `logo.jpg`: chỉ giữ wordmark màu kem, nền trong suốt, 792×296. File `logo.jpg` gốc vẫn giữ |

Ảnh 5 ly theo mood nằm ở `public/images/drinks/` (`mixnut-coffee`, `cold-brew-mo`, `yuzu-tea`, `dark-choco`; ly thứ năm là `public/images/matchalatte.jpg`): bản 720×900 (4:5, JPEG) xuất từ ảnh quán gửi `mixnut.png`, `coldbrewmo.webp`, `tra-yuzu.webp`, `darkchoco.png`. Thẻ gợi ý theo mood dùng khung 4:5.

Ảnh món đặt cùng thư mục và khai báo ở trường `image` trong `menu.json`: `matchalatte.jpg`, `matchastrawberry.jpg`, `matchacaramel.jpg`, `matchaclearcoco.jpg`, `chocodua.jpg`, `cinnamon.jpg`.

Menu giấy (trường `paperMenu` trong `menu.json`, hiện ở trang `/menu`, bấm để phóng to): `menu-main.png`, `menu-matcha.png`, `menu-ceremonial.png` (đổi tên từ `main menu.png`, `menu matcha.png`, `menu bot matcha.png`). Ảnh chỉ rộng khoảng 466px nên chữ hơi nhỏ khi phóng to; có bản scan/PDF lớn hơn thì thay vào cùng tên và sửa `width`/`height`.

Hình mood (`public/images/moods/{happy,excited,sad,anxious,angry}.png`) được **cắt từ ảnh tường `main.png`**: mỗi mood là hình ly nước vẽ tay của mood đó, tách thành nét màu kem trên nền trong suốt. Bốn nhân vật trên tường không gắn rõ với mood nào nên chưa dùng.

Ảnh bì bột matcha (`public/images/matcha/<id>.png`, 7 loại) được **tách nền từ ảnh sản phẩm quán gửi** (file gốc `.avif`/`.jpeg` trong `public/images/`), nền trong suốt, cạnh dài tối đa 360px. Okumidori là túi trắng trên nền xám nên được cắt theo khung bo góc. Dùng ở block "bột matcha trên kệ" (trang chủ, trên các món matcha) và thẻ ceremonial ở trang Menu.

### Thay logo SVG
Đặt `public/images/logo-dayin.svg` (chữ màu kem, nền trong suốt). Component `Logo` tự ưu tiên SVG; biến thể `on-light` dùng CSS mask để tô màu `green`. Không dựng lại wordmark bằng font.

### Thay line-art nhân vật tâm trạng
Đặt SVG vào `public/images/moods/` (ví dụ `happy.svg`) rồi điền đường dẫn vào trường `image` của mood tương ứng trong `moods.json`, ví dụ `"image": "/images/moods/happy.svg"`. `MoodIcon` sẽ dùng ảnh thay cho icon lucide.

### Thay ảnh món
Món chưa có ảnh đang chừa sẵn đường dẫn `public/images/menu/<id>.jpg`, chỉ cần đặt ảnh (vuông, khuyến nghị 1200×1200) đúng tên. Hoặc đặt ảnh tên bất kỳ rồi sửa trường `image` của món trong `menu.json`.

### Danh sách asset còn thiếu
- [ ] Logo SVG `public/images/logo-dayin.svg` (nét sắc hơn PNG; component tự ưu tiên SVG khi có)
- [ ] Ảnh quầy bar gạch thẻ (nếu muốn thêm vào gallery)
- [ ] Line-art mood bản gốc (SVG, nét sắc hơn bản cắt từ ảnh chụp tường) + một hình "lạc đường" cho 404 nếu có
- [ ] 5 ảnh món chưa có (bánh/brunch): `public/images/menu/{cheesecake, avocado-toast, eggs-benedict, garden-brunch-plate, croissant-sandwich}.jpg`. Các món trên menu giấy chưa có ảnh chỉ hiện dạng chữ, không cần ảnh. Đặt ảnh đúng `/images/menu/<id>.jpg` là tự hiện.
- [ ] Ảnh thật cho Cold Brew Vải Hoa Hồng (đang **mượn tạm** ảnh Cold Brew Mơ `drinks/cold-brew-mo.jpg`, có `"imageTemp": true`).
- [ ] `matchacaramel.jpg` hiện không dùng: Matcha Caramel không có trên menu giấy nên đã bỏ khỏi menu.
- [ ] Menu và giá thật

## Giả định

1. **Domain chưa có:** `robots.txt` và `sitemap.xml` dùng `https://dayincafe.example`, cần thay khi có domain. Canonical, `og:url`, `og:image` và JSON-LD lấy `window.location.origin` lúc chạy.
2. **Món bổ sung (mẫu):** Avocado Sourdough Toast, Eggs Benedict, Garden Brunch Plate, Croissant Sandwich, Cheesecake, Cinnamon Bun (giữ theo spec, chưa có trên menu giấy). Giá mẫu trong khoảng 50.000–139.000đ.
3. **Mô tả món, câu mood, câu quote thứ hai trong gallery** do dev viết, cần quán duyệt.
4. **Icon TikTok/Threads:** lucide không có logo hai nền tảng này, nên dùng icon trung tính (`Music2`, `AtSign`) kèm nhãn cho trình đọc màn hình. Có thể thay bằng SVG chính thức của từng nền tảng.
5. **Header:** chỉ trong suốt khi nằm trên hero của Home. Các trang khác không có hero full màn hình nên header luôn nền `green`.
6. **Timeline "Một ngày ở day·in":** món gợi ý của từng mốc nằm trong `src/constants/timeline.js` (7:00 Mixnut Coffee, 10:00 Avocado Toast, 14:00 Matcha Latte, 19:00 Yuzu Tea, 22:00 Cinnamon Bun).
7. **Trang Menu dựng từ menu giấy:** toàn bộ món, giá, mô tả và 7 loại matcha ceremonial được chép lại từ 3 ảnh menu giấy (đọc từ ảnh độ phân giải thấp, nên cần quán soát lại chính tả và giá). Bộ lọc trên trang Menu đã bỏ. Link `/menu?mood=…` từ trang chủ vẫn hoạt động: trang tự cuộn tới món gợi ý và tô nổi dòng đó. "Caramel Machiato" trên menu giấy được ghi đúng chính tả là "Caramel Macchiato". Ceremonial: dùng danh sách 4 món (Koicha, Usucha, Coldwhisk, Matcha Latte) của trang Signature Matcha; trang Ceremonial Matcha chỉ in 3 món.
7b. **Thay đổi so với spec:** Matcha Biscoff, Matcha Caramel và Cold Brew (thường) không có trên menu giấy nên đã bỏ; Matcha Strawberry = "Matcha Dâu" trên menu giấy. Món sáng 7:00 trong timeline đổi từ Mixnut Coffee sang Day In Special.
8. **Ảnh do quán gửi:** `main.png` (823×362) quá nhỏ để làm hero toàn màn hình nên dùng trong section Mood Menu. Hero dùng `goclamviec2.jpg`. Ba ảnh chưa rõ là món nào được thêm thành **món mới, mẫu**: `chocodua.jpg` → "Choco Dừa", `coldbrewmo.png` (nay là `coldbrewmo.webp` → `drinks/cold-brew-mo.jpg`) → "Cold Brew Mơ", `matchaclearcoco.jpg` → "Matcha Clear Coco" (tên, mô tả, giá do dev đặt, `sample: true`). Nếu `chocodua.jpg` chính là Dark Choco thì chỉ cần chuyển đường dẫn sang món `dark-choco` và xoá món `choco-dua`.
9. **Giá hiển thị:** `65.000đ` (vi) và `65,000₫` (en).
10. **Favicon:** `public/favicon.svg` là biểu tượng lá đơn giản trên nền green, không phải logo. Có thể thay bằng logo khi có SVG.
11. **Trang `/styleguide`:** chữ trên trang viết thẳng trong code (không qua i18n) vì là trang nội bộ. Trang có `noindex` và bị chặn trong `robots.txt`.
12. **Test tự động:** dự án chưa có test runner (spec không yêu cầu). Logic đáng test nếu bổ sung sau: `utils/openStatus.js`, `i18n/translate.js`, `utils/pick.js`.

13. **Trang chủ mở đầu bằng Mood Menu:** theo yêu cầu, hero ảnh nội thất cũ đã bỏ. Hero giờ là day·in Mood Menu: slogan (h1), nút Xem menu / Chỉ đường, trạng thái mở cửa, chọn 5 mood và thẻ đồ uống gợi ý; nền là ảnh tường mood `main.png` làm mờ. Thẻ gợi ý không hiện giá (giá trong `menu.json` là giá mẫu). Ảnh `goclamviec2.jpg` vẫn dùng cho gallery và ảnh Open Graph.
