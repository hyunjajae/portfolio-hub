import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite 설정 — React 플러그인만 사용하는 기본 구성입니다.
export default defineConfig({
  plugins: [react()],
});
