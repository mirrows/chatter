import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

/** 官网独立构建：root 指向 website/，输出 website/dist。 */
export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  // 自定义域名时为 "/"；GitHub 项目页预览时为 "/chatter/"。
  base: process.env.SITE_BASE || "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    target: "es2021",
  },
});
