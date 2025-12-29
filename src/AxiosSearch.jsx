import { useEffect, useState } from "react";
import axios from "axios";

function AxiosSearch() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const API_URL = "http://localhost:5000/items";

  // Load items from API
  useEffect(() => {
    axios.get(API_URL).then((res) => {
      setItems(res.data);
    });
  }, []);

  // Filter logic
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Search Items (Axios)</h2>

      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />

      <div style={{ marginTop: "20px" }}>
        {filteredItems.length === 0 ? (
          <p>No results found</p>
        ) : (
          filteredItems.map((item) => (
            <p key={item.id}>{item.name}</p>
          ))
        )}
      </div>
    </div>
  );
}

export default AxiosSearch;
