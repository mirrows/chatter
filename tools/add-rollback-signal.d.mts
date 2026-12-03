/** `add-rollback-signal.mjs` 的类型声明（供 tests 直接 import）。 */
export interface RollbackManifest {
  version: string;
  platforms?: Record<string, unknown>;
  rollback?: {
    badVersions: string[];
    targetVersion: string;
  };
  [key: string]: unknown;
}

export function addRollbackSignal(
  manifest: RollbackManifest,
  badTag: string,
): RollbackManifest & {
  rollback: { badVersions: string[]; targetVersion: string };
};
