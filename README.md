# Lavi Chat - ChatGPT Clone

Full Stack Web Developer course, Project 4 - **Roei Lavi**

**GitHub:** https://github.com/roei-lavi/Chat-GPT-Clone

A ChatGPT-style website: the user holds an ongoing conversation with an AI chat. Every reply is based on the whole
conversation so far, and every conversation is saved in MySQL.

## Stack
| Part | Technology |
|------|------------|
| Frontend | React + TypeScript (Vite), React Router, Axios |
| Backend | Python REST API - FastAPI |
| Database | MySQL |
| AI | OpenAI Python library, called only from the server (configured for Gemini's OpenAI-compatible API) |

## Folders
```
Database/   chatgpt_db.sql - MySQL export (schema + data)
Backend/    FastAPI server, requirements.txt, Postman collection
Frontend/   React site
```

## Database design
- `conversations` - one row per conversation; `id` is a UUID that tells conversations apart.
- `messages` - one row per message; `conversation_id` links it to its conversation and
  `role` (`user` / `assistant`) shows who wrote it.

## API
| Method | URL | What it does |
|--------|-----|--------------|
| POST | `/api/conversations` | Creates a conversation, returns its id |
| POST | `/api/conversations/{id}/messages` | Body `{"content": "..."}`. Sends the full conversation to the AI, saves the message and the reply, returns both |
| GET | `/api/conversations/{id}/messages` | All messages of a conversation |

## Running it
1. **Database** - open `Database/chatgpt_db.sql` in MySQL Workbench and run it.
2. **Backend**
   ```bash
   cd Backend
   python3 -m venv env
   source env/bin/activate          # Windows: env\Scripts\activate
   pip install -r requirements.txt
   cp .env.example .env             # then fill in AI_API_KEY and MYSQL_PASSWORD
   uvicorn app:app --reload         # http://localhost:8000  (docs: /docs)
   ```
3. **Frontend**
   ```bash
   cd Frontend
   npm install
   npm run dev                      # http://localhost:5173
   ```

The `.env` file is not in the repository (see `.gitignore`). The API key stays on the server only.
