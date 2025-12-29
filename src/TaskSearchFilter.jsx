import { useEffect, useState } from "react";
import axios from "axios";

function TaskSearchFilter() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const API_URL = "http://localhost:5000/tasks";

  // Fetch tasks
  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setTasks(res.data);
    });
  }, []);

  // Search + Filter logic
  const filteredTasks = tasks.filter((task) => {
    const matchSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? task.completed
        : !task.completed;

    return matchSearch && matchFilter;
  });

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Search & Filter Tasks</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />

      {/* Filter Buttons */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")} style={{ marginLeft: "10px" }}>
          Completed
        </button>
        <button onClick={() => setFilter("pending")} style={{ marginLeft: "10px" }}>
          Pending
        </button>
      </div>

      {/* Task List */}
      <div style={{ marginTop: "20px" }}>
        {filteredTasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          filteredTasks.map((task) => (
            <p key={task.id}>
              {task.title} —{" "}
              {task.completed ? "✅ Completed" : "⏳ Pending"}
            </p>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskSearchFilter;
