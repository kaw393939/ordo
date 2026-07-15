defmodule OpenAIStreamingChat.Application do
  @moduledoc false

  use Application

  require Logger

  @impl true
  def start(_type, _args) do
    port = env_int("PORT", 4001)
    OpenAIStreamingChat.Database.ensure_storage!()

    children = [
      OpenAIStreamingChat.Repo,
      OpenAIStreamingChat.Database,
      {Finch, name: OpenAIStreamingChat.Finch},
      {Plug.Cowboy,
       scheme: :http,
       plug: OpenAIStreamingChat.Router,
       options: [port: port]}
    ]

    Logger.info("Elixir streaming chat running at http://localhost:#{port}")

    Supervisor.start_link(children, strategy: :one_for_one, name: OpenAIStreamingChat.Supervisor)
  end

  defp env_int(name, default) do
    case System.get_env(name) do
      nil -> default
      value -> String.to_integer(value)
    end
  rescue
    ArgumentError -> default
  end
end
