defmodule OpenAIStreamingChat.Chat.Message do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Accounts.User
  alias OpenAIStreamingChat.Chat.Conversation

  schema "messages" do
    belongs_to :conversation, Conversation
    belongs_to :user, User

    field :role, :string
    field :content, :string
    field :source, :string
    field :provider_message_id, :string
    field :metadata, :map, default: %{}

    timestamps(type: :utc_datetime_usec)
  end

  def changeset(message, attrs) do
    message
    |> cast(attrs, [:conversation_id, :user_id, :role, :content, :source, :provider_message_id, :metadata])
    |> validate_required([:conversation_id, :user_id, :role, :content])
    |> validate_inclusion(:role, ["user", "assistant", "system"])
    |> validate_length(:content, min: 1, max: 20_000)
    |> foreign_key_constraint(:conversation_id)
    |> foreign_key_constraint(:user_id)
    |> check_constraint(:role, name: :messages_role_check)
  end
end
