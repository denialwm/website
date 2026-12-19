import { en, type SiteCopy } from "./en";
import { zhCN } from "./zh-CN";
import { LINKS } from "../data/links";

export type Locale = "en" | "zh-CN";
export type PageKey = "home" | "mobile" | "encryption" | "droidloom" | "support" | "brand" | "stagecraft";

export function getCopy(locale: Locale): SiteCopy {
  return locale === "zh-CN" ? zhCN : en;
}

export function getPagePath(page: PageKey, locale: Locale): string {
  const prefix = locale === "zh-CN" ? "/zh-cn" : "";
  switch (page) {
    case "home":
      return prefix ? `${prefix}/` : "/";
    case "mobile":
      return `${prefix}/mobile/`;
    case "encryption":
      return `${prefix}/mobile/encryption/`;
    case "droidloom":
      return `${prefix}/droidloom/`;
    case "support":
      return `${prefix}/support/`;
    case "brand":
      return `${prefix}/brand/`;
    case "stagecraft":
      return `${prefix}/stagecraft/`;
  }
}

export function getManualUrl(locale: Locale, subpath = ""): string {
  const base = locale === "zh-CN" ? LINKS.manualZh : LINKS.manual;
  return `${base}${subpath.replace(/^\/+/, "")}`;
}

export function getSponsorUrl(locale: Locale): string {
  return locale === "zh-CN" ? LINKS.sponsorCn : LINKS.sponsorEn;
}
