import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-forest text-paper relative overflow-hidden">
      <div
        aria-hidden="true"
        className="border-lime/10 pointer-events-none absolute -top-24 left-1/2 size-[520px] -translate-x-1/2 rounded-full border"
      />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center lg:min-h-[720px] lg:pt-36">
        <Badge>404</Badge>
        <h1 className="text-section mt-5 max-w-[640px] font-medium text-balance">
          Halaman tidak ditemukan
        </h1>
        <p className="text-lead text-paper/72 mt-5 max-w-[500px]">
          Alamat yang Anda buka tidak tersedia. Mari kembali ke halaman utama dan lanjutkan
          menjelajahi program Yayasan Yuzarsif.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Button href="/#beranda">Kembali ke Beranda</Button>
          <Button href="/#program" variant="outline-light">
            Lihat Program
          </Button>
        </div>
        <Link
          href="/#faq"
          className="text-paper/70 decoration-paper/30 hover:text-lime hover:decoration-lime mt-8 rounded-[4px] text-[15px] underline underline-offset-4 transition-colors"
        >
          Buka tanya jawab
        </Link>
      </Container>
    </section>
  );
}
