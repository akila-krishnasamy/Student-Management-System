const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const studentModel = require('../model/Studentmodel');

//auth routes
const auth = async (req,res,next)=>{
    try{
         const {token} = req.cookies;
        console.log(token);
        if(!token){
            return res.json("no token found")
        }

        const decoded = await jwt.verify(token,"BACKEND1812")
        console.log(decoded)

        if(!decoded){
            return res.json("No students found")
        }

        const {userId}= decoded;
        const userdata = await studentModel.findById(userId)
        console.log(userdata)
        if(!userdata){
            return res.json("No user found")
        }  next();
    }catch(error){
        res.json({message:error.message})
    }
  
}
module.exports = auth;
