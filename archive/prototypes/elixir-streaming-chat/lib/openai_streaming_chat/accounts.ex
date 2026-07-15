defmodule OpenAIStreamingChat.Accounts do
  @moduledoc """
  User registration, password verification, and revocable session tokens.
  """

  import Ecto.Query

  alias OpenAIStreamingChat.Accounts.{User, UserSession}
  alias OpenAIStreamingChat.Repo

  @session_ttl_seconds 60 * 60 * 24 * 30

  def register_user(attrs) do
    %User{}
    |> User.registration_changeset(attrs)
    |> Repo.insert()
  end

  def authenticate_user(email, password) do
    normalized = normalize_email(email)

    case Repo.get_by(User, email_normalized: normalized) do
      nil ->
        Bcrypt.no_user_verify()
        {:error, :invalid_credentials}

      %User{} = user ->
        if Bcrypt.verify_pass(to_string(password), user.password_hash) do
          {:ok, user}
        else
          {:error, :invalid_credentials}
        end
    end
  end

  def create_session(%User{} = user, metadata \\ %{}) do
    token = random_token()

    attrs = %{
      user_id: user.id,
      token_hash: hash_token(token),
      user_agent: metadata[:user_agent],
      ip_address: metadata[:ip_address],
      expires_at: DateTime.utc_now() |> DateTime.add(@session_ttl_seconds, :second)
    }

    case %UserSession{} |> UserSession.changeset(attrs) |> Repo.insert() do
      {:ok, session} -> {:ok, token, session}
      {:error, changeset} -> {:error, changeset}
    end
  end

  def user_by_session_token(nil), do: nil
  def user_by_session_token(""), do: nil

  def user_by_session_token(token) do
    token_hash = hash_token(token)
    now = DateTime.utc_now()

    query =
      from session in UserSession,
        join: user in assoc(session, :user),
        where:
          session.token_hash == ^token_hash and is_nil(session.revoked_at) and
            session.expires_at > ^now,
        select: user

    Repo.one(query)
  end

  def revoke_session_token(nil), do: :ok
  def revoke_session_token(""), do: :ok

  def revoke_session_token(token) do
    token_hash = hash_token(token)

    from(session in UserSession,
      where: session.token_hash == ^token_hash and is_nil(session.revoked_at)
    )
    |> Repo.update_all(set: [revoked_at: DateTime.utc_now()])

    :ok
  end

  def errors_on(%Ecto.Changeset{} = changeset) do
    Ecto.Changeset.traverse_errors(changeset, fn {message, opts} ->
      Enum.reduce(opts, message, fn {key, value}, acc ->
        String.replace(acc, "%{#{key}}", to_string(value))
      end)
    end)
  end

  defp normalize_email(email) do
    email
    |> to_string()
    |> String.trim()
    |> String.downcase()
  end

  defp random_token do
    32
    |> :crypto.strong_rand_bytes()
    |> Base.url_encode64(padding: false)
  end

  defp hash_token(token) do
    :crypto.hash(:sha256, token)
    |> Base.encode16(case: :lower)
  end
end
