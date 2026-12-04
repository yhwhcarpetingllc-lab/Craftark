import Image from "next/image";
import Link from "@/i18n/Link";
import type { ReactNode } from "react";
import { ESTIMATE_HREF } from "@/lib/site";

type ButtonVariant = "sage" | "dark" | "outline" | "ghost";

const buttonStyles: Record<ButtonVariant, { button: string; arrow: string }> = {
  sage: { button: "bg-sage text-ink hover:bg-[#b6d296]", arrow: "bg-ink text-sage" },
  dark: { button: "bg-ink text-white hover:bg-forest", arrow: "bg-sage text-ink" },
  outline: { button: "border border-ink text-ink hover:bg-ink/5", arrow: "bg-ink text-white" },
  ghost: {
    button: "border border-white/35 bg-white/8 text-white hover:bg-white/14",
    arrow: "bg-white/14 text-white",
  },
};

type ArrowButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md";
  /**
   * Phones only. "lead" = the conversion CTA: full width, taller, soft glow and a light sweep as it scrolls in.
   * "plain" = a navigational button: content width, and dark buttons drop to an outline so they never compete.
   * Defaults to "lead" for filled buttons that open (or submit) the estimate form, "plain" otherwise.
   */
  emphasis?: "lead" | "plain";
  className?: string;
} & ({ href: string; type?: never } | { href?: never; type: "submit" | "button"; disabled?: boolean });

const leadGlow: Partial<Record<ButtonVariant, string>> = {
  sage: "max-sm:shadow-[0_18px_40px_-18px_rgba(168,198,134,0.8)]",
  dark: "max-sm:shadow-[0_18px_36px_-16px_rgba(38,48,40,0.6)]",
};

/** Pill-shaped CTA with the square arrow chip used across the design. */
export function ArrowButton({ children, variant = "dark", size = "md", emphasis, className = "", ...rest }: ArrowButtonProps) {
  const s = buttonStyles[variant];
  const converts = rest.href === ESTIMATE_HREF || rest.type === "submit";
  const filled = variant === "sage" || variant === "dark";
  const lead = size === "md" && (emphasis ?? (converts && filled ? "lead" : "plain")) === "lead";
  // Navigational dark buttons read as outlines on phones, so the filled ones are always "the next step".
  const quiet = size === "md" && !lead && variant === "dark";

  const sizing =
    size === "sm"
      ? "h-[42px] gap-3 pl-4 pr-1.5 text-[14px] whitespace-nowrap"
      : lead
        ? `btn-lead min-h-[56px] gap-4 py-2 pl-5 pr-2 text-[16px] leading-[1.25] max-sm:w-full sm:min-h-[50px] sm:text-[15px] ${leadGlow[variant] ?? ""}`
        : "min-h-[46px] gap-4 py-1.5 pl-5 pr-1.5 text-[15px] leading-[1.25] sm:min-h-[50px] sm:py-2 sm:pr-2";
  // On phones a label may wrap; lead buttons span the column (easy to hit, never overflow a card).
  const classes = `btn-sheen group inline-flex shrink-0 items-center justify-between text-left sm:whitespace-nowrap rounded-[4px] font-semibold transition-[background-color,color,scale] active:scale-[0.97] disabled:cursor-wait disabled:opacity-75 ${sizing} ${s.button} ${
    quiet ? "max-sm:border max-sm:border-ink max-sm:bg-transparent max-sm:text-ink" : ""
  } ${className}`;
  const arrow = (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-[3px] transition-transform group-hover:translate-x-0.5 ${
        size === "sm" ? "size-[30px]" : lead ? "size-[40px] sm:size-[34px]" : "size-[34px]"
      } ${s.arrow} ${quiet ? "max-sm:bg-ink max-sm:text-white" : ""}`}
    >
      →
    </span>
  );

  if (rest.href !== undefined) {
    return (
      <Link href={rest.href} className={classes}>
        <span>{children}</span>
        {arrow}
      </Link>
    );
  }
  return (
    <button type={rest.type} disabled={rest.disabled} className={classes}>
      <span>{children}</span>
      {arrow}
    </button>
  );
}

/** Small diamond + label shown above section headings. */
export function Eyebrow({ children, tone = "light", className = "" }: { children: ReactNode; tone?: "light" | "dark"; className?: string }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-[13px] leading-5 font-semibold tracking-[0.8px] ${
        tone === "light" ? "text-forest" : "text-khaki"
      } ${className}`}
    >
      <span aria-hidden className={`size-2 shrink-0 rotate-45 ${tone === "light" ? "bg-forest" : "bg-sage"}`} />
      {children}
    </p>
  );
}

/** Checkbox-style tick used in feature lists. */
export function CheckIcon({ tone = "sage" }: { tone?: "sage" | "dark" }) {
  return (
    <Image
      src={tone === "sage" ? "/icons/check.svg" : "/icons/check-dark.svg"}
      alt=""
      width={18}
      height={18}
      className="mt-[3px] size-[18px] shrink-0"
    />
  );
}

export function CheckItem({ children, tone = "sage", className = "" }: { children: ReactNode; tone?: "sage" | "dark"; className?: string }) {
  return (
    <li className={`flex items-start gap-3 ${className}`}>
      <CheckIcon tone={tone} />
      <span>{children}</span>
    </li>
  );
}

/** Small square arrow chip used inside cards and list rows. */
export function ArrowChip({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`grid place-items-center rounded-[3px] transition-transform group-hover:translate-x-0.5 ${className}`}>
      →
    </span>
  );
}
