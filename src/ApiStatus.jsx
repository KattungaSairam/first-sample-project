import { useEffect, useState } from "react";

function ApiStatus() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:5000/items");

      if (!res.ok) {
        throw new Error("Server Error: " + res.status);
      }

      const json = await res.json();
      setData(json);

      if (json.length === 0) {
        setError("No data found in API.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>API Status Handling</h2>

      {loading && <p>⏳ Loading data...</p>}

      {error && (
        <div style={{ color: "red", marginTop: "10px" }}>
          <p>{error}</p>
          <button onClick={fetchData}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div style={{ marginTop: "20px" }}>
          {data.map((item) => (
            <p key={item.id}>{item.name}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default ApiStatus;
