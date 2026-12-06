import { createContext, useContext, useState, type ReactNode } from "react";
import type { Role } from "../Models/MessageModel";
import { chatService } from "../Services/ChatService";

export interface ChatMessage {
    key: string;
    role: Role;
    content: string;
}

interface ChatContextValue {
    messages: ChatMessage[];
    isLoading: boolean;
    error: string;
    send: (content: string) => Promise<boolean>;
    newChat: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

// Holds the current conversation above the pages, so going to About and back keeps it.
// A browser refresh clears it (allowed by the project spec) and starts a new chat.
export function ChatProvider({ children }: { children: ReactNode }) {
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // Returns true if the message was sent, false if it failed (so the input can keep the text).
    async function send(content: string): Promise<boolean> {
        const tempKey = "pending-" + Date.now();
        setError("");
        setIsLoading(true);
        // Show the user's message right away, before the server answers.
        setMessages(prev => [...prev, { key: tempKey, role: "user", content }]);

        try {
            // The conversation is created on the first message, so empty chats never reach the DB.
            let id = conversationId;
            if (!id) {
                id = (await chatService.createConversation()).id;
                setConversationId(id);
            }

            const reply = await chatService.sendMessage(id, content);
            setMessages(prev => [
                ...prev.filter(m => m.key !== tempKey),
                { key: "m" + reply.user_message.id, role: "user", content: reply.user_message.content },
                { key: "m" + reply.assistant_message.id, role: "assistant", content: reply.assistant_message.content },
            ]);
            return true;
        }
        catch (err: any) {
            // The server saved nothing, so take the message off the screen too.
            setMessages(prev => prev.filter(m => m.key !== tempKey));
            setError(err?.response?.data?.detail && typeof err.response.data.detail === "string"
                ? err.response.data.detail
                : "Could not reach the server. Is the backend running?");
            return false;
        }
        finally {
            setIsLoading(false);
        }
    }

    function newChat(): void {
        setConversationId(null);
        setMessages([]);
        setError("");
    }

    return (
        <ChatContext.Provider value={{ messages, isLoading, error, send, newChat }}>
            {children}
        </ChatContext.Provider>
    );
}

export function useChat(): ChatContextValue {
    const value = useContext(ChatContext);
    if (!value) throw new Error("useChat must be used inside <ChatProvider>");
    return value;
}
