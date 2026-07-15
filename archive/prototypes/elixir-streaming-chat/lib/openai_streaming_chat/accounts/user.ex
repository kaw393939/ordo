defmodule OpenAIStreamingChat.Accounts.User do
  @moduledoc false

  use Ecto.Schema

  import Ecto.Changeset

  alias OpenAIStreamingChat.Repo

  schema "users" do
    field :email, :string
    field :email_normalized, :string
    field :display_name, :string
    field :password, :string, virtual: true, redact: true
    field :password_hash, :string, redact: true

    timestamps(type: :utc_datetime_usec)
  end

  def registration_changeset(user, attrs) do
    user
    |> cast(attrs, [:email, :display_name, :password])
    |> normalize_email()
    |> normalize_display_name()
    |> validate_required([:email, :email_normalized, :display_name, :password])
    |> validate_format(:email, ~r/^[^\s]+@[^\s]+\.[^\s]+$/)
    |> validate_length(:display_name, min: 2, max: 80)
    |> validate_length(:password, min: 12, max: 72)
    |> validate_format(:password, ~r/[a-z]/, message: "must include a lowercase letter")
    |> validate_format(:password, ~r/[A-Z]/, message: "must include an uppercase letter")
    |> validate_format(:password, ~r/[0-9]/, message: "must include a number")
    |> validate_format(:password, ~r/[^A-Za-z0-9]/, message: "must include a symbol")
    |> unsafe_validate_unique(:email_normalized, Repo)
    |> unique_constraint(:email_normalized)
    |> put_password_hash()
  end

  defp normalize_email(changeset) do
    email =
      changeset
      |> get_change(:email, get_field(changeset, :email))
      |> to_string()
      |> String.trim()

    changeset
    |> put_change(:email, email)
    |> put_change(:email_normalized, String.downcase(email))
  end

  defp normalize_display_name(changeset) do
    update_change(changeset, :display_name, &String.trim/1)
  end

  defp put_password_hash(%Ecto.Changeset{valid?: true} = changeset) do
    password = get_change(changeset, :password)
    put_change(changeset, :password_hash, Bcrypt.hash_pwd_salt(password))
  end

  defp put_password_hash(changeset), do: changeset
end
