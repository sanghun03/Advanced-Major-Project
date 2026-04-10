// Vite 설정 파일: .env의 프론트 포트를 읽어 개발 서버와 빌드 설정을 담당합니다.
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_PORT || 3000),
    },
  };
});
