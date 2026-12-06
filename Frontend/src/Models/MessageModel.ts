export type Role = "user" | "assistant";

export interface MessageModel {
    id: number;
    conversation_id: string;
    role: Role;
    content: string;
    created_at: string;
}

export interface ConversationModel {
    id: string;
    created_at: string;
}

export interface ChatReplyModel {
    user_message: MessageModel;
    assistant_message: MessageModel;
}
