import { underConstructionHref } from "@/lib/links";
import type { CategoryLink, FooterContent, NavItem } from "./types";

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
  { label: "Pilar", href: "/#pilar" },
  { label: "Program", href: "/#program" },
  { label: "Cerita", href: "/#cerita" },
  { label: "Kabar", href: "/#kabar" },
];

export const headerCta = {
  label: "Donasi Sekarang",
  href: underConstructionHref("Donasi"),
};

export const categoryLinks: CategoryLink[] = [
  { label: "Pesantren", href: "/#pilar", icon: "book" },
  { label: "Madrasah", href: "/#pilar", icon: "madrasah" },
  { label: "Panti Asuhan", href: "/#pilar", icon: "hands" },
  { label: "Program", href: "/#program", icon: "list" },
  { label: "Donasi", href: underConstructionHref("Donasi"), icon: "heart" },
];

export const footerContent: FooterContent = {
  title: "Bersama, Kita Rawat Harapan dan Bangun Generasi",
  description:
    "Setiap kontribusi membantu menghadirkan ruang belajar yang layak dan lingkungan yang lebih hangat bagi anak-anak.",
  cta: { label: "Mulai Berdonasi", href: underConstructionHref("Donasi") },
  columns: [
    {
      title: "Jelajahi",
      links: [
        { label: "Beranda", href: "/#beranda" },
        { label: "Tentang Kami", href: "/#tentang" },
        { label: "Pilar Program", href: "/#pilar" },
        { label: "Program", href: "/#program" },
      ],
    },
    {
      title: "Keterlibatan",
      links: [
        { label: "Cerita Program", href: "/#cerita" },
        { label: "Prinsip Amanah", href: "/#amanah" },
        { label: "Kabar Yayasan", href: "/#kabar" },
        { label: "Tanya Jawab", href: "/#faq" },
      ],
    },
    {
      title: "Halaman",
      links: [
        { label: "Donasi", href: underConstructionHref("Donasi") },
        { label: "Laporan Penyaluran", href: underConstructionHref("Laporan Penyaluran") },
        { label: "Kebijakan Privasi", href: underConstructionHref("Kebijakan Privasi") },
        { label: "Kontak", href: underConstructionHref("Kontak") },
      ],
    },
  ],
  disclaimer:
    "Foto di situs ini merupakan ilustrasi kegiatan dan bukan dokumentasi penerima manfaat Yayasan Yuzarsif.",
  copyright: "© 2026 Yayasan Yuzarsif. Seluruh hak cipta dilindungi.",
  backToTop: "Kembali ke Atas",
};
