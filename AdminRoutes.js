const express = require('express');
const router = express.Router();
const bcrypt = require("bcrypt")
const mongoose = require('mongoose');
const studentModel = require("../model/Studentmodel");
const courseModel = require("../model/Coursemodel");



router.post("/adminLogin",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await studentModel.findOne({email:email})
        if(user.role !== 'admin'){
            return res.json("access denied")
        }

        const verifypassword = await bcrypt.compare(password,user.password)
        console.log(verifypassword)
        // const ispasswordcorrect = user.password === password
        // console.log(ispasswordcorrect)
        if(verifypassword === false){
            return res.json("Invalid credentials")
        }
        res.json(`message: ${user.name} login successfully`)
    }catch(error){
        res.json({message:error.message})
    }
})
router.patch("/assigncourse/:SID", async (req, res) => {
    try {
        const { SID } = req.params;
        console.log(SID)
        const { courseId } = req.body;
        const student = await studentModel.findById(SID);
        console.log(courseId)
        if (!student) {
            return res.json("No students found")
        }
        if (!courseId) {
            return res.status(400).json({ message: "courseId required" })
        }
        if (!mongoose.Types.ObjectId.isValid(courseId)) {
            return res.status(400).json({ message: "Invalid courseId" })
        }
        // ensure course exists
        const course = await courseModel.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" })
        }
        // add course to AssignedCourse array if not already present, and return updated doc
        const assign = await studentModel.findByIdAndUpdate(
            SID,
            { $addToSet: { AssignedCourse: courseId } },
            { new: true }
        )
        // populate assigned course titles for response
        const updated = await studentModel.findById(SID).populate('AssignedCourse', 'title id');
        const courses = (updated.AssignedCourse || []).map(c => ({ id: c._id, title: c.title }));
        res.json({ message: "Course assigned", data: { studentId: updated._id, name: updated.name, courses } })
    } catch (error) {
        res.json({message:error.message})

    }
})
module.exports = router;

