const mongoose = require("mongoose")
require("dotenv").config();
const DB_URL = process.env.DB_URL;

const connectDB = async()=>{
const connect = await mongoose.connect(DB_URL);

if(!connect){
    console.log("database not connected");
    
}else{
        console.log("Datbase connected successfully");
    }

} 


module.exports = connectDB;