import { useEffect, useRef, type FormEvent, type KeyboardEvent } from "react";
import "./ChatInput.css";

interface ChatInputProps {
    value: string;
    onChange: (value: string) => void;
    onSend: () => void;
    disabled: boolean;
}

export function ChatInput({ value, onChange, onSend, disabled }: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Grow the box with the text, up to the CSS max-height.
    useEffect(() => {
        const box = textareaRef.current;
        if (!box) return;
        box.style.height = "auto";
        box.style.height = box.scrollHeight + "px";
    }, [value]);

    // Focus back on the box after the chat answers.
    useEffect(() => {
        if (!disabled) textareaRef.current?.focus();
    }, [disabled]);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (value.trim() && !disabled) onSend();
    }

    // Enter sends, Shift+Enter makes a new line.
    function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            handleSubmit(event);
        }
    }

    return (
        <form className="ChatInput" onSubmit={handleSubmit}>
            <textarea
                ref={textareaRef}
                rows={1}
                placeholder="Ask anything"
                value={value}
                onChange={e => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={disabled}
                dir="auto"
            />
            <button type="submit" disabled={disabled || !value.trim()} aria-label="Send message">
                <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <path d="M10 16V4M10 4l-5 5M10 4l5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
        </form>
    );
}
