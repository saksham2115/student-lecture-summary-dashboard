
const mongoose=require("mongoose")

const attendanceSchema=new mongoose.Schema({
student:String,
course:String,
date:String
})

module.exports=mongoose.model("Attendance",attendanceSchema)