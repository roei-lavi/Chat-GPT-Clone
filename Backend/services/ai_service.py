from openai import OpenAI
from utils.app_config import app_config

SYSTEM_PROMPT = "You are a helpful assistant."


def _get_client() -> OpenAI:
    # The official OpenAI library. base_url points it at Gemini's OpenAI-compatible API;
    # with AI_BASE_URL empty it talks to OpenAI itself. The rest of the code doesn't change.
    # Created here (not at import) so the server still starts if the key is missing.
    if not app_config.ai_api_key:
        raise RuntimeError("AI_API_KEY is missing in Backend/.env")
    return OpenAI(api_key=app_config.ai_api_key, base_url=app_config.ai_base_url)


def get_reply(history: list[dict]) -> str:
    """history = every message of the conversation, oldest first:
    [{"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}, ...]
    Sending the whole history is what keeps the chat in the same context."""
    messages = [{"role": "system", "content": SYSTEM_PROMPT}] + history
    response = _get_client().chat.completions.create(model=app_config.ai_model, messages=messages)
    return response.choices[0].message.content or ""
