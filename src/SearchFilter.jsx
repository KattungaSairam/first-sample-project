import { useState } from "react";

function SearchFilter() {
  const [search, setSearch] = useState("");

  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Grapes",
    "Pineapple",
    "Mango",
    "Watermelon"
  ];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Search Filter</h2>

      <input
        type="text"
        placeholder="Search fruits..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", fontSize: "16px" }}
      />

      <div style={{ marginTop: "20px" }}>
        {filteredItems.length === 0 ? (
          <p>No results found</p>
        ) : (
          filteredItems.map((item, index) => <p key={index}>{item}</p>)
        )}
      </div>
    </div>
  );
}

export default SearchFilter;
