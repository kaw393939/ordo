defmodule OpenAIStreamingChat.Repo.Migrations.CreateAuthAndChatTables do
  use Ecto.Migration

  def change do
    create table(:users) do
      add :email, :string, null: false
      add :email_normalized, :string, null: false
      add :display_name, :string, null: false
      add :password_hash, :string, null: false

      timestamps(type: :utc_datetime_usec)
    end

    create unique_index(:users, [:email_normalized])

    create table(:user_sessions) do
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :token_hash, :string, null: false
      add :user_agent, :string
      add :ip_address, :string
      add :expires_at, :utc_datetime_usec, null: false
      add :revoked_at, :utc_datetime_usec

      timestamps(type: :utc_datetime_usec)
    end

    create unique_index(:user_sessions, [:token_hash])
    create index(:user_sessions, [:user_id])
    create index(:user_sessions, [:expires_at])

    create table(:conversations) do
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :work_matter_id, :string, null: false
      add :title, :string, null: false
      add :status, :string, null: false, default: "active"
      add :last_message_at, :utc_datetime_usec

      timestamps(type: :utc_datetime_usec)
    end

    create unique_index(:conversations, [:user_id, :work_matter_id])
    create index(:conversations, [:user_id, :status])

    create table(:messages) do
      add :conversation_id, references(:conversations, on_delete: :delete_all), null: false
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :role, :string, null: false
      add :content, :text, null: false
      add :source, :string
      add :provider_message_id, :string
      add :metadata, :map, null: false

      timestamps(type: :utc_datetime_usec)
    end

    create constraint(:messages, :messages_role_check, check: "role in ('user', 'assistant', 'system')")
    create index(:messages, [:conversation_id, :inserted_at])
    create index(:messages, [:user_id])

    create table(:prompt_packets) do
      add :conversation_id, references(:conversations, on_delete: :delete_all), null: false
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :provider, :string, null: false
      add :model, :string, null: false
      add :payload, :map, null: false
      add :capability_context, :map, null: false
      add :output_contract, :map, null: false

      timestamps(type: :utc_datetime_usec)
    end

    create index(:prompt_packets, [:conversation_id, :inserted_at])
    create index(:prompt_packets, [:user_id])

    create table(:events) do
      add :conversation_id, references(:conversations, on_delete: :delete_all), null: false
      add :user_id, references(:users, on_delete: :delete_all), null: false
      add :type, :string, null: false
      add :payload, :map, null: false

      timestamps(type: :utc_datetime_usec)
    end

    create index(:events, [:conversation_id, :inserted_at])
    create index(:events, [:user_id, :type])
  end
end
