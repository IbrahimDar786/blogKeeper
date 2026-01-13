const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db")
const app = express();
const getRoutes = require('./routes/allRoutes')
const cookie = require("cookie-parser");

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use(cookie());

// database called
connectDB();


app.use('/api', getRoutes);
app.listen(process.env.PORT || 3000, ()=>{
    console.log("app is running at ", process.env.PORT || 3000);
})