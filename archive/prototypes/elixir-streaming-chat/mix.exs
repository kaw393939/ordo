defmodule OpenAIStreamingChat.MixProject do
  use Mix.Project

  def project do
    [
      app: :openai_streaming_chat,
      version: "0.1.0",
      elixir: "~> 1.16",
      elixirc_paths: elixirc_paths(Mix.env()),
      start_permanent: Mix.env() == :prod,
      aliases: aliases(),
      deps: deps()
    ]
  end

  def application do
    [
      extra_applications: [:logger, :runtime_tools],
      mod: {OpenAIStreamingChat.Application, []}
    ]
  end

  defp deps do
    [
      {:bcrypt_elixir, "~> 3.3"},
      {:ecto_sql, "~> 3.12"},
      {:ecto_sqlite3, "~> 0.24"},
      {:finch, "~> 0.19"},
      {:jason, "~> 1.4"},
      {:plug_cowboy, "~> 2.7"}
    ]
  end

  defp elixirc_paths(:test), do: ["lib", "test/support"]
  defp elixirc_paths(_env), do: ["lib"]

  defp aliases do
    [
      "ecto.setup": ["ecto.create", "ecto.migrate"],
      "test.all": ["test", "cmd npm test --if-present"]
    ]
  end
end
