import React, { useEffect, useState } from "react";
import API from "../api/api";

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Users</h1>
      <ul>
        {users.map(u => (
          <li key={u._id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
