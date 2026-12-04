/** `generate-site-downloads.mjs` 的类型声明（供 tests 直接 import）。 */
export interface SiteDownloads {
  tag: string;
  version: string;
  publishedAt: string | null;
  releaseUrl: string;
  platforms: {
    windows: { installer: string | null; portable: string | null };
    macos: { dmg: string | null; appZip: string | null };
    linux: { appimage: string | null };
    android: { apk: string | null };
  };
}

export function buildSiteDownloads(release: Record<string, unknown>): SiteDownloads;
