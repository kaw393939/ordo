defmodule OpenAIStreamingChat.ChatSession do
  @moduledoc """
  Persisted managed conversation projection for the Elixir runtime prototype.
  """

  import Ecto.Query

  alias OpenAIStreamingChat.Accounts.User
  alias OpenAIStreamingChat.Chat.{Conversation, Event, Message, PromptPacket}
  alias OpenAIStreamingChat.Repo

  @work_matter_id "work-matter-elixir-runtime"
  @artifact_id "artifact-runtime-brief"
  @max_messages 80

  def projection(nil) do
    %{
      authenticated: false,
      user: nil,
      matter: base_matter(),
      messages: [],
      events: [],
      prompt_packets: [],
      openai_configured: configured?(),
      demo_mode: demo_mode?(),
      model: model()
    }
  end

  def projection(%User{} = user) do
    conversation = get_or_create_default_conversation(user)

    %{
      authenticated: true,
      user: user_view(user),
      matter: base_matter(),
      messages: list_messages(conversation) |> Enum.map(&message_view/1),
      events: list_events(conversation) |> Enum.map(&event_view/1),
      prompt_packets: list_prompt_packets(conversation) |> Enum.map(&prompt_packet_view/1),
      openai_configured: configured?(),
      demo_mode: demo_mode?(),
      model: model()
    }
  end

  def reset(nil), do: :ok

  def reset(%User{} = user) do
    from(conversation in Conversation, where: conversation.user_id == ^user.id)
    |> Repo.delete_all()

    get_or_create_default_conversation(user)
    :ok
  end

  def append_message(%User{} = user, role, text, metadata \\ %{})
      when role in ["user", "assistant", "system"] do
    conversation = get_or_create_default_conversation(user)
    now = DateTime.utc_now()

    attrs = %{
      conversation_id: conversation.id,
      user_id: user.id,
      role: role,
      content: String.trim(to_string(text || "")),
      source: metadata[:source] || metadata["source"],
      provider_message_id: metadata[:provider_message_id] || metadata["provider_message_id"],
      metadata: Map.new(metadata)
    }

    Repo.transaction(fn ->
      message =
        %Message{}
        |> Message.changeset(attrs)
        |> Repo.insert!()

      conversation
      |> Conversation.changeset(%{last_message_at: now})
      |> Repo.update!()

      message
    end)
  end

  def create_prompt_packet(%User{} = user, messages, context) do
    conversation = get_or_create_default_conversation(user)

    capability_context = %{
      allowed_actions: ["summarize", "revise_artifact_draft", "name_missing_facts", "prepare_handoff"],
      blocked_actions: ["approve_final_price", "make_legal_claim", "mutate_business_profile"]
    }

    output_contract = %{
      format: "plain_text",
      max_length: 1600,
      must_not: [
        "claim legal, tax, insurance, or financial advice",
        "approve final pricing or service commitments",
        "hide uncertainty or missing facts"
      ]
    }

    attrs = %{
      conversation_id: conversation.id,
      user_id: user.id,
      provider: provider_name(),
      model: model(),
      capability_context: capability_context,
      output_contract: output_contract,
      payload: %{
        managed_conversation_id: managed_conversation_id(conversation),
        artifact_target: @artifact_id,
        privacy_classification: "customer_private",
        slot_manifest: [
          "brand_tone",
          "runtime_context",
          "managed_conversation",
          "human_review_boundaries",
          "output_contract"
        ],
        context: context,
        recent_message_count: length(messages)
      }
    }

    %PromptPacket{}
    |> PromptPacket.changeset(attrs)
    |> Repo.insert!()
  end

  def record_event(nil, _type, _payload \\ %{}), do: nil

  def record_event(%User{} = user, type, payload \\ %{}) do
    conversation = get_or_create_default_conversation(user)

    attrs = %{
      conversation_id: conversation.id,
      user_id: user.id,
      type: type,
      payload: payload
    }

    %Event{}
    |> Event.changeset(attrs)
    |> Repo.insert!()
  end

  def model do
    System.get_env("OPENAI_MODEL") || "gpt-5.6"
  end

  def configured? do
    System.get_env("OPENAI_API_KEY", "") |> String.trim() != ""
  end

  def demo_mode? do
    System.get_env("OPENAI_CHAT_DEMO", "false")
    |> String.downcase()
    |> then(&(&1 in ["1", "true", "yes", "on"]))
  end

  defp provider_name do
    cond do
      configured?() -> "openai"
      demo_mode?() -> "demo"
      true -> "not_configured"
    end
  end

  def get_or_create_default_conversation(%User{} = user) do
    Repo.get_by(Conversation, user_id: user.id, work_matter_id: @work_matter_id) ||
      create_default_conversation(user)
  end

  defp create_default_conversation(%User{} = user) do
    conversation =
      %Conversation{}
      |> Conversation.changeset(%{
        user_id: user.id,
        work_matter_id: @work_matter_id,
        title: "Elixir Runtime Chat",
        status: "active",
        last_message_at: DateTime.utc_now()
      })
      |> Repo.insert!()

    append_seed_message(user, conversation)
    conversation
  rescue
    Ecto.ConstraintError ->
      Repo.get_by!(Conversation, user_id: user.id, work_matter_id: @work_matter_id)
  end

  defp append_seed_message(%User{} = user, %Conversation{} = conversation) do
    %Message{}
    |> Message.changeset(%{
      conversation_id: conversation.id,
      user_id: user.id,
      role: "assistant",
      content:
        "Elixir runtime bridge ready. Ask me to shape a work matter, summarize the Legacy patterns, or turn this chat into a reviewable artifact draft.",
      source: "system_seed",
      metadata: %{}
    })
    |> Repo.insert!()
  end

  defp list_messages(%Conversation{} = conversation) do
    from(message in Message,
      where: message.conversation_id == ^conversation.id,
      order_by: [asc: message.inserted_at, asc: message.id],
      limit: @max_messages
    )
    |> Repo.all()
  end

  defp list_events(%Conversation{} = conversation) do
    from(event in Event,
      where: event.conversation_id == ^conversation.id,
      order_by: [desc: event.inserted_at, desc: event.id],
      limit: 40
    )
    |> Repo.all()
  end

  defp list_prompt_packets(%Conversation{} = conversation) do
    from(packet in PromptPacket,
      where: packet.conversation_id == ^conversation.id,
      order_by: [desc: packet.inserted_at, desc: packet.id],
      limit: 20
    )
    |> Repo.all()
  end

  defp user_view(%User{} = user) do
    %{
      id: user.id,
      email: user.email,
      display_name: user.display_name
    }
  end

  defp message_view(%Message{} = message) do
    %{
      id: message.id,
      role: message.role,
      text: message.content,
      source: message.source,
      created_at: DateTime.to_iso8601(message.inserted_at)
    }
  end

  defp event_view(%Event{} = event) do
    %{
      id: event.id,
      type: event.type,
      payload: event.payload,
      created_at: DateTime.to_iso8601(event.inserted_at)
    }
  end

  defp prompt_packet_view(%PromptPacket{} = packet) do
    %{
      id: packet.id,
      provider: packet.provider,
      model: packet.model,
      created_at: DateTime.to_iso8601(packet.inserted_at)
    }
  end

  defp base_matter do
    %{
      id: @work_matter_id,
      title: "Elixir Runtime Chat",
      status: "prototype_ready",
      artifact_id: @artifact_id
    }
  end

  defp managed_conversation_id(%Conversation{} = conversation) do
    "conv-elixir-runtime-#{conversation.id}"
  end
end
