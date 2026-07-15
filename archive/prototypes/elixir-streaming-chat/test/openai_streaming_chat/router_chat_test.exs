defmodule OpenAIStreamingChat.RouterChatTest do
  use OpenAIStreamingChat.ConnCase, async: false

  setup do
    previous_demo = System.get_env("OPENAI_CHAT_DEMO")
    System.put_env("OPENAI_CHAT_DEMO", "true")

    on_exit(fn ->
      if previous_demo, do: System.put_env("OPENAI_CHAT_DEMO", previous_demo), else: System.delete_env("OPENAI_CHAT_DEMO")
    end)
  end

  test "chat requires authentication" do
    conn =
      sse_conn("/api/chat", %{messages: [%{role: "user", content: "hello"}]}, nil)
      |> route()

    assert conn.status == 401
    assert %{"error" => "authentication_required"} = decode_json(conn)
  end

  test "authenticated chat streams demo deltas and persists history" do
    {_payload, cookie} = register_and_cookie()

    conn =
      sse_conn(
        "/api/chat",
        %{messages: [%{role: "user", content: "Turn this into a work matter."}]},
        cookie
      )
      |> route()

    assert conn.status == 200
    assert conn.resp_body =~ "event: delta"
    assert conn.resp_body =~ "event: done"

    session = json_conn(:get, "/api/session", %{}, cookie) |> route() |> decode_json()
    assert Enum.any?(session["messages"], &(&1["text"] == "Turn this into a work matter."))
    assert Enum.any?(session["messages"], &(&1["role"] == "assistant" and &1["source"] == "demo"))
    assert Enum.any?(session["events"], &(&1["type"] == "ai.response.completed"))
  end

  test "empty chat returns a streamed error" do
    {_payload, cookie} = register_and_cookie()

    conn = sse_conn("/api/chat", %{messages: []}, cookie) |> route()

    assert conn.status == 200
    assert conn.resp_body =~ "event: error"
    assert conn.resp_body =~ "Send at least one message"
  end
end
