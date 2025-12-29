import { useState } from "react";

function AddTask({ onAdd }) {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.trim() === "") {
      setError("Task cannot be empty");
      return;
    }

    onAdd(task);
    setTask("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Add New Task</h2>

      <input
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={styles.input}
      />

      {error && <p style={styles.error}>{error}</p>}

      <button type="submit" style={styles.button}>
        Add Task
      </button>
    </form>
  );
}

const styles = {
  form: {
    background: "#f4f4f4",
    padding: "20px",
    borderRadius: "8px",
    width: "300px",
    margin: "auto"
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "8px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  error: {
    color: "red",
    fontSize: "14px"
  }
};

export default AddTask;
