function Item({ item, index, handleEdit, handleDelete }) {
  return (
    <div>
      <span>{item}</span>
      <button onClick={() => handleEdit(index)} style={{ marginLeft: "10px" }}>
        Edit
      </button>
      <button 
        onClick={() => handleDelete(index)} 
        style={{ marginLeft: "10px", color: "red" }}
      >
        Delete
      </button>
    </div>
  );
}

export default Item;
