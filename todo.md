# TODO: Landing Page Yayasan Yuzarsif

## Ringkasan Proyek

Membangun landing page charity dan fundraising untuk **Yayasan Yuzarsif** dengan Next.js (App Router, TypeScript, Tailwind CSS v4). Konten sepenuhnya berbahasa Indonesia dan berfokus pada tiga pilar: pembangunan pesantren, penguatan madrasah, serta bantuan sosial untuk panti asuhan.

Referensi visual: `https://veliora.framer.ai/` (warna, proporsi, tata letak, tipografi, radius, animasi). Seluruh konten, aset, dan identitas diadaptasi untuk Yayasan Yuzarsif.

## Keputusan Produk

- [ ] Halaman utama (`/`) memuat seluruh section landing page.
- [ ] Semua tautan ke halaman lain diarahkan ke `/under-construction?page=...` dengan pesan yang jelas.
- [ ] Navigasi navbar memakai anchor ke section nyata di halaman utama.
- [ ] Tidak ada statistik, testimoni, nama orang, atau mitra fiktif. Angka yang tampil hanya hitungan faktual dari konten (contoh: 3 pilar, 4 program).
- [ ] Seluruh CTA dan kontrol interaktif memiliki perilaku nyata.
- [ ] Bahasa konten: Indonesia. Nada: hangat, tenang, amanah, tidak berlebihan.

## Fase 1: Fondasi Teknis

- [ ] Inisialisasi Next.js terbaru (App Router) + TypeScript strict + Tailwind CSS v4 + ESLint + Prettier.
- [ ] Atur struktur folder atomic yang rapi:
  - `src/app` untuk route, layout, metadata, global style.
  - `src/components/ui` untuk primitif reusable (Button, Badge, SectionHeading, Icon, Reveal, Container, dll).
  - `src/components/layout` untuk Navbar, Footer, MobileMenu, SocialStrip.
  - `src/components/sections` untuk section landing page.
  - `src/features` untuk komponen klien yang memiliki state (carousel, accordion, tabs, menu).
  - `src/content` untuk seluruh data konten terpusat (nav, hero, pilar, program, cerita, prinsip, artikel, peran, FAQ, footer).
  - `src/lib` untuk helper dan konfigurasi kecil.
  - `public/images` untuk aset gambar teroptimasi.
- [ ] Token desain Tailwind v4 di `globals.css` memakai `@theme` (warna, font, radius, spacing, easing, breakpoint).
- [ ] Font Space Grotesk via `next/font/google` dengan display swap.
- [ ] Metadata lengkap: title, description, Open Graph, bahasa `id`, viewport, favicon.
- [ ] `DESIGN.md` berisi design read, alasan keputusan visual, dan batasan konten.

## Fase 2: Aset Visual

- [ ] Buat aset gambar orisinal bernuansa dokumenter untuk pesantren, madrasah, dan panti asuhan (bukan foto orang nyata sebagai testimoni/tim).
- [ ] Aset minimum:
  - Hero utama (potret santri/anak madrasah).
  - Hero samping (anak-anak madrasah).
  - Tentang kami kiri dan kanan.
  - Pilar: pesantren, madrasah, panti asuhan, dukungan keluarga.
  - Program (4 gambar).
  - Cerita (4 gambar, boleh reuse lintas section dengan crop berbeda).
  - Artikel (4 gambar).
  - Peran (4 gambar simbolik, tanpa wajah tokoh fiktif).
  - Banner ajakan tetap terhubung.
- [ ] Optimasi gambar ke format modern (webp), ukuran wajar, dimensi tercatat.
- [ ] Semua gambar memiliki `alt` deskriptif dan dimensi eksplisit.
- [ ] Gambar hero memakai `fetchPriority="high"`, tidak lazy.

## Fase 3: Design System dan Komponen UI

- [ ] Token warna: forest, ink, pine, lime, paper, white, muted.
- [ ] Tipografi: heading tracking negatif, skala responsif dari mobile 320px sampai desktop 1920px.
- [ ] Komponen primitif:
  - `Container`
  - `Button` (lime, outline, dark, icon square)
  - `Badge`
  - `SectionHeading`
  - `Icon` (set SVG kustom relevan: kitab, madrasah, tangan, pilar, dsb)
  - `Reveal` (IntersectionObserver, menghormati `prefers-reduced-motion`)
  - `DecorativeLines`
- [ ] Pastikan target sentuh minimal 44px dan fokus keyboard terlihat.

## Fase 4: Section Landing Page (urutan mengikuti referensi)

- [ ] Navbar mengambang: logo Yayasan Yuzarsif, tautan anchor, tombol donasi lime, menu mobile fungsional.
- [ ] Hero gelap: badge lime, H1 3 baris, ikon pilar, deskripsi, 2 CTA, gambar utama dengan potongan gelap, kartu metrik "3 Pilar", pill kategori, kolom kanan dengan gambar vertikal.
- [ ] Tentang Kami: heading terpusat, dua gambar potret, paragraf, CTA, grid 4 kartu indikator, strip prinsip.
- [ ] Misi dan Pilar: tabs interaktif 4 pilar dengan gambar yang berganti, kartu aktif, transisi halus.
- [ ] Fokus Program: grid asimetris 5 kartu dengan angka 01-03, gambar, dan ilustrasi garis tangan.
- [ ] Program Kami: carousel horizontal dengan tombol sebelumnya/berikutnya, scroll-snap, dan indikator.
- [ ] Cerita Program: 4 kartu cerita, kartu pertama terbuka dengan CTA.
- [ ] Prinsip Pengelolaan: carousel kartu gelap di tengah dan kartu samping lebih terang, menggantikan testimoni fiktif.
- [ ] Kabar Yayasan: artikel unggulan + 3 kartu artikel.
- [ ] Peran: 4 kartu peran dengan gambar simbolik, bukan nama orang fiktif.
- [ ] FAQ: accordion aksesibel, satu item terbuka.
- [ ] Ajakan Tetap Terhubung: banner gambar dengan overlay gelap, badge lime, heading, deskripsi.
- [ ] Strip lime 5 tautan kategori.
- [ ] Footer: heading, deskripsi, CTA, 3 kolom tautan, wordmark besar YUZARSIF, hak cipta, kembali ke atas.

## Fase 5: Halaman Under Construction dan 404

- [ ] Route `/under-construction` membaca parameter `page` dan menampilkan nama halaman yang sedang disiapkan.
- [ ] Desain konsisten dengan brand: gelap, lime, tipografi Space Grotesk, animasi masuk halus.
- [ ] Tombol kembali ke beranda dan tautan cepat ke section utama.
- [ ] Halaman 404 kustom dengan gaya yang sama.

## Fase 6: Animasi dan Interaksi

- [ ] Animasi masuk hero bertahap (stagger) dengan CSS keyframes.
- [ ] Reveal on scroll untuk heading dan kartu, hanya sekali, durasi singkat.
- [ ] Hover: tombol, kartu, gambar (scale halus), tautan nav.
- [ ] Carousel program dan prinsip: tombol, keyboard, scroll-snap, tanpa auto-loop.
- [ ] Tabs pilar dan accordion FAQ berfungsi dengan keyboard serta atribut ARIA.
- [ ] Mobile menu: buka/tutup, Escape, klik tautan, kunci scroll, fokus kembali ke tombol.
- [ ] Semua animasi berhenti atau disederhanakan pada `prefers-reduced-motion: reduce`.

## Fase 7: QA, E2E, dan Responsif

- [ ] `npm run lint` lulus.
- [ ] `npm run typecheck` lulus.
- [ ] `npm run build` lulus.
- [ ] E2E Playwright untuk:
  - Muat halaman utama tanpa error console.
  - Semua tautan navbar menuju section yang ada.
  - Menu mobile buka/tutup dengan klik dan Escape.
  - Tabs pilar mengganti konten/gambar.
  - Carousel program dan prinsip berpindah.
  - Accordion FAQ buka/tutup.
  - Semua tautan halaman lain menuju `/under-construction` dan menampilkan nama halaman.
  - Tombol kembali dari under-construction ke beranda.
  - Tidak ada horizontal overflow di 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920.
- [ ] Screenshot verifikasi visual desktop 1440 dan mobile 390, bandingkan dengan referensi.
- [ ] Cek kontras WCAG AA untuk teks utama.
- [ ] Cek keyboard-only: Tab, Enter, Space, Escape, fokus terlihat.
- [ ] Audit Delivery Gate antislop dan catat hasilnya.

## Fase 8: Dokumentasi dan Pengiriman

- [ ] README berisi deskripsi, stack, cara menjalankan, struktur folder, dan catatan konten.
- [ ] Pastikan tidak ada rahasia atau file sementara di repo.
- [ ] Commit dengan pesan konvensional.
- [ ] Push ke `git@github.com:daudonhere/yuzarsif.git` branch `main`.
- [ ] Laporkan ringkasan hasil, hasil tes, dan tautan commit.

## Kriteria Selesai MVP

1. Landing page tampil sesuai referensi di desktop dan mobile, dengan konten Indonesia untuk pesantren, madrasah, dan panti asuhan.
2. Seluruh kontrol berfungsi dan tidak ada tautan mati.
3. Halaman under construction tersedia untuk semua tautan halaman lain.
4. Lint, typecheck, build, dan E2E lulus.
5. Tidak ada overflow horizontal dari lebar 320px sampai 1920px.
6. Perubahan sudah di-push ke repository GitHub.
