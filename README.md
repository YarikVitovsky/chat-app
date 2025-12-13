# Chat Room App

A real-time chat application built with React, Vite, Node.js, Express, and Socket.IO.

## Features

- 💬 Real-time messaging
- 👥 Online user list
- ✨ Typing indicators
- 🎨 Modern, responsive UI with gradient design
- 🔔 User join/leave notifications
- 📱 Mobile-friendly layout

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Socket.IO Client** - Real-time communication
- **Modern CSS** - Styling with CSS custom properties and animations

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.IO** - WebSocket library for real-time bidirectional communication
- **CORS** - Cross-origin resource sharing

## Project Structure

```
chat-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Login.jsx
│   │   │   ├── ChatRoom.jsx
│   │   │   ├── MessageList.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   └── UserList.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── server/                 # Node.js backend
    ├── index.js           # Server entry point
    └── package.json

```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Install server dependencies:
```bash
cd server
npm install
```

2. Install client dependencies:
```bash
cd client
npm install
```

### Running the Application

1. Start the server (from the server directory):
```bash
npm run dev
```
The server will run on http://localhost:3000

2. Start the client (from the client directory):
```bash
npm run dev
```
The client will run on http://localhost:5173

3. Open your browser and navigate to http://localhost:5173

### Building for Production

Client:
```bash
cd client
npm run build
```

## How It Works

### Real-time Communication
The app uses Socket.IO for bidirectional, event-based communication between the client and server:

- **Connection**: When a user connects, they can join the chat by entering a username
- **Messaging**: Messages are instantly broadcast to all connected clients
- **Typing Indicators**: Shows when other users are typing
- **User List**: Displays all currently online users
- **Notifications**: Join/leave events are broadcast to all users

### Key Events
- `join` - User joins the chat
- `send-message` - User sends a message
- `receive-message` - Broadcast message to all clients
- `typing` - User is typing
- `user-joined` - Notify users when someone joins
- `user-left` - Notify users when someone leaves
- `users-update` - Update the online user list

## Features in Detail

### Login Screen
- Username validation (minimum 3 characters)
- Modern gradient design
- Smooth animations

### Chat Room
- Message history
- Real-time message delivery
- Timestamp for each message
- Distinction between own and other users' messages
- System messages for join/leave events

### User List
- Shows all online users
- Highlights current user
- Online status indicator
- User count badge

### Message Input
- Character limit (500)
- Send button with icon
- Typing indicator support
- Disabled state when empty

## Customization

### Colors
The app uses CSS custom properties defined in [index.css](client/src/index.css). You can easily customize the color scheme:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --background: #0f172a;
  --surface: #1e293b;
  /* ... */
}
```

## License

MIT

## Author

Your Name

---

Enjoy chatting! 💬✨
