// 生成 Linux AppImage 的 Tauri updater 清单（latest.json）。
//
// Tauri v2 只产出 `.AppImage.tar.gz.sig`，不产出 latest.json；Release job 用本脚本
// 把签名、版本和目标 Release 资产 URL 组装成清单，再由 publish job 与 Windows
// 清单合并。
//
// 用法：node tools/generate-linux-latest.mjs <AppImage.tar.gz> <tag>
// 环境：GITHUB_REPOSITORY（CI 自动提供，如 mirrows/chatter）
import { readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

/**
 * 构造 latest.json 内容（导出便于单元测试）。
 *
 * @param {object} input
 * @param {string} input.version 应用版本（tauri.conf.json 的 version）。
 * @param {string} input.asset updater 资产文件名（*.AppImage.tar.gz）。
 * @param {string} input.signature `.sig` 文件内容。
 * @param {string} input.tag Release tag。
 * @param {string} input.repository GitHub 仓库（owner/name）。
 * @param {string} [input.pubDate] 发布时间（默认当前 UTC 时间）。
 * @returns {object}
 */
export function buildLinuxManifest({ version, asset, signature, tag, repository, pubDate }) {
  if (!version) throw new Error("missing version");
  if (!asset) throw new Error("missing asset");
  if (!signature) throw new Error("missing signature");
  if (!tag) throw new Error("missing tag");
  if (!repository) throw new Error("missing repository");

  return {
    version,
    notes: `Chatters ${tag}`,
    pub_date: pubDate ?? new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    platforms: {
      "linux-x86_64-appimage": {
        signature,
        url: `https://github.com/${repository}/releases/download/${tag}/${asset}`,
      },
    },
  };
}

/** CLI 入口：读取签名与版本，写入 tar 同目录的 latest.json。 */
function main() {
  const [tar, tag] = process.argv.slice(2);
  if (!tar || !tag) {
    console.error("usage: node tools/generate-linux-latest.mjs <AppImage.tar.gz> <tag>");
    process.exit(1);
  }
  const signature = readFileSync(`${tar}.sig`, "utf8").trim();
  const config = JSON.parse(
    readFileSync("src-tauri/tauri.conf.json", "utf8").replace(/^\uFEFF/, ""),
  );
  const manifest = buildLinuxManifest({
    version: config.version,
    asset: basename(tar),
    signature,
    tag,
    repository: process.env.GITHUB_REPOSITORY ?? "",
  });
  const target = join(dirname(tar), "latest.json");
  writeFileSync(target, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  console.log(`wrote ${target}`);
}

// 仅在直接执行时运行（import 用于测试时不写文件）。
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main();
}
