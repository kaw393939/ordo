defmodule OpenAIStreamingChat.DatabaseTest do
  use OpenAIStreamingChat.DataCase, async: false

  alias OpenAIStreamingChat.Database
  alias OpenAIStreamingChat.Repo

  test "sqlite runs in WAL mode with foreign keys enabled" do
    assert Database.journal_mode() == "wal"

    %{rows: [[foreign_keys]]} = Repo.query!("PRAGMA foreign_keys")
    %{rows: [[busy_timeout]]} = Repo.query!("PRAGMA busy_timeout")

    assert foreign_keys == 1
    assert busy_timeout >= 5_000
  end
end
