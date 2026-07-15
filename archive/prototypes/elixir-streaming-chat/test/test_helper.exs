Application.ensure_all_started(:ecto_sql)
Application.ensure_all_started(:ecto_sqlite3)
Application.ensure_all_started(:bcrypt_elixir)
Application.ensure_all_started(:plug)

OpenAIStreamingChat.Database.ensure_storage!()

case OpenAIStreamingChat.Repo.config()[:database] do
  nil ->
    :ok

  ":memory:" ->
    :ok

  database ->
    Enum.each([database, database <> "-wal", database <> "-shm"], &File.rm/1)
end

{:ok, _pid} = OpenAIStreamingChat.Repo.start_link()
OpenAIStreamingChat.Database.migrate!()
OpenAIStreamingChat.Database.apply_pragmas!()
Ecto.Adapters.SQL.Sandbox.mode(OpenAIStreamingChat.Repo, :manual)

ExUnit.start()
