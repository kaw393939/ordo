defmodule OpenAIStreamingChat.Chat.Conversation do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Accounts.User
  alias OpenAIStreamingChat.Chat.{Event, Message, PromptPacket}

  schema "conversations" do
    belongs_to :user, User
    has_many :messages, Message
    has_many :prompt_packets, PromptPacket
    has_many :events, Event

    field :work_matter_id, :string
    field :title, :string
    field :status, :string, default: "active"
    field :last_message_at, :utc_datetime_usec

    timestamps(type: :utc_datetime_usec)
  end

  def changeset(conversation, attrs) do
    conversation
    |> cast(attrs, [:user_id, :work_matter_id, :title, :status, :last_message_at])
    |> validate_required([:user_id, :work_matter_id, :title, :status])
    |> validate_inclusion(:status, ["active", "archived"])
    |> unique_constraint([:user_id, :work_matter_id])
    |> foreign_key_constraint(:user_id)
  end
end
