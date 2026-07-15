import Config

test_db =
  System.get_env("TEST_DATABASE_PATH") ||
    Path.expand("../tmp/openai_streaming_chat_test.sqlite3", __DIR__)

config :openai_streaming_chat, OpenAIStreamingChat.Repo,
  database: test_db,
  pool: Ecto.Adapters.SQL.Sandbox,
  pool_size: 1,
  journal_mode: :wal,
  synchronous: :normal,
  foreign_keys: :on,
  busy_timeout: 5_000

config :openai_streaming_chat,
  auto_migrate: false,
  session_secret_base:
    "test-session-secret-base-that-is-longer-than-sixty-four-bytes-for-plug-cookie-store",
  secure_cookies: false

config :bcrypt_elixir, log_rounds: 4
