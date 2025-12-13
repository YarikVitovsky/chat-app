import { useEffect, useRef } from 'react';
import './MessageList.css';

function MessageList({ messages, currentUser, typingUsers }) {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="message-list">
            {messages.map((msg) => (
                <div
                    key={msg.id}
                    className={`message ${msg.type === 'system' ? 'system-message' : ''} ${msg.username === currentUser ? 'own-message' : ''
                        }`}
                >
                    {msg.type === 'system' ? (
                        <div className="system-text">{msg.message}</div>
                    ) : (
                        <>
                            <div className="message-header">
                                <span className="message-username">{msg.username}</span>
                                <span className="message-time">{formatTime(msg.timestamp)}</span>
                            </div>
                            <div className="message-content">{msg.message}</div>
                        </>
                    )}
                </div>
            ))}

            {typingUsers.size > 0 && (
                <div className="typing-indicator">
                    <span>{Array.from(typingUsers).join(', ')} {typingUsers.size === 1 ? 'is' : 'are'} typing</span>
                    <div className="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
    );
}

export default MessageList;
