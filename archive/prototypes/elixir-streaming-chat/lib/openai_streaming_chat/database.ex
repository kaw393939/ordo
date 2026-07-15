defmodule OpenAIStreamingChat.Database do
  @moduledoc """
  Startup database preparation for the local appliance runtime.

  SQLite WAL, foreign keys, and busy timeout are configured both through the
  adapter options and explicit PRAGMA checks so production drift is visible.
  """

  use GenServer

  alias OpenAIStreamingChat.Repo

  require Logger

  def start_link(_opts) do
    GenServer.start_link(__MODULE__, [], name: __MODULE__)
  end

  def ensure_storage! do
    database = Repo.config()[:database]

    if database && database != ":memory:" do
      database
      |> Path.dirname()
      |> File.mkdir_p!()
    end
  end

  def migrate! do
    Ecto.Migrator.run(Repo, migrations_path(), :up, all: true)
  end

  def apply_pragmas! do
    Repo.query!("PRAGMA foreign_keys = ON")
    Repo.query!("PRAGMA busy_timeout = 5000")
    Repo.query!("PRAGMA synchronous = NORMAL")
    Repo.query!("PRAGMA journal_mode = WAL")
  end

  def journal_mode do
    %{rows: [[mode]]} = Repo.query!("PRAGMA journal_mode")
    String.downcase(to_string(mode))
  end

  @impl true
  def init(_opts) do
    if Application.get_env(:openai_streaming_chat, :auto_migrate, true) do
      migrate!()
    end

    apply_pragmas!()
    Logger.info("SQLite journal_mode=#{journal_mode()}")

    {:ok, %{journal_mode: journal_mode()}}
  end

  defp migrations_path do
    Application.app_dir(:openai_streaming_chat, "priv/repo/migrations")
  rescue
    ArgumentError ->
      Path.expand("../../priv/repo/migrations", __DIR__)
  end
end
