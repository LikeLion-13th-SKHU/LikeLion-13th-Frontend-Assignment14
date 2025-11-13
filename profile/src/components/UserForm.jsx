import { useState } from "react";

function UserForm({ onAddUser, disabled }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddUser({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 mb-7 text-base"
    >
      <input
        type="text"
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={disabled}
        className="flex-1 px-4 py-3 rounded-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400
                  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 disabled:bg-gray-100"
      />
      <input
        type="email"
        placeholder="이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={disabled}
        className="flex-1 px-4 py-3 rounded-full border border-gray-300 bg-white text-gray-900 placeholder:text-gray-400
                   focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 disabled:bg-gray-100"
      />
      <button
        type="submit"
        disabled={disabled}
        className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold whitespace-nowrap
                   hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        추가
      </button>
    </form>
  );
}

export default UserForm;