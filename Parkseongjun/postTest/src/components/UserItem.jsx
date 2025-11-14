import React, { useState } from 'react';

function UserItem({ user, onUpdate, onDelete }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editUsername, setEditUsername] = useState(user.username);

    const handleSave = () => {
        onUpdate({...user, username: editUsername });
        setIsEditing(false);
    }

    return (
        <div className='user-item'>
            {isEditing ? (
                <>
                    <div>
                        <strong>닉네임:</strong>
                        <input
                            value={editUsername}
                            onChange={(e) => setEditUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <strong>이메일:</strong> {user.email}
                    </div>
                    <button onClick={handleSave}>저장</button>
                    <button onClick={() => setIsEditing(false)}>취소</button>
                </>
            ) : (
                <>
                    <div>
                        <strong>닉네임:</strong> {user.username}
                    </div>
                    <div>
                        <strong>이메일:</strong> {user.email}
                    </div>
                    <button onClick={() => setIsEditing(true)}>수정</button>
                    <button onClick={() => onDelete(user.id)}>삭제</button>
                </>
            )}
        </div>
    );
}

export default UserItem;

