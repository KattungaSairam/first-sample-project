import { useState } from "react";

function Pagination() {
  // Simple sample data
  const items = [
    "Item 1","Item 2","Item 3","Item 4","Item 5",
    "Item 6","Item 7","Item 8","Item 9","Item 10",
    "Item 11","Item 12","Item 13","Item 14","Item 15"
  ];

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentItems = items.slice(startIndex, endIndex);

  function nextPage() {
    if (page < Math.ceil(items.length / itemsPerPage)) {
      setPage(page + 1);
    }
  }

  function prevPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  return (
    <div>
      <h2>Pagination Example</h2>

      {currentItems.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      <button onClick={prevPage} disabled={page === 1}>
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>Page {page}</span>

      <button 
        onClick={nextPage}
        disabled={page === Math.ceil(items.length / itemsPerPage)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
