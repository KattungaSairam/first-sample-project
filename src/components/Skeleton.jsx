function Skeleton() {
  return (
    <div style={{ marginTop: "20px" , justifyContent: "center"}}>
      {[1, 2, 3, 4, 5].map((item) => (
        <div
          key={item}
          style={{
            height: "20px",
            width: "250px",
            backgroundColor: "#e0e0e0",
            marginBottom: "10px",
            borderRadius: "5px"
          }}
        ></div>
      ))}
    </div>
  );
}

export default Skeleton;
