# Yayasan Yuzarsif: Landing Page

Landing page Next.js (App Router) untuk Yayasan Yuzarsif, organisasi yang berfokus pada pembangunan pesantren, penguatan madrasah, dan bantuan sosial untuk panti asuhan.

Urutan homepage: navbar/topbar, hero, tentang, program unggulan, donasi yang sedang dibuka, blog, prinsip pengganti testimoni, FAQ, CTA, footer.

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4 (tokens via `@theme` in `src/app/globals.css`)
- Playwright (e2e + responsive checks)

## Struktur utama

- `src/app/`: layout, halaman utama, halaman under-construction, not-found
- `src/components/ui/`: komponen atomik (Button, Badge, Container, Reveal, dll.)
- `src/components/layout/`: Header, MobileMenu, Footer
- `src/components/sections/`: section landing page (hero, tentang, program, donasi, blog, prinsip, FAQ, CTA)
- `src/content/`: konten/teks terpusat (Indonesian)
- `public/images/`: aset gambar WebP lokal

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Skrip

- `npm run dev`: dev server
- `npm run build`: production build
- `npm run start`: jalankan build produksi
- `npm run lint`: ESLint
- `npm run typecheck`: TypeScript check
- `npm run format`: format dengan Prettier
- `npm run test:e2e`: Playwright e2e (butuh build)

## Catatan konten & aset

- Seluruh copy pada situs ini menggunakan Bahasa Indonesia.
- Foto adalah ilustrasi stok (Pexels) yang diunduh dan dioptimasi ke WebP, **bukan dokumentasi penerima manfaat Yayasan Yuzarsif**.
- Hero memakai carousel tiga slide yang bergerak otomatis setiap 4,5 detik. Setiap slide memuat headline, deskripsi, CTA, dan gambar berukuran ringkas. Carousel bisa dijeda/diputar, dipindah dengan tombol, atau digeser, dan berhenti otomatis saat `prefers-reduced-motion`.
- Bagian "Donasi yang Sedang Dibuka" memakai carousel tiga kampanye contoh. Setiap kartu memiliki foto berukuran ringkas berlabel "Foto contoh". Tidak ada target, nominal, atau progres donasi rekaan yang ditampilkan sebagai data nyata.
- Section Tentang tidak menampilkan kartu statistik atau angka ringkasan.
- Semua carousel memakai lebar kontainer, bukan bleed ke tepi layar, sehingga kartu di mobile tetap memiliki jarak kiri dan kanan.
- Scrollbar disembunyikan secara visual dengan CSS, tetapi gulir halaman tetap berfungsi normal.
- Testimoni diganti dengan section prinsip pengelolaan amanah, sesuai keputusan produk.
- Link yang belum memiliki halaman tujuan diarahkan ke `/under-construction?page=...` agar alur tetap jelas.

## QA

- `npm run lint`, `npm run typecheck`, `npm run format:check`, dan `npm run build` lulus.
- `npm run test:e2e`: 21 test lulus, termasuk urutan section, autoplay dan jeda carousel hero, jarak samping kartu di mobile, carousel donasi, penghapusan kartu statistik about, header melayang yang tetap di posisi dan tidak menimpa hero, keyboard-only, foto dan data contoh donasi, scrollbar tersembunyi tetapi gulir tetap bekerja, dan cek overflow 320px sampai 1920px.
- Audit kontras WCAG AA dan Delivery Gate antislop tercatat di `anti-slop/delivery-gate-2026-12-22.md`.
