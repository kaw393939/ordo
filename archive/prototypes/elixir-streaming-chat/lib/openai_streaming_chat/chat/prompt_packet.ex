defmodule OpenAIStreamingChat.Chat.PromptPacket do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Accounts.User
  alias OpenAIStreamingChat.Chat.Conversation

  schema "prompt_packets" do
    belongs_to :conversation, Conversation
    belongs_to :user, User

    field :provider, :string
    field :model, :string
    field :payload, :map, default: %{}
    field :capability_context, :map, default: %{}
    field :output_contract, :map, default: %{}

    timestamps(type: :utc_datetime_usec)
  end

  def changeset(packet, attrs) do
    packet
    |> cast(attrs, [
      :conversation_id,
      :user_id,
      :provider,
      :model,
      :payload,
      :capability_context,
      :output_contract
    ])
    |> validate_required([:conversation_id, :user_id, :provider, :model])
    |> foreign_key_constraint(:conversation_id)
    |> foreign_key_constraint(:user_id)
  end
end
