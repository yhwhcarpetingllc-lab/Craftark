import { faq } from "@/lib/faqs";
import { servicePages } from "@/lib/service-pages";
import { services } from "@/lib/services";
import type { Text } from "@/i18n/text";
import { common } from "./common";
import { home } from "./home";
import { about, commercial, ourWork, processPage, servicePageUi, servicesPage, supply } from "./pages";

const bySlug = <T extends { slug: string }>(list: T[]) => Object.fromEntries(list.map((item) => [item.slug, item])) as Record<string, T>;

/** Every piece of copy on the site, in English. Translations overlay this object (see src/i18n/content.ts). */
export const en = {
  common,
  home,
  servicesPage,
  servicePageUi,
  about,
  commercial,
  processPage,
  supply,
  ourWork,
  faq,
  services: bySlug(services),
  servicePages: bySlug(servicePages),
};

export type Content = typeof en;
/** The shape a translation must have: the English content with only its text fields. */
export type Translation = Text<Content>;
