import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages（プロジェクトサイト）で公開するため、リポジトリ名を base に設定
  base: "/seat-allocation-app/",
  build: {
    // 従来どおり docs フォルダから公開する方式に合わせる
    outDir: "docs",
    emptyOutDir: true,
  },
});
