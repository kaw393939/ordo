defmodule OpenAIStreamingChat.LLMGateway do
  @moduledoc """
  Single model-call boundary for the prototype.

  Future runtime work should hang policy, provider routing, privacy scrub,
  cost/value ledgers, eval capture, and fallback routing here.
  """

  alias OpenAIStreamingChat.{ChatSession, OpenAIResponsesAdapter}

  @type emit_state :: term()
  @type emit_fun :: (emit_state(), String.t(), map() -> {:ok, emit_state()} | {:error, term(), emit_state()})

  def stream_chat(messages, context, prompt_packet, emit, emit_state) do
    cond do
      ChatSession.demo_mode?() ->
        demo_stream(messages, emit, emit_state)

      ChatSession.configured?() ->
        OpenAIResponsesAdapter.stream(messages, context, prompt_packet, emit, emit_state)

      true ->
        {:error, :missing_api_key, emit_state}
    end
  end

  defp demo_stream(messages, emit, emit_state) do
    reply = demo_reply(messages)

    {:ok, emit_state} =
      emit.(emit_state, "meta", %{
        source: "demo",
        model: "demo-stream",
        message: "OPENAI_CHAT_DEMO is enabled."
      })

    emit_state =
      reply
      |> chunk_words()
      |> Enum.reduce(emit_state, fn chunk, state ->
        Process.sleep(45)

        case emit.(state, "delta", %{text: chunk}) do
          {:ok, next_state} -> next_state
          {:error, _reason, next_state} -> next_state
        end
      end)

    {:ok, emit_state} = emit.(emit_state, "done", %{text: reply, source: "demo"})
    {:ok, %{emit_state: emit_state, text: reply, source: "demo"}}
  end

  defp demo_reply(messages) do
    latest =
      messages
      |> Enum.reverse()
      |> Enum.find(&(&1["role"] == "user"))
      |> case do
        nil -> "the runtime chat"
        message -> message["content"] || message["text"] || "the runtime chat"
      end

    [
      "I would treat this as a managed conversation attached to a Work Matter, not as a loose chat.",
      "For your latest note: #{latest}",
      "The next clean move is to keep the answer concise, name missing facts, and turn anything consequential into a reviewable artifact before a human-approved commitment."
    ]
    |> Enum.join("\n\n")
  end

  defp chunk_words(text) do
    Regex.split(~r/(\s+)/, text, include_captures: true, trim: false)
    |> Enum.chunk_every(6)
    |> Enum.map(&Enum.join/1)
  end
end
