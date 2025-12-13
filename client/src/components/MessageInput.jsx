import { useState, useRef } from 'react';
import './MessageInput.css';

function MessageInput({ onSendMessage, onTyping }) {
    const [message, setMessage] = useState('');
    const typingTimeoutRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedMessage = message.trim();

        if (trimmedMessage) {
            onSendMessage(trimmedMessage);
            setMessage('');
            onTyping(false);
        }
    };

    const handleChange = (e) => {
        setMessage(e.target.value);

        // Clear existing timeout
        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }

        // Start typing
        onTyping(true);

        // Stop typing after 1 second of inactivity
        typingTimeoutRef.current = setTimeout(() => {
            onTyping(false);
        }, 1000);
    };

    return (
        <form onSubmit={handleSubmit} className="message-input-form">
            <input
                type="text"
                value={message}
                onChange={handleChange}
                placeholder="Type a message..."
                className="message-input"
                maxLength={500}
            />
            <button
                type="submit"
                className="send-button"
                disabled={!message.trim()}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
            </button>
        </form>
    );
}

export default MessageInput;
