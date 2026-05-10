const bcrypt=require('bcrypt')
const User=require('../models/userModel')
const jwt=require('jsonwebtoken')
require('dotenv').config()

// User Registration
exports.regUser=async(req,res)=>{
try{
const {Firstname,Lastname,Email,Username,Password,Usertype}=req.body
const hashedPassword=await bcrypt.hash(Password,10)

const newUser=new User({
    Firstname,Lastname,Email,Username,Password:hashedPassword,Usertype
})
await newUser.save()
res.status(200).json({message:'User Registered SuccesFully',data:newUser})
}
catch(err){
    res.status(400).json({message:err.message})
}
}

// Login User
exports.loginUser=async(req,res)=>{
    try{
       const {Email,Password}=req.body
       const user=await User.findOne({Email})
       if(!user){
   return res.status(404).json({message:'User not found'})
       }
       const isMatch=await bcrypt.compare(Password,user.Password)
                                //  users password    hashed pasword from server
            if(!isMatch){
                return res.status(400).json({message:'Invalid password'})
            }        
            const token=jwt.sign({
                id:user._id,usertype:user.Usertype
            },process.env.secretKey)     
            res.cookie('token',token)

            return res.status(200).json({message:'Login success',token})       
    }
    catch(err){
res.status(500).json({message:err.message})
    }
}