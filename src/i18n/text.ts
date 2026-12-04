/**
 * Translations mirror the English content objects, but carry only the text.
 * Structural fields (slugs, icons, links, accent flags…) always come from the English source,
 * so a translation can never break a link or an icon.
 */
type NonText = "slug" | "icon" | "alternative" | "accent" | "image" | "category" | "wide" | "href" | "id" | "className" | "src";

export type Text<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Text<U>[]
    : T extends object
      ? { [K in keyof T as K extends NonText ? never : Exclude<T[K], undefined> extends boolean | number ? never : K]: Text<T[K]> }
      : never;

/** Overlays a translation on the English source: strings are replaced, everything else is kept. */
export function localize<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (typeof base === "string") return (typeof over === "string" ? over : base) as T;
  if (Array.isArray(base)) {
    // A heading written as segments in English may be a plain string in a translation (and vice versa).
    if (typeof over === "string") return over as T;
    if (!Array.isArray(over)) return base;
    return base.map((item, i) => localize(item, over[i])) as T;
  }
  if (typeof base === "object" && base !== null) {
    if (typeof over !== "object") return base;
    const source = base as Record<string, unknown>;
    const overlay = over as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(source)) out[key] = localize(source[key], overlay[key]);
    return out as T;
  }
  return base;
}

/** "Call {phone}" + { phone: "…" } → "Call …" */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}
