defmodule OpenAIStreamingChat.DataCase do
  @moduledoc false

  use ExUnit.CaseTemplate

  using do
    quote do
      alias OpenAIStreamingChat.Repo

      import Ecto
      import Ecto.Changeset
      import Ecto.Query
      import OpenAIStreamingChat.DataCase
    end
  end

  setup tags do
    OpenAIStreamingChat.DataCase.checkout_sandbox(tags)
    :ok
  end

  def checkout_sandbox(tags) do
    pid = Ecto.Adapters.SQL.Sandbox.checkout(OpenAIStreamingChat.Repo)

    unless tags[:async] do
      Ecto.Adapters.SQL.Sandbox.mode(OpenAIStreamingChat.Repo, {:shared, self()})
    end

    pid
  end

  def valid_user_attrs(overrides \\ %{}) do
    Enum.into(overrides, %{
      "display_name" => "Runtime Operator",
      "email" => "operator#{System.unique_integer([:positive])}@example.com",
      "password" => "Str0ng!runtime-pass"
    })
  end
end
