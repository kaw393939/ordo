defmodule OpenAIStreamingChat.Router do
  @moduledoc false

  use Plug.Router

  alias OpenAIStreamingChat.{Accounts, ChatSession, LLMGateway, SSE}

  @session_cookie "_openai_streaming_chat_session"
  @dev_secret_base "dev-only-session-secret-base-change-before-production-0123456789abcdef0123456789abcdef"
  @session_options [
    store: :cookie,
    key: @session_cookie,
    signing_salt: "session signing v1",
    encryption_salt: "session encryption v1",
    max_age: 60 * 60 * 24 * 30,
    http_only: true,
    same_site: "Lax",
    secure: Application.compile_env(:openai_streaming_chat, :secure_cookies, false)
  ]

  plug Plug.Logger

  plug Plug.Static,
    at: "/",
    from: {:openai_streaming_chat, "priv/static"},
    only: ~w(app.js styles.css)

  plug Plug.Parsers,
    parsers: [:json],
    pass: ["*/*"],
    json_decoder: Jason

  plug :put_secret_key_base
  plug Plug.Session, @session_options
  plug :fetch_session
  plug :protect_origin
  plug :load_current_user
  plug :match
  plug :dispatch

  get "/" do
    conn
    |> put_resp_header("cache-control", "no-store")
    |> send_file(200, static_file("index.html"))
  end

  get "/api/health" do
    json(conn, 200, %{
      ok: true,
      openai_configured: ChatSession.configured?(),
      demo_mode: ChatSession.demo_mode?(),
      model: ChatSession.model(),
      time: DateTime.utc_now() |> DateTime.to_iso8601()
    })
  end

  get "/api/session" do
    json(conn, 200, ChatSession.projection(current_user(conn)))
  end

  post "/api/register" do
    attrs = auth_params(conn.body_params)

    case Accounts.register_user(attrs) do
      {:ok, user} ->
        {:ok, token, _session} = Accounts.create_session(user, request_metadata(conn))

        conn
        |> renew_session(token)
        |> json(201, ChatSession.projection(user))

      {:error, changeset} ->
        json(conn, 422, %{error: "registration_failed", errors: Accounts.errors_on(changeset)})
    end
  end

  post "/api/login" do
    email = conn.body_params["email"]
    password = conn.body_params["password"]

    case Accounts.authenticate_user(email, password) do
      {:ok, user} ->
        {:ok, token, _session} = Accounts.create_session(user, request_metadata(conn))

        conn
        |> renew_session(token)
        |> json(200, ChatSession.projection(user))

      {:error, :invalid_credentials} ->
        json(conn, 401, %{error: "invalid_credentials", message: "Email or password is incorrect."})
    end
  end

  delete "/api/logout" do
    conn
    |> get_session(:session_token)
    |> Accounts.revoke_session_token()

    conn
    |> configure_session(drop: true)
    |> json(200, %{ok: true})
  end

  post "/api/reset" do
    with {:ok, user} <- authenticated(conn) do
      ChatSession.reset(user)
      json(conn, 200, ChatSession.projection(user))
    else
      {:error, conn} -> conn
    end
  end

  post "/api/chat" do
    with {:ok, user} <- authenticated(conn) do
      messages = normalize_messages(conn.body_params["messages"])
      context = normalize_context(conn.body_params["context"])

      conn =
        conn
        |> put_resp_header("cache-control", "no-cache, no-transform")
        |> put_resp_header("connection", "keep-alive")
        |> put_resp_header("x-accel-buffering", "no")
        |> put_resp_content_type("text/event-stream")
        |> send_chunked(200)

      cond do
        messages == [] ->
          {:ok, conn} = send_sse(conn, "error", %{message: "Send at least one message."})
          conn

        true ->
          latest_user =
            messages
            |> Enum.reverse()
            |> Enum.find(&(&1["role"] == "user"))

          if latest_user do
            ChatSession.append_message(user, "user", latest_user["content"], %{source: "browser"})
          end

          prompt_packet = ChatSession.create_prompt_packet(user, messages, context)
          ChatSession.record_event(user, "ai.prompt_packet.created", %{prompt_packet_id: prompt_packet.id})

          emit = fn stream_conn, event, payload ->
            send_sse(stream_conn, event, payload)
          end

          case LLMGateway.stream_chat(messages, context, prompt_packet, emit, conn) do
            {:ok, %{emit_state: conn, text: text, source: source}} ->
              assistant = ChatSession.append_message(user, "assistant", text, %{source: source})

              ChatSession.record_event(user, "ai.response.completed", %{
                message_id: assistant.id,
                prompt_packet_id: prompt_packet.id,
                source: source
              })

              conn

            {:error, :missing_api_key, conn} ->
              message =
                "OPENAI_API_KEY is not configured. Rotate the exposed key, set it in the server environment, then restart this prototype."

              {:ok, conn} = send_sse(conn, "error", %{message: message})
              conn

            {:error, reason, conn} ->
              ChatSession.record_event(user, "ai.response.failed", %{
                prompt_packet_id: prompt_packet.id,
                reason: inspect(reason)
              })

              {:ok, conn} = send_sse(conn, "error", %{message: friendly_error(reason)})
              conn
          end
      end
    else
      {:error, conn} -> conn
    end
  end

  match _ do
    json(conn, 404, %{error: "not_found"})
  end

  defp static_file(name) do
    :openai_streaming_chat
    |> :code.priv_dir()
    |> Path.join("static/#{name}")
  end

  defp put_secret_key_base(conn, _opts) do
    %{conn | secret_key_base: session_secret_base()}
  end

  defp fetch_session(conn, _opts), do: Plug.Conn.fetch_session(conn)

  defp protect_origin(%{method: method} = conn, _opts)
       when method in ["POST", "PUT", "PATCH", "DELETE"] do
    case get_req_header(conn, "origin") do
      [] ->
        conn

      [origin | _] ->
        if allowed_origin?(conn, origin) do
          conn
        else
          conn
          |> json(403, %{error: "forbidden_origin"})
          |> halt()
        end
    end
  end

  defp protect_origin(conn, _opts), do: conn

  defp load_current_user(conn, _opts) do
    user =
      conn
      |> get_session(:session_token)
      |> Accounts.user_by_session_token()

    assign(conn, :current_user, user)
  end

  defp authenticated(conn) do
    case current_user(conn) do
      nil -> {:error, json(conn, 401, %{error: "authentication_required"}) |> halt()}
      user -> {:ok, user}
    end
  end

  defp current_user(conn), do: conn.assigns[:current_user]

  defp renew_session(conn, token) do
    conn
    |> configure_session(renew: true)
    |> put_session(:session_token, token)
  end

  defp auth_params(params) do
    %{
      "email" => params["email"],
      "display_name" => params["display_name"],
      "password" => params["password"]
    }
  end

  defp request_metadata(conn) do
    %{
      user_agent: get_req_header(conn, "user-agent") |> List.first(),
      ip_address: remote_ip(conn.remote_ip)
    }
  end

  defp remote_ip(nil), do: nil
  defp remote_ip(ip), do: ip |> :inet.ntoa() |> to_string()

  defp allowed_origin?(conn, origin) do
    origin == request_origin(conn) or origin == System.get_env("PUBLIC_ORIGIN")
  end

  defp request_origin(conn) do
    scheme = Atom.to_string(conn.scheme)
    default_port? = (conn.scheme == :http and conn.port == 80) or (conn.scheme == :https and conn.port == 443)
    port = if default_port?, do: "", else: ":#{conn.port}"

    "#{scheme}://#{conn.host}#{port}"
  end

  defp session_secret_base do
    secret =
      Application.get_env(:openai_streaming_chat, :session_secret_base) ||
        System.get_env("SESSION_SECRET_BASE") ||
        @dev_secret_base

    if byte_size(secret) < 64 do
      raise "SESSION_SECRET_BASE must be at least 64 bytes"
    end

    secret
  end

  defp normalize_messages(messages) when is_list(messages) do
    messages
    |> Enum.flat_map(fn
      %{} = message ->
        role = normalize_role(message["role"])
        content = String.trim(to_string(message["content"] || message["text"] || ""))

        if content == "" do
          []
        else
          [%{"role" => role, "content" => content}]
        end

      _other ->
        []
    end)
    |> Enum.take(-16)
  end

  defp normalize_messages(_messages), do: []

  defp normalize_role("assistant"), do: "assistant"
  defp normalize_role(_role), do: "user"

  defp normalize_context(%{} = context), do: context
  defp normalize_context(_context), do: %{}

  defp json(conn, status, payload) do
    body = Jason.encode!(payload)

    conn
    |> put_resp_content_type("application/json")
    |> put_resp_header("cache-control", "no-store")
    |> send_resp(status, body)
  end

  defp send_sse(conn, event, payload) do
    case chunk(conn, SSE.encode(event, payload)) do
      {:ok, conn} -> {:ok, conn}
      {:error, reason} -> {:error, reason, conn}
    end
  end

  defp friendly_error({:openai_http_error, status, body}) do
    trimmed =
      body
      |> to_string()
      |> String.slice(0, 500)

    "OpenAI request failed with HTTP #{status}. #{trimmed}"
  end

  defp friendly_error(%{message: message}), do: to_string(message)
  defp friendly_error(error) when is_exception(error), do: Exception.message(error)
  defp friendly_error(error), do: inspect(error)
end
