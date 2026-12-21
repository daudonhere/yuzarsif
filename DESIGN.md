# DESIGN.md: Yayasan Yuzarsif

## Design Read

Reading this as: landing page fundraising untuk yayasan sosial-pendidikan Indonesia (pesantren, madrasah, panti asuhan), dengan bahasa visual editorial gelap-hijau + aksen lime yang tegas, dial **ENERGY 2 / RHYTHM 3 / MOTION 2**.

- **ENERGY 2**: headline besar dan kontras tinggi, tetapi tetap tenang dan amanah. Tidak ada efek berlebihan.
- **RHYTHM 3**: section berganti terang dan gelap, komposisi bervariasi (tiga kolom, split asimetris, grid asimetris, carousel, accordion).
- **MOTION 2**: hero masuk bertahap, reveal on scroll halus, carousel dan tabs yang dikendalikan pengguna. Tidak ada loop tanpa henti.

## Alasan Keputusan Visual (R-31)

| Keputusan                                   | Alasan                                                                                                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Hijau hutan gelap `#09251e` dan `#0b1e1b`   | Membawa makna ketenangan, pertumbuhan, dan keberkahan, sekaligus menjadi latar kontras untuk lime.                        |
| Lime `#c7f037` hanya untuk aksi dan penanda | Satu aksen yang mengarahkan mata ke donasi, badge bagian, dan penanda aktif.                                              |
| Space Grotesk untuk seluruh teks            | Satu keluarga huruf dengan karakter geometris-humanis, tracking rapat di headline, dan tetap terbaca di body.             |
| Headline 3 baris di hero                    | Mengikuti irama referensi dan menciptakan fokus tunggal di layar pertama.                                                 |
| Kartu sudut 8-16px, tombol 6px              | Radius kecil untuk aksi, radius sedang untuk wadah, sehingga bentuk tidak seragam.                                        |
| Reveal on scroll tipis                      | Mengarahkan perhatian ke bagian yang baru masuk layar tanpa mengganggu pembacaan.                                         |
| Tanpa angka dampak fiktif                   | Kejujuran data lebih penting daripada memenuhi pola template. Angka yang tampil adalah hitungan faktual dari isi halaman. |
| Carousel prinsip menggantikan testimoni     | Tidak ada testimoni palsu. Struktur visual tetap sama, isinya prinsip pengelolaan amanah.                                 |
| Kartu peran dengan gambar simbolik          | Tidak menampilkan wajah atau nama tokoh fiktif sebagai tim nyata.                                                         |

## Token Warna

| Token         | Nilai                    | Pemakaian                                 |
| ------------- | ------------------------ | ----------------------------------------- |
| `forest`      | `#09251e`                | Latar hero, heading gelap                 |
| `ink`         | `#0b1e1b`                | Latar section gelap, kartu gelap          |
| `pine`        | `#0e3a2d`                | Kartu di atas latar gelap, border         |
| `moss`        | `#265547`                | Border kartu terang di latar gelap        |
| `lime`        | `#c7f037`                | Aksi utama, badge, penanda                |
| `paper`       | `#f3f3f3`                | Latar section terang, teks di latar gelap |
| `white`       | `#ffffff`                | Header, kartu terang                      |
| `muted-light` | `rgba(243,243,243,0.72)` | Body text di latar gelap                  |
| `muted-dark`  | `rgba(9,37,30,0.72)`     | Body text di latar terang                 |

## Tipografi

- Font: Space Grotesk (400, 500, 600, 700).
- Hero: `clamp(2.75rem, 5vw, 4.5rem)`, line-height 0.92, tracking -0.04em, weight 500.
- Section heading: `clamp(2.1rem, 4.2vw, 3.75rem)`, line-height 0.95, tracking -0.04em, weight 500.
- Body: 16-18px, line-height 1.35, tracking -0.02em.
- Label/badge: 13px, weight 500.

## Batasan Konten

- Bahasa Indonesia.
- Tidak memakai em dash.
- Tidak mengklaim nomor izin, sertifikasi, jumlah donasi, jumlah santri, atau mitra yang belum terverifikasi.
- Semua tautan halaman yang belum tersedia menuju `/under-construction?page=...`.
