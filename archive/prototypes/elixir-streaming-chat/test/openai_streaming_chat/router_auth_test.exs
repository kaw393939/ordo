defmodule OpenAIStreamingChat.RouterAuthTest do
  use OpenAIStreamingChat.ConnCase, async: false

  test "session endpoint is anonymous before login" do
    conn = json_conn(:get, "/api/session") |> route()

    assert conn.status == 200
    assert %{"authenticated" => false, "messages" => []} = decode_json(conn)
  end

  test "registration logs user in and sets hardened session cookie" do
    conn = json_conn(:post, "/api/register", OpenAIStreamingChat.DataCase.valid_user_attrs()) |> route()

    assert conn.status == 201
    assert %{"authenticated" => true, "user" => %{"email" => email}} = decode_json(conn)
    assert String.contains?(email, "@")

    set_cookie =
      conn.resp_headers
      |> Enum.find_value(fn
        {"set-cookie", value} -> value
        _ -> nil
      end)

    assert set_cookie =~ "_openai_streaming_chat_session="
    assert set_cookie =~ "HttpOnly"
    assert set_cookie =~ "SameSite=Lax"
  end

  test "registration negative validation returns 422" do
    conn =
      json_conn(:post, "/api/register", %{
        "display_name" => "",
        "email" => "bad",
        "password" => "bad"
      })
      |> route()

    assert conn.status == 422
    assert %{"error" => "registration_failed", "errors" => errors} = decode_json(conn)
    assert errors["email"]
    assert errors["password"]
  end

  test "login success and login failure" do
    attrs = OpenAIStreamingChat.DataCase.valid_user_attrs(%{"email" => "login-api@example.com"})
    {_payload, _cookie} = register_and_cookie(attrs)

    success =
      json_conn(:post, "/api/login", %{
        "email" => "LOGIN-API@example.com",
        "password" => attrs["password"]
      })
      |> route()

    assert success.status == 200
    assert session_cookie(success)

    failure =
      json_conn(:post, "/api/login", %{
        "email" => "login-api@example.com",
        "password" => "wrong"
      })
      |> route()

    assert failure.status == 401
    assert %{"error" => "invalid_credentials"} = decode_json(failure)
  end

  test "logout revokes the session" do
    {_payload, cookie} = register_and_cookie()

    logout = json_conn(:delete, "/api/logout", %{}, cookie) |> route()
    assert logout.status == 200

    session = json_conn(:get, "/api/session", %{}, cookie) |> route()
    assert %{"authenticated" => false} = decode_json(session)
  end

  test "origin check rejects state-changing requests from another origin" do
    conn =
      :post
      |> Plug.Test.conn("/api/register", Jason.encode!(OpenAIStreamingChat.DataCase.valid_user_attrs()))
      |> Plug.Conn.put_req_header("content-type", "application/json")
      |> Plug.Conn.put_req_header("origin", "https://evil.example")
      |> route()

    assert conn.status == 403
  end
end
