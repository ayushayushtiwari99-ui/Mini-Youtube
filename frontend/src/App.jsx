import { useEffect, useState } from "react";
import api from "./config/axios";

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/data")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div>
      {data ? <h1>{data.name} - {data.age}</h1> : <h1>Loading...</h1>}
    </div>
  );
}

export default App;

