import type { ReactNode } from "react";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "./RichText";
import { Eyebrow } from "./ui";

type SectionHeaderProps = {
  eyebrow: string;
  title: RichTextValue;
  intro?: ReactNode;
  /** Button shown to the right on desktop (Figma: a.act.btn). */
  action?: ReactNode;
  tone?: "light" | "dark";
  size?: "lg" | "md";
  className?: string;
};

export function SectionHeader({ eyebrow, title, intro, action, tone = "light", size = "lg", className = "" }: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <div className={`flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between ${className}`}>
      <div>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className={`${size === "lg" ? "h-section" : "h-section-sm"} mt-4 max-w-[640px] ${dark ? "text-white" : ""}`}>
          <RichText value={title} />
        </h2>
        {intro && (
          <p className={`mt-4 max-w-[580px] text-[18px] leading-[27.9px] ${dark ? "text-muted-dark" : "text-muted"}`}>{intro}</p>
        )}
      </div>
      {action && <div className={`shrink-0 ${intro ? "lg:mb-[60px]" : ""}`}>{action}</div>}
    </div>
  );
}
