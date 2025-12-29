import { useState } from "react";
import AddItem from "../AddItem";
import ItemList from "../ItemList";

function CrudApp() {
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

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
      <h2>CRUD - Separate Components</h2>

      <AddItem 
        input={input} 
        setInput={setInput} 
        handleAdd={handleAdd} 
      />

      <ItemList 
        items={items} 
        handleEdit={handleEdit} 
        handleDelete={handleDelete} 
      />
    </div>
  );
}

export default CrudApp;
