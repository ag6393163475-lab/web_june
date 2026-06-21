const express=require("express");
const mongoose = require("mongoose");
const app=express();

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));


mongoose.connect("mongodb://localhost:27017/college")
.then(()=>{
    console.log("mongoDB local wala connected..");
    
})
.catch(()=>{
    console.log("error a gya bhai thik connect kar le");
    
})


//schema of students
const studentSchema=new mongoose.Schema({
    // name:"String",
    // age:Number,
    // course:"String"
    name:{
        type:"String",
        minlength:3,
        required:true
    },
    age:{
        type:"Number",
        min:18,
        required:false
    },
    email:{
        type:String,
        required:true,
        unique:true
    }
})


//model 
const Student=mongoose.model("Student",studentSchema);

app.get("/",(req,res)=>{
    res.render("home.ejs")
})

app.get("/edit/:userid",async(req,res)=>{
    console.log(req.params.userid);
    let data=await Student.findById(req.params.userid);
    console.log(data);
    res.render("edit.ejs",{data});
    // res.redirect("/getdata");

})
app.post("/update/:userid",async(req,res)=>{
    console.log(req.params.userid);
    let data=await Student.findByIdAndUpdate(req.params.userid,req.body,{new:true});
    console.log(data);
    // res.render("edit.ejs",{data});
    res.redirect("/getdata");

})

app.get("/getdata",async (req,res)=>{
//async task. await ...
        let allstudent= await Student.find();  //async task
        console.log(allstudent);

        allstudent = allstudent.filter((x)=>{
            return x.age>30
        })
        
    let obj={
        "name":"parth",
        age:20
    };


    // res.send("home page");
    // res.send(obj);
    // res.send(allstudent)
    res.render("students.ejs",{allstudent})
})


app.get("/insertdata",(req,res)=>{
    res.render("form.ejs");
})


app.post("/createdata",async (req,res)=>{
   try {
    

     console.log(req.body);
          
        let data=   await Student.create(req.body);  //db cretation
        console.log(data);
        
    res.redirect("/getdata");
   } catch (error) {
      res.status(500).send("something went wrong..")
   }
})


app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})