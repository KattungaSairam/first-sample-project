import React from "react";

function Child({ value }) {
  console.log("Child component rendered");

  return (
    <div>
      <h3>Child Value: {value}</h3>
    </div>
  );
}

export default React.memo(Child);
