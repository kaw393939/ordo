defmodule OpenAIStreamingChat.Chat.Event do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Accounts.User
  alias OpenAIStreamingChat.Chat.Conversation

  schema "events" do
    belongs_to :conversation, Conversation
    belongs_to :user, User

    field :type, :string
    field :payload, :map, default: %{}

    timestamps(type: :utc_datetime_usec)
  end

  def changeset(event, attrs) do
    event
    |> cast(attrs, [:conversation_id, :user_id, :type, :payload])
    |> validate_required([:conversation_id, :user_id, :type])
    |> validate_length(:type, min: 3, max: 120)
    |> foreign_key_constraint(:conversation_id)
    |> foreign_key_constraint(:user_id)
  end
end
