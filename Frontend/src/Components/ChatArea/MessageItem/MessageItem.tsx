import Markdown from "react-markdown";
import type { ChatMessage } from "../../../Context/ChatContext";
import "./MessageItem.css";

interface MessageItemProps {
    message: ChatMessage;
}

// The user's messages sit on the right in a bubble; the chat's replies sit on the left.
export function MessageItem({ message }: MessageItemProps) {
    const isUser = message.role === "user";

    return (
        <div className={"MessageItem " + (isUser ? "user" : "assistant")} dir="auto">
            {isUser
                ? <div className="bubble">{message.content}</div>
                : <div className="reply"><Markdown>{message.content}</Markdown></div>}
        </div>
    );
}
