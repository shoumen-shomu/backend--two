require("node:dns").setServers(["1.1.1.1"], ["8.8.8.8"]);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors =  require ('cors');
const { createTodo, allTodos, deleteTodo, updateTodo } = require("./controllers/todoController");
const multer = require ('multer')


app.use(express.json())
app.use (cors())
app.use('/uploads', express.static('uploads'));



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: function (req, file, cb) {
   const uniqueName = ('img' + '-' +  Date.now());
   cb(null,uniqueName + file.originalname)
   
   
    
    // const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    // cb(null, file.fieldname + '-' + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

mongoose
  .connect(
    "mongodb+srv://shoumen:12345@cluster0.g4h3gtz.mongodb.net/todo?appName=Cluster0",
  )
  .then(() => {
    console.log("Database Connected");
  }).catch((error) =>{
console.log("Error");

  });


  app.post ('/create/todo',upload.single('image'),createTodo)
  app.get('/alltodos', allTodos)
  app.delete ('/delete/:id',deleteTodo)
  app.post ('/update/:id',updateTodo)

app.listen(5000, () => {
  console.log("Server Is Ready");
});
