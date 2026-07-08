import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  let [task, setTask] = useState("");
  let [priority, setPriority] = useState("");
  let [info, setInfo] = useState({});
  let [data, setData] = useState([]);

  let handleClick = async () => {
    let data = await axios.post("http://localhost:5000/create/todo", {
      task: task,
      priority: priority,
    });
    setInfo(data.data);
    let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);
  };

  useEffect(() => {
    async function todo() {
      let allData = await axios.get("http://localhost:5000/alltodos");
      setData(allData.data.data);
    }
    todo();
  }, []);

  let handleDelete = async (id) => {
    let deletedata = await axios.delete(`http://localhost:5000/delete/${id}`);
    let allData = await axios.get("http://localhost:5000/alltodos");
      setData(allData.data.data);
  };

  return (
    <>
      <h1>todo</h1>
      {info.success ? (
        <p>{info.message}</p>
      ) : (
        <p style={{ background: "red" }}>{info.message}</p>
      )}
      <input onChange={(e) => setTask(e.target.value)} type="text" />
      <select onChange={(e) => setPriority(e.target.value)}>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
      <button onClick={handleClick}>Submit</button>

      <ul>
        {data.map((item) => (
          <>
            <li>
              {item.task} ====== {item.priority} ===== {item.status}
            </li>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </>
        ))}
      </ul>
    </>
  );
}

export default App;
