const Todo = require("../models/todoModel.js");

const createTodo = async (req, res) => {
  const { task, priority } = req.body;


  if (!task || !priority) {
    return res.status(400).json({
      success: false,
      message: "Please fill all the required fields",
    });
  }

  const todo = new Todo({
    task: task,
    priority: priority,
    path : req.file.path
    

  });   

  await todo.save();
  res.status(201).json({
    success: true,
    message: "Todo Created",
  });
};


const allTodos = async (req, res) => {
  try{
    let findData = await Todo.find({});
  res.status(200).json({
    success: true,
    message: "Todo Collected",
    data: findData,
  });
  }
  catch(error){
    res.status(500).json({
      success : false,
      error : "Internal Server Error."
    })
  }
};

const deleteTodo = async (req, res) => {
  try{
     let { id } = req.params;
  let deleteData= await Todo.findByIdAndDelete(id);
  res.status(200).json({
    success: true,
    message: "Todo Deleted",
  });
  }
  catch(error) {
    res.status(500).json({
      success :false,
      error : "Internal Server Error.The data has not been deleted."
    })
  }
};

const updateTodo = async (req, res) => {
  try{
    let { id } = req.params;
  let updateData = await Todo.findByIdAndUpdate({ _id: id }, req.body);
  res.status(200).json({
    success: true,
    message: "Todo Updated",
  });
  }
  catch(error) {
    res.status(500).json({
      success : false,
      error : "Internal Server Error.The data has not been Updated."
    })
  }
};
module.exports = { createTodo, allTodos, deleteTodo, updateTodo };
