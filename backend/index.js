require("node:dns").setServers(["1.1.1.1"], ["8.8.8.8"]);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const {
  createTodo,
  allTodos,
  deleteTodo,
  updateTodo,
} = require("./controllers/todoController");
const multer = require("multer");
const databaseConfig = require("./config/databaseConfig")
const upload = require ("./utilites/storage.js")


//Middleware
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));


//Database Config
databaseConfig()



//Routes
app.post("/create/todo", upload.single("image"), createTodo);
app.get("/alltodos", allTodos);
app.delete("/delete/:id", deleteTodo);
app.post("/update/:id", updateTodo);


//Server Connect
app.listen(5000, () => {
  console.log("Server Is Ready");
});
