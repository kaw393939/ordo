import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./test/e2e",
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:4001",
    trace: "on-first-retry"
  },
  webServer: {
    command: "mix run --no-halt",
    url: "http://127.0.0.1:4001",
    reuseExistingServer: true,
    env: {
      OPENAI_CHAT_DEMO: "true",
      PORT: "4001",
      DATABASE_PATH: "tmp/e2e-runtime-chat.sqlite3",
      SESSION_SECRET_BASE:
        "e2e-session-secret-base-that-is-longer-than-sixty-four-bytes-for-plug-cookie-store"
    }
  }
});
