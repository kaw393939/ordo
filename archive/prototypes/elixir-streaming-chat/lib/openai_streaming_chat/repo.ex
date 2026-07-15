defmodule OpenAIStreamingChat.Repo do
  @moduledoc false

  use Ecto.Repo,
    otp_app: :openai_streaming_chat,
    adapter: Ecto.Adapters.SQLite3
end
