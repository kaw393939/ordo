defmodule OpenAIStreamingChat.AccountsTest do
  use OpenAIStreamingChat.DataCase, async: false

  alias OpenAIStreamingChat.Accounts
  alias OpenAIStreamingChat.Accounts.{User, UserSession}
  alias OpenAIStreamingChat.Repo

  test "register_user stores normalized email and bcrypt hash" do
    {:ok, user} =
      Accounts.register_user(valid_user_attrs(%{"email" => " Operator@Example.COM "}))

    assert user.email == "Operator@Example.COM"
    assert user.email_normalized == "operator@example.com"
    assert user.password_hash != nil
    assert user.password_hash != user.password
    assert Bcrypt.verify_pass("Str0ng!runtime-pass", user.password_hash)
  end

  test "register_user rejects weak passwords and invalid emails" do
    {:error, changeset} =
      Accounts.register_user(%{
        "display_name" => "A",
        "email" => "not-email",
        "password" => "weak"
      })

    errors = Accounts.errors_on(changeset)
    assert errors.email
    assert errors.display_name
    assert errors.password
  end

  test "register_user rejects duplicate email case-insensitively" do
    {:ok, _user} = Accounts.register_user(valid_user_attrs(%{"email" => "same@example.com"}))

    {:error, changeset} =
      Accounts.register_user(valid_user_attrs(%{"email" => "SAME@example.com"}))

    assert %{email_normalized: [_ | _]} = Accounts.errors_on(changeset)
  end

  test "authenticate_user succeeds and fails without leaking user existence" do
    attrs = valid_user_attrs(%{"email" => "login@example.com", "password" => "V3ry!strong-pass"})
    {:ok, _user} = Accounts.register_user(attrs)

    assert {:ok, %User{email: "login@example.com"}} =
             Accounts.authenticate_user("LOGIN@example.com", "V3ry!strong-pass")

    assert {:error, :invalid_credentials} =
             Accounts.authenticate_user("login@example.com", "wrong-pass")

    assert {:error, :invalid_credentials} =
             Accounts.authenticate_user("missing@example.com", "V3ry!strong-pass")
  end

  test "session tokens resolve to users and can be revoked" do
    {:ok, user} = Accounts.register_user(valid_user_attrs())
    {:ok, token, %UserSession{}} = Accounts.create_session(user)

    assert %User{id: user_id} = Accounts.user_by_session_token(token)
    assert user_id == user.id

    assert :ok = Accounts.revoke_session_token(token)
    assert Accounts.user_by_session_token(token) == nil
  end

  test "expired session tokens do not resolve" do
    {:ok, user} = Accounts.register_user(valid_user_attrs())
    {:ok, token, session} = Accounts.create_session(user)

    session
    |> UserSession.changeset(%{expires_at: DateTime.utc_now() |> DateTime.add(-10, :second)})
    |> Repo.update!()

    assert Accounts.user_by_session_token(token) == nil
  end
end
