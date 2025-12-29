function AddItem({ input, setInput, handleAdd }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Enter item"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />
      <button 
        onClick={handleAdd}
        style={{ marginLeft: "10px", padding: "8px 15px" }}
      >
        Add
      </button>
    </div>
  );
}

export default AddItem;
