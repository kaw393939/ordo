defmodule OpenAIStreamingChat.SSETest do
  use ExUnit.Case, async: true

  alias OpenAIStreamingChat.SSE

  test "parses an event split across chunks" do
    parser = SSE.new()

    {[], parser} =
      SSE.parse(parser, "event: response.output_text.delta\ndata: {\"delta\":\"hel")

    {[event], parser} = SSE.parse(parser, "lo\"}\n\n")

    assert event.event == "response.output_text.delta"
    assert event.data == "{\"delta\":\"hello\"}"
    assert parser.buffer == ""
  end

  test "encodes json event payloads" do
    encoded = SSE.encode("delta", %{text: "hello"})

    assert encoded == "event: delta\ndata: {\"text\":\"hello\"}\n\n"
  end
end
