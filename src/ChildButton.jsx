function ChildButton({ onClick }) {
  console.log("Child rendered!");

  return <button onClick={onClick}>Click Child Button</button>;
}

export default ChildButton;
