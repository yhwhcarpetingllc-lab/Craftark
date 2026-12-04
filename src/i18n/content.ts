import { en, type Content, type Translation } from "@/content";
import { services } from "@/lib/services";
import type { Locale } from "./config";
import { localize } from "./text";
import es from "./translations/es";
import pt from "./translations/pt";
import ru from "./translations/ru";
import uk from "./translations/uk";

const translations: Record<Exclude<Locale, "en">, Translation> = { es, pt, ru, uk };
const cache = new Map<Locale, Content>();

/** Paths of English strings a translation leaves out (they would show in English). */
export function missingTranslations(base: unknown, over: unknown, path = ""): string[] {
  if (typeof base === "string") return typeof over === "string" ? [] : [path];
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return typeof over === "string" ? [] : [path];
    return base.flatMap((item, i) => missingTranslations(item, over[i], `${path}[${i}]`));
  }
  if (base && typeof base === "object") {
    const overlay = (over ?? {}) as Record<string, unknown>;
    return Object.entries(base).flatMap(([key, value]) =>
      ["slug", "icon", "alternative", "accent", "image", "category", "wide", "href", "id"].includes(key) ? [] : missingTranslations(value, overlay[key], path ? `${path}.${key}` : key),
    );
  }
  return [];
}

/** The whole site's copy in one language (English text fills anything a translation leaves out). */
export function contentFor(locale: Locale): Content {
  let content = cache.get(locale);
  if (!content) {
    if (locale === "en") content = en;
    else {
      const gaps = missingTranslations(en, translations[locale]);
      if (gaps.length) console.warn(`[i18n] ${locale}: ${gaps.length} untranslated strings, e.g. ${gaps.slice(0, 5).join(", ")}`);
      content = localize(en, translations[locale]);
    }
    cache.set(locale, content);
  }
  return content;
}

/** Services in catalog order, in the given content's language. */
export const servicesIn = (content: Content) => services.map((s) => content.services[s.slug]);
