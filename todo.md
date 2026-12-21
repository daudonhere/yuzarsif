# TODO: Landing Page Yayasan Yuzarsif

> Update status: 22 Desember 2026. `[x]` = selesai, `[ ]` = belum/perlu tindak lanjut.

## Ringkasan Proyek

Membangun landing page charity dan fundraising untuk **Yayasan Yuzarsif** dengan Next.js (App Router, TypeScript, Tailwind CSS v4). Konten sepenuhnya berbahasa Indonesia dan berfokus pada tiga pilar: pembangunan pesantren, penguatan madrasah, serta bantuan sosial untuk panti asuhan.

Referensi visual: `https://veliora.framer.ai/` (warna, proporsi, tata letak, tipografi, radius, animasi). Seluruh konten, aset, dan identitas diadaptasi untuk Yayasan Yuzarsif.

## Urutan Homepage Terbaru

Permintaan pengguna: navbar/topbar, hero, about, program unggulan, donasi yang sedang dibuka, blog, testimoni, FAQ, CTA, footer.

Keputusan tindak lanjut:

- [x] Testimoni diganti dengan prinsip pengelolaan amanah sesuai pilihan pengguna.
- [x] Data donasi dibuat sebagai contoh dengan label "Data contoh", tanpa target, nominal, atau progres rekaan.
- [x] Section lama yang tidak masuk daftar dihapus: Pilar, Fokus, Cerita, Peran, dan strip kategori.
- [x] Navbar disesuaikan: Beranda, Tentang, Program, Donasi, Blog, Prinsip, FAQ.

## Keputusan Produk

- [x] Halaman utama (`/`) memuat seluruh section landing page sesuai urutan terbaru.
- [x] Semua tautan ke halaman lain diarahkan ke `/under-construction?page=...` dengan pesan yang jelas.
- [x] Navigasi navbar memakai anchor ke section nyata di halaman utama.
- [x] Tidak ada statistik, testimoni, nama orang, atau mitra fiktif. Angka yang tampil hanya hitungan faktual dari konten (contoh: 3 pilar, 4 program).
- [x] Data donasi contoh tidak menampilkan nomor izin, target, terkumpul, atau persentase palsu.
- [x] Seluruh CTA dan kontrol interaktif memiliki perilaku nyata.
- [x] Bahasa konten: Indonesia. Nada: hangat, tenang, amanah, tidak berlebihan.

## Fase 1: Fondasi Teknis

- [x] Inisialisasi Next.js terbaru (App Router) + TypeScript strict + Tailwind CSS v4 + ESLint + Prettier.
- [x] Atur struktur folder atomic yang rapi:
  - `src/app` untuk route, layout, metadata, global style.
  - `src/components/ui` untuk primitif reusable (Button, Badge, SectionHeading, Icon, Reveal, Container, dll.).
  - `src/components/layout` untuk Navbar, Footer, MobileMenu.
  - `src/components/sections` untuk section landing page sesuai urutan terbaru.
  - Komponen klien bertempat di dalam folder section terkait (carousel, accordion, menu); folder terpisah `src/features` tidak dipakai.
  - `src/content` untuk seluruh data konten terpusat (nav, hero, tentang, program, donasi, blog, prinsip, FAQ, footer).
  - `src/lib` untuk helper dan konfigurasi kecil.
  - `public/images` untuk aset gambar teroptimasi.
- [x] Token desain Tailwind v4 di `globals.css` memakai `@theme` (warna, font, radius, spacing, easing, breakpoint).
- [x] Font Space Grotesk via `next/font/google` dengan display swap.
- [x] Metadata lengkap: title, description, Open Graph, bahasa `id`, viewport, favicon.
- [x] `DESIGN.md` berisi design read, urutan section, alasan keputusan visual, dan batasan konten.

## Fase 2: Aset Visual

- [ ] Buat aset gambar orisinal bernuansa dokumenter untuk pesantren, madrasah, dan panti asuhan (bukan foto orang nyata sebagai testimoni/tim). **Catatan 22 Desember 2026:** generator gambar masih tidak tersedia karena kuota/balance API, sebagai gantinya dipakai foto stok Pexels WebP sebagai ilustrasi. Tidak dipakai sebagai testimoni/tim nyata, dan disclaimer sudah ada di footer. Item ini menunggu foto resmi dari yayasan atau persetujuan untuk mengganti aset.
- [x] Aset minimum yang masih dipakai:
  - Hero utama dan hero samping.
  - Tentang kami kiri dan kanan.
  - Program unggulan (4 gambar).
  - Blog (4 gambar, sebagian reuse dengan crop berbeda).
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
  - `Icon` (set SVG kustom relevan: kitab, madrasah, tangan, panah, dll.)
  - `Reveal` (IntersectionObserver, menghormati `prefers-reduced-motion`)
- [x] Pastikan target sentuh minimal 44px dan fokus keyboard terlihat (gaya fokus global + `focus-visible` pada kontrol).

## Fase 4: Section Landing Page (urutan terbaru)

- [x] Navbar mengambang: logo Yayasan Yuzarsif, tujuh tautan anchor sesuai section baru, tombol donasi lime, menu mobile fungsional. Header tetap `fixed` di semua breakpoint saat menggulir dan tidak menimpa konten hero.
- [x] Hero gelap: carousel tiga slide berisi badge lime, headline 3 baris, ikon pilar, deskripsi, 2 CTA, gambar utama berukuran ringkas, kartu metrik "3 Pilar", pill kategori, dan cerita samping dengan gambar. Slide bergerak otomatis dengan tombol jeda/putar.
- [x] Tentang Kami: heading terpusat, dua gambar potret, paragraf, CTA, dan strip prinsip. Kartu indikator dihapus sesuai permintaan.
- [x] Program Unggulan: carousel horizontal dengan 4 program, tombol sebelumnya/berikutnya, scroll-snap, dan indikator.
- [x] Donasi yang Sedang Dibuka: section pine berisi carousel tiga kampanye contoh. Setiap kartu memuat foto ringkas berlabel "Foto contoh", label "Data contoh", teks "Menunggu data resmi", dan CTA ke halaman penyiapan.
- [x] Blog: artikel unggulan + 3 kartu artikel, menggantikan section Kabar.
- [x] Prinsip Pengelolaan: carousel kartu gelap di tengah dan kartu samping lebih terang, menggantikan testimoni fiktif.
- [x] FAQ: accordion aksesibel, satu item terbuka.
- [x] CTA: banner gambar dengan overlay gelap, badge lime, heading, deskripsi, dan tombol donasi.
- [x] Footer: heading, deskripsi, CTA, 3 kolom tautan, wordmark besar YUZARSIF, hak cipta, kembali ke atas.
- [x] Section Pilar, Fokus, Cerita, Peran, dan strip kategori dihapus dari halaman dan source.

## Fase 5: Halaman Under Construction dan 404

- [x] Route `/under-construction` membaca parameter `page` dan menampilkan nama halaman yang sedang disiapkan.
- [x] Desain konsisten dengan brand: gelap, lime, tipografi Space Grotesk, animasi masuk halus.
- [x] Tombol kembali ke beranda dan tautan cepat ke section utama yang baru.
- [x] Halaman 404 kustom dengan gaya yang sama.

## Fase 6: Animasi dan Interaksi

- [x] Animasi masuk hero bertahap (stagger) dengan CSS keyframes.
- [x] Reveal on scroll untuk heading dan kartu, hanya sekali, durasi singkat.
- [x] Hover: tombol, kartu, gambar (scale halus), tautan nav.
- [x] Carousel program dan prinsip: tombol, keyboard, scroll-snap, tanpa auto-advance.
- [x] Accordion FAQ berfungsi dengan keyboard serta atribut ARIA.
- [x] Mobile menu: buka/tutup, Escape, klik tautan, kunci scroll, fokus kembali ke tombol.
- [x] Semua animasi berhenti atau disederhanakan pada `prefers-reduced-motion: reduce`.

## Fase 7: QA, E2E, dan Responsif

- [x] `npm run lint` lulus.
- [x] `npm run typecheck` lulus.
- [x] `npm run format:check` lulus.
- [x] `npm run build` lulus.
- [x] E2E Playwright (`npm run test:e2e`) **21 passed**, mencakup:
  - [x] Urutan tujuh section utama di `main` sesuai permintaan.
  - [x] Muat halaman utama tanpa console error pada QA manual sebelumnya.
  - [x] Semua tautan navbar menuju section yang ada.
  - [x] Menu mobile buka/tutup dengan klik, Escape, Enter/Space, dan fokus kembali ke tombol.
  - [x] Audit seluruh tautan dan tombol: target hash ada, rute under-construction punya `page`, nama aksesibel ada.
  - [x] Skip link, Tab/Enter/Space, Escape, Arrow keys pada kontrol yang relevan, dan focus ring terlihat.
  - [x] Carousel hero, program, donasi, dan prinsip berpindah, termasuk lewat keyboard.
  - [x] Carousel hero bergerak otomatis dan bisa dijeda/diputar; reduced-motion menghentikan autoplay.
  - [x] Empat kartu statistik about tidak lagi muncul di section Tentang.
  - [x] Kartu carousel hero, program, dan donasi tidak menempel ke sisi kiri/kanan di 320px dan 390px.
  - [x] Header melayang tetap di posisi setelah gulir dan tidak menimpa badge hero di desktop maupun mobile.
  - [x] Accordion FAQ buka/tutup dengan klik dan keyboard.
  - [x] Setiap kartu donasi memuat foto contoh, diberi label data contoh, dan tidak menampilkan `Rp` atau persentase.
  - [x] Indikator scrollbar tersembunyi tetapi gulir halaman tetap bekerja.
  - [x] Tautan halaman lain menuju `/under-construction` dan menampilkan nama halaman.
  - [x] Tombol kembali dari under-construction ke beranda.
  - [x] Tidak ada horizontal overflow di 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920.
- [x] Screenshot verifikasi visual desktop 1440 dan mobile 390 sudah diambil saat QA manual.
- [x] Cek kontras WCAG AA: 11 pasangan lama diperbaiki, pasangan baru section donasi diukur, hasil akhir 0 kegagalan normal-text AA. Detail di `anti-slop/delivery-gate-2026-12-22.md`.
- [x] Cek keyboard-only otomatis: Tab, Enter, Space, Escape, dan fokus terlihat.
- [x] Audit Delivery Gate antislop dan catat hasilnya di `anti-slop/delivery-gate-2026-12-22.md` (semua blok PASS).

## Fase 8: Dokumentasi dan Pengiriman

- [x] README berisi deskripsi, urutan homepage, stack, cara menjalankan, struktur folder, dan catatan konten.
- [x] Pastikan tidak ada rahasia atau file sementara di repo.
- [x] Commit awal `bb664d2 feat: build Yayasan Yuzarsif landing page`.
- [x] Push awal ke `git@github.com:daudonhere/yuzarsif.git` branch `main`.
- [x] Perbaikan kontras, E2E keyboard, dan Delivery Gate di-commit sebagai `2738ea3`.
- [x] Perubahan struktur homepage, donasi contoh, dan documentation update di-commit sebagai `dbf75a2` dan di-push.
- [x] Laporkan ringkasan hasil, hasil tes, dan tautan commit.

## Catatan Penyimpangan & Tindak Lanjut

1. Aset visual memakai foto stok Pexels (WebP) karena generator gambar tidak tersedia; bukan aset orisinal dan bukan dokumentasi Yayasan Yuzarsif. Sudah dinyatakan di footer. Jika diperlukan, ganti dengan foto resmi yayasan.
2. Folder `src/features` tidak dibuat; komponen stateful ditempatkan berdampingan dengan section agar keterkaitan kode lebih jelas.
3. Testimoni tidak dibuat. Prinsip pengelolaan amanah menggantikan posisinya sesuai pilihan pengguna.
4. Data donasi adalah contoh dengan label jelas. Belum ada kampanye resmi, target, atau nominal yang diberikan.
5. Escape menu mobile, keyboard-only, dan audit WCAG/kontras sudah diuji otomatis pada 22 Desember 2026. Hasilnya ada di `anti-slop/delivery-gate-2026-12-22.md`.

## Kriteria Selesai MVP

1. Landing page tampil sesuai urutan yang diminta di desktop dan mobile, dengan konten Indonesia untuk pesantren, madrasah, dan panti asuhan. ✅
2. Seluruh kontrol berfungsi dan tidak ada tautan mati. ✅
3. Halaman under construction tersedia untuk semua tautan halaman lain. ✅
4. Lint, typecheck, format, build, dan E2E lulus. ✅
5. Tidak ada overflow horizontal dari lebar 320px sampai 1920px. ✅
6. Perubahan sudah di-push ke repository GitHub. ✅
