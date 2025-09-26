import React, { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  useEffect(() => {
    fetch("http://localhost:8080/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const createUser = () => {
    fetch("http://localhost:8080/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then((newUser) => setUsers([...users, newUser]));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#e30019" }}>Quản lý Users</h2>
      <div style={{ marginBottom: "10px" }}>
        <input
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          style={{ marginRight: "10px" }}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ marginRight: "10px" }}
        />
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ marginRight: "10px" }}
        />
        <button onClick={createUser}>Create</button>
      </div>

      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.username} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default Users;

