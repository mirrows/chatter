// latest.json 生成/合并脚本单测（对应 tools/generate-linux-latest.mjs 与 tools/merge-latest.mjs）。
import { describe, it, expect } from "vitest";
import { addRollbackSignal } from "../../tools/add-rollback-signal.mjs";
import { buildLinuxManifest } from "../../tools/generate-linux-latest.mjs";
import { buildSiteDownloads } from "../../tools/generate-site-downloads.mjs";
import { mergeManifests } from "../../tools/merge-latest.mjs";

describe("latest manifest tools", () => {
  it("构造 Linux AppImage 平台条目（签名 + Release URL）", () => {
    const manifest = buildLinuxManifest({
      version: "1.2.3",
      asset: "Chatters_1.2.3_amd64.AppImage.tar.gz",
      signature: "sig",
      tag: "v1.2.3",
      repository: "mirrows/chatter",
      pubDate: "2026-01-01T00:00:00Z",
    });

    expect(manifest).toEqual({
      version: "1.2.3",
      notes: "Chatters v1.2.3",
      pub_date: "2026-01-01T00:00:00Z",
      platforms: {
        "linux-x86_64-appimage": {
          signature: "sig",
          url: "https://github.com/mirrows/chatter/releases/download/v1.2.3/Chatters_1.2.3_amd64.AppImage.tar.gz",
        },
      },
    });
  });

  it("缺少签名/仓库时拒绝生成（避免发布不可用清单）", () => {
    expect(() =>
      buildLinuxManifest({
        version: "1.2.3",
        asset: "Chatters.AppImage.tar.gz",
        signature: "",
        tag: "v1.2.3",
        repository: "mirrows/chatter",
      }),
    ).toThrow(/signature/);

    expect(() =>
      buildLinuxManifest({
        version: "1.2.3",
        asset: "Chatters.AppImage.tar.gz",
        signature: "sig",
        tag: "v1.2.3",
        repository: "",
      }),
    ).toThrow(/repository/);
  });

  it("给 good latest.json 添加回滚信号，并去掉坏版本 tag 的 v 前缀", () => {
    const updated = addRollbackSignal(
      {
        version: "1.0.0-rc.2",
        platforms: { "windows-x86_64": { signature: "s", url: "https://example.test/app.exe" } },
      },
      "v1.0.0-rc.3",
    );

    expect(updated.rollback).toEqual({
      badVersions: ["1.0.0-rc.3"],
      targetVersion: "1.0.0-rc.2",
    });
    expect(updated.version).toBe("1.0.0-rc.2");
  });

  it("重复回滚时合并坏版本列表，不覆盖历史", () => {
    const first = addRollbackSignal({ version: "1.0.0-rc.2" }, "v1.0.0-rc.3");
    const second = addRollbackSignal(first, "v1.0.0-rc.4");

    expect(second.rollback?.badVersions).toEqual(["1.0.0-rc.3", "1.0.0-rc.4"]);
  });

  it("从 Release 资产映射官网下载链接", () => {
    const downloads = buildSiteDownloads({
      tag_name: "v1.2.3",
      published_at: "2026-01-01T00:00:00Z",
      html_url: "https://github.com/mirrows/chatter/releases/tag/v1.2.3",
      assets: [
        {
          name: "Chatters_1.2.3_x64-setup.exe",
          browser_download_url: "https://example.test/setup.exe",
        },
        { name: "chatters.exe", browser_download_url: "https://example.test/portable.exe" },
        {
          name: "Chatters-1.2.3-macos-universal.dmg",
          browser_download_url: "https://example.test/app.dmg",
        },
        {
          name: "Chatters_1.2.3_amd64.AppImage",
          browser_download_url: "https://example.test/app.AppImage",
        },
        {
          name: "Chatters-arm64-release.apk",
          browser_download_url: "https://example.test/app.apk",
        },
      ],
    });

    expect(downloads.version).toBe("1.2.3");
    expect(downloads.platforms.windows.installer).toBe("https://example.test/setup.exe");
    expect(downloads.platforms.windows.portable).toBe("https://example.test/portable.exe");
    expect(downloads.platforms.macos.dmg).toBe("https://example.test/app.dmg");
    expect(downloads.platforms.linux.appimage).toBe("https://example.test/app.AppImage");
    expect(downloads.platforms.android.apk).toBe("https://example.test/app.apk");
  });

  it("合并 Windows 与 Linux 的平台条目", () => {
    const merged = mergeManifests([
      {
        version: "1.2.3",
        notes: "Chatters v1.2.3",
        pub_date: "2026-01-01T00:00:00Z",
        platforms: {
          "windows-x86_64": { signature: "win", url: "https://example.test/setup.exe" },
        },
      },
      {
        version: "1.2.3",
        notes: "Chatters v1.2.3",
        pub_date: "2026-01-01T00:00:01Z",
        platforms: {
          "linux-x86_64-appimage": {
            signature: "linux",
            url: "https://example.test/Chatters.AppImage.tar.gz",
          },
        },
      },
    ]);

    expect(merged.version).toBe("1.2.3");
    expect(merged.platforms["windows-x86_64"].signature).toBe("win");
    expect(merged.platforms["linux-x86_64-appimage"].signature).toBe("linux");
  });
});
