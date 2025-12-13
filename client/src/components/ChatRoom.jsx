import { useState, useEffect, useRef } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserList from './UserList';
import './ChatRoom.css';

function ChatRoom({ socket, username }) {
    const [messages, setMessages] = useState([]);
    const [users, setUsers] = useState([]);
    const [typingUsers, setTypingUsers] = useState(new Set());

    useEffect(() => {
        // Listen for message history
        socket.on('message-history', (history) => {
            setMessages(history);
        });

        // Listen for new messages
        socket.on('receive-message', (message) => {
            setMessages((prev) => [...prev, message]);
        });

        // Listen for user joined
        socket.on('user-joined', (message) => {
            setMessages((prev) => [...prev, message]);
        });

        // Listen for user left
        socket.on('user-left', (message) => {
            setMessages((prev) => [...prev, message]);
        });

        // Listen for users update
        socket.on('users-update', (usersList) => {
            setUsers(usersList);
        });

        // Listen for typing indicator
        socket.on('user-typing', ({ username, isTyping }) => {
            setTypingUsers((prev) => {
                const newSet = new Set(prev);
                if (isTyping) {
                    newSet.add(username);
                } else {
                    newSet.delete(username);
                }
                return newSet;
            });
        });

        return () => {
            socket.off('message-history');
            socket.off('receive-message');
            socket.off('user-joined');
            socket.off('user-left');
            socket.off('users-update');
            socket.off('user-typing');
        };
    }, [socket]);

    const handleSendMessage = (message) => {
        socket.emit('send-message', { message });
    };

    const handleTyping = (isTyping) => {
        socket.emit('typing', isTyping);
    };

    return (
        <div className="chat-room">
            <div className="chat-container">
                <div className="chat-header">
                    <h2>💬 Chat Room</h2>
                    <span className="user-badge">{username}</span>
                </div>

                <div className="chat-body">
                    <MessageList
                        messages={messages}
                        currentUser={username}
                        typingUsers={typingUsers}
                    />
                </div>

                <MessageInput
                    onSendMessage={handleSendMessage}
                    onTyping={handleTyping}
                />
            </div>

            <UserList users={users} currentUser={username} />
        </div>
    );
}

export default ChatRoom;
