"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { UnderConstructionArt } from "./UnderConstructionArt";

const QUICK_LINKS = [
  { label: "Program Unggulan", href: "/#program" },
  { label: "Donasi Aktif", href: "/#donasi" },
  { label: "Tanya Jawab", href: "/#faq" },
];

function normalizePage(rawPage: string | null): string {
  const cleaned = rawPage?.replace(/\s+/g, " ").trim().slice(0, 80);
  return cleaned ? cleaned : "Halaman Ini";
}

export function UnderConstructionContent() {
  const searchParams = useSearchParams();
  const page = normalizePage(searchParams.get("page"));

  return (
    <section className="bg-forest text-paper relative overflow-hidden">
      <div
        aria-hidden="true"
        className="border-lime/10 pointer-events-none absolute -top-32 -right-40 size-[560px] rounded-full border"
      />
      <div
        aria-hidden="true"
        className="border-lime/10 pointer-events-none absolute -top-10 -right-20 size-[380px] rounded-full border"
      />

      <Container className="relative grid items-center gap-12 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-[176px] lg:pb-28">
        <div>
          <Badge>Halaman dalam Penyiapan</Badge>
          <h1 className="text-section mt-5 max-w-[620px] font-medium text-balance">
            {page} segera hadir.
          </h1>
          <p className="text-lead text-paper/72 mt-6 max-w-[520px]">
            Kami sedang merapikan konten dan tampilan halaman ini. Sementara itu, Anda tetap dapat
            menjelajahi pilar program, cerita, dan informasi donasi di halaman utama Yayasan
            Yuzarsif.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Button href="/#beranda">Kembali ke Beranda</Button>
            <Button href="/#program" variant="outline-light">
              Lihat Program
            </Button>
          </div>

          <div className="border-paper/10 mt-10 border-t pt-6">
            <p className="text-paper/60 text-[13px] font-medium tracking-[0.1em] uppercase">
              Yang sudah bisa dijelajahi
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-paper/80 decoration-paper/30 hover:text-lime hover:decoration-lime rounded-[4px] text-[15px] underline underline-offset-4 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <UnderConstructionArt />
      </Container>
    </section>
  );
}

export function UnderConstructionFallback() {
  return (
    <section className="bg-forest text-paper" aria-busy="true">
      <Container className="grid items-center gap-12 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pt-[176px] lg:pb-28">
        <div role="status">
          <Badge>Halaman dalam Penyiapan</Badge>
          <div className="mt-6 h-14 w-full max-w-[520px] rounded-[8px] bg-white/10" />
          <div className="mt-3 h-14 w-2/3 max-w-[360px] rounded-[8px] bg-white/10" />
          <p className="text-lead text-paper/70 mt-6">Menyiapkan halaman...</p>
        </div>
        <div className="bg-ink mx-auto aspect-[4/5] w-full max-w-[420px] rounded-[24px]" />
      </Container>
    </section>
  );
}
