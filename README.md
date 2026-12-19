# Teknevia Klonu

Teknevia.com'un (Türkiye'nin tekne kiralama platformu) Nuxt 3 ile yapılmış ön yüz klonu. Eğitim amaçlıdır; gerçek siteye ait logo, görsel veya metin kullanılmaz, gerçek API'lere istek atılmaz.

## Hedef Site
teknevia.com — Seçim gerekçesi: Türk kullanıcılara yönelik, zengin tekne/tur kataloğu,
rezervasyon akışı, hesap yönetimi ve arama/filtreleme özellikleriyle 15+ sayfa gereksinimini karşılıyor.

## Teknolojiler
Nuxt 3 · Vue 3 (Composition API) · TypeScript (strict) · Pinia · Tailwind CSS · Express.js (mock API) · Firebase Auth + Firestore

## Kurulum

```bash
# Bağımlılıkları kur
npm install

# .env dosyasını oluştur
cp .env.example .env

# Terminal 1: Express API (http://localhost:3001)
npm run api

# Terminal 2: Nuxt uygulaması (http://localhost:3000)
npm run dev
```

Üretim: `npm run build && npm run preview` · Statik çıktı: `npm run generate`

> Firebase anahtarları girilmezse uygulama **demo modunda** çalışır: giriş/kayıt, sepet, favoriler, siparişler ve adresler tarayıcının localStorage'ında tutulur. Anahtarlar girildiğinde Firebase Auth ve Firestore kullanılır.
> Demo kupon kodu: `TEKNE10` (%10 indirim). Örnek kart: `4242 4242 4242 4242`, `12/28`, `123`.

## Sayfa — Render Modu Tablosu
| Sayfa | Render Modu | Gerekçe |
|-------|-------------|---------|
| / (Ana sayfa) | SSR | SEO kritik, içerik sık değişir |
| /boats | SSR | Arama motoru indeksleme, filtreli URL'ler |
| /boats/[slug] | SSR | Tekne detay SEO, OG görseli |
| /tours | SSR | Tur listesi indekslenmeli |
| /search | SSR | Paylaşılabilir arama sonuçları |
| /brands/[slug] | SSR | Marka sayfaları SEO |
| /campaigns/[slug] | SSR | Kampanya sayfaları güncel olmalı |
| /about | SSG | Statik kurumsal içerik |
| /faq | SSG | Nadiren değişen içerik |
| /contact | SSG | Statik form sayfası |
| /privacy | SSG | Yasal metin |
| /terms | SSG | Yasal metin |
| /returns | SSG | Yasal metin |
| /cart | CSR | Kullanıcıya özel, localStorage/Firestore |
| /checkout, /checkout/success | CSR | Kişisel ödeme akışı, SEO gerekmez |
| /auth/login, /auth/register, /auth/reset-password | CSR | Firebase Auth istemci tarafında |
| /account/* (profile, orders, orders/[id], addresses, favorites, reviews) | CSR | Oturum gerektirir, indekslenmez |
| /[...all] (404) | SSR | Doğru 404 durum kodu |

## Klasör Yapısı
```
teknevia-clone/
├── app.vue / error.vue
├── assets/css/main.css        # Tailwind + global stiller
├── components/
│   ├── atoms/                 # 17 atom (AButton, AInput, AIcon, ARating, APrice...)
│   ├── molecules/             # 12 molecule (MSearchBar, MCartItem, MPagination...)
│   └── organisms/             # 12 organism (OAppHeader, OBoatGrid, OMiniCart...)
├── composables/               # useAuth, useCart, useBoats, useDebounce, useFormValidation, useToast
├── layouts/                   # default, auth, checkout, account
├── middleware/                # auth, guest, cart-not-empty
├── pages/                     # 28+ sayfa
├── plugins/firebase.client.ts
├── stores/                    # auth, cart, favorites, catalog, ui (Pinia)
├── types/index.ts             # Merkezi TypeScript tipleri
├── utils/storage.ts           # Demo modu yerel kalıcılık yardımcıları
├── server-api/                # Express mock API (port 3001) + JSON veri
├── AGENTS.md / AI-LOG.md
└── nuxt.config.ts / tailwind.config.ts
```

## API Uç Noktaları (http://localhost:3001/api)
`/boats`, `/boats/:id`, `/boats/:id/reviews`, `/boats/:id/similar`, `/categories`, `/categories/:slug`, `/brands`, `/brands/:slug`, `/campaigns`, `/campaigns/:slug`, `/search`, `/suggestions`, `/banners`, `/tours`, `/locations`, `/health`
