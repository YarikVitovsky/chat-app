import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Login from './components/Login';
import ChatRoom from './components/ChatRoom';
import './App.css';

const socket = io('http://localhost:3000');

function App() {
    const [username, setUsername] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = (name) => {
        setUsername(name);
        setIsLoggedIn(true);
        socket.emit('join', name);
    };

    return (
        <div className="app">
            {!isLoggedIn ? (
                <Login onLogin={handleLogin} />
            ) : (
                <ChatRoom socket={socket} username={username} />
            )}
        </div>
    );
}

export default App;
