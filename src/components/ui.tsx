import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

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
  className?: string;
} & ({ href: string; type?: never } | { href?: never; type: "submit" | "button" });

/** Pill-shaped CTA with the square arrow chip used across the design. */
export function ArrowButton({ children, variant = "dark", size = "md", className = "", ...rest }: ArrowButtonProps) {
  const s = buttonStyles[variant];
  const classes = `btn-sheen group inline-flex shrink-0 items-center justify-between whitespace-nowrap rounded-[4px] font-semibold transition-[background-color,color,scale] active:scale-[0.97] ${
    size === "sm" ? "h-[42px] gap-3 pl-4 pr-1.5 text-[14px]" : "h-[50px] gap-4 pl-5 pr-2 text-[15px]"
  } ${s.button} ${className}`;
  const arrow = (
    <span
      aria-hidden
      className={`grid place-items-center rounded-[3px] transition-transform group-hover:translate-x-0.5 ${
        size === "sm" ? "size-[30px]" : "size-[34px]"
      } ${s.arrow}`}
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
    <button type={rest.type} className={classes}>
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
