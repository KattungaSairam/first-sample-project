import { useState, useEffect } from "react";

function UsersAPI() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // simple user list
    const simpleUsers = [
      { id: 1, name: "User One" },
      { id: 2, name: "User Two" },
      { id: 3, name: "User Three" },
      { id: 4, name: "User Four" },
      { id: 5, name: "User Five" },
      { id: 6, name: "User Six" }
    ];

    setUsers(simpleUsers);
  }, []);

  return (
    <div>
      <h3>Users List (Simple)</h3>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default UsersAPI;
