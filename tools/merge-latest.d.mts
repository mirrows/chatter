/** `merge-latest.mjs` 的类型声明（供 tests 直接 import）。 */
export interface LatestManifest {
  version: string;
  notes: string;
  pub_date: string;
  platforms: Record<string, { signature: string; url: string }>;
}

export function mergeManifests(manifests: LatestManifest[]): LatestManifest;
