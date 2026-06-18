const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// connect mongodb
mongoose.connect("mongodb://localhost:27017/college")
.then(() => {
    console.log("MongoDB connected");
})
.catch((err) => {
    console.log("Connection error:", err);
});

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});


const Student = mongoose.model("Student", studentSchema);


app.get("/", (req, res) => {
    res.render("student.ejs");
});
app.get("/test", async(req, res) => {
    let data=await Student.find({name:"anshika gupta"});
    console.log(data);
    res.send(data);
    console.log("hii");
});
// app.get("/test", async (req, res) => {

//     try {

//         const data = await Student.find({
//             name: "anshika gupta"
//         });

//         console.log(data);

//         res.render("student.ejs", {
//             allstudent: data
//         });

//     } catch (error) {

//         console.log(error);

//         res.send("Error");

//     }

// });



// app.get("/insertdata", (req, res) => {
//     res.render("form.ejs");
// });

// display all students
// app.get("/getdata", async (req, res) => {
//     try {
//         const allstudent = await Student.find();

//         res.render("student.ejs", {
//             allstudent
//         });

//     } catch (error) {
//         console.log(error);
//         res.send("Error fetching data");
//     }
// });
// app.get("/getdata", async (req, res) => {
//     try {
//         const allstudent = await Student.find();

//         console.log("Students found:");
//         console.log(allstudent);

//         res.render("student.ejs", { allstudent });

//     } catch (error) {
//         console.log(error);
//     }
// });

// // insert student
// app.post("/createdata", async (req, res) => {
//     try {
//         console.log(req.body);

//         await Student.create(req.body);

//         res.redirect("/getdata");

//     } catch (error) {
//         console.log(error);
//         res.send("Something went wrong");
//     }
// });

// server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});