import React from "react";
import UserItem from "./UserItem";

function UserList({ users, onUpdate, onDelete }) {
    return (
        <div className="user-list">
            <h2>유저 목록</h2>
            {users.map((user) => (
                <UserItem
                    key={user.id}
                    user={user}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default UserList;

