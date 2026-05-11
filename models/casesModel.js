const mongoose=require("mongoose")


const caseSchema= new mongoose.Schema({
  caseTitle  : { type: String, required: true },
  customerId : {type:mongoose.Schema.Types.ObjectId,ref:"Customer"},
  assignedTo : {type:mongoose.Schema.Types.ObjectId,ref:"User"},
  priority   : {type:String,enum:["low","medium","high"],default:"medium"},
  status     : {type:String,enum:["open","progressing","closed"],default:"open"},
  createdAt  : {type:Date,default:Date.now }
    

})
module.exports=mongoose.model("Case",caseSchema)