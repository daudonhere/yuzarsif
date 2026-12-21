# TODO: Landing Page Yayasan Yuzarsif

> Update status: 22 Desember 2026. `[x]` = selesai, `[ ]` = belum/perlu tindak lanjut.

## Ringkasan Proyek

Membangun landing page charity dan fundraising untuk **Yayasan Yuzarsif** dengan Next.js (App Router, TypeScript, Tailwind CSS v4). Konten sepenuhnya berbahasa Indonesia dan berfokus pada tiga pilar: pembangunan pesantren, penguatan madrasah, serta bantuan sosial untuk panti asuhan.

Referensi visual: `https://veliora.framer.ai/` (warna, proporsi, tata letak, tipografi, radius, animasi). Seluruh konten, aset, dan identitas diadaptasi untuk Yayasan Yuzarsif.

## Keputusan Produk

- [x] Halaman utama (`/`) memuat seluruh section landing page.
- [x] Semua tautan ke halaman lain diarahkan ke `/under-construction?page=...` dengan pesan yang jelas.
- [x] Navigasi navbar memakai anchor ke section nyata di halaman utama.
- [x] Tidak ada statistik, testimoni, nama orang, atau mitra fiktif. Angka yang tampil hanya hitungan faktual dari konten (contoh: 3 pilar, 4 program).
- [x] Seluruh CTA dan kontrol interaktif memiliki perilaku nyata.
- [x] Bahasa konten: Indonesia. Nada: hangat, tenang, amanah, tidak berlebihan.

## Fase 1: Fondasi Teknis

- [x] Inisialisasi Next.js terbaru (App Router) + TypeScript strict + Tailwind CSS v4 + ESLint + Prettier.
- [x] Atur struktur folder atomic yang rapi:
  - `src/app` untuk route, layout, metadata, global style.
  - `src/components/ui` untuk primitif reusable (Button, Badge, SectionHeading, Icon, Reveal, Container, dll).
  - `src/components/layout` untuk Navbar, Footer, MobileMenu, CategoryStrip.
  - `src/components/sections` untuk section landing page.
  - Komponen klien bertempat di dalam folder section terkait (carousel, accordion, tabs, menu); folder terpisah `src/features` tidak dipakai.
  - `src/content` untuk seluruh data konten terpusat (nav, hero, pilar, program, cerita, prinsip, artikel, peran, FAQ, footer).
  - `src/lib` untuk helper dan konfigurasi kecil.
  - `public/images` untuk aset gambar teroptimasi.
- [x] Token desain Tailwind v4 di `globals.css` memakai `@theme` (warna, font, radius, spacing, easing, breakpoint).
- [x] Font Space Grotesk via `next/font/google` dengan display swap.
- [x] Metadata lengkap: title, description, Open Graph, bahasa `id`, viewport, favicon.
- [x] `DESIGN.md` berisi design read, alasan keputusan visual, dan batasan konten.

## Fase 2: Aset Visual

- [ ] Buat aset gambar orisinal bernuansa dokumenter untuk pesantren, madrasah, dan panti asuhan (bukan foto orang nyata sebagai testimoni/tim). **Catatan 22 Desember 2026:** generator gambar masih tidak tersedia karena kuota/balance API, sebagai gantinya dipakai foto stok Pexels WebP sebagai ilustrasi. Tidak dipakai sebagai testimoni/tim nyata, dan disclaimer sudah ada di footer. Item ini menunggu foto resmi dari yayasan atau persetujuan untuk mengganti aset.
- [x] Aset minimum:
  - Hero utama (potret santri/anak madrasah).
  - Hero samping (anak-anak madrasah).
  - Tentang kami kiri dan kanan.
  - Pilar: pesantren, madrasah, panti asuhan, dukungan keluarga.
  - Program (4 gambar).
  - Cerita (4 gambar, boleh reuse lintas section dengan crop berbeda).
  - Artikel (4 gambar).
  - Peran (4 gambar simbolik, tanpa wajah tokoh fiktif).
  - Banner ajakan tetap terhubung.
- [x] Optimasi gambar ke format modern (webp), ukuran wajar, dimensi tercatat.
- [x] Semua gambar memiliki `alt` deskriptif dan dimensi eksplisit.
- [x] Gambar hero memakai `fetchPriority="high"`, tidak lazy.

## Fase 3: Design System dan Komponen UI

- [x] Token warna: forest, ink, pine, lime, paper, white, muted.
- [x] Tipografi: heading tracking negatif, skala responsif dari mobile 320px sampai desktop 1920px.
- [x] Komponen primitif:
  - `Container`
  - `Button` (lime, outline, dark, outline-light, text-light)
  - `Badge`
  - `SectionHeading`
  - `Icon` (set SVG kustom relevan: kitab, madrasah, tangan, pilar, dsb)
  - `Reveal` (IntersectionObserver, menghormati `prefers-reduced-motion`)
  - `DecorativeLines` diganti oleh `HandsLineArt` / `UnderConstructionArt` sesuai kebutuhan section.
- [x] Pastikan target sentuh minimal 44px dan fokus keyboard terlihat (gaya fokus global + `focus-visible` pada kontrol).

## Fase 4: Section Landing Page (urutan mengikuti referensi)

- [x] Navbar mengambang: logo Yayasan Yuzarsif, tautan anchor, tombol donasi lime, menu mobile fungsional.
- [x] Hero gelap: badge lime, H1 3 baris, ikon pilar, deskripsi, 2 CTA, gambar utama dengan potongan gelap, kartu metrik "3 Pilar", pill kategori, kolom kanan dengan gambar vertikal.
- [x] Tentang Kami: heading terpusat, dua gambar potret, paragraf, CTA, grid 4 kartu indikator, strip prinsip.
- [x] Misi dan Pilar: tabs interaktif 4 pilar dengan gambar yang berganti, kartu aktif, transisi halus.
- [x] Fokus Program: grid asimetris 5 kartu dengan angka 01-03, gambar, dan ilustrasi garis tangan.
- [x] Program Kami: carousel horizontal dengan tombol sebelumnya/berikutnya, scroll-snap, dan indikator.
- [x] Cerita Program: 4 kartu cerita, kartu pertama terbuka dengan CTA.
- [x] Prinsip Pengelolaan: carousel kartu gelap di tengah dan kartu samping lebih terang, menggantikan testimoni fiktif.
- [x] Kabar Yayasan: artikel unggulan + 3 kartu artikel.
- [x] Peran: 4 kartu peran dengan gambar simbolik, bukan nama orang fiktif.
- [x] FAQ: accordion aksesibel, satu item terbuka.
- [x] Ajakan Tetap Terhubung: banner gambar dengan overlay gelap, badge lime, heading, deskripsi.
- [x] Strip lime 5 tautan kategori.
- [x] Footer: heading, deskripsi, CTA, 3 kolom tautan, wordmark besar YUZARSIF, hak cipta, kembali ke atas.

## Fase 5: Halaman Under Construction dan 404

- [x] Route `/under-construction` membaca parameter `page` dan menampilkan nama halaman yang sedang disiapkan.
- [x] Desain konsisten dengan brand: gelap, lime, tipografi Space Grotesk, animasi masuk halus.
- [x] Tombol kembali ke beranda dan tautan cepat ke section utama.
- [x] Halaman 404 kustom dengan gaya yang sama.

## Fase 6: Animasi dan Interaksi

- [x] Animasi masuk hero bertahap (stagger) dengan CSS keyframes.
- [x] Reveal on scroll untuk heading dan kartu, hanya sekali, durasi singkat.
- [x] Hover: tombol, kartu, gambar (scale halus), tautan nav.
- [x] Carousel program dan prinsip: tombol, keyboard (kontrol native + scroll track program), scroll-snap, tanpa auto-advance.
- [x] Tabs pilar dan accordion FAQ berfungsi dengan keyboard serta atribut ARIA.
- [x] Mobile menu: buka/tutup, Escape, klik tautan, kunci scroll, fokus kembali ke tombol.
- [x] Semua animasi berhenti atau disederhanakan pada `prefers-reduced-motion: reduce`.

## Fase 7: QA, E2E, dan Responsif

- [x] `npm run lint` lulus.
- [x] `npm run typecheck` lulus.
- [x] `npm run build` lulus.
- [x] E2E Playwright (`npm run test:e2e`) — **15 passed**, mencakup:
  - [x] Muat halaman utama (manual browser check juga tanpa console error).
  - [x] Semua tautan navbar menuju section yang ada.
  - [x] Menu mobile buka/tutup dengan klik, Escape, Enter/Space, dan fokus kembali ke tombol.
  - [x] Audit seluruh tautan dan tombol: hasil nyata, target ada, nama aksesibel ada.
  - [x] Skip link, Tab/Shift+Tab, Enter, Space, Arrow keys, dan focus ring terlihat.
  - [x] Tabs pilar mengganti konten/gambar, termasuk lewat keyboard.
  - [x] Carousel program dan prinsip berpindah, termasuk lewat keyboard.
  - [x] Accordion FAQ buka/tutup dengan klik dan keyboard.
  - [x] Tautan halaman lain menuju `/under-construction` dan menampilkan nama halaman.
  - [x] Tombol kembali dari under-construction ke beranda.
  - [x] Tidak ada horizontal overflow di 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920.
- [x] Screenshot verifikasi visual desktop 1440 dan mobile 390 sudah diambil saat QA manual.
- [x] Cek kontras WCAG AA untuk teks utama. Menggunakan `contrast-check.py`, 11 pasangan gagal diperbaiki, lalu seluruh pasangan lulus. Detail di `anti-slop/delivery-gate-2026-12-22.md`.
- [x] Cek keyboard-only otomatis: Tab, Enter, Space, Escape, Arrow keys, dan fokus terlihat.
- [x] Audit Delivery Gate antislop dan catat hasilnya di `anti-slop/delivery-gate-2026-12-22.md` (semua blok PASS).

## Fase 8: Dokumentasi dan Pengiriman

- [x] README berisi deskripsi, stack, cara menjalankan, struktur folder, dan catatan konten.
- [x] Pastikan tidak ada rahasia atau file sementara di repo.
- [x] Commit dengan pesan konvensional: `bb664d2 feat: build Yayasan Yuzarsif landing page`.
- [x] Push ke `git@github.com:daudonhere/yuzarsif.git` branch `main`.
- [x] Perbaikan kontras, E2E keyboard, dan Delivery Gate sudah di-commit dan di-push menyusul commit awal.
- [x] Laporkan ringkasan hasil, hasil tes, dan tautan commit.

## Catatan Penyimpangan & Tindak Lanjut

1. Aset visual memakai foto stok Pexels (WebP) karena generator gambar tidak tersedia; bukan aset orisinal dan bukan dokumentasi Yayasan Yuzarsif. Sudah dinyatakan di footer. Jika diperlukan, ganti dengan foto resmi yayasan.
2. Folder `src/features` tidak dibuat; komponen stateful ditempatkan berdampingan dengan section agar keterkaitan kode lebih jelas.
3. `DecorativeLines` tidak dibuat sebagai primitif terpisah; dekorasi garis diwujudkan lewat `HandsLineArt` dan `UnderConstructionArt`.
4. Escape menu mobile, keyboard-only, dan audit WCAG/kontras sudah diuji otomatis pada 22 Desember 2026. Hasilnya ada di `anti-slop/delivery-gate-2026-12-22.md`.

## Kriteria Selesai MVP

1. Landing page tampil sesuai referensi di desktop dan mobile, dengan konten Indonesia untuk pesantren, madrasah, dan panti asuhan. ✅
2. Seluruh kontrol berfungsi dan tidak ada tautan mati. ✅
3. Halaman under construction tersedia untuk semua tautan halaman lain. ✅
4. Lint, typecheck, build, dan E2E lulus. ✅
5. Tidak ada overflow horizontal dari lebar 320px sampai 1920px. ✅
6. Perubahan sudah di-push ke repository GitHub. ✅
