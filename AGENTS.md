# AGENTS.md — Teknevia Klonu için AI Ajan Kuralları

## Teknoloji Yığını
- Nuxt 3 + Vue 3 Composition API
- TypeScript strict (any YASAK)
- Pinia state management
- Tailwind CSS
- Express.js (port 3001)
- Firebase Auth + Firestore

## Kod Kuralları
- <script setup lang="ts"> kullan, Options API YASAK
- Atomlar: store/API erişimi YOK, molecule import YASAK
- Molecules: sadece prop/emit, store erişimi YASAK
- Organisms: composable ve store kullanabilir
- Layouts: veri çekme YOK, sadece yerleşim

## İsimlendirme
- Atomlar: A-prefix (AButton, AInput...)
- Molecules: M-prefix (MSearchBar...)
- Organisms: O-prefix (OAppHeader...)
- Store'lar: use[Name]Store() pattern
- Composables: use[Name]() pattern

## TypeScript
- Tüm tipler types/index.ts'te merkezi
- API yanıtları ApiResponse<T> ile tipli
- Component prop'ları interface/type ile tanımlanır

## Render Modları
- routeRules (nuxt.config.ts) tek doğruluk kaynağıdır; SSR/SSG/CSR dağılımı değiştirilmez
- CSR sayfaları ayrıca `definePageMeta({ ssr: false })` ile işaretlenir
- Korumalı sayfalar `auth`, misafir sayfaları `guest`, ödeme `cart-not-empty` middleware'i kullanır

## YAPILMAZ
- Gerçek teknevia.com API'lerine istek atılmaz
- Logo, fotoğraf, metin kopyalanmaz
- .env dosyasına secret yazılmaz
- any tipi kullanılmaz
- Options API kullanılmaz
