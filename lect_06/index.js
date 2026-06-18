const express=require("express");
const app=express();
const fs=require("fs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));



app.get('/',(req,res)=>{
    res.send("home route page")
})
app.post("/register",(req,res)=>{
    console.log(req.body);
    //write to append data in file
    fs.appendFileSync("data.json",JSON.stringify(req.body)+"/n","utf-8");
    res.send("registeration completed...");
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})