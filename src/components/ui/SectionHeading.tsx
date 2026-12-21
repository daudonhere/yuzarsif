import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: ReactNode;
  as?: "h2" | "h3";
  className?: string;
  id?: string;
}

export function SectionHeading({ children, as: Tag = "h2", className, id }: SectionHeadingProps) {
  return (
    <Tag id={id} className={cn("text-section font-medium text-balance", className)}>
      {children}
    </Tag>
  );
}
