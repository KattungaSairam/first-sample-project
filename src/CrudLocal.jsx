import { useEffect, useState } from "react";

function CrudLocal() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("myItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Save to LocalStorage whenever items change
  useEffect(() => {
    localStorage.setItem("myItems", JSON.stringify(items));
  }, [items]);

  const handleAdd = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...items];
      updated[editIndex] = input;
      setItems(updated);
      setEditIndex(null);
    } else {
      setItems([...items, input]);
    }

    setInput("");
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setInput(items[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>CRUD with LocalStorage</h2>

      <input
        type="text"
        value={input}
        placeholder="Enter item"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {items.map((item, index) => (
          <div key={index}>
            <span>{item}</span>

            <button 
              onClick={() => handleEdit(index)} 
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button 
              onClick={() => handleDelete(index)} 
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

export default CrudLocal;
