defmodule OpenAIStreamingChat.ChatSessionTest do
  use OpenAIStreamingChat.DataCase, async: false

  alias OpenAIStreamingChat.{Accounts, ChatSession}

  test "projection requires a user and creates a seeded conversation" do
    assert %{authenticated: false, messages: []} = ChatSession.projection(nil)

    {:ok, user} = Accounts.register_user(valid_user_attrs())
    projection = ChatSession.projection(user)

    assert projection.authenticated
    assert projection.user.email == user.email
    assert [%{role: "assistant"}] = projection.messages
  end

  test "messages, prompt packets, and events are persisted per user" do
    {:ok, user} = Accounts.register_user(valid_user_attrs())

    user_message = ChatSession.append_message(user, "user", "hello", %{source: "test"})
    packet = ChatSession.create_prompt_packet(user, [%{"role" => "user", "content" => "hello"}], %{})
    event = ChatSession.record_event(user, "ai.prompt_packet.created", %{prompt_packet_id: packet.id})

    projection = ChatSession.projection(user)

    assert Enum.any?(projection.messages, &(&1.id == user_message.id))
    assert Enum.any?(projection.prompt_packets, &(&1.id == packet.id))
    assert Enum.any?(projection.events, &(&1.id == event.id))
  end

  test "user chat histories are isolated" do
    {:ok, first} = Accounts.register_user(valid_user_attrs(%{"email" => "first@example.com"}))
    {:ok, second} = Accounts.register_user(valid_user_attrs(%{"email" => "second@example.com"}))

    ChatSession.append_message(first, "user", "private first message")

    first_projection = ChatSession.projection(first)
    second_projection = ChatSession.projection(second)

    assert Enum.any?(first_projection.messages, &(&1.text == "private first message"))
    refute Enum.any?(second_projection.messages, &(&1.text == "private first message"))
  end

  test "reset removes only the current user's history and reseeds" do
    {:ok, user} = Accounts.register_user(valid_user_attrs())
    ChatSession.append_message(user, "user", "remove this")

    :ok = ChatSession.reset(user)

    projection = ChatSession.projection(user)
    refute Enum.any?(projection.messages, &(&1.text == "remove this"))
    assert [%{role: "assistant"}] = projection.messages
  end
end
