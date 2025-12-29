import { useEffect, useState } from "react";
import axios from "axios";

function AxiosPagination() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=3`)
      .then((res) => setUsers(res.data));
  }, [page]);

  return (
    <div>
      <h2>Users (Page {page})</h2>

      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}

      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </button>

      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default AxiosPagination;
