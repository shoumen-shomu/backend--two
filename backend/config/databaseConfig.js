const mongoose = require("mongoose");

const databaseConfig =()=>{
    
    return mongoose.connect('mongodb+srv://shoumen:12345@cluster0.g4h3gtz.mongodb.net/todo?appName=Cluster0')
  .then(() => {
    console.log("Database Connected");
  })
  .catch((error) => {
    console.log("Error");
  });
}

module.exports = databaseConfig