import { useState } from "react";

export default function UserCard({ user, onUpdateUser, onDeleteUser }) {
  const [editing, setEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  const save = () => {
    onUpdateUser(user.id, tempName);
    setEditing(false);
  };

  return (
    <div className="user-card">
      <div>
        {editing ? (
          <input
            className="input"
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
          />
        ) : (
          <h3>{user.name}</h3>
        )}
        <p>{user.email}</p>
      </div>

      <div className="btn-group">
        {editing ? (
          <>
            <button className="btn primary" onClick={save}>
              저장
            </button>
            <button className="btn" onClick={() => setEditing(false)}>
              취소
            </button>
          </>
        ) : (
          <>
            <button className="btn primary" onClick={() => setEditing(true)}>
              수정
            </button>
            <button
              className="btn danger"
              onClick={() => onDeleteUser(user.id)}
            >
              삭제
            </button>
          </>
        )}
      </div>
    </div>
  );
}
