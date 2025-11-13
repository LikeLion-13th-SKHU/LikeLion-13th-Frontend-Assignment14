import { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

const BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${BASE_URL}/users`;

function UserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUsers = async () => { // GET
    try {
      setLoading(true);
      setError("");
      
      const res = await fetch(API_URL);
      if (!res.ok)
        throw new Error("유저 목록을 가져오지 못했습니다.");
      
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async ({ name, email }) => { // POST
    if (!name.trim() || !email.trim()) return;

    try {
      setLoading(true);
      setError("");

      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      if (!res.ok)
        throw new Error("유저를 추가하지 못했습니다.");
      const created = await res.json();

      setUsers((prev) => [
        ...prev,
        {
          id: created.id ?? Date.now(),
          name,
          email,
        },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const editUserName = async (id, currentName) => { // PATCH
    const newName = window.prompt("새 닉네임을 입력하세요.", currentName);
    if (!newName || !newName.trim()) return;

    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: newName }),
      });

      if (!res.ok)
        throw new Error("닉네임을 수정하지 못했습니다.");

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, name: newName } : u))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => { // DELETE
    const ok = window.confirm("정말 삭제하시겠습니까?");
    if (!ok) return;

    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok)
        throw new Error("유저를 삭제하지 못했습니다.");

      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <UserForm onAddUser={addUser} disabled={loading} />

      <div className="mt-2 mb-4">
        {loading && (<p className="text-sm text-slate-600">로딩 중입니다. 잠시만요…</p>)}
        {error && (<p className="text-sm font-medium text-red-600">⚠ {error}</p>)}
      </div>

      <UserList users={users} onEditUserName={editUserName} onDeleteUser={deleteUser}/>

      {!loading && users.length === 0 && (<p className="mt-4 text-sm text-slate-600">유저가 없습니다.</p>)}
    </section>
  );
}

export default UserPage;