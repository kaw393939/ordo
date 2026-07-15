defmodule OpenAIStreamingChat.Accounts.UserSession do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Accounts.User

  schema "user_sessions" do
    belongs_to :user, User

    field :token_hash, :string, redact: true
    field :user_agent, :string
    field :ip_address, :string
    field :expires_at, :utc_datetime_usec
    field :revoked_at, :utc_datetime_usec

    timestamps(type: :utc_datetime_usec)
  end

  def changeset(session, attrs) do
    session
    |> cast(attrs, [:user_id, :token_hash, :user_agent, :ip_address, :expires_at, :revoked_at])
    |> validate_required([:user_id, :token_hash, :expires_at])
    |> unique_constraint(:token_hash)
    |> foreign_key_constraint(:user_id)
  end
end
