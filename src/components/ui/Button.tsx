import Link from "next/link";
import type { ReactNode } from "react";
import { isExternalHref } from "@/lib/links";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./Icon";

export type ButtonVariant = "lime" | "outline-light" | "outline-dark" | "text-light" | "text-dark";
type ButtonSize = "sm" | "md";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName | null;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-12 text-[16px] sm:text-[17px] lg:text-[18px]",
  sm: "h-10 text-[15px]",
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  lime: "bg-lime text-forest hover:bg-[#d7fa5a] active:bg-[#b6de2f]",
  "outline-light":
    "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-forest active:bg-paper/80",
  "outline-dark":
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-paper active:bg-forest/85",
  "text-light": "px-0 text-lime hover:text-paper",
  "text-dark": "px-0 text-forest hover:text-forest/65",
};

export function Button({
  href,
  children,
  variant = "lime",
  size = "md",
  icon,
  className,
  onClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const isLime = variant === "lime";
  const isText = variant === "text-light" || variant === "text-dark";
  const resolvedIcon: IconName | null =
    icon === undefined ? (isLime || isText ? "arrow-right" : null) : icon;
  const iconBoxSize = size === "sm" ? "size-8" : "size-10";
  const iconSize = size === "sm" ? "size-4" : "size-5";

  const content = (
    <>
      <span>{children}</span>
      {isLime && resolvedIcon ? (
        <span
          className={cn(
            "bg-forest text-lime flex items-center justify-center rounded-[4px] transition-transform duration-300 group-hover:translate-x-0.5",
            iconBoxSize
          )}
        >
          <Icon name={resolvedIcon} className={iconSize} />
        </span>
      ) : null}
      {!isLime && resolvedIcon ? (
        <Icon
          name={resolvedIcon}
          className={cn(iconSize, "transition-transform duration-300 group-hover:translate-x-0.5")}
        />
      ) : null}
    </>
  );

  const classes = cn(
    "group inline-flex w-fit items-center justify-center gap-2 rounded-button font-medium whitespace-nowrap transition-[color,background-color,border-color,transform] duration-300 ease-out-soft active:translate-y-px sm:gap-3",
    isLime && "justify-between pr-1 pl-5 sm:pl-6",
    SIZE_CLASSES[size],
    isLime && size === "sm" && "pl-4",
    !isLime && !isText && "px-4 sm:px-6",
    VARIANT_CLASSES[variant],
    className
  );

  if (isExternalHref(href)) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {content}
    </Link>
  );
}
