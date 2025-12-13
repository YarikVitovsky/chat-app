import './UserList.css';

function UserList({ users, currentUser }) {
    return (
        <div className="user-list">
            <div className="user-list-header">
                <h3>Online Users</h3>
                <span className="user-count">{users.length}</span>
            </div>

            <div className="user-list-body">
                {users.map((user, index) => (
                    <div
                        key={index}
                        className={`user-item ${user === currentUser ? 'current-user' : ''}`}
                    >
                        <div className="user-avatar">
                            {user.charAt(0).toUpperCase()}
                        </div>
                        <span className="user-name">
                            {user}
                            {user === currentUser && <span className="you-badge">You</span>}
                        </span>
                        <div className="online-indicator"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserList;
