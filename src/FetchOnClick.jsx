import { useState } from "react";

function FetchOnClick() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    setData([]);

    try {
      // FAKE simple data
      const simpleData = [
        { id: 1, title: "Post One" },
        { id: 2, title: "Post Two" },
        { id: 3, title: "Post Three" }
      ];

      await new Promise((res) => setTimeout(res, 1000)); // delay for testing

      setData(simpleData);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Fetch on Button Click</h2>

      <button 
        onClick={fetchData}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "20px"
        }}
      >
        Load Data
      </button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {data.length > 0 && (
        <ul>
          {data.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FetchOnClick;
