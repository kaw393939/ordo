import Config

database_path =
  System.get_env("DATABASE_PATH") ||
    Path.expand("../priv/data/runtime_chat.sqlite3", __DIR__)

config :openai_streaming_chat, ecto_repos: [OpenAIStreamingChat.Repo]

config :openai_streaming_chat, OpenAIStreamingChat.Repo,
  database: database_path,
  journal_mode: :wal,
  synchronous: :normal,
  foreign_keys: :on,
  busy_timeout: 5_000,
  pool_size: String.to_integer(System.get_env("DATABASE_POOL_SIZE") || "5")

config :openai_streaming_chat,
  auto_migrate: System.get_env("AUTO_MIGRATE", "true") in ["1", "true", "yes", "on"],
  session_secret_base: System.get_env("SESSION_SECRET_BASE"),
  secure_cookies: System.get_env("SECURE_COOKIES", "false") in ["1", "true", "yes", "on"]

env_config = Path.expand("#{config_env()}.exs", __DIR__)

if File.exists?(env_config) do
  import_config env_config
end
