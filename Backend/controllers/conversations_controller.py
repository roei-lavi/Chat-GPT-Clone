from fastapi import APIRouter, HTTPException, status
from models.chat_models import ConversationModel, MessageModel, NewMessageModel, ChatReplyModel
from services import conversations_service

router = APIRouter(prefix="/api/conversations", tags=["Conversations"])


# POST http://localhost:8000/api/conversations
@router.post("", response_model=ConversationModel, status_code=status.HTTP_201_CREATED)
def create_conversation():
    return conversations_service.create_conversation()


# GET http://localhost:8000/api/conversations/{id}/messages
@router.get("/{conversation_id}/messages", response_model=list[MessageModel])
def get_messages(conversation_id: str):
    if not conversations_service.conversation_exists(conversation_id):
        raise HTTPException(status_code=404, detail=f"Conversation {conversation_id} not found")
    return conversations_service.get_messages(conversation_id)


# POST http://localhost:8000/api/conversations/{id}/messages   body: {"content": "..."}
@router.post("/{conversation_id}/messages", response_model=ChatReplyModel, status_code=status.HTTP_201_CREATED)
def send_message(conversation_id: str, body: NewMessageModel):
    if not conversations_service.conversation_exists(conversation_id):
        raise HTTPException(status_code=404, detail=f"Conversation {conversation_id} not found")
    try:
        return conversations_service.send_message(conversation_id, body.content.strip())
    except Exception as err:
        print("AI error:", err)
        raise HTTPException(status_code=502, detail="The AI service failed to answer. Try again.")
