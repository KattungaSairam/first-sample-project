import Item from "./Item";

function ItemList({ items, handleEdit, handleDelete }) {
  return (
    <div style={{ marginTop: "20px" }}>
      {items.map((item, index) => (
        <Item
          key={index}
          item={item}
          index={index}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default ItemList;
