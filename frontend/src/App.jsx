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
      let createData = await axios.post("http://localhost:5000/create/todo", {
      task: task,
      priority: priority,
    });
    setInfo(createData.data);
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
      let deleteData = await axios.delete(`http://localhost:5000/delete/${id}`);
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
      let updatedData = await axios.post(`http://localhost:5000/update/${id}`,{
       task: task,
      priority: priority,
    });
    console.log(updatedData);
     let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);
    }
    catch(error) {
console.log("Error");

    }
    
  };

let handleSubmit =async (e) =>{
  e.preventDefault()
const formData = new FormData(e.currentTarget);
const task = formData.get("task")
const priority = formData.get("priority")
const image = formData.get("image")


let data = await axios.post("http://localhost:5000/create/todo", formData);
    setInfo(data.data);
    let allData = await axios.get("http://localhost:5000/alltodos");
    setData(allData.data.data);


  
}

  return (
    <form onSubmit={handleSubmit}>
      <h1>todo</h1>
      {info.success ? (
        <p>{info.message}</p>
      ) : (
        <p style={{ background: "red" }}>{info.message}</p>
      )}
      <input name="task"
        onChange={(e) => setTask(e.target.value)}
        type="text"
        value={task}
      />
      <select name="priority" onChange={(e) => setPriority(e.target.value)} value={priority}>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
      <input name="image" type="file" />
      {isUpdate ? (
        <button onClick={handleUpdate}>Update</button>
      ) : (
        //<button onClick={handleClick}>Submit</button>
        <button type="submit">Submit</button>
      )}

      <ul>
        {data.map((item) => (
          <>
            <li>
              {item.task} ====== {item.priority} ===== {item.status}
              <img width={"100"} src={`http://localhost:5000/${item.path}`} alt="" />
            </li>
            <button type="button" onClick={() => handleDelete(item._id)}>Delete</button>
            <button onClick={() => handleEdit(item)}>Edit</button>
          </>
        ))}
      </ul>
    </form>
  );
}

export default App;
