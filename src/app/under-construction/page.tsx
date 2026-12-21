import type { Metadata } from "next";
import { Suspense } from "react";
import {
  UnderConstructionContent,
  UnderConstructionFallback,
} from "@/components/under-construction/UnderConstructionContent";

export const metadata: Metadata = {
  title: "Halaman Sedang Disiapkan",
  description:
    "Halaman yang Anda tuju sedang disiapkan oleh Yayasan Yuzarsif. Kembali ke beranda untuk menjelajahi program dan cara berdonasi.",
};

export default function UnderConstructionPage() {
  return (
    <Suspense fallback={<UnderConstructionFallback />}>
      <UnderConstructionContent />
    </Suspense>
  );
}
