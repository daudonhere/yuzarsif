import { underConstructionHref } from "@/lib/links";
import type { FooterContent, NavItem } from "./types";

export const siteConfig = {
  name: "Yayasan Yuzarsif",
  shortName: "Yuzarsif",
  tagline: "Merawat iman, membangun generasi.",
  description:
    "Yayasan Yuzarsif mengajak masyarakat mendukung pembangunan pesantren, penguatan madrasah, dan bantuan sosial untuk panti asuhan.",
  locale: "id_ID",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Program", href: "/#program" },
  { label: "Donasi", href: "/#donasi" },
  { label: "Blog", href: "/#blog" },
  { label: "Prinsip", href: "/#prinsip" },
  { label: "FAQ", href: "/#faq" },
];

export const headerCta = {
  label: "Donasi Sekarang",
  href: "/#donasi",
};

export const footerContent: FooterContent = {
  title: "Bersama, Kita Rawat Harapan dan Bangun Generasi",
  description:
    "Setiap kontribusi membantu menghadirkan ruang belajar yang layak dan lingkungan yang lebih hangat bagi anak-anak.",
  cta: { label: "Mulai Berdonasi", href: "/#donasi" },
  columns: [
    {
      title: "Jelajahi",
      links: [
        { label: "Beranda", href: "/#beranda" },
        { label: "Tentang Kami", href: "/#tentang" },
        { label: "Program Unggulan", href: "/#program" },
        { label: "Donasi Aktif", href: "/#donasi" },
      ],
    },
    {
      title: "Keterlibatan",
      links: [
        { label: "Blog Yayasan", href: "/#blog" },
        { label: "Prinsip Amanah", href: "/#prinsip" },
        { label: "Tanya Jawab", href: "/#faq" },
        { label: "Hubungi Pengurus", href: underConstructionHref("Kontak") },
      ],
    },
    {
      title: "Halaman",
      links: [
        { label: "Laporan Penyaluran", href: underConstructionHref("Laporan Penyaluran") },
        { label: "Kebijakan Privasi", href: underConstructionHref("Kebijakan Privasi") },
        { label: "Tentang Kami", href: underConstructionHref("Tentang Kami") },
      ],
    },
  ],
  disclaimer:
    "Foto di situs ini merupakan ilustrasi kegiatan dan bukan dokumentasi penerima manfaat Yayasan Yuzarsif.",
  copyright: "© 2026 Yayasan Yuzarsif. Seluruh hak cipta dilindungi.",
  backToTop: "Kembali ke Atas",
};
