function Dashboard({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.filter(task => !task.completed).length;

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Dashboard</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>

        <div style={cardStyle}>
          <h3>Completed</h3>
          <p>{completedTasks}</p>
        </div>

        <div style={cardStyle}>
          <h3>Pending</h3>
          <p>{pendingTasks}</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: "20px",
  width: "150px",
  borderRadius: "10px",
  backgroundColor: "#f9f9f9"
};

export default Dashboard;
