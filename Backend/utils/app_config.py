import os
from dotenv import load_dotenv

# Reads Backend/.env into environment variables.
load_dotenv()


class AppConfig:
    ai_api_key = os.getenv("AI_API_KEY", "")
    ai_base_url = os.getenv("AI_BASE_URL") or None  # None = official OpenAI address
    ai_model = os.getenv("AI_MODEL", "gemini-3.8-flash")

    mysql_host = os.getenv("MYSQL_HOST", "localhost")
    mysql_port = int(os.getenv("MYSQL_PORT", "3306"))
    mysql_user = os.getenv("MYSQL_USER", "root")
    mysql_password = os.getenv("MYSQL_PASSWORD", "")
    mysql_database = os.getenv("MYSQL_DATABASE", "chatgpt_db")

    frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")


app_config = AppConfig()
