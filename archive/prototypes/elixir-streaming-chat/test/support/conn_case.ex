defmodule OpenAIStreamingChat.ConnCase do
  @moduledoc false

  use ExUnit.CaseTemplate

  using do
    quote do
      import Plug.Conn
      import Plug.Test
      import OpenAIStreamingChat.ConnCase

      alias OpenAIStreamingChat.Router
    end
  end

  setup tags do
    OpenAIStreamingChat.DataCase.checkout_sandbox(tags)
    :ok
  end

  def json_conn(method, path, body \\ %{}, cookie \\ nil) do
    method
    |> Plug.Test.conn(path, Jason.encode!(body))
    |> Plug.Conn.put_req_header("content-type", "application/json")
    |> Plug.Conn.put_req_header("accept", "application/json")
    |> maybe_put_cookie(cookie)
  end

  def sse_conn(path, body, cookie) do
    :post
    |> Plug.Test.conn(path, Jason.encode!(body))
    |> Plug.Conn.put_req_header("content-type", "application/json")
    |> Plug.Conn.put_req_header("accept", "text/event-stream")
    |> maybe_put_cookie(cookie)
  end

  def route(conn), do: OpenAIStreamingChat.Router.call(conn, [])

  def decode_json(conn), do: Jason.decode!(conn.resp_body)

  def session_cookie(conn) do
    conn.resp_headers
    |> Enum.filter(fn {key, _value} -> key == "set-cookie" end)
    |> Enum.map(fn {_key, value} -> value end)
    |> Enum.find(&String.contains?(&1, "_openai_streaming_chat_session="))
    |> case do
      nil -> nil
      set_cookie -> set_cookie |> String.split(";", parts: 2) |> hd()
    end
  end

  def register_and_cookie(attrs \\ OpenAIStreamingChat.DataCase.valid_user_attrs()) do
    conn = json_conn(:post, "/api/register", attrs) |> route()
    {decode_json(conn), session_cookie(conn)}
  end

  defp maybe_put_cookie(conn, nil), do: conn
  defp maybe_put_cookie(conn, cookie), do: Plug.Conn.put_req_header(conn, "cookie", cookie)
end
