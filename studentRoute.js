const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require("bcrypt")
const router = express.Router();
const validator = require("validator");;
const studentModel = require("../model/Studentmodel");
const jwt = require("jsonwebtoken")
const auth = require('../Middleware/auth');        
//signup route
router.post("/signup",async(req,res)=>{
    try{
        const{name,email,password,dept,age,role}=req.body;
        if(!validator.isEmail(email)){
            return res.json("invalid email")
        }
        if(!validator.isStrongPassword(password)){
            return res.json("Password is not strong")
        }
        const hashedpassword = await bcrypt.hash(password,10);
        const signupstudent = new studentModel({
            name,
            email,
            password:hashedpassword,
            dept,
            role,
            age
        })
        await signupstudent.save();
        res.json({message:"student registered successfully", data:signupstudent})
    }catch(error){
        res.json({message:error.message})
    }
})
//login page
router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await studentModel.findOne({email:email})
        if(user.role !== 'student'){
            return res.json("access denied")
        }

        const verifypassword = await bcrypt.compare(password,user.password)
        console.log(verifypassword)
        // const ispasswordcorrect = user.password === password
        // console.log(ispasswordcorrect)
        if(verifypassword === false){
            return res.json("Invalid credentials")
        }
        const token = jwt.sign({userId:user._id} , "BACKEND1812")
        console.log(token)

        res.cookie("token",token)

        res.json(`message: ${user.name} login successfully`)
    }catch(error){
        res.json({message:error.message})
    }
})

function checkname(req, res, next) {
    if (true) {
        next();
    } else {
        throw new Error("name not")
    }
}

// app.use('/',(req,res)=>{
//     res.send("Welcome to express js")
// })
router.get('/get', checkname, (req, res) => {
    //console.log("get method")
    //res.send("get method")
    res.send(student) //one route has only one response
})


router.get('/student', async (req, res) => {
    try {
       
        const student = await studentModel.find()
        if(!student){
            return res.json({message: "no student found"})
        }
        res.json({message: "all students", data:student});
    } catch (error) {
        console.log(error)
    }
})

// router.post('/add', async (req, res) => {

//     try {
//         const { name, email, dept, age } = req.body; //{id,name,email,dept} this is object destructuring
//         const newStudent = new studentModel({
//             name,
//             email,
//             dept,
//             age
//         })
//         await newStudent.save()
//         res.send(newStudent);
//     } catch (error) {
//         res.send(error)
//     }

// });



//get student by id
router.get("/student/:id",auth,async(req,res)=>{
    try{
        const {id}=req.params;
        const student=await studentModel.findById(id);
        res.json({message:"Student found",data:student});
    }catch(error){
        res.json({message:error.message})
    }
})

router.put("/replace/:id",auth,async(req,res)=>{
    try{
        const {id}=req.params;
        const {name,email,dept,age}=req.body;
        const updated = await studentModel.findByIdAndUpdate(id,{name,email,dept,age})
        if(!updated){
            return res.json({message: "no student found"})
        }
        res.json({message:"Updated successfully",data:updated});
    }catch(error){
        res.json({message:error.message})

    }
})

router.delete('/delete/:id', auth, async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await studentModel.findByIdAndDelete(id)
        if(!deleted){
            return res.json({message: "no student found"})
        }
        res.json({message:"Student deleted ",data:deleted.name})

    } catch (error) {

    }
});

router.put('/replace/:id', (req, res) => {
    const { id } = req.params;
    const { name } = req.body;
    const index = student.findIndex((item) => {
        return item.id == id;
    })
    student[index] = { name }
    res.send(student);
})

router.get("/studentcourse/:SID", auth, async (req, res) => {
    try {
        const { SID } = req.params;
        // populate only the course title and course id
        const student = await studentModel.findById(SID).populate('AssignedCourse', 'title id');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        const courses = student.AssignedCourse.map(c => ({ id: c._id, title: c.title }));
        res.json({ message: "Student courses", data: { studentId: student._id, name: student.name, courses } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


module.exports = router;
