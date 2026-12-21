# DESIGN.md: Yayasan Yuzarsif

## Design Read

Reading this as: landing page fundraising untuk yayasan sosial-pendidikan Indonesia (pesantren, madrasah, panti asuhan), dengan bahasa visual editorial hijau hutan dan aksen lime yang tegas. Dial: **ENERGY 2 / RHYTHM 3 / MOTION 2**.

- **ENERGY 2**: headline besar dan kontras tinggi, tetapi tetap tenang dan amanah. Tidak ada efek berlebihan.
- **RHYTHM 3**: section berganti terang dan gelap, komposisi bervariasi. Urutan baru: hero forest, tentang paper, program paper, donasi pine, blog ink, prinsip paper, FAQ paper, CTA forest.
- **MOTION 2**: hero masuk bertahap, reveal on scroll halus, carousel dan accordion yang dikendalikan pengguna. Hanya carousel hero yang bergerak otomatis, dengan tombol jeda dan penghormatan `prefers-reduced-motion`; carousel lain tetap manual.

## Urutan Section dan Alasan

| Section                   | Alasan                                                                                                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Navbar/topbar             | Header melayang (`fixed`) di semua lebar layar, tetap di posisi saat menggulir, dan diberi jarak agar tidak menimpa konten hero. Nav mengikuti struktur baru, bukan section lama.      |
| Hero                      | Carousel tiga slide di layar pertama. Tiap slide memuat headline tiga baris, deskripsi, dua CTA, dan gambar; fokal tetap tunggal pada slide aktif.                                     |
| Tentang Kami              | Menjelaskan latar belakang yayasan sebelum pengunjung melihat program. Kartu statistik sengaja dihapus agar tidak membawa angka ringkasan.                                             |
| Program Unggulan          | Menampilkan empat program konkret yang menjadi dasar ajakan donasi.                                                                                                                    |
| Donasi yang Sedang Dibuka | Carousel tiga kampanye contoh dengan foto ringkas. Karena data kampanye belum tersedia, kartu diberi label "Data contoh", foto berlabel "Foto contoh", dan tidak memakai angka rekaan. |
| Blog                      | Menampilkan catatan dan panduan, menggantikan section "Kabar" sebelumnya.                                                                                                              |
| Prinsip                   | Menggantikan testimoni sesuai keputusan produk. Tidak ada nama atau kutipan fiktif.                                                                                                    |
| FAQ                       | Menjawab pertanyaan praktis tentang donasi, program, relawan, dan laporan.                                                                                                             |
| CTA                       | Mengakhiri narasi dengan satu aksi donasi yang jelas.                                                                                                                                  |
| Footer                    | Menutup halaman dengan wordmark, tautan, disclaimer foto, dan kembali ke atas.                                                                                                         |

## Alasan Keputusan Visual (R-31)

| Keputusan                                   | Alasan                                                                                                                                                            |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hijau hutan gelap `#09251e` dan `#0b1e1b`   | Membawa makna ketenangan, pertumbuhan, dan keberkahan, sekaligus menjadi latar kontras untuk lime.                                                                |
| `pine` `#0e3a2d` untuk section donasi       | Membedakan ajakan donasi dari hero dan blog tanpa menambah aksen baru.                                                                                            |
| Lime `#c7f037` hanya untuk aksi dan penanda | Satu aksen yang mengarahkan mata ke donasi, badge bagian, dan penanda aktif.                                                                                      |
| Space Grotesk untuk seluruh teks            | Satu keluarga huruf dengan karakter geometris-humanis, tracking rapat di headline, dan tetap terbaca di body.                                                     |
| Headline 3 baris di hero                    | Menciptakan fokus tunggal di layar pertama.                                                                                                                       |
| Carousel konten hero                        | Tiga slide membawa narasi yayasan tanpa menambah section. Slide berganti otomatis setiap 4,5 detik, dengan tombol jeda dan penghormatan `prefers-reduced-motion`. |
| Gambar hero berukuran ringkas               | Rasio dibatasi 4:3 di mobile dan 16:10 di desktop, dengan gambar samping maksimal 420px, agar teks tetap menjadi fokal.                                           |
| Header melayang dengan jarak aman           | `fixed` di semua breakpoint. Hero diberi padding atas dan anchor memakai `scroll-margin-top` agar header tidak menutupi judul saat berpindah section.             |
| Carousel mengikuti lebar kontainer          | Track carousel tidak lagi bleed ke tepi layar. Di mobile kartu berhenti di dalam padding kontainer agar tidak menempel ke sisi kiri dan kanan.                    |
| Carousel kampanye donasi                    | Kampanye lain dapat dilihat di tempat yang sama, sehingga urutan halaman tetap sesuai daftar yang diminta.                                                        |
| Kartu sudut 8-16px, tombol 6px              | Radius kecil untuk aksi, radius sedang untuk wadah, sehingga bentuk tidak seragam.                                                                                |
| Reveal on scroll tipis                      | Mengarahkan perhatian ke bagian yang baru masuk layar tanpa mengganggu pembacaan.                                                                                 |
| Tanpa angka dampak fiktif                   | Kejujuran data lebih penting daripada memenuhi pola template. Angka yang tampil adalah hitungan faktual dari isi halaman.                                         |
| Tidak ada kartu statistik di Tentang        | Empat kartu ringkasan dihapus sesuai permintaan, termasuk angka pilar, jenjang, tujuan, dan kelompok sasaran.                                                     |
| Donasi contoh diberi label tegas            | Permintaan dummy dipenuhi tanpa menyajikan target, nominal, atau progres palsu sebagai data nyata.                                                                |
| Foto contoh pada kartu donasi               | Setiap kartu memakai foto stok berlabel "Foto contoh" dan dinyatakan sebagai ilustrasi di footer.                                                                 |
| Foto kartu donasi berukuran ringkas         | Tinggi foto dibatasi 128px di mobile dan 144px di desktop agar teks kampanye tetap menjadi fokus utama.                                                           |
| Scrollbar disembunyikan secara visual       | Tampilan lebih bersih tanpa mengubah perilaku gulir. CSS hanya menyembunyikan indikator, bukan menonaktifkan scroll.                                              |
| Carousel prinsip menggantikan testimoni     | Tidak ada testimoni palsu. Struktur visual tetap sama, isinya prinsip pengelolaan amanah.                                                                         |
| Tidak ada strip kategori                    | Section lama dihapus sesuai permintaan agar urutan halaman tetap fokus pada daftar baru.                                                                          |

## Token Warna

| Token         | Nilai                    | Pemakaian                                 |
| ------------- | ------------------------ | ----------------------------------------- |
| `forest`      | `#09251e`                | Latar hero, kartu donasi, heading gelap   |
| `ink`         | `#0b1e1b`                | Latar blog, kartu prinsip, footer         |
| `pine`        | `#0e3a2d`                | Latar section donasi                      |
| `moss`        | `#265547`                | Border kartu terang di latar gelap        |
| `lime`        | `#c7f037`                | Aksi utama, badge, penanda                |
| `paper`       | `#f3f3f3`                | Latar section terang, teks di latar gelap |
| `white`       | `#ffffff`                | Header, kartu terang                      |
| `muted-light` | `rgba(243,243,243,0.72)` | Body text di latar gelap                  |
| `muted-dark`  | `rgba(9,37,30,0.72)`     | Body text di latar terang                 |

## Tipografi

- Font: Space Grotesk (400, 500, 600, 700).
- Hero: `clamp(2.875rem, 5.4vw, 4.5rem)`, line-height 0.92, tracking -0.04em, weight 500.
- Section heading: `clamp(2.125rem, 4.2vw, 3.75rem)`, line-height 0.98, tracking -0.04em, weight 500.
- Body: 15-18px, line-height 1.35-1.5, tracking -0.02em.
- Label/badge: 12-13px, weight 500.

## Batasan Konten

- Bahasa Indonesia.
- Tidak memakai em dash.
- Tidak mengklaim nomor izin, sertifikasi, jumlah donasi, jumlah santri, atau mitra yang belum terverifikasi.
- Data donasi contoh harus selalu terbaca sebagai contoh, bukan kampanye resmi.
- Semua tautan halaman yang belum tersedia menuju `/under-construction?page=...`.
