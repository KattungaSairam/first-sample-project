import { useEffect, useState } from "react";
import axios from "axios";

function AxiosDemo() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/items";

  // GET - Read items
  const fetchItems = async () => {
    const response = await axios.get(API_URL);
    setItems(response.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // POST - Add item
  const addItem = async () => {
    if (!input.trim()) return;

    await axios.post(API_URL, { name: input });

    setInput("");
    fetchItems();
  };

  // PUT - Update item
  const updateItem = async () => {
    await axios.put(`${API_URL}/${editId}`, { name: input });

    setInput("");
    setEditId(null);
    fetchItems();
  };

  // DELETE - Remove item
  const deleteItem = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchItems();
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Axios CRUD Example</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter item"
      />

      <button
        onClick={editId ? updateItem : addItem}
        style={{ marginLeft: "10px" }}
      >
        {editId ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.map((item) => (
          <p key={item.id}>
            {item.name}

            <button
              onClick={() => {
                setEditId(item.id);
                setInput(item.name);
              }}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteItem(item.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </p>
        ))}
      </div>
    </div>
  );
}

export default AxiosDemo;
