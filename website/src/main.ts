import "./style.css";
import { preferredLanguage, translate, type Language, type SiteKey } from "./i18n";

/** 由 Pages workflow 在每次构建前写入的下载清单。 */
interface Downloads {
  tag: string;
  version: string;
  releaseUrl: string;
  platforms: {
    windows?: { installer?: string | null; portable?: string | null };
    macos?: { dmg?: string | null; appZip?: string | null };
    linux?: { appimage?: string | null };
    android?: { apk?: string | null };
  };
}

const RELEASE_URL = "https://github.com/mirrows/chatter/releases/latest";
let currentLanguage: Language = preferredLanguage();

/** 应用一组 data-i18n 文案。 */
function applyLanguage(lang: Language) {
  currentLanguage = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n as SiteKey | undefined;
    if (key) element.textContent = translate(lang, key);
  });
  document.querySelectorAll<HTMLElement>("[data-i18n-aria]").forEach((element) => {
    const key = element.dataset.i18nAria as SiteKey | undefined;
    if (key) element.setAttribute("aria-label", translate(lang, key));
  });
  document.querySelectorAll<HTMLElement>("[data-lang-label]").forEach((element) => {
    element.textContent = lang === "zh" ? "EN" : "中文";
  });
  window.localStorage.setItem("chatters-site-lang", lang);
}

/** 主题：默认跟随系统，手动切换后记住。 */
function applyTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem("chatters-site-theme", theme);
}

function initTheme() {
  const stored = window.localStorage.getItem("chatters-site-theme");
  if (stored === "light" || stored === "dark") {
    applyTheme(stored);
    return;
  }
  applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}

/** 移动端导航。 */
function initNavigation() {
  const toggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
  const nav = document.querySelector<HTMLElement>("#site-nav");
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
}

/** 界面预览切换。 */
function initGallery() {
  const tabs = document.querySelectorAll<HTMLButtonElement>("[data-gallery]");
  const panels = document.querySelectorAll<HTMLElement>("[data-gallery-panel]");
  // 便于本地截图/分享直达：?gallery=mobile 或 ?gallery=desktop
  const initial = new URLSearchParams(window.location.search).get("gallery");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.gallery;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.galleryPanel === name);
      });
    });
  });
  if (initial === "mobile" || initial === "desktop") {
    document.querySelector<HTMLButtonElement>(`[data-gallery="${initial}"]`)?.click();
  }
}

/** 把 workflow 生成的 downloads.json 应用到按钮和版本号。 */
function applyDownloads(data: Downloads) {
  const version = data.version || data.tag?.replace(/^v/, "") || "";
  document.querySelectorAll<HTMLElement>("[data-version]").forEach((element) => {
    element.textContent = version || "—";
  });

  const urls: Record<string, string | null | undefined> = {
    "windows-installer": data.platforms.windows?.installer,
    "windows-portable": data.platforms.windows?.portable,
    "macos-dmg": data.platforms.macos?.dmg,
    "linux-appimage": data.platforms.linux?.appimage,
    "android-apk": data.platforms.android?.apk,
  };

  document.querySelectorAll<HTMLAnchorElement>("[data-download]").forEach((anchor) => {
    const key = anchor.dataset.download;
    if (!key) return;
    anchor.href = urls[key] || data.releaseUrl || RELEASE_URL;
  });
}

async function loadDownloads() {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}downloads.json`, {
      cache: "no-store",
    });
    if (!response.ok) return;
    const data = (await response.json()) as Downloads;
    applyDownloads(data);
  } catch {
    // 静态站点离线/本地预览时保留 Releases 兜底链接。
  }
}

function initYear() {
  document.querySelectorAll<HTMLElement>("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
}

function init() {
  initTheme();
  initNavigation();
  initGallery();
  initYear();
  applyLanguage(currentLanguage);

  document.querySelector<HTMLButtonElement>("[data-lang-toggle]")?.addEventListener("click", () => {
    applyLanguage(currentLanguage === "zh" ? "en" : "zh");
  });

  document
    .querySelector<HTMLButtonElement>("[data-theme-toggle]")
    ?.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
    });

  void loadDownloads();
}

init();
