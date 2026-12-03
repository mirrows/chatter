// 合并多个平台的 latest.json（Windows / Linux AppImage）。
//
// Tauri updater 只读取一个 latest.json；各构建 job 各自生成含自己 platform key 的
// 清单，publish job 用本脚本合并成一份。版本号应一致（同一 tag），冲突时以第一个为准。
//
// 用法：node tools/merge-latest.mjs <输出文件> <输入1.json> [输入2.json ...]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

/**
 * 合并清单（导出便于单元测试）。
 *
 * @param {Array<object>} manifests
 * @returns {object}
 */
export function mergeManifests(manifests) {
  if (manifests.length === 0) throw new Error("no manifests");
  const base = { ...manifests[0] };
  const platforms = {};
  for (const manifest of manifests) {
    Object.assign(platforms, manifest.platforms ?? {});
  }
  base.platforms = platforms;
  return base;
}

/** CLI 入口。 */
function main() {
  const [output, ...inputs] = process.argv.slice(2);
  if (!output || inputs.length === 0) {
    console.error("usage: node tools/merge-latest.mjs <output.json> <input.json...>");
    process.exit(1);
  }
  // Windows PowerShell 的 Set-Content -Encoding utf8 可能带 BOM，JSON.parse 不接受。
  const manifests = inputs.map((file) =>
    JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")),
  );
  const merged = mergeManifests(manifests);
  writeFileSync(output, `${JSON.stringify(merged, null, 2)}\n`, "utf8");
  console.log(`merged ${inputs.length} manifest(s) -> ${output}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main();
}
