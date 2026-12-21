import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { categoryLinks } from "@/content/site";

export function CategoryStrip() {
  return (
    <nav aria-label="Kategori program dan donasi" className="bg-lime text-forest">
      <ul className="grid grid-cols-2 sm:grid-cols-5">
        {categoryLinks.map((item) => (
          <li
            key={item.label}
            className="border-forest/15 odd:border-forest/15 border-b last:col-span-2 last:border-r-0 odd:border-r sm:border-r sm:border-b-0 sm:last:col-span-1 sm:last:border-r-0 sm:odd:border-r"
          >
            <Link
              href={item.href}
              className="group hover:bg-forest hover:text-lime focus-visible:bg-forest focus-visible:text-lime flex min-h-[72px] items-center justify-center gap-2.5 px-3 py-5 text-[16px] font-medium tracking-[-0.02em] transition-colors duration-200 sm:min-h-[88px] lg:min-h-[112px] lg:text-[18px]"
            >
              <Icon
                name={item.icon}
                className="size-5 transition-transform duration-300 group-hover:-rotate-6"
              />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
