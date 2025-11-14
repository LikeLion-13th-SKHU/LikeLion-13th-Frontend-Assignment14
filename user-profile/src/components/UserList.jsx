import UserCard from "./UserCard.jsx";

export default function UserList({ users, onUpdateUser, onDeleteUser }) {
  if (users.length === 0) return <p>유저 없음</p>;

  return (
    <div className="user-list">
      {users.map((u) => (
        <UserCard
          key={u.id}
          user={u}
          onUpdateUser={onUpdateUser}
          onDeleteUser={onDeleteUser}
        />
      ))}
    </div>
  );
}
