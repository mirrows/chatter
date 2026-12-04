// 从 GitHub Release JSON 生成官网下载清单（website/public/downloads.json）。
//
// 官网 workflow 在每次 Release 成功 / 手动触发时查询最新 Release，再用本脚本
// 把版本号与各平台资产 URL 写入静态站点，避免页面写死旧版本链接。
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

/**
 * 从 GitHub Release 对象生成官网下载清单（导出便于单元测试）。
 *
 * @param {object} release GitHub API release 对象
 * @returns {object}
 */
export function buildSiteDownloads(release) {
  if (!release || typeof release !== "object") throw new Error("release is required");
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const url = (predicate) => {
    const asset = assets.find((item) => typeof item?.name === "string" && predicate(item.name));
    return asset?.browser_download_url ?? null;
  };

  const tag = String(release.tag_name ?? "");
  const version = tag.replace(/^v/, "");
  if (!version) throw new Error("release.tag_name is required");

  return {
    tag,
    version,
    publishedAt: release.published_at ?? release.created_at ?? null,
    releaseUrl: release.html_url ?? `https://github.com/mirrows/chatter/releases/tag/${tag}`,
    platforms: {
      windows: {
        installer: url((name) => /^Chatters_.+_x64-setup\.exe$/i.test(name)),
        portable: url((name) => name === "chatters.exe"),
      },
      macos: {
        dmg: url((name) => /\.dmg$/i.test(name)),
        appZip: url((name) => /\.app\.zip$/i.test(name)),
      },
      linux: {
        appimage: url((name) => /\.AppImage$/i.test(name)),
      },
      android: {
        apk: url((name) => /\.apk$/i.test(name)),
      },
    },
  };
}

/** CLI 入口：node tools/generate-site-downloads.mjs <release.json> <output.json> */
function main() {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error("usage: node tools/generate-site-downloads.mjs <release.json> <output.json>");
    process.exit(1);
  }
  const release = JSON.parse(readFileSync(input, "utf8").replace(/^\uFEFF/, ""));
  const downloads = buildSiteDownloads(release);
  writeFileSync(output, `${JSON.stringify(downloads, null, 2)}\n`, "utf8");
  console.log(`wrote ${output} (${downloads.tag})`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main();
}
