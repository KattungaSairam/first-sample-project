import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "./components/Loader";
import Skeleton from "./components/Skeleton";

function ApiWithLoader() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      axios
        .get("http://localhost:5000/items")
        .then((res) => {
          setData(res.data);
          setLoading(false);
        });
    }, 1500); // fake delay
  }, []);

  if (loading) {
    return (
      <>
        <Loader />
        <Skeleton />
      </>
    );
  }

  return (
    <div>
      <h2>Data Loaded</h2>
      {data.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </div>
  );
}

export default ApiWithLoader;
