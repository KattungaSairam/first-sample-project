import { useState } from "react";

function Crud() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Create
  const addItem = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updatedItems = [...items];
      updatedItems[editIndex] = input;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      setItems([...items, input]);
    }

    setInput("");
  };

  // Delete
  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Update (prepare edit)
  const editItem = (index) => {
    setInput(items[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>CRUD Example</h2>

      <input
        type="text"
        value={input}
        placeholder="Enter item"
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <button
        onClick={addItem}
        style={{ marginLeft: "10px", padding: "8px 15px" }}
      >
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.map((item, index) => (
          <div key={index}>
            <span>{item}</span>

            <button
              onClick={() => editItem(index)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteItem(index)}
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

export default Crud;
