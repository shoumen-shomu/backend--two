import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  let [task, setTask] = useState("");
  let [priority, setPriority] = useState("");
  let [info, setInfo] = useState({});
  let [data, setData] = useState([]);
  let [isUpdate, setIsUpdate] = useState(false);
  let [id,setId] = useState("")

  let handleClick = async () => {
    try{
      let data = await axios.post("http://localhost:5000/create/todo", {
      task: task,
      priority: priority,
    });
    setInfo(data.data);
    let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);
    }
    catch(error){
      console.log("Error");
      
    }
  };

  useEffect(() => {
    async function todo() {
      try{
        let allData = await axios.get("http://localhost:5000/alltodos");
      setData(allData.data.data);
      }
      catch(error) {
        console.log("Error");
        
      }
    }
    todo();
  }, []);

  let handleDelete = async (id) => {
    try{
      let deletedata = await axios.delete(`http://localhost:5000/delete/${id}`);
    let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);
    }
    catch(error){
      console.log("Error");
      
    }
  };

  let handleEdit = (item) => {
    setTask(item.task);
    setPriority(item.priority);
    setIsUpdate(true);
    setId(item._id)
  };

  let handleUpdate = async () => {
    try{
      let data = await axios.post(`http://localhost:5000/update/${id}`,{
       task: task,
      priority: priority,
    });
    console.log(data);
     let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);
    }
    catch(error) {
console.log("Error");

    }
    
  };
  return (
    <>
      <h1>todo</h1>
      {info.success ? (
        <p>{info.message}</p>
      ) : (
        <p style={{ background: "red" }}>{info.message}</p>
      )}
      <input
        onChange={(e) => setTask(e.target.value)}
        type="text"
        value={task}
      />
      <select onChange={(e) => setPriority(e.target.value)} value={priority}>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
      {isUpdate ? (
        <button onClick={handleUpdate}>Update</button>
      ) : (
        <button onClick={handleClick}>Submit</button>
      )}

      <ul>
        {data.map((item) => (
          <>
            <li>
              {item.task} ====== {item.priority} ===== {item.status}
            </li>
            <button onClick={() => handleDelete(item._id)}>Delete</button>
            <button onClick={() => handleEdit(item)}>Edit</button>
          </>
        ))}
      </ul>
    </>
  );
}

export default App;
