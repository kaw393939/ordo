defmodule OpenAIStreamingChat.SSE do
  @moduledoc """
  Minimal Server-Sent Events encoder/parser.

  The parser accepts arbitrarily split chunks from OpenAI and returns complete
  event blocks while retaining the unfinished buffer.
  """

  defstruct buffer: ""

  def new, do: %__MODULE__{}

  def encode(event, payload) when is_binary(event) do
    data = Jason.encode!(payload)
    "event: #{event}\ndata: #{data}\n\n"
  end

  def parse(%__MODULE__{buffer: buffer} = parser, chunk) when is_binary(chunk) do
    combined =
      (buffer <> chunk)
      |> String.replace("\r\n", "\n")

    parts = String.split(combined, "\n\n", trim: false)
    {complete, rest} = split_complete(parts)

    events =
      complete
      |> Enum.reject(&(String.trim(&1) == ""))
      |> Enum.map(&parse_block/1)

    {events, %{parser | buffer: rest}}
  end

  defp split_complete(parts) do
    case Enum.reverse(parts) do
      [] -> {[], ""}
      [rest | complete_reversed] -> {Enum.reverse(complete_reversed), rest}
    end
  end

  defp parse_block(block) do
    lines = String.split(block, "\n", trim: true)

    event =
      lines
      |> Enum.find_value(fn line ->
        case line do
          "event: " <> value -> String.trim(value)
          _ -> nil
        end
      end)
      |> case do
        nil -> "message"
        value -> value
      end

    data =
      lines
      |> Enum.flat_map(fn line ->
        case line do
          "data:" <> value -> [String.trim_leading(value)]
          _ -> []
        end
      end)
      |> Enum.join("\n")

    %{event: event, data: data}
  end
end
