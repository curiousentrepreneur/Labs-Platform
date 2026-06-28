# Labs Platform 3.0 — Starter

Bu paket, Labs Clipboard / Labs Platform için yeni profesyonel temel mimaridir.

## Hedef
- Tauri + React + TypeScript arayüz
- Rust tabanlı güvenli ve hızlı masaüstü çekirdeği
- Local-first veri modeli
- Plugin-ready mimari
- Premium Archive Vault tasarım dili
- İleride Labs Account / Premium / Cloud / AI için hazır yapı

## Klasörler

```txt
apps/desktop        Masaüstü uygulaması
packages/core       Ortak iş mantığı
packages/ui         Tasarım sistemi
packages/protocol   Cihazlar arası protokol taslağı
docs                Mimari ve ürün dokümanları
```

## İlk çalıştırma

Bilgisayarda Node.js, pnpm, Rust ve Tauri CLI kurulu olmalı.

```bash
cd apps/desktop
pnpm install
pnpm tauri dev
```

Bu sürüm bir başlangıç iskeletidir. Ürün burada profesyonel şekilde büyütülecek.
