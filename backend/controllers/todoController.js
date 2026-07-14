const Todo = require("../models/todoModel.js");

const createTodo = (req, res) => {
  const { task, priority, status } = req.body;


  if (!task || !priority) {
    return res.send({
      success: false,
      message: "Please fill the all required filds",
    });
  }

  const todo = new Todo({
    task: task,
    priority: priority,
    path : req.file.path

  });

  todo.save();
  res.send({
    success: true,
    message: "Todo Created",
  });
};
const allTodos = async (req, res) => {
  let data = await Todo.find({});
  res.send({
    success: true,
    message: "Todo Created",
    data: data,
  });
};

const deleteTodo = async (req, res) => {
  let { id } = req.params;
  await Todo.findByIdAndDelete(id);
  res.send({
    success: true,
    message: "Todo Deleted",
  });
};

const updateTodo = async (req, res) => {
  let { id } = req.params;
  let data = await Todo.findByIdAndUpdate({ _id: id }, req.body);
  res.send({
    success: true,
    message: "Todo Updated",
  });
};
module.exports = { createTodo, allTodos, deleteTodo, updateTodo };
