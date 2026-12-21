# Delivery Gate: Yayasan Yuzarsif Landing Page

Tanggal: 22 Desember 2026. Mode: antislop DURING (global preference).

Design Read: landing page fundraising untuk yayasan sosial-pendidikan Indonesia, bahasa visual editorial hijau hutan dengan aksen lime, dial ENERGY 2 / RHYTHM 3 / MOTION 2. Sumber: `DESIGN.md`.

Status akhir: **PASS** untuk semua blok gate. Satu item di luar gate, yaitu foto orisinal yayasan, masih menjadi catatan tindak lanjut.

Bukti umum:

- `npm run lint` PASS.
- `npm run typecheck` PASS.
- `npm run format:check` PASS.
- `npm run build` PASS (5 route statis, Next.js 16.5.3, Turbopack).
- `npm run test:e2e` PASS, 15 test, termasuk klik-through dan 9 lebar viewport 320px sampai 1920px.
- Audit kontras memakai `/home/daudsmith/.config/opencode/skills/antislop/subskills/antislop-human/contrast-check.py`, selftest 9 pasangan referensi OK.

## Blok 1: Hard Gate

Semua jawaban harus **no**.

| Rule                             | Jawaban | Bukti                                                                                                                                                                                                                                                                                                                            |
| -------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-02 em dash                     | no      | `src` tidak mengandung karakter `—`.                                                                                                                                                                                                                                                                                             |
| R-03 overflow mobile             | no      | E2E overflow PASS di 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920px.                                                                                                                                                                                                                                                          |
| R-17 statistik tanpa sumber      | no      | Hanya hitungan faktual, 3 pilar dan 4 program. Tidak ada angka dampak, persentase, atau klaim donasi.                                                                                                                                                                                                                            |
| R-18 testimoni fiktif            | no      | Bagian prinsip pengelolaan menggantikan testimoni. Tidak ada nama, jabatan, atau wajah tokoh fiktif.                                                                                                                                                                                                                             |
| R-23 aset tanpa instruksi        | no      | Tidak ada logo, avatar, atau testimoni buatan. Foto stok dipakai sebagai ilustrasi dan dinyatakan sebagai ilustrasi di footer serta README.                                                                                                                                                                                      |
| R-24 nav ke halaman kosong       | no      | E2E memverifikasi semua anchor nav menuju id yang ada.                                                                                                                                                                                                                                                                           |
| R-25 kontras di bawah AA         | no      | 11 pasangan gagal diperbaiki. Contoh: `paper/45` pada forest 4.02:1 menjadi `paper/60` 6.08:1; `forest/60` pada white 4.39:1 menjadi `forest/65` 5.16:1; kartu prinsip samping `paper/45` 2.85:1 menjadi `paper/75` 4.95:1. Caption pilar diberi latar `bg-forest/90` agar teks di atas foto tetap 5.70:1 pada kondisi terburuk. |
| R-26 kontrol mati                | no      | E2E mengaudit semua `a[href]` dan `button`: target hash ada, rute under-construction punya `page`, semua tombol punya nama. Klik aktual: nav, CTA donasi, tabs, carousel, FAQ, menu, footer, 404.                                                                                                                                |
| R-27 state kosong/muat/gagal     | no      | Halaman bersifat statis tanpa data view. Satu state muat tersedia di `UnderConstructionFallback` dengan `aria-busy`. Tidak ada state kosong atau error yang relevan.                                                                                                                                                             |
| R-28 FAQ generik                 | no      | Pertanyaan spesifik tentang penyaluran donasi, pesantren, zakat, relawan, dan laporan.                                                                                                                                                                                                                                           |
| R-32 keyboard                    | no      | E2E: Tab ke skip link, Enter, Tab ke toggle menu, Enter/Space buka, Escape tutup dan fokus kembali, Tab/Enter pindah link, ArrowDown/Home tabs, Space/Enter FAQ, Enter/Space carousel. Fokus terlihat berupa outline 2px dan ring forest.                                                                                        |
| R-33 patch source/CSS oleh skrip | no      | Seluruh perubahan ditulis langsung di source. Skrip audit kontras berada di `/tmp/opencode`, bukan di repo.                                                                                                                                                                                                                      |
| R-34 theme toggle rusak          | no      | Tidak ada theme toggle. Tema tunggal mengikuti brand.                                                                                                                                                                                                                                                                            |
| R-35 tanpa build/klik-through    | no      | Build PASS dan 15 E2E PASS. Klik-through tercatat di `tests/e2e/landing.spec.ts`: nav Program dan Pilar, tabs, carousel program dan prinsip, FAQ, donasi, kembali ke beranda, tautan footer Kebijakan Privasi, menu mobile, skip link, 404.                                                                                      |
| R-36 klaim palsu                 | no      | Tidak ada klaim sertifikasi, keamanan, kinerja, atau jumlah penerima manfaat.                                                                                                                                                                                                                                                    |
| R-37 tanpa arah desain           | no      | `DESIGN.md` berisi design read, alasan tiap keputusan, token, dan dial.                                                                                                                                                                                                                                                          |
| R-38 konten palsu realistis      | no      | Tidak ada testimoni, angka, mitra, atau tim fiktif. Foto diberi label ilustrasi.                                                                                                                                                                                                                                                 |
| R-39 semantik dan affordance     | no      | `html lang="id"`, title unik, header/nav/main/footer, satu h1 per halaman, alt pada gambar, nama pada kontrol, `:focus-visible`, dan base CSS `cursor: pointer` untuk kontrol aktif serta `not-allowed` untuk disabled. Tidak ada `outline: none`.                                                                               |
| R-40 performa media              | no      | Semua gambar memakai `next/image` dengan dimensi eksplisit. Hero tidak lazy dan memakai `fetchPriority="high"`. Tidak ada skrip pihak ketiga yang memblokir render. Tidak ada angka Web Vitals yang diklaim tanpa pengukuran.                                                                                                    |

## Blok 2: Purpose-Gate

Semua teknik yang dipakai memiliki alasan tertulis di `DESIGN.md`.

| Rule                   | Jawaban | Bukti                                                                                                                       |
| ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------- |
| R-01 gradien/glow      | no      | Gradien hanya scrim foto untuk keterbacaan, bukan warna utama. Tidak ada glow.                                              |
| R-04 ikon generik      | no      | Ikon kustom bertema kitab, madrasah, tangan, dan panah, bukan sparkle atau set library.                                     |
| R-06 tipografi         | no      | Space Grotesk dipilih karena karakter geometris-humanis dan cocok untuk headline serta body. Tidak ada monospace dekoratif. |
| R-07 background grid   | no      | Tidak ada grid, blueprint, atau dot pattern.                                                                                |
| R-08 panah tombol      | no      | Panah hanya pada CTA utama dan tautan teks sebagai penanda arah aksi.                                                       |
| R-09 badge             | no      | Badge berisi label bagian nyata, bukan status AI/Beta/Secure.                                                               |
| R-10 glassmorphism     | no      | Backdrop blur hanya pada satu kartu metrik hero.                                                                            |
| R-12 shadow            | no      | Shadow hanya sebagai elevasi kartu metrik hero.                                                                             |
| R-13 glow              | no      | Tidak ada glow pada kartu, tombol, badge, ikon, atau background.                                                            |
| R-14 kartu seragam     | no      | Komposisi bervariasi: split asimetris, grid asimetris, carousel, accordion.                                                 |
| R-19 animasi           | no      | Reveal on scroll, stagger hero, dan transisi kontrol mengikuti MOTION 2. Tidak ada auto-advance atau loop.                  |
| R-22 ilustrasi generik | no      | Ilustrasi garis tangan dibuat khusus sebagai motif identitas. Foto stok dipakai sebagai ilustrasi, bukan karakter generik.  |

## Blok 3: Liveliness

| Pemeriksaan                  | Jawaban | Bukti                                                                                      |
| ---------------------------- | ------- | ------------------------------------------------------------------------------------------ |
| Dials eksplisit              | yes     | ENERGY 2 / RHYTHM 3 / MOTION 2 di `DESIGN.md`.                                             |
| Konsisten dengan dial        | yes     | Section berganti terang/gelap dan komposisi berbeda-beda.                                  |
| Fokal per layar              | yes     | Hero: headline tiga baris dan gambar utama. Section berikutnya memakai satu heading utama. |
| Whitespace struktural        | yes     | Jarak antar section dipakai untuk memisahkan narasi, bukan sisa.                           |
| Satu aksen                   | yes     | Lime hanya untuk CTA, badge, dan penanda aktif.                                            |
| Motif identitas              | yes     | Garis tangan, lengkung arsitektur, dan wordmark besar YUZARSIF.                            |
| Design Read sebelum generate | yes     | Tercatat di `DESIGN.md` dan dipakai sejak awal.                                            |

## Blok 4: Craftsmanship dan Quality Locks

Semua jawaban harus **no**.

| Pemeriksaan                    | Jawaban | Bukti                                                                                                 |
| ------------------------------ | ------- | ----------------------------------------------------------------------------------------------------- |
| C-1 Intentionality             | no      | Tiap keputusan visual besar punya alasan satu baris di `DESIGN.md`.                                   |
| C-2 Functional Completeness    | no      | Audit E2E tidak menemukan kontrol tanpa nama atau target.                                             |
| C-3 Content-Driven Composition | no      | Section mengikuti narasi yayasan, bukan template generik.                                             |
| C-4 Resilience                 | no      | 9 viewport lolos, keyboard lolos, state muat tersedia, motion dihormati.                              |
| C-5 Evidence Over Claims       | no      | Tidak ada testimoni, statistik, atau klaim yang dibuat-buat.                                          |
| R-05 layout template           | no      | Tidak ada bento grid, terminal palsu, 3 pricing column, trusted-by bar, atau footer 4 kolom generik.  |
| R-11 radius                    | no      | Tombol 6px, kartu 12px, media 14px, konsisten dengan token.                                           |
| R-15 CTA generik               | no      | CTA memakai aksi spesifik seperti Tunaikan Donasi, Lihat Program, Kembali ke Beranda.                 |
| R-16 buzzword                  | no      | Tidak ada AI Powered, Seamless, Revolutionary, dan sejenisnya.                                        |
| R-20 identitas                 | no      | Palet hijau hutan dan lime, motif tangan, serta tipografi konsisten di semua section.                 |
| R-21 dark mode                 | no      | Tema gelap/terang memang identitas desain, bukan default teknologi. Tidak ada toggle yang dibutuhkan. |
| R-29 palet                     | no      | Dua warna inti, hijau hutan dan paper, dengan satu aksen lime.                                        |
| R-30 kloning produk            | no      | Terinspirasi oleh referensi yang diminta pengguna, bukan menyalin produk populer.                     |
| R-31 alasan keputusan          | no      | Tabel alasan di `DESIGN.md`.                                                                          |

## Catatan Di Luar Gate

1. Foto orisinal yayasan belum tersedia. Generator gambar gagal karena kuota API, sehingga 16 foto Pexels WebP dipakai sebagai ilustrasi. Footer dan README menyatakan hal ini. Item ini tetap terbuka di `todo.md` sampai yayasan menyediakan foto resmi.
2. Belum ada pengukuran Lighthouse atau Web Vitals lapangan, jadi tidak ada angka performa yang diklaim.
3. Audit kontras mencakup semua pasangan teks pada latar solid dan kondisi terburuk teks di atas foto. Pengukuran dilakukan dengan formula WCAG 2.x memakai checker resmi skill.
