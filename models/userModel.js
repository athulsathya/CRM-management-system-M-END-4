const mongoose=require('mongoose')

const userSchema=new mongoose.Schema({
    Firstname:{type:String},
    Lastname:{type:String},
    Email:{type:String,required:true,unique:true},
    Username:{type:String,required:true,unique:true},
    Password:{type:String,required:true},
    Usertype:{type:String,enum:['admin','seller']}
})

const User=mongoose.model('User',userSchema)

module.exports=User