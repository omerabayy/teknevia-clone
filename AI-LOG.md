# AI-LOG.md — Yapay Zeka Kullanım Günlüğü

## Kullanılan Araçlar
- Abacus AI Agent (Claude tabanlı)

## Kayıtlar

### [1] Proje İskeleti
**Araç:** Abacus AI Agent
**İstem:** "Nuxt 3 projesi başlat, TypeScript strict, Pinia, Tailwind CSS, Firebase ve Express bağımlılıklarını ekle."
**Çıktı:** package.json, nuxt.config.ts, tailwind.config.ts, assets/css/main.css oluşturuldu.
**Düzeltme:** routeRules'ta SSG için `prerender: true` kullanıldı; CSR sayfaları için `ssr: false` eklendi.

### [2] Merkezi Tipler
**Araç:** Abacus AI Agent
**İstem:** "Boat, Category, Brand, Campaign, CartItem, Order, User, Review ve ApiResponse<T> tiplerini types/index.ts içinde tanımla."
**Çıktı:** Tüm domain tipleri tek dosyada toplandı.
**Düzeltme:** Tur kartlarının OBoatCard ile kullanılabilmesi için Tour → Boat dönüşümü sayfa içinde yapıldı.

### [3] Mock Veri Üretimi
**Araç:** Abacus AI Agent
**İstem:** "Seed tabanlı rastgele üreteçle 100 tekne, 10 kategori, 8 marka, 5 kampanya, 20 tur ve yorum verisi üret."
**Çıktı:** server-api/generate-data.js ve data/*.json dosyaları.
**Düzeltme:** Görseller telifsiz picsum.photos seed URL'leriyle değiştirildi (gerçek siteden görsel kopyalanmadı).

### [4] Express API
**Araç:** Abacus AI Agent
**İstem:** "Port 3001'de filtre, sıralama ve sayfalama destekli 15 uç noktalı Express API yaz."
**Çıktı:** server-api/index.js (boats, categories, brands, campaigns, search, suggestions, tours, locations...).
**Düzeltme:** Türkçe karakterli aramalar için `norm()` normalize fonksiyonu eklendi.

### [5] Pinia Store'ları
**Araç:** Abacus AI Agent
**İstem:** "auth, cart, favorites, catalog ve ui store'larını setup syntax ile yaz; Firebase ile senkronize et."
**Çıktı:** stores/*.ts dosyaları.
**Düzeltme:** Firebase anahtarı yokken uygulamanın çökmemesi için localStorage tabanlı demo moduna düşüş eklendi.

### [6] Firebase Eklentisi
**Araç:** Abacus AI Agent
**İstem:** "runtimeConfig'den okuyan, yalnızca istemcide çalışan Firebase plugin'i yaz."
**Çıktı:** plugins/firebase.client.ts ($firebaseAuth, $firestore provide edilir).
**Düzeltme:** Boş apiKey ile `getAuth` hata fırlattığı için başlatma koşula bağlandı; oturum geri yükleme middleware'den önce yapılacak şekilde plugin'e taşındı.

### [7] Composable'lar
**Araç:** Abacus AI Agent
**İstem:** "useDebounce, useFormValidation, useBoats, useToast composable'larını tip güvenli yaz."
**Çıktı:** composables/*.ts
**Düzeltme:** useFormValidation'a şifre tekrarı için `match` kuralı eklendi.

### [8] Atomic Design Bileşenleri
**Araç:** Abacus AI Agent
**İstem:** "17 atom, 12 molecule, 12 organism bileşeni; atomlar store kullanmasın, molecules sadece prop/emit."
**Çıktı:** components/atoms, molecules, organisms.
**Düzeltme:** AInput içinde `useId()` computed dışına alındı (SSR hydration uyumsuzluğu önlendi).

### [9] Layout'lar ve Middleware
**Araç:** Abacus AI Agent
**İstem:** "default, auth, checkout, account layout'ları ile auth/guest/cart-not-empty middleware'lerini yaz."
**Çıktı:** layouts/*.vue, middleware/*.ts
**Düzeltme:** Checkout adım göstergesi route query (`?step=`) ile senkronize edildi.

### [10] Sayfalar
**Araç:** Abacus AI Agent
**İstem:** "SSR/SSG/CSR modlarına uygun 28+ sayfa oluştur; useSeoMeta ve useAsyncData kullan."
**Çıktı:** pages/ altındaki tüm sayfalar, error.vue ve 404 sayfası.
**Düzeltme:** Konum menüsü linkleri, API'de lokasyonlar tam ad ("İstanbul Boğazı") olduğundan `location` yerine `q` parametresine çevrildi.

### [11] Build Doğrulaması
**Araç:** Abacus AI Agent
**İstem:** "nuxt build ve nuxt generate komutlarını çalıştır, hataları düzelt."
**Çıktı:** Başarılı build çıktısı.
**Düzeltme:** API kapalıyken generate taramasının düşmemesi için `nitro.prerender.failOnError: false` eklendi.

### [12] Dokümantasyon
**Araç:** Abacus AI Agent
**İstem:** "AGENTS.md, README.md ve .env.example dosyalarını hazırla."
**Çıktı:** Kurulum adımları, render modu tablosu ve klasör yapısı belgelendi.
**Düzeltme:** .env dosyası .gitignore'a eklendi.
