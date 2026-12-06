from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


class ConversationModel(BaseModel):
    id: str
    created_at: datetime


class MessageModel(BaseModel):
    id: int
    conversation_id: str
    role: Literal["user", "assistant"]
    content: str
    created_at: datetime


# What the client sends when it writes a new message.
class NewMessageModel(BaseModel):
    content: str = Field(min_length=1, max_length=10000)


# What the server returns after a message: the saved user message + the chat's reply.
class ChatReplyModel(BaseModel):
    user_message: MessageModel
    assistant_message: MessageModel
