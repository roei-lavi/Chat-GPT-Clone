import uuid
from utils.dal import dal
from services import ai_service


def create_conversation() -> dict:
    conversation_id = str(uuid.uuid4())
    dal.execute("INSERT INTO conversations (id) VALUES (%s)", (conversation_id,))
    return dal.get_scalar("SELECT id, created_at FROM conversations WHERE id = %s", (conversation_id,))


def conversation_exists(conversation_id: str) -> bool:
    row = dal.get_scalar("SELECT id FROM conversations WHERE id = %s", (conversation_id,))
    return row is not None


def get_messages(conversation_id: str) -> list[dict]:
    sql = """SELECT id, conversation_id, role, content, created_at
             FROM messages WHERE conversation_id = %s ORDER BY id"""
    return dal.get_table(sql, (conversation_id,))


def _get_message(message_id: int) -> dict:
    sql = "SELECT id, conversation_id, role, content, created_at FROM messages WHERE id = %s"
    return dal.get_scalar(sql, (message_id,))


def _save_message(conversation_id: str, role: str, content: str) -> dict:
    sql = "INSERT INTO messages (conversation_id, role, content) VALUES (%s, %s, %s)"
    new_id = dal.execute(sql, (conversation_id, role, content))
    return _get_message(new_id)


def send_message(conversation_id: str, content: str) -> dict:
    # 1. The whole conversation so far + the new message.
    history = [{"role": m["role"], "content": m["content"]} for m in get_messages(conversation_id)]
    history.append({"role": "user", "content": content})

    # 2. Ask the AI first. If it fails, nothing is saved, so the DB never holds
    #    a user message without its reply.
    reply = ai_service.get_reply(history)

    # 3. Save both messages (user first, so ORDER BY id keeps the right order).
    user_message = _save_message(conversation_id, "user", content)
    assistant_message = _save_message(conversation_id, "assistant", reply)
    return {"user_message": user_message, "assistant_message": assistant_message}
