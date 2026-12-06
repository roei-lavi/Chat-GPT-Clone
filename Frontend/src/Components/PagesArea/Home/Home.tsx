import { useEffect, useRef, useState } from "react";
import { useChat } from "../../../Context/ChatContext";
import { ChatInput } from "../../ChatArea/ChatInput/ChatInput";
import { MessageItem } from "../../ChatArea/MessageItem/MessageItem";
import "./Home.css";

export function Home() {
    const { messages, isLoading, error, send, newChat } = useChat();
    const [draft, setDraft] = useState("");
    const bottomRef = useRef<HTMLDivElement>(null);
    const isEmpty = messages.length === 0;

    // Keep the newest message in view.
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isLoading]);

    async function handleSend() {
        const text = draft.trim();
        setDraft("");
        const sent = await send(text);
        if (!sent) setDraft(text); // failed -> give the text back so the user can retry
    }

    function handleNewChat() {
        newChat();
        setDraft("");
    }

    const input = <ChatInput value={draft} onChange={setDraft} onSend={handleSend} disabled={isLoading} />;
    const errorLine = error && <p className="error" role="alert">{error}</p>;

    return (
        <div className={"Home" + (isEmpty ? " empty" : "")}>
            <div className="toolbar">
                <button className="new-chat" onClick={handleNewChat} disabled={isLoading || isEmpty}>
                    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                        <path d="M11.5 3.5H5a1.5 1.5 0 0 0-1.5 1.5v10A1.5 1.5 0 0 0 5 16.5h10a1.5 1.5 0 0 0 1.5-1.5V8.5M14.6 2.9a1.4 1.4 0 0 1 2 2L10 11.5l-2.7.7.7-2.7z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    New chat
                </button>
            </div>

            {isEmpty ? (
                <section className="welcome">
                    <h1>What's on the agenda today?</h1>
                    {input}
                    {errorLine}
                </section>
            ) : (
                <>
                    <section className="messages" aria-live="polite">
                        <div className="column">
                            {messages.map(m => <MessageItem key={m.key} message={m} />)}
                            {isLoading && <div className="thinking" aria-label="The chat is typing"><span /><span /><span /></div>}
                            <div ref={bottomRef} />
                        </div>
                    </section>
                    <section className="composer">
                        <div className="column">
                            {errorLine}
                            {input}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}
