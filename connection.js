 const mongoose = require('mongoose')
  console.log("hello")
 async function connectToMongoDb(url){
    console.log("connection")
             return mongoose.connect(url);
 }

 module.exports = connectToMongoDb;
 