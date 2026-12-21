import { underConstructionHref } from "@/lib/links";
import type {
  AboutContent,
  ConnectContent,
  DonationContent,
  FaqContent,
  HeroContent,
  JournalContent,
  PrinciplesContent,
  ProgramsContent,
} from "./types";

export const heroContent: HeroContent = {
  slides: [
    {
      id: "generasi-berdaya",
      badge: "Yayasan Yuzarsif • Merawat Amanah Umat",
      titleLines: ["Membangun", "Generasi", "Berdaya"],
      subtitle:
        "Bersama Yayasan Yuzarsif, kita hadirkan pesantren yang layak, madrasah yang hidup, dan panti asuhan yang hangat untuk anak-anak yang membutuhkan.",
      primaryCta: { label: "Tunaikan Donasi", href: "/#donasi" },
      secondaryCta: { label: "Lihat Program", href: "/#program" },
      mainImage: {
        src: "/images/hero-santri.webp",
        alt: "Dua pelajar madrasah berhijab dan berpeci membawa buku di depan gedung sekolah",
        width: 1600,
        height: 1067,
      },
    },
    {
      id: "ruang-belajar",
      badge: "Pilar Pesantren • Ruang Belajar",
      titleLines: ["Ruang Belajar", "yang Layak", "dan Aman"],
      subtitle:
        "Santri dapat menuntut ilmu dengan lebih tenang ketika tempat tidur, tempat wudu, dan ruang belajarnya layak. Kami mulai dari kebutuhan yang paling dasar.",
      primaryCta: { label: "Dukung Pesantren", href: "/#donasi" },
      secondaryCta: { label: "Lihat Program", href: "/#program" },
      mainImage: {
        src: "/images/program-asrama.webp",
        alt: "Pekerja membangun dinding bata untuk asrama pesantren",
        width: 1067,
        height: 1600,
      },
    },
    {
      id: "iman-ilmu",
      badge: "Pilar Madrasah • Panti Asuhan",
      titleLines: ["Iman, Ilmu,", "dan Kepedulian", "Berjalan Bersama"],
      subtitle:
        "Kami mendampingi madrasah dan panti asuhan agar anak-anak mendapat ruang belajar yang nyaman, pendampingan yang sabar, dan kebutuhan harian yang terpenuhi.",
      primaryCta: { label: "Dukung Madrasah", href: "/#donasi" },
      secondaryCta: { label: "Lihat Program", href: "/#program" },
      mainImage: {
        src: "/images/about-anak.webp",
        alt: "Sekelompok siswi madrasah berhijab tersenyum bersama di halaman sekolah",
        width: 1600,
        height: 1067,
      },
    },
  ],
  pillars: [
    { icon: "book", label: "Pesantren" },
    { icon: "madrasah", label: "Madrasah" },
    { icon: "hands", label: "Panti Asuhan" },
  ],
  stat: {
    value: "3",
    label: "Pilar Program",
    description: "Pesantren, madrasah, panti asuhan",
  },
  imageTags: ["Pesantren", "Panti Asuhan"],
  sideTitle: "Pendidikan, iman, dan masa depan yang berpijak pada kepedulian.",
  sideText:
    "Setiap donasi diarahkan untuk menghadirkan ruang belajar yang aman, guru yang mengajar dengan sabar, dan kebutuhan dasar anak asuh yang terpenuhi.",
  sideImage: {
    src: "/images/hero-side.webp",
    alt: "Santri membaca Al-Qur'an dengan tenang di dalam masjid",
    width: 1122,
    height: 1600,
  },
};

export const aboutContent: AboutContent = {
  badge: "Tentang Kami",
  title: "Merawat Harapan, Membangun Generasi",
  markLabel: "Yayasan Yuzarsif",
  paragraphs: [
    "Yayasan Yuzarsif lahir dari kepedulian sederhana: setiap anak berhak belajar di tempat yang layak, ditemani guru yang sabar, dan tumbuh di lingkungan yang aman.",
    "Kami mendampingi pesantren, madrasah, dan panti asuhan melalui program yang dirancang bersama pengasuh, guru, relawan, dan warga setempat.",
    "Setiap amanah kami kelola dengan terbuka, dari pencatatan donasi hingga penyaluran bantuan, agar manfaatnya terasa nyata dan dapat dipertanggungjawabkan.",
  ],
  cta: { label: "Kenali Yayasan Kami", href: underConstructionHref("Tentang Kami") },
  stats: [
    { value: "3", label: "Pilar Program" },
    { value: "2", label: "Jenjang Pendidikan" },
    { value: "1", label: "Tujuan Bersama" },
    { value: "3", label: "Kelompok Sasaran" },
  ],
  statsNote: "Cakupan program yang ditampilkan di situs ini.",
  leftImage: {
    src: "/images/about-anak.webp",
    alt: "Sekelompok siswi madrasah berhijab tersenyum bersama di halaman sekolah",
    width: 1600,
    height: 1067,
  },
  rightImage: {
    src: "/images/about-santri.webp",
    alt: "Seorang siswa berpeci membawa tas sekolah berdiri di depan halaman sekolah",
    width: 1067,
    height: 1600,
  },
  valuesLabel: "Prinsip yang kami jaga",
  values: ["Amanah", "Terbuka", "Terverifikasi", "Berdampingan", "Berkelanjutan"],
};

export const programsContent: ProgramsContent = {
  badge: "Program Unggulan",
  title: "Program Unggulan yang Menumbuhkan Harapan",
  description:
    "Program kami disusun untuk menjawab kebutuhan paling mendasar: tempat belajar yang layak, guru yang mendampingi, dan kebutuhan harian yang terpenuhi.",
  items: [
    {
      id: "asrama",
      meta: "Pilar Pesantren • Infrastruktur",
      title: "Pembangunan Asrama Pesantren",
      description:
        "Menyediakan ruang tidur, tempat wudu, dan ruang belajar yang layak agar santri dapat menuntut ilmu dengan tenang dan aman.",
      focus: "Fokus: asrama dan ruang belajar",
      cta: {
        label: "Lihat Program",
        href: underConstructionHref("Program Pembangunan Asrama Pesantren"),
      },
      image: {
        src: "/images/program-asrama.webp",
        alt: "Pekerja membangun dinding bata untuk asrama pesantren",
        width: 1067,
        height: 1600,
      },
    },
    {
      id: "madrasah",
      meta: "Pilar Madrasah • Sarana",
      title: "Kelas Madrasah yang Layak",
      description:
        "Memperbaiki ruang kelas, meja, papan tulis, dan sumber belajar agar kegiatan madrasah berjalan lebih tertib dan nyaman.",
      focus: "Fokus: ruang kelas dan sarana",
      cta: {
        label: "Lihat Program",
        href: underConstructionHref("Program Kelas Madrasah yang Layak"),
      },
      image: {
        src: "/images/program-madrasah.webp",
        alt: "Guru mendampingi siswa madrasah di ruang kelas",
        width: 1600,
        height: 1067,
      },
    },
    {
      id: "beasiswa",
      meta: "Pilar Pesantren • Pendidikan",
      title: "Beasiswa Santri dan Guru",
      description:
        "Membantu biaya pendidikan santri serta mendukung guru agar pembelajaran kitab dan ilmu umum dapat berjalan berkelanjutan.",
      focus: "Fokus: biaya pendidikan",
      cta: {
        label: "Lihat Program",
        href: underConstructionHref("Program Beasiswa Santri dan Guru"),
      },
      image: {
        src: "/images/program-beasiswa.webp",
        alt: "Dua siswa madrasah belajar bersama di luar ruang kelas",
        width: 1067,
        height: 1600,
      },
    },
    {
      id: "dapur",
      meta: "Pilar Panti Asuhan • Bantuan Sosial",
      title: "Dapur Sosial Panti Asuhan",
      description:
        "Menyiapkan bahan pangan, makanan bergizi, dan kebutuhan harian untuk anak asuh serta lansia di lingkungan sekitar.",
      focus: "Fokus: pangan dan kebutuhan harian",
      cta: {
        label: "Lihat Program",
        href: underConstructionHref("Program Dapur Sosial Panti Asuhan"),
      },
      image: {
        src: "/images/program-dapur.webp",
        alt: "Relawan mengemas bantuan makanan ke dalam kardus",
        width: 1600,
        height: 1067,
      },
    },
  ],
};

export const donationContent: DonationContent = {
  badge: "Donasi Aktif",
  title: "Ajakan Donasi yang Sedang Dibuka",
  description:
    "Di sini kami menampilkan kebutuhan yang sedang dikumpulkan. Setiap ajakan diarahkan pada program yang jelas dan dapat ditanyakan langsung kepada pengurus.",
  notice:
    "Data dan foto pada bagian ini adalah contoh untuk pratinjau tampilan. Judul, target, status, dan foto akan diganti dengan data resmi setelah kampanye dibuka.",
  campaigns: [
    {
      id: "asrama-contoh",
      status: "Contoh kampanye 01",
      title: "Pembangunan Asrama Pesantren",
      description:
        "Contoh ajakan untuk membantu ruang tidur, tempat wudu, dan ruang belajar santri. Detail teknis tidak ditampilkan sampai data resmi tersedia.",
      image: {
        src: "/images/program-asrama.webp",
        alt: "Ilustrasi pekerja membangun dinding bata untuk asrama pesantren",
        width: 1067,
        height: 1600,
      },
      target: "Menunggu data resmi",
      collected: "Menunggu data resmi",
      cta: {
        label: "Tanyakan Donasi",
        href: underConstructionHref("Donasi: Pembangunan Asrama Pesantren"),
      },
    },
    {
      id: "madrasah-contoh",
      status: "Contoh kampanye 02",
      title: "Kelas Madrasah yang Layak",
      description:
        "Contoh ajakan untuk sarana kelas dan sumber belajar. Tidak ada angka yang ditampilkan sebelum data resmi tersedia.",
      image: {
        src: "/images/program-madrasah.webp",
        alt: "Ilustrasi guru mendampingi siswa madrasah di ruang kelas",
        width: 1600,
        height: 1067,
      },
      target: "Menunggu data resmi",
      collected: "Menunggu data resmi",
      cta: {
        label: "Tanyakan Donasi",
        href: underConstructionHref("Donasi: Kelas Madrasah yang Layak"),
      },
    },
    {
      id: "dapur-contoh",
      status: "Contoh kampanye 03",
      title: "Dapur Sosial Panti Asuhan",
      description:
        "Contoh ajakan untuk pangan dan kebutuhan harian anak asuh. Pengurus akan memverifikasi kebutuhan sebelum kampanye dibuka.",
      image: {
        src: "/images/program-dapur.webp",
        alt: "Ilustrasi relawan mengemas bantuan makanan ke dalam kardus",
        width: 1600,
        height: 1067,
      },
      target: "Menunggu data resmi",
      collected: "Menunggu data resmi",
      cta: {
        label: "Tanyakan Donasi",
        href: underConstructionHref("Donasi: Dapur Sosial Panti Asuhan"),
      },
    },
  ],
};

export const principlesContent: PrinciplesContent = {
  badge: "Prinsip Kami",
  title: "Amanah yang Kami Jaga Bersama",
  description:
    "Kepercayaan Anda adalah modal utama gerakan ini. Lima prinsip berikut menjadi pegangan kami dalam mengelola setiap titipan kebaikan.",
  items: [
    {
      title: "Transparan",
      label: "Prinsip 01",
      description:
        "Setiap donasi dicatat dan dilaporkan secara berkala, mulai dari penerimaan hingga penyaluran kepada penerima manfaat.",
      icon: "receipt",
    },
    {
      title: "Terverifikasi",
      label: "Prinsip 02",
      description:
        "Penyaluran dilakukan setelah kebutuhan dan penerima manfaat diverifikasi oleh pengurus serta pendamping lapangan.",
      icon: "shield",
    },
    {
      title: "Berdampingan",
      label: "Prinsip 03",
      description:
        "Kami tidak berhenti pada bantuan sesaat. Program dijalankan bersama pengasuh, guru, dan relawan setempat.",
      icon: "hands",
    },
    {
      title: "Berkelanjutan",
      label: "Prinsip 04",
      description:
        "Setiap program dirancang agar manfaatnya bertahan, dengan perawatan sarana dan pendampingan yang berkelanjutan.",
      icon: "sprout",
    },
    {
      title: "Amanah",
      label: "Prinsip 05",
      description:
        "Keputusan penggunaan dana diambil dengan musyawarah, mengutamakan kebutuhan mendesak dan kemaslahatan bersama.",
      icon: "heart",
    },
  ],
};

export const journalContent: JournalContent = {
  badge: "Blog Yayasan",
  title: "Catatan dan Pelajaran dari Lapangan",
  description:
    "Kami membagikan proses, pertimbangan, dan pelajaran yang kami temui saat mendampingi pesantren, madrasah, dan panti asuhan.",
  allCta: { label: "Semua Tulisan", href: underConstructionHref("Blog Yayasan") },
  featured: {
    tag: "Catatan Program",
    title: "Mengapa Asrama Layak Menjadi Prioritas Pertama",
    description:
      "Asrama bukan sekadar tempat tidur. Ia adalah ruang pertama tempat santri belajar disiplin, kebersamaan, dan tanggung jawab.",
    cta: {
      label: "Baca Catatan",
      href: underConstructionHref("Blog: Mengapa Asrama Layak Menjadi Prioritas Pertama"),
    },
    image: {
      src: "/images/program-asrama.webp",
      alt: "Pekerja membangun dinding bata untuk asrama pesantren",
      width: 1067,
      height: 1600,
    },
  },
  items: [
    {
      tag: "Panduan",
      title: "Buku dan Perabot yang Tahan Lama untuk Madrasah",
      cta: {
        label: "Baca Catatan",
        href: underConstructionHref("Blog: Buku dan Perabot yang Tahan Lama untuk Madrasah"),
      },
      image: {
        src: "/images/program-madrasah.webp",
        alt: "Guru mendampingi siswa madrasah di ruang kelas",
        width: 1600,
        height: 1067,
      },
    },
    {
      tag: "Catatan Program",
      title: "Menjaga Gizi Anak Asuh dari Dapur Panti",
      cta: {
        label: "Baca Catatan",
        href: underConstructionHref("Blog: Menjaga Gizi Anak Asuh dari Dapur Panti"),
      },
      image: {
        src: "/images/program-dapur.webp",
        alt: "Relawan mengemas bantuan makanan ke dalam kardus",
        width: 1600,
        height: 1067,
      },
    },
    {
      tag: "Pendidikan",
      title: "Peran Guru Pendamping dalam Belajar Kitab",
      cta: {
        label: "Baca Catatan",
        href: underConstructionHref("Blog: Peran Guru Pendamping dalam Belajar Kitab"),
      },
      image: {
        src: "/images/role-pesantren.webp",
        alt: "Tiga pengajar membaca kitab bersama di serambi masjid",
        width: 1600,
        height: 1067,
      },
    },
  ],
};

export const faqContent: FaqContent = {
  badge: "Tanya Jawab",
  title: "Masih Ada yang Ingin Ditanyakan?",
  description:
    "Kami merangkum pertanyaan yang paling sering diajukan tentang donasi, program, dan cara terlibat.",
  cta: { label: "Hubungi Pengurus", href: underConstructionHref("Kontak") },
  items: [
    {
      question: "Bagaimana donasi saya disalurkan?",
      answer:
        "Donasi dihimpun untuk tiga pilar: pembangunan pesantren, penguatan madrasah, dan bantuan sosial panti asuhan. Pengurus mencatat setiap penerimaan, memverifikasi kebutuhan, lalu menyalurkannya sesuai program yang dipilih.",
    },
    {
      question: "Bisakah saya berdonasi khusus untuk pembangunan pesantren?",
      answer:
        "Bisa. Sampaikan tujuan donasi Anda saat menghubungi pengurus. Dana yang ditandai untuk pembangunan pesantren akan dicatat dan dilaporkan secara terpisah.",
    },
    {
      question: "Apakah Yayasan Yuzarsif menerima zakat, infak, dan sedekah?",
      answer:
        "Kami menerima infak dan sedekah. Untuk zakat, silakan konfirmasi lebih dahulu kepada pengurus agar penyalurannya sesuai ketentuan yang berlaku.",
    },
    {
      question: "Bagaimana cara menjadi relawan?",
      answer:
        "Relawan dapat membantu pengumpulan data, penyaluran bantuan, kegiatan belajar, atau dokumentasi. Halaman pendaftaran relawan sedang disiapkan, sementara itu Anda dapat menyampaikan minat melalui halaman kontak.",
    },
    {
      question: "Ke mana saya bisa meminta laporan penyaluran?",
      answer:
        "Halaman laporan penyaluran sedang kami siapkan dan akan ditautkan dari footer situs ini. Setelah tersedia, laporan dapat diakses secara berkala oleh siapa pun yang ingin memeriksanya.",
    },
  ],
};

export const connectContent: ConnectContent = {
  badge: "Tetap Terhubung",
  title: "Tetap Terhubung dengan Gerakan Kebaikan Yuzarsif",
  description:
    "Tulisan program, laporan penyaluran, dan ajakan bergotong royong akan kami bagikan melalui situs ini. Mulai dari donasi yang sedang dibuka, Anda dapat mengambil peran hari ini.",
  cta: { label: "Mulai Berdonasi", href: underConstructionHref("Donasi") },
  background: {
    src: "/images/cta-bg.webp",
    alt: "",
    width: 1600,
    height: 1065,
  },
};
