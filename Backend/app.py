from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers.conversations_controller import router as conversations_router
from utils.app_config import app_config

app = FastAPI(title="ChatGPT Clone API")

# Lets the React site (another port) call this API from the browser.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[app_config.frontend_url],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(conversations_router)

# Run:  uvicorn app:app --reload   (from the Backend folder, with env activated)
