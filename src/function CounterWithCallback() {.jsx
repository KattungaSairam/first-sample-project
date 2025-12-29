import { useState, useCallback } from "react";

function CounterWithCallback() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((c) => c + 1);
  }, []);

  return (
    <div>
      <h3>Counter With useCallback</h3>
      <p>Count: {count}</p>
      <button onClick={increment}>Increase</button>
    </div>
  );
}

export default CounterWithCallback;
