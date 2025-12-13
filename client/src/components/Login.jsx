import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
    const [username, setUsername] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmedUsername = username.trim();

        if (!trimmedUsername) {
            setError('Please enter a username');
            return;
        }

        if (trimmedUsername.length < 3) {
            setError('Username must be at least 3 characters');
            return;
        }

        onLogin(trimmedUsername);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>💬 Chat Room</h1>
                    <p>Enter your name to join the conversation</p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="input-group">
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setError('');
                            }}
                            placeholder="Enter your username"
                            className="login-input"
                            maxLength={20}
                            autoFocus
                        />
                        {error && <span className="error-message">{error}</span>}
                    </div>

                    <button type="submit" className="login-button">
                        Join Chat
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
