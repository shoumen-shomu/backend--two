require("node:dns").setServers(["1.1.1.1"], ["8.8.8.8"]);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors =  require ('cors');
const { createTodo, allTodos, deleteTodo, updateTodo } = require("./controllers/todoController");


app.use(express.json())
app.use (cors())
mongoose
  .connect(
    "mongodb+srv://shoumen:12345@cluster0.g4h3gtz.mongodb.net/todo?appName=Cluster0",
  )
  .then(() => {
    console.log("Database Connected");
  });


  app.post ('/create/todo',createTodo)
  app.get('/alltodos', allTodos)
  app.delete ('/delete/:id',deleteTodo)
  app.post ('/update/:id',updateTodo)

app.listen(5000, () => {
  console.log("Server Is Ready");
});
