# Delivery Gate: Yayasan Yuzarsif Landing Page

Tanggal: 22 Desember 2026. Mode: antislop DURING (global preference). Revisi: setelah perubahan urutan homepage sesuai permintaan pengguna.

Design Read: landing page fundraising untuk yayasan sosial-pendidikan Indonesia, bahasa visual editorial hijau hutan dengan aksen lime, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**. Sumber: `DESIGN.md`.

Urutan homepage yang diverifikasi: navbar/topbar, hero, tentang, program unggulan, donasi yang sedang dibuka, blog, prinsip pengganti testimoni, FAQ, CTA, footer.

Status akhir: **PASS** untuk semua blok gate. Satu item di luar gate, yaitu foto orisinal yayasan, masih menjadi catatan tindak lanjut.

Bukti umum:

- `npm run lint` PASS.
- `npm run typecheck` PASS.
- `npm run format:check` PASS.
- `npm run build` PASS (5 route statis, Next.js 16.5.3, Turbopack).
- `npm run test:e2e` PASS, 21 test, termasuk urutan section, autoplay dan jeda carousel hero, jarak samping kartu di mobile, penghapusan kartu statistik about, carousel donasi, header melayang yang tidak menimpa hero, foto dan data contoh pada setiap kartu donasi, scrollbar tersembunyi dengan gulir tetap bekerja, keyboard-only, dan 9 lebar viewport 320px sampai 1920px.
- Audit kontras memakai `/home/daudsmith/.config/opencode/skills/antislop/subskills/antislop-human/contrast-check.py`, selftest 9 pasangan referensi OK.
- Audit kontras akhir: 0 pasangan teks aktif gagal normal-text AA. Pasangan donasi baru: `paper/80` pada pine 7.86:1, `paper/80` pada `forest/60` di atas pine 9.02:1, `paper/80` pada `ink/65` di atas pine 9.44:1, lime pada chip `lime/15` 8.36:1.

## Blok 1: Hard Gate

Semua jawaban harus **no**.

| Rule                             | Jawaban | Bukti                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-02 em dash                     | no      | Tidak ada karakter em dash di `src`, `README.md`, `DESIGN.md`, atau laporan ini.                                                                                                                                                                                                                                                               |
| R-03 overflow mobile             | no      | E2E overflow PASS di 320, 360, 390, 414, 768, 1024, 1280, 1440, 1920px.                                                                                                                                                                                                                                                                        |
| R-17 statistik tanpa sumber      | no      | Hanya hitungan faktual, 3 pilar dan 4 program. Kartu statistik about dihapus sesuai permintaan, E2E memastikan label-labelnya tidak muncul. Data donasi memakai teks "Menunggu data resmi", bukan target atau progres angka. E2E memastikan tidak ada `Rp` atau persentase di section donasi.                                                  |
| R-18 testimoni fiktif            | no      | Section testimoni diganti dengan prinsip pengelolaan amanah. Tidak ada nama, jabatan, atau wajah tokoh fiktif.                                                                                                                                                                                                                                 |
| R-23 aset tanpa instruksi        | no      | Tidak ada logo, avatar, atau testimoni buatan. Foto stok dipakai sebagai ilustrasi dan dinyatakan sebagai ilustrasi di footer serta README. Foto kartu donasi diberi label "Foto contoh".                                                                                                                                                      |
| R-24 nav ke halaman kosong       | no      | Navbar baru Beranda, Tentang, Program, Donasi, Blog, Prinsip, FAQ. Header `fixed` di semua breakpoint, tidak menimpa hero, dan tetap di posisi setelah gulir atau klik anchor. E2E memverifikasi semua anchor menuju id yang ada dan urutan section sesuai daftar pengguna.                                                                    |
| R-25 kontras di bawah AA         | no      | 11 pasangan lama diperbaiki pada putaran sebelumnya. Section donasi baru juga diukur: 7.86:1 sampai 9.44:1 untuk teks aktif. Hasil akhir 0 kegagalan.                                                                                                                                                                                          |
| R-26 kontrol mati                | no      | E2E mengaudit semua `a[href]` dan `button`: target hash ada, rute under-construction punya `page`, semua tombol punya nama. Klik aktual: nav, CTA hero, CTA donasi, carousel hero, program, donasi, prinsip, FAQ, footer, 404.                                                                                                                 |
| R-27 state kosong/muat/gagal     | no      | Halaman bersifat statis tanpa data view. Satu state muat tersedia di `UnderConstructionFallback` dengan `aria-busy`. Tidak ada state kosong atau error yang relevan.                                                                                                                                                                           |
| R-28 FAQ generik                 | no      | Pertanyaan spesifik tentang penyaluran donasi, pesantren, zakat, relawan, dan laporan.                                                                                                                                                                                                                                                         |
| R-32 keyboard                    | no      | E2E: Tab ke skip link, Enter, Tab ke toggle menu, Enter/Space buka, Escape tutup dan fokus kembali, Tab/Enter pindah link, FAQ Space/Enter, carousel hero (termasuk jeda/putar), program, donasi, dan prinsip lewat Enter/Space, focus ring 2px. Tidak ada tabs lagi karena section pilar dihapus.                                             |
| R-33 patch source/CSS oleh skrip | no      | Seluruh perubahan ditulis langsung di source. Skrip audit kontras berada di `/tmp/opencode`, bukan di repo.                                                                                                                                                                                                                                    |
| R-34 theme toggle rusak          | no      | Tidak ada theme toggle. Tema tunggal mengikuti brand.                                                                                                                                                                                                                                                                                          |
| R-35 tanpa build/klik-through    | no      | Build PASS dan 21 E2E PASS. Klik-through tercatat di `tests/e2e/landing.spec.ts`: nav ke tujuh section, CTA donasi, CTA hero, jeda/putar dan perpindahan carousel hero, carousel program, donasi, dan prinsip, FAQ, tautan artikel blog, Kebijakan Privasi, menu mobile, skip link, 404, gulir halaman.                                        |
| R-36 klaim palsu                 | no      | Tidak ada klaim sertifikasi, keamanan, kinerja, atau jumlah penerima manfaat.                                                                                                                                                                                                                                                                  |
| R-37 tanpa arah desain           | no      | `DESIGN.md` berisi design read, urutan section, alasan tiap keputusan, token, dan dial.                                                                                                                                                                                                                                                        |
| R-38 konten palsu realistis      | no      | Tidak ada testimoni, angka, mitra, atau tim fiktif. Kampanye donasi diberi label "Data contoh" dan tidak menampilkan nominal. Ketiga foto kartu diberi label "Foto contoh", foto lain diberi label ilustrasi di footer.                                                                                                                        |
| R-39 semantik dan affordance     | no      | `html lang="id"`, title unik, header/nav/main/footer, satu h1 per halaman, alt pada gambar, nama pada kontrol, `:focus-visible`, dan base CSS `cursor: pointer` untuk kontrol aktif serta `not-allowed` untuk disabled. Tidak ada `outline: none`.                                                                                             |
| R-40 performa media              | no      | Semua gambar memakai `next/image` dengan dimensi eksplisit. Slide hero pertama tidak lazy dan memakai `fetchPriority="high"`. Gambar hero dibatasi 4:3 di mobile dan 16:10 di desktop, gambar kartu donasi dibatasi 128px/144px. Tidak ada skrip pihak ketiga yang memblokir render. Tidak ada angka Web Vitals yang diklaim tanpa pengukuran. |

## Blok 2: Purpose-Gate

Semua teknik yang dipakai memiliki alasan tertulis di `DESIGN.md`.

| Rule                   | Jawaban | Bukti                                                                                                                                                                                               |
| ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-01 gradien/glow      | no      | Gradien hanya scrim foto CTA untuk keterbacaan, bukan warna utama. Tidak ada glow.                                                                                                                  |
| R-04 ikon generik      | no      | Ikon kustom bertema kitab, madrasah, tangan, dan panah, bukan sparkle atau set library.                                                                                                             |
| R-06 tipografi         | no      | Space Grotesk dipilih karena karakter geometris-humanis dan cocok untuk headline serta body. Tidak ada monospace dekoratif.                                                                         |
| R-07 background grid   | no      | Tidak ada grid, blueprint, atau dot pattern. Lingkaran border di donasi adalah motif tunggal, bukan grid.                                                                                           |
| R-08 panah tombol      | no      | Panah hanya pada CTA utama dan tautan teks sebagai penanda arah aksi.                                                                                                                               |
| R-09 badge             | no      | Badge berisi label bagian nyata atau "Data contoh", bukan status AI/Beta/Secure.                                                                                                                    |
| R-10 glassmorphism     | no      | Backdrop blur hanya pada satu kartu metrik hero.                                                                                                                                                    |
| R-12 shadow            | no      | Shadow hanya sebagai elevasi kartu metrik hero.                                                                                                                                                     |
| R-13 glow              | no      | Tidak ada glow pada kartu, tombol, badge, ikon, atau background.                                                                                                                                    |
| R-14 kartu seragam     | no      | Komposisi bervariasi: split asimetris, carousel, papan donasi, grid blog, accordion.                                                                                                                |
| R-19 animasi           | no      | Reveal on scroll, stagger hero, dan transisi kontrol mengikuti MOTION 2. Hanya hero yang auto-advance setiap 4,5 detik dengan tombol jeda dan `prefers-reduced-motion`; carousel lain tetap manual. |
| R-22 ilustrasi generik | no      | Ilustrasi garis kustom tersisa di halaman under-construction. Foto stok dipakai sebagai ilustrasi, bukan karakter generik.                                                                          |

## Blok 3: Liveliness

| Pemeriksaan                  | Jawaban | Bukti                                                                                            |
| ---------------------------- | ------- | ------------------------------------------------------------------------------------------------ |
| Dials eksplisit              | yes     | ENERGY 2 / RHYTHM 3 / MOTION 2 di `DESIGN.md`.                                                   |
| Konsisten dengan dial        | yes     | Section berganti forest, paper, pine, ink, paper, dan forest sesuai urutan baru.                 |
| Fokal per layar              | yes     | Hero: headline tiga baris dan gambar utama. Donasi: kartu kampanye contoh dan label data contoh. |
| Whitespace struktural        | yes     | Jarak antar section dipakai untuk memisahkan narasi, bukan sisa.                                 |
| Satu aksen                   | yes     | Lime hanya untuk CTA, badge, icon chip, dan penanda aktif.                                       |
| Motif identitas              | yes     | Lengkung arsitektur, wordmark besar YUZARSIF, dan kartu donasi beraksen lime.                    |
| Design Read sebelum generate | yes     | Tercatat di `DESIGN.md` dan dipakai sejak awal.                                                  |

## Blok 4: Craftsmanship dan Quality Locks

Semua jawaban harus **no**.

| Pemeriksaan                    | Jawaban | Bukti                                                                                                                                                                                                               |
| ------------------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C-1 Intentionality             | no      | Tiap keputusan visual besar punya alasan satu baris di `DESIGN.md`.                                                                                                                                                 |
| C-2 Functional Completeness    | no      | Audit E2E tidak menemukan kontrol tanpa nama atau target.                                                                                                                                                           |
| C-3 Content-Driven Composition | no      | Section mengikuti narasi yayasan dan urutan yang diminta pengguna.                                                                                                                                                  |
| C-4 Resilience                 | no      | 9 viewport lolos, keyboard lolos, state muat tersedia, motion dihormati. E2E memastikan gulir tetap bekerja walau indikator scrollbar disembunyikan dan kartu carousel tidak menempel ke tepi layar di 320px/390px. |
| C-5 Evidence Over Claims       | no      | Tidak ada testimoni, statistik, atau klaim yang dibuat-buat. Data donasi contoh diberi label.                                                                                                                       |
| R-05 layout template           | no      | Tidak ada bento grid, terminal palsu, 3 pricing column, trusted-by bar, atau footer 4 kolom generik.                                                                                                                |
| R-11 radius                    | no      | Tombol 6px, kartu 12px, media 14px, konsisten dengan token.                                                                                                                                                         |
| R-15 CTA generik               | no      | CTA memakai aksi spesifik seperti Tunaikan Donasi, Tanyakan Donasi, Lihat Program, Mulai Berdonasi.                                                                                                                 |
| R-16 buzzword                  | no      | Tidak ada AI Powered, Seamless, Revolutionary, dan sejenisnya.                                                                                                                                                      |
| R-20 identitas                 | no      | Palet hijau hutan dan lime, motif tangan di under-construction, serta tipografi konsisten di semua section.                                                                                                         |
| R-21 dark mode                 | no      | Tema gelap/terang memang identitas desain, bukan default teknologi. Tidak ada toggle yang dibutuhkan.                                                                                                               |
| R-29 palet                     | no      | Dua warna inti, hijau hutan dan paper, dengan satu aksen lime. Pine dipakai sebagai varian gelap dari hijau hutan.                                                                                                  |
| R-30 kloning produk            | no      | Terinspirasi oleh referensi yang diminta pengguna, bukan menyalin produk populer.                                                                                                                                   |
| R-31 alasan keputusan          | no      | Tabel alasan di `DESIGN.md`, termasuk alasan penghapusan section lama dan label data contoh.                                                                                                                        |

## Catatan Di Luar Gate

1. Foto orisinal yayasan belum tersedia. Generator gambar gagal karena kuota API, sehingga 16 foto Pexels WebP dipakai sebagai ilustrasi. Footer dan README menyatakan hal ini. Item ini tetap terbuka di `todo.md` sampai yayasan menyediakan foto resmi.
2. Belum ada pengukuran Lighthouse atau Web Vitals lapangan, jadi tidak ada angka performa yang diklaim.
3. Data dan foto donasi sengaja berupa contoh sesuai permintaan. Label "Data contoh", "Foto contoh", dan teks "Menunggu data resmi" mencegahnya terbaca sebagai kampanye nyata. Indikator scrollbar disembunyikan sesuai permintaan, tetapi `overflow` dan `scroll-behavior` tidak diubah, sehingga gulir, anchor, dan keyboard tetap berfungsi.
4. Section Pilar, Fokus, Cerita, Peran, dan strip kategori dihapus. Navbar dan tautan footer mengikuti section baru.
