// src/pages/UserPage.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import UserForm from "../components/UserForm.jsx";
import UserList from "../components/UserList.jsx";

const API_URL = import.meta.env.VITE_API_URL;
const USER_API = `${API_URL}/users`;

export default function UserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // GET
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(USER_API);
      setUsers(res.data);
    } catch (err) {
      alert("유저 목록 불러오기 실패");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // POST
  const handleAddUser = async ({ name, email }) => {
    try {
      const res = await axios.post(USER_API, { name, email });
      setUsers((prev) => [...prev, res.data]);
    } catch {
      alert("유저 추가 실패");
    }
  };

  // PATCH
  const handleUpdateUser = async (id, newName) => {
    try {
      await axios.patch(`${USER_API}/${id}`, { name: newName });
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, name: newName } : u))
      );
    } catch {
      alert("닉네임 수정 실패");
    }
  };

  // DELETE
  const handleDeleteUser = async (id) => {
    if (!confirm("정말 삭제할까요?")) return;

    try {
      await axios.delete(`${USER_API}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      alert("삭제 실패");
    }
  };

  return (
    <div className="user-page">
      <h1 className="title">유저 프로필 관리</h1>

      {/* 검색창 삭제 → 바로 UserForm 만 보임 */}
      <UserForm onAddUser={handleAddUser} />

      {loading && <p>로딩 중...</p>}

      <UserList
        users={users}
        onUpdateUser={handleUpdateUser}
        onDeleteUser={handleDeleteUser}
      />
    </div>
  );
}
