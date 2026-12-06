import axios from "axios";
import type { ChatReplyModel, ConversationModel } from "../Models/MessageModel";
import { appConfig } from "../Utils/AppConfig";

class ChatService {

    // POST /api/conversations -> new conversation with its unique id
    public async createConversation(): Promise<ConversationModel> {
        const response = await axios.post<ConversationModel>(appConfig.conversationsUrl);
        return response.data;
    }

    // POST /api/conversations/:id/messages -> saved user message + the chat's reply.
    // The server loads the whole conversation from MySQL, so the reply keeps the context.
    public async sendMessage(conversationId: string, content: string): Promise<ChatReplyModel> {
        const url = `${appConfig.conversationsUrl}/${conversationId}/messages`;
        const response = await axios.post<ChatReplyModel>(url, { content });
        return response.data;
    }
}

export const chatService = new ChatService();
