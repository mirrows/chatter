import { en } from "./en";
import { zh } from "./zh";

/** 官网语言。 */
export type Language = "zh" | "en";

/** 中文文案的 key 是唯一基准，英文必须完整覆盖。 */
export type SiteKey = keyof typeof zh;

/** 两套文案。 */
const dictionaries: Record<Language, Record<SiteKey, string>> = {
  zh,
  en,
};

/** 读取当前语言文案。 */
export function translate(lang: Language, key: SiteKey): string {
  return dictionaries[lang][key] ?? dictionaries.zh[key] ?? key;
}

/** 浏览器语言偏好 → 官网默认语言（默认中文）。 */
export function preferredLanguage(): Language {
  const fromQuery = new URLSearchParams(window.location.search).get("lang");
  if (fromQuery === "en" || fromQuery === "zh") return fromQuery;
  const stored = window.localStorage.getItem("chatters-site-lang");
  if (stored === "en" || stored === "zh") return stored;
  // 官网默认中文；用户切换后会记住选择。
  return "zh";
}
