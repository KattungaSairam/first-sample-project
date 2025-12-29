function TaskList({ tasks }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks added yet</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
