import { useEffect, useState } from "react";
import axios from "axios";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 5;

  const fetchTasks = async () => {
    const res = await axios.get(
      `http://localhost:5000/tasks?_page=${page}&_limit=${limit}`
    );
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, [page]);

  return (
    <div>
      <h2>Task List</h2>

      {tasks.map((task) => (
        <div key={task.id} style={{ marginBottom: "10px" }}>
          <span>{task.title}</span>
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={tasks.length < limit}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default TaskList;
