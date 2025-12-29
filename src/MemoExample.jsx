import { useMemo, useState } from "react";

function MemoExample() {
  const [number, setNumber] = useState(0);
  const [count, setCount] = useState(0);

  const doubleNumber = useMemo(() => {
    console.log("Calculating...");
    return number * 2;
  }, [number]);

  return (
    <div>
      <input
        type="number"
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <p>Double: {doubleNumber}</p>

      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>
    </div>
  );
}

export default MemoExample;
