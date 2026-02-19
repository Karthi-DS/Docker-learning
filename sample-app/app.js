const express = require("express");

const app = express();

app.use("/",(req,res)=>{
    res.send("Hello developer...");
})

app.listen(3000,()=>{
    console.log("app is running");
})