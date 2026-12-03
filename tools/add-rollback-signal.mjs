// 给 latest.json 添加服务器回滚信号（Rollback Release 使用）。
//
// 输出结构：
// {
//   "version": "1.0.0-rc.2",
//   "platforms": { ... },
//   "rollback": {
//     "badVersions": ["1.0.0-rc.3"],
//     "targetVersion": "1.0.0-rc.2"
//   }
// }
//
// 说明：targetVersion 来自 good_tag 的 latest.json；badTag 的 v 前缀会被去掉。
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

/**
 * 在清单中加入/合并回滚信号（导出便于单元测试）。
 *
 * @param {Record<string, unknown>} manifest
 * @param {string} badTag
 * @returns {Record<string, unknown>}
 */
export function addRollbackSignal(manifest, badTag) {
  const badVersion = String(badTag ?? "")
    .replace(/^refs\/tags\//, "")
    .replace(/^v/, "");
  const targetVersion = typeof manifest.version === "string" ? manifest.version : "";
  if (!badVersion) throw new Error("missing bad tag");
  if (!targetVersion) throw new Error("manifest.version is required");
  if (badVersion === targetVersion) {
    throw new Error("bad version must differ from target version");
  }

  const previous =
    manifest.rollback && Array.isArray(manifest.rollback.badVersions)
      ? manifest.rollback.badVersions
      : [];
  const badVersions = [...new Set([...previous, badVersion])];

  return {
    ...manifest,
    rollback: {
      badVersions,
      targetVersion,
    },
  };
}

/** CLI 入口：原地修改 latest.json。 */
function main() {
  const [file, badTag] = process.argv.slice(2);
  if (!file || !badTag) {
    console.error("usage: node tools/add-rollback-signal.mjs <latest.json> <bad-tag>");
    process.exit(1);
  }
  const manifest = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  const updated = addRollbackSignal(manifest, badTag);
  writeFileSync(file, `${JSON.stringify(updated, null, 2)}\n`, "utf8");
  console.log(`added rollback signal for ${badTag} -> ${updated.version}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main();
}
