import { useEffect, useState } from "react";

function CrudAPI() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // GET - Read
  const fetchItems = async () => {
    const res = await fetch("http://localhost:5000/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // POST - Create
  const addItem = async () => {
    if (!input.trim()) return;

    await fetch("http://localhost:5000/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: input })
    });

    setInput("");
    fetchItems();
  };

  // PUT - Update
  const updateItem = async () => {
    await fetch(`http://localhost:5000/items/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: input })
    });

    setInput("");
    setEditId(null);
    fetchItems();
  };

  // DELETE
  const deleteItem = async (id) => {
    await fetch(`http://localhost:5000/items/${id}`, {
      method: "DELETE"
    });

    fetchItems();
  };

  return (
    <div>
      <h2>CRUD with Fake REST API</h2>

      <input
        type="text"
        placeholder="Enter item"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={editId ? updateItem : addItem} style={{ marginLeft: "10px" }}>
        {editId ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.map((item) => (
          <div key={item.id}>
            <span>{item.name}</span>

            <button onClick={() => { setEditId(item.id); setInput(item.name); }} style={{ marginLeft: "10px" }}>
              Edit
            </button>

            <button
              onClick={() => deleteItem(item.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CrudAPI;
