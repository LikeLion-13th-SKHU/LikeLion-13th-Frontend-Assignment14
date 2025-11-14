import { useState } from "react";

export default function UserForm({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddUser({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="새 유저 이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="input"
        placeholder="새 유저 이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="btn primary" type="submit">
        추가
      </button>
    </form>
  );
}
