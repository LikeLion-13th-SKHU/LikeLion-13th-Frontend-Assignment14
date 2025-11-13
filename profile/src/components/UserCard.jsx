function UserCard({ user, onEditUserName, onDeleteUser }) {
  return (
    <article className="flex items-center justify-between gap-4 px-6 py-5 rounded-2xl border border-gray-200 bg-white shadow-md">
      <div className="text-left">
        <h2 className="text-xl font-extrabold text-slate-900 mb-1">
          {user.name}
        </h2>
        <p className="text-base text-slate-600">{user.email}</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onEditUserName(user.id, user.name)}
          className="px-4 py-2 rounded-full bg-green-500 text-white text-sm font-semibold hover:bg-green-600"
        >
          수정
        </button>
        <button
          type="button"
          onClick={() => onDeleteUser(user.id)}
          className="px-4 py-2 rounded-full bg-red-500 text-white text-sm font-semibold hover:bg-red-600"
        >
          삭제
        </button>
      </div>
    </article>
  );
}

export default UserCard;