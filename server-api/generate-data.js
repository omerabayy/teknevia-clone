// Mock veri üretici: `node server-api/generate-data.js`
// Deterministik (seed'li) rastgele sayı üretici kullanır; her çalıştırmada aynı veriyi üretir.
const fs = require('fs')
const path = require('path')

let seed = 20261219
const rand = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const pick = (arr) => arr[Math.floor(rand() * arr.length)]
const int = (min, max) => Math.floor(rand() * (max - min + 1)) + min
const slugify = (s) => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const img = (key, w = 800, h = 600) => `https://picsum.photos/seed/${key}/${w}/${h}`

const categories = [
  ['Motoryat', 'Konforlu ve hızlı motoryatlarla gün boyu deniz keyfi.'],
  ['Gulet', 'Geleneksel ahşap guletlerle Ege ve Akdeniz koyları.'],
  ['Yelkenli', 'Rüzgârın gücüyle sessiz ve özgür bir deneyim.'],
  ['Sürat Teknesi', 'Adrenalin sevenler için hızlı sürat tekneleri.'],
  ['Yat', 'Lüks ve geniş yatlarla ayrıcalıklı bir gün.'],
  ['Davet Teknesi', 'Düğün, nişan ve doğum günü organizasyonları için.'],
  ['Tekne Turu', 'Rehberli günlük tekne turları.'],
  ['Mavi Yolculuk', 'Konaklamalı, kabinli mavi yolculuk rotaları.'],
  ['Balık Tutma Teknesi', 'Ekipmanlı balık avı turları.'],
  ['Houseboat', 'Su üstünde ev konforunda konaklama.'],
].map(([name, description], i) => ({ id: `cat-${i + 1}`, name, slug: slugify(name), image: img(`teknevia-cat-${i + 1}`, 600, 400), boatCount: 0, description }))

const brands = [
  ['Mavi Dalga Yatçılık', 'Bodrum'], ['Boğaziçi Marine', 'İstanbul Boğazı'], ['Ege Rüzgârı Charter', 'Çeşme'],
  ['Likya Yachting', 'Fethiye'], ['Akdeniz Gulet', 'Antalya'], ['Göcek Sail Co.', 'Göcek'],
  ['Marmaris Blue', 'Marmaris'], ['Alaçatı Surf & Sail', 'Alaçatı'],
].map(([name, location], i) => ({
  id: `brand-${i + 1}`, name, slug: slugify(name), logo: img(`teknevia-brand-${i + 1}`, 200, 200),
  description: `${name}, ${location} merkezli; deneyimli kaptanları ve bakımlı filosuyla misafirlerine güvenli ve keyifli bir deniz deneyimi sunar.`,
  boatCount: 0, rating: Math.round((4.2 + rand() * 0.8) * 10) / 10, location,
}))

const campaigns = [
  ['Erken Rezervasyon Fırsatı', 25], ['Hafta İçi İndirimi', 15], ['Mavi Yolculuk Sezonu', 20],
  ['Boğaz Turu Kampanyası', 10], ['Yatta Evlilik Teklifi Paketi', 30],
].map(([name, discount], i) => ({
  id: `camp-${i + 1}`, name, slug: slugify(name), discount, image: img(`teknevia-camp-${i + 1}`, 1000, 500),
  endsAt: new Date(Date.UTC(2027, i + 1, 28)).toISOString(),
  description: `${name} kapsamında seçili teknelerde %${discount} indirim. Kontenjan sınırlıdır.`,
}))

const banners = [
  ['Denizin Tadını Çıkarın', 'Türkiye’nin en güzel koylarında tekne kiralayın', '/boats', 'Tekneleri Keşfet'],
  ['İstanbul Boğazı’nda Unutulmaz Anlar', 'Saatlik motoryat ve davet teknesi seçenekleri', '/boats?location=İstanbul Boğazı', 'Boğaz Tekneleri'],
  ['Mavi Yolculuk Başlıyor', 'Kabinli guletlerle Ege ve Akdeniz rotaları', '/boats?category=mavi-yolculuk', 'Rotaları İncele'],
  ['Yatta Evlilik Teklifi', 'Hayatınızın en özel anını denizde yaşayın', '/campaigns/yatta-evlilik-teklifi-paketi', 'Paketi Gör'],
].map(([title, subtitle, ctaLink, ctaText], i) => ({ id: `banner-${i + 1}`, title, subtitle, image: img(`teknevia-banner-${i + 1}`, 1600, 700), ctaText, ctaLink }))

const locations = ['İstanbul Boğazı', 'Bodrum', 'Marmaris', 'Fethiye', 'Antalya', 'Çeşme', 'Göcek', 'Alaçatı', 'Kaş', 'Datça', 'Ayvalık', 'Kemer']
const prefixes = ['Deniz', 'Mavi', 'Poyraz', 'Lodos', 'Yakamoz', 'Martı', 'Dalga', 'Ege', 'Kumsal', 'İnci', 'Rüzgar', 'Gün Batımı', 'Su Perisi', 'Yıldız', 'Akdeniz', 'Liman', 'Fener', 'Pruva', 'Mercan', 'Lacivert']
const suffixes = ['Yıldızı', 'Prensesi', 'Rüyası', 'Kraliçesi', 'Sultan', 'Bey', 'Hanım', 'Gezgini', 'Kuşu', 'Işığı']
const featurePool = ['Kaptan dahil', 'Klima', 'Wi-Fi', 'Ses sistemi', 'Güneşlenme alanı', 'Yüzme platformu', 'Şnorkel ekipmanı', 'Mutfak', 'WC / Duş', 'Buzdolabı', 'Barbekü', 'Kano', 'SUP board', 'Jakuzi', 'Can yeleği', 'İkram menüsü', 'Fotoğrafçı (opsiyonel)', 'Balık tutma ekipmanı']
const descTemplates = [
  (n, l) => `${n}, ${l} sularında konforlu bir gün geçirmeniz için tasarlandı. Geniş güverte, gölgelik alan ve deneyimli mürettebat ile ailenizle veya arkadaşlarınızla keyifli saatler sizi bekliyor.`,
  (n, l) => `${l} koylarını keşfetmek için ideal olan ${n}, modern donanımı ve bakımlı iç mekânıyla öne çıkar. Yüzme molaları, gün batımı ve özel organizasyonlar için mükemmel bir tercih.`,
  (n, l) => `${n} ile ${l} çevresinde unutulmaz bir deniz deneyimi yaşayın. Tekne; doğum günü, evlilik teklifi ve kurumsal etkinlikler için de özelleştirilebilir.`,
]
const unitByCat = { 'motoryat': 'per_hour', 'gulet': 'per_day', 'yelkenli': 'per_day', 'surat-teknesi': 'per_hour', 'yat': 'per_day', 'davet-teknesi': 'per_hour', 'tekne-turu': 'per_person', 'mavi-yolculuk': 'per_day', 'balik-tutma-teknesi': 'per_hour', 'houseboat': 'per_day' }
const priceRange = { per_hour: [500, 6000], per_day: [4000, 15000], per_person: [500, 2500] }

const usedSlugs = new Set()
const boats = []
for (let i = 1; i <= 100; i++) {
  const cat = categories[(i - 1) % categories.length]
  const brand = pick(brands)
  const location = rand() < 0.6 ? brand.location : pick(locations)
  let name = `${pick(prefixes)} ${pick(suffixes)}`
  if (usedSlugs.has(slugify(name))) name = `${name} ${int(2, 9)}`
  while (usedSlugs.has(slugify(name))) name = `${name}${int(0, 9)}`
  usedSlugs.add(slugify(name))
  const priceUnit = unitByCat[cat.slug]
  const [pmin, pmax] = priceRange[priceUnit]
  const price = Math.round(int(pmin, pmax) / 50) * 50
  const capacity = cat.slug === 'davet-teknesi' ? int(30, 150) : cat.slug === 'surat-teknesi' ? int(4, 10) : int(6, 40)
  const hasCabins = ['gulet', 'yat', 'mavi-yolculuk', 'yelkenli', 'houseboat'].includes(cat.slug)
  const features = [...featurePool].sort(() => rand() - 0.5).slice(0, int(5, 9))
  const boat = {
    id: `boat-${i}`, name, slug: slugify(name), categoryId: cat.id, brandId: brand.id, location, price, priceUnit, capacity,
    rating: Math.round((3.8 + rand() * 1.2) * 10) / 10, reviewCount: int(3, 240),
    images: [1, 2, 3, 4, 5].map((k) => img(`teknevia-boat-${i}-${k}`)),
    description: pick(descTemplates)(name, location), features, isInstantBookable: rand() < 0.45, isFeatured: rand() < 0.15,
    length: int(8, 42), year: int(2005, 2025),
  }
  if (hasCabins) boat.cabins = int(1, 8)
  if (rand() < 0.25) boat.campaignId = pick(campaigns).id
  if (cat.slug === 'tekne-turu' || cat.slug === 'mavi-yolculuk') boat.tourDuration = cat.slug === 'mavi-yolculuk' ? `${int(3, 7)} gün` : `${int(2, 6)} saat`
  boats.push(boat)
}
categories.forEach((c) => { c.boatCount = boats.filter((b) => b.categoryId === c.id).length })
brands.forEach((b) => { b.boatCount = boats.filter((x) => x.brandId === b.id).length })

const tourNames = [
  ['İstanbul Boğazı Gün Batımı Turu', 'İstanbul Boğazı', '2 saat'], ['Prens Adaları Tekne Turu', 'İstanbul Boğazı', 'Tam gün'],
  ['Boğaz’da Akşam Yemekli Tur', 'İstanbul Boğazı', '3 saat'], ['Bodrum Koyları Günlük Tur', 'Bodrum', 'Tam gün'],
  ['Kara Ada Sıcak Su Turu', 'Bodrum', '6 saat'], ['Marmaris Koyları Turu', 'Marmaris', 'Tam gün'],
  ['Fethiye 12 Adalar Turu', 'Fethiye', 'Tam gün'], ['Ölüdeniz ve Kelebekler Vadisi', 'Fethiye', '7 saat'],
  ['Kemer Korsan Teknesi Turu', 'Kemer', '6 saat'], ['Antalya Düden Şelalesi Turu', 'Antalya', '3 saat'],
  ['Kekova Batık Şehir Turu', 'Kaş', 'Tam gün'], ['Çeşme Eşek Adası Turu', 'Çeşme', 'Tam gün'],
  ['Alaçatı Gün Batımı Yelken Turu', 'Alaçatı', '3 saat'], ['Göcek 12 Adalar Turu', 'Göcek', 'Tam gün'],
  ['Datça Knidos Turu', 'Datça', 'Tam gün'], ['Ayvalık Cunda Adaları Turu', 'Ayvalık', '6 saat'],
  ['Bodrum Balık Avı Turu', 'Bodrum', '4 saat'], ['Marmaris Akşam Partisi Teknesi', 'Marmaris', '4 saat'],
  ['Kaş Dalış ve Şnorkel Turu', 'Kaş', '6 saat'], ['Mavi Yolculuk Göcek–Fethiye', 'Göcek', '4 gün'],
]
const tours = tourNames.map(([name, location, duration], i) => ({
  id: `tour-${i + 1}`, slug: slugify(name), name, location, duration,
  price: Math.round(int(400, 3500) / 50) * 50, priceUnit: 'per_person',
  rating: Math.round((4 + rand()) * 10) / 10, reviewCount: int(10, 600),
  images: [1, 2, 3].map((k) => img(`teknevia-tour-${i + 1}-${k}`)),
  description: `${name}: ${location} çevresinde rehber eşliğinde, öğle yemeği ve yüzme molaları dahil keyifli bir tur.`,
  isInstantBookable: rand() < 0.6,
}))

const userNames = ['Ayşe Y.', 'Mehmet K.', 'Zeynep A.', 'Can D.', 'Elif S.', 'Burak T.', 'Selin Ö.', 'Emre Ç.', 'Deniz G.', 'Merve B.', 'Ozan E.', 'Ece Ş.']
const comments = [
  'Kaptan ve mürettebat çok ilgiliydi, tekne tertemizdi. Kesinlikle tekrar tercih ederiz.',
  'Fotoğraflardaki gibiydi, koylar muhteşemdi. İkramlar biraz daha çeşitli olabilirdi.',
  'Doğum günü organizasyonumuz için kiraladık, her şey kusursuzdu!',
  'Fiyat/performans olarak çok iyi. Rezervasyon süreci de çok kolaydı.',
  'Gün batımı turu büyüleyiciydi. Herkese tavsiye ederim.',
  'Tekne biraz eskiydi ama ekip harikaydı, keyifli bir gün geçirdik.',
  'Evlilik teklifi için kullandık, cevap evet oldu! Teşekkürler 💍',
  'Çocuklarla gittik, güvenlik önlemleri çok iyiydi.',
]
const reviews = []
let r = 1
boats.forEach((b) => {
  const n = int(2, 6)
  for (let k = 0; k < n; k++) {
    reviews.push({
      id: `rev-${r++}`, boatId: b.id, userId: `user-${int(1, 50)}`, userName: pick(userNames), rating: int(3, 5), comment: pick(comments),
      createdAt: new Date(Date.UTC(2026, int(0, 10), int(1, 28))).toISOString(),
    })
  }
})

const out = path.join(__dirname, 'data')
fs.mkdirSync(out, { recursive: true })
const write = (f, d) => fs.writeFileSync(path.join(out, f), JSON.stringify(d, null, 2) + '\n')
write('boats.json', boats); write('categories.json', categories); write('brands.json', brands)
write('campaigns.json', campaigns); write('banners.json', banners); write('tours.json', tours); write('reviews.json', reviews)
console.log(`Üretildi: ${boats.length} tekne, ${categories.length} kategori, ${brands.length} marka, ${campaigns.length} kampanya, ${banners.length} banner, ${tours.length} tur, ${reviews.length} yorum`)
