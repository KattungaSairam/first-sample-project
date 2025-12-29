import { useState } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState(10);

  return (
    <div>
      <h2>Parent Component</h2>

      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <br /><br />

      <button onClick={() => setValue(value + 1)}>
        Change Child Value
      </button>

      <Child value={value} />
    </div>
  );
}

export default Parent;
