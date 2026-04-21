const mongoose=require("mongoose")

const noteSchema=new mongoose.Schema({
course:String,
date:String,
summary:String,
rating:{type:Number,default:0}
})

module.exports=mongoose.model("Note",noteSchema)

