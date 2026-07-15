defmodule OpenAIStreamingChat.OpenAIResponsesAdapter do
  @moduledoc """
  OpenAI Responses API streaming adapter.

  It consumes OpenAI's semantic SSE stream and emits a small browser contract:
  meta, delta, done, and error.
  """

  alias OpenAIStreamingChat.{ChatSession, SSE}

  @endpoint "https://api.openai.com/v1/responses"

  def stream(messages, context, prompt_packet, emit, emit_state) do
    request = request(messages, context, prompt_packet)

    initial = %{
      status: nil,
      parser: SSE.new(),
      response_text: "",
      error_body: "",
      done?: false,
      emit: emit,
      emit_state: emit_state
    }

    result =
      case Finch.stream(request, OpenAIStreamingChat.Finch, initial, &handle_stream_event/2,
             receive_timeout: 120_000
           ) do
        {:ok, acc} -> finish_stream(acc)
        {:error, reason, acc} -> %{acc | error_body: inspect(reason)}
      end

    case result do
      %{status: status, emit_state: state, response_text: text} when status in 200..299 ->
        {:ok, %{emit_state: state, text: text, source: "openai"}}

      %{emit_state: state, status: status, error_body: body} ->
        {:error, {:openai_http_error, status, body}, state}
    end
  rescue
    error ->
      {:error, error, emit_state}
  end

  defp request(messages, context, prompt_packet) do
    body =
      %{
        model: ChatSession.model(),
        instructions: instructions(),
        input: normalize_input(messages, context, prompt_packet),
        stream: true,
        store: false,
        max_output_tokens: 900
      }
      |> Jason.encode!()

    Finch.build(:post, @endpoint, headers(), body)
  end

  defp headers do
    [
      {"authorization", "Bearer #{System.fetch_env!("OPENAI_API_KEY")}"},
      {"content-type", "application/json"},
      {"accept", "text/event-stream"}
    ]
  end

  defp instructions do
    [
      "You are the Agentic Business Appliance runtime companion.",
      "Help the operator turn conversation into reviewable work: Work Matters, artifacts, handoffs, and next actions.",
      "Use the Legacy Defenders voice: concise, humane, decision-oriented, and careful about boundaries.",
      "Do not approve final price, legal advice, tax advice, insurance advice, provider commitments, or irreversible business-state changes.",
      "When facts are missing, name them clearly and suggest the next reviewable artifact update."
    ]
    |> Enum.join(" ")
  end

  defp normalize_input(messages, context, prompt_packet) do
    context_message = %{
      role: "user",
      content:
        [
          "Runtime context:",
          Jason.encode!(%{
            page: context["page"] || "elixir-runtime-chat",
            work_matter: context["workMatter"] || "Elixir runtime prototype",
            prompt_packet_id: prompt_packet.id,
            capability_context: prompt_packet.capability_context,
            output_contract: prompt_packet.output_contract
          })
        ]
        |> Enum.join("\n")
    }

    recent_messages =
      messages
      |> Enum.take(-14)
      |> Enum.map(fn message ->
        %{
          role: normalize_role(message["role"]),
          content: to_string(message["content"] || message["text"] || "")
        }
      end)
      |> Enum.reject(&(String.trim(&1.content) == ""))

    [context_message | recent_messages]
  end

  defp normalize_role("assistant"), do: "assistant"
  defp normalize_role("system"), do: "user"
  defp normalize_role(_role), do: "user"

  defp handle_stream_event({:status, status}, acc), do: %{acc | status: status}
  defp handle_stream_event({:headers, _headers}, acc), do: acc
  defp handle_stream_event({:trailers, _trailers}, acc), do: acc

  defp handle_stream_event({:data, data}, %{status: status} = acc) when status in 200..299 do
    {events, parser} = SSE.parse(acc.parser, data)

    events
    |> Enum.reduce(%{acc | parser: parser}, fn event, state -> handle_openai_event(event, state) end)
  end

  defp handle_stream_event({:data, data}, acc) do
    %{acc | error_body: acc.error_body <> data}
  end

  defp handle_openai_event(%{event: "response.created", data: data}, acc) do
    payload = decode_data(data)

    emit(acc, "meta", %{
      source: "openai",
      model: ChatSession.model(),
      response_id: get_in(payload, ["response", "id"])
    })
  end

  defp handle_openai_event(%{event: "response.output_text.delta", data: data}, acc) do
    payload = decode_data(data)
    delta = to_string(payload["delta"] || payload["text"] || "")

    acc
    |> Map.update!(:response_text, &(&1 <> delta))
    |> emit("delta", %{text: delta})
  end

  defp handle_openai_event(%{event: "response.completed", data: data}, acc) do
    payload = decode_data(data)

    acc
    |> Map.put(:done?, true)
    |> emit("done", %{
      text: acc.response_text,
      source: "openai",
      response_id: get_in(payload, ["response", "id"]),
      usage: get_in(payload, ["response", "usage"])
    })
  end

  defp handle_openai_event(%{event: "error", data: data}, acc) do
    payload = decode_data(data)
    message = get_in(payload, ["error", "message"]) || payload["message"] || "OpenAI stream error."

    emit(acc, "error", %{message: message, source: "openai"})
  end

  defp handle_openai_event(%{event: "response.failed", data: data}, acc) do
    payload = decode_data(data)
    message = get_in(payload, ["response", "error", "message"]) || "OpenAI response failed."

    emit(acc, "error", %{message: message, source: "openai"})
  end

  defp handle_openai_event(_event, acc), do: acc

  defp finish_stream(%{status: status, done?: false} = acc) when status in 200..299 do
    emit(acc, "done", %{text: acc.response_text, source: "openai"})
  end

  defp finish_stream(acc), do: acc

  defp emit(acc, event, payload) do
    case acc.emit.(acc.emit_state, event, payload) do
      {:ok, emit_state} -> %{acc | emit_state: emit_state}
      {:error, reason, emit_state} -> %{acc | emit_state: emit_state, error_body: inspect(reason)}
    end
  end

  defp decode_data("[DONE]"), do: %{}

  defp decode_data(data) do
    case Jason.decode(data || "") do
      {:ok, payload} -> payload
      {:error, _error} -> %{}
    end
  end
end
