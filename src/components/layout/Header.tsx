"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { headerCta, navItems } from "@/content/site";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-white xl:absolute xl:top-8 xl:left-1/2 xl:w-[calc(100%-3rem)] xl:max-w-[1152px] xl:-translate-x-1/2 xl:rounded-[10px]">
        <div className="relative flex h-[69px] items-center justify-between px-5 sm:px-8 xl:h-14 xl:px-10 xl:pr-2.5">
          <Logo onClick={() => closeMenu(false)} />

          <nav
            aria-label="Navigasi utama"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 xl:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-forest/65 hover:text-forest rounded-[6px] px-3 py-2 text-[16px] leading-none transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Button href={headerCta.href}>{headerCta.label}</Button>
          </div>

          <button
            ref={toggleRef}
            id="mobile-menu-toggle"
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => (open ? closeMenu() : setOpen(true))}
            className="text-forest hover:bg-forest/5 active:bg-forest/10 flex size-11 items-center justify-center rounded-[8px] transition-colors duration-200 xl:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="size-7" />
          </button>
        </div>
      </header>

      {open ? <MobileMenu onClose={closeMenu} /> : null}
    </>
  );
}
