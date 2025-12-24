const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const courseModel = require("../model/Coursemodel");
const auth = require("../Middleware/auth")


router.get('/get', auth,async(req, res) => {
    try{
        const course=await courseModel.find()
        res.send(course)
    }catch(error){
        console.log(error)
    }
})


//get student by id
router.get("/course/:id",auth,async(req,res)=>{
    try{
        const {id}=req.params;
        const course=await courseModel.findById(id);
        res.json({message:"Course found",data:course});
    }catch(error){
        res.json({message:error.message})
    }
})


router.put("/replace/:ids",auth,async(req,res)=>{
    try{
        const {ids}=req.params;
        const {id,title,price}=req.body;
        updated = await courseModel.findByIdAndUpdate(ids,{id,title,price})
  if(!updated){
            return res.json({message: "no course found"})
        }
        res.json({message:"Updated successfully",data:updated});
    }catch(error){
        res.json({message:error.message})

    }
})


router.post('/add',auth, async (req, res) => {

    try {
        const {id,title,price} = req.body; 
        const newCourse = new courseModel({
            id,
            title,
            price
        })
        await newCourse.save()
        res.send(newCourse);
    } catch (error) {
        res.send(error)
    }

});

router.delete('/delete/:id', auth,async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await courseModel.findByIdAndDelete(id)
        res.json({message:"Course deleted ",data:deleted.title})

    } catch (error) {

    }
});
module.exports = router;
