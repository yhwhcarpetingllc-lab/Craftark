import { Fragment } from "react";
import type { RichText as RichTextValue } from "@/lib/service-pages";

/**
 * Renders Figma headings: `\n` becomes a line break on sm+ screens (a space on phones, so text can reflow),
 * and accent segments render in the sage colour.
 */
export function RichText({ value, accentClassName = "text-sage" }: { value: RichTextValue; accentClassName?: string }) {
  const segments = typeof value === "string" ? [{ text: value, accent: false }] : value;
  return (
    <>
      {segments.map((s, i) => {
        const lines = s.text.split("\n");
        const content = lines.map((line, j) => (
          <Fragment key={j}>
            {line}
            {j < lines.length - 1 && (
              <>
                {" "}
                <br className="max-sm:hidden" />
              </>
            )}
          </Fragment>
        ));
        return s.accent ? (
          <span key={i} className={accentClassName}>
            {content}
          </span>
        ) : (
          <Fragment key={i}>{content}</Fragment>
        );
      })}
    </>
  );
}

export function plainText(value: RichTextValue) {
  return (typeof value === "string" ? value : value.map((s) => s.text).join("")).replace(/\n/g, " ");
}
