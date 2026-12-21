"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { headerCta, navItems } from "@/content/site";

interface MobileMenuProps {
  onClose: (restoreFocus?: boolean) => void;
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const main = document.querySelector("main");
    const footer = document.querySelector("footer");

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [onClose]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu navigasi"
      className="animate-menu-in bg-forest text-paper fixed inset-x-0 top-[69px] bottom-0 z-40 overflow-y-auto xl:hidden"
    >
      <div className="flex min-h-full flex-col px-5 pt-4 pb-8 sm:px-8">
        <p className="text-paper/45 text-[12px] font-medium tracking-[0.2em] uppercase">Menu</p>

        <nav aria-label="Navigasi seluler" className="mt-2">
          <ul className="divide-paper/10 divide-y">
            {navItems.map((item, index) => (
              <li key={item.href}>
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => onClose(false)}
                  className="text-paper hover:text-lime flex items-center justify-between py-4 text-[28px] leading-none font-medium tracking-[-0.04em] transition-colors duration-200"
                >
                  {item.label}
                  <span className="text-paper/35 text-[12px] font-normal tracking-[0.08em]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 flex flex-col gap-3">
          <Button href={headerCta.href} onClick={() => onClose(false)} className="w-full">
            Tunaikan Donasi
          </Button>
          <Button
            href="/#program"
            variant="outline-light"
            onClick={() => onClose(false)}
            className="w-full"
          >
            Lihat Program
          </Button>
        </div>

        <p className="text-paper/55 mt-auto pt-8 text-[14px] leading-relaxed">
          Yayasan Yuzarsif. Merawat iman, membangun generasi.
        </p>
      </div>
    </div>
  );
}
