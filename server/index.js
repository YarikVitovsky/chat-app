import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});

app.use(cors());
app.use(express.json());

// Store active users
const users = new Map();
const messages = [];

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Handle user join
    socket.on('join', (username) => {
        users.set(socket.id, username);

        // Send existing messages to the new user
        socket.emit('message-history', messages);

        // Broadcast user joined
        const joinMessage = {
            id: Date.now(),
            username: 'System',
            message: `${username} joined the chat`,
            timestamp: new Date().toISOString(),
            type: 'system'
        };
        messages.push(joinMessage);
        io.emit('user-joined', joinMessage);

        // Send updated user list
        io.emit('users-update', Array.from(users.values()));
    });

    // Handle new message
    socket.on('send-message', (messageData) => {
        const username = users.get(socket.id);
        const newMessage = {
            id: Date.now(),
            username: username || 'Anonymous',
            message: messageData.message,
            timestamp: new Date().toISOString(),
            type: 'user'
        };
        messages.push(newMessage);
        io.emit('receive-message', newMessage);
    });

    // Handle typing indicator
    socket.on('typing', (isTyping) => {
        const username = users.get(socket.id);
        socket.broadcast.emit('user-typing', { username, isTyping });
    });

    // Handle disconnect
    socket.on('disconnect', () => {
        const username = users.get(socket.id);
        if (username) {
            const leaveMessage = {
                id: Date.now(),
                username: 'System',
                message: `${username} left the chat`,
                timestamp: new Date().toISOString(),
                type: 'system'
            };
            messages.push(leaveMessage);
            io.emit('user-left', leaveMessage);
            users.delete(socket.id);
            io.emit('users-update', Array.from(users.values()));
        }
        console.log('User disconnected:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
