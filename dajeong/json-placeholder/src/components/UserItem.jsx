import { useState } from "react";

export default function UserItem({ user, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);

  const handleSave = () => {
    onUpdate({ ...user, name: editName });
    setIsEditing(false);
  };

  return (
    <div className="user-item">
      {isEditing ? (
        <>
          <input
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <button onClick={handleSave}>저장</button>
        </>
      ) : (
        <>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <button onClick={() => setIsEditing(true)}>수정</button>
          <button onClick={() => onDelete(user.id)}>삭제</button>
        </>
      )}
    </div>
  );
}
