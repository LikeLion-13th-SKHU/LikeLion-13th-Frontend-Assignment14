import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';

function UserPage() {
    const [users, setUsers] = useState([]);

    const API_URL = 'https://jsonplaceholder.typicode.com';

    useEffect(() => {
        axios
            .get(`${API_URL}/users`)
            .then((res) => setUsers(res.data))
            .catch((err) => console.error(err));
    }, []);

    const addUser = (newUser) => {
        axios
            .post(`${API_URL}/users`, {
                username: newUser.username,
                email: newUser.email
            })
            .then((res) => 
                setUsers((prev) => [res.data, ...prev])
            )
            .catch((err) => console.error(err));
    };

    const updateUser = (updatedUser) => {
        axios
            .patch(
                `${API_URL}/users/${updatedUser.id}`, 
                { username: updatedUser.username }
            )
            .then((res) => 
                setUsers((prev) =>
                    prev.map((u) => (u.id === updatedUser.id ? res.data : u))
                )
            )
            .catch((err) => console.error(err));
    };

    const deleteUser = (id) => {
        axios
            .delete(`${API_URL}/users/${id}`)
            .then(() => setUsers((prev) => prev.filter((u) => u.id !== id)))
            .catch((err) => console.error(err));
    };

    return (
        <div>
            <h1 style={{textAlign: "center"}}>유저 관리 페이지</h1>
            <UserForm onAdd={addUser} />
            <UserList users={users} onUpdate={updateUser} onDelete={deleteUser} />
        </div>
    );
}

export default UserPage;

