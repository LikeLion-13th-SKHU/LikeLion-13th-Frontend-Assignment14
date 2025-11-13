import UserCard from "./UserCard";

function UserList({ users, onEditUserName, onDeleteUser }) {
  return (
    <div className="flex flex-col gap-4">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onEditUserName={onEditUserName} onDeleteUser={onDeleteUser} />
      ))}
    </div>
  );
}

export default UserList;