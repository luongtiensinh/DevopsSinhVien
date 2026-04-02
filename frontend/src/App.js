import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const response = await axios.get('http://localhost:3001/users');
        setUsers(response.data);
    };

    const addUser = async () => {
        await axios.post('http://localhost:3001/users', { name, email });
        setName('');
        setEmail('');
        fetchUsers();
    };

    return (
        <div className="App">
            <h1>My App</h1>
            <div>
                <h2>Users</h2>
                <ul className="users-list">
                    {users.map(user => (
                        <li key={user.id}>{user.name} - {user.email}</li>
                    ))}
                </ul>
            </div>
            <div className="add-user-form">
                <h2>Add User</h2>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                <button onClick={addUser}>Add User</button>
            </div>
        </div>
    );
}

export default App;