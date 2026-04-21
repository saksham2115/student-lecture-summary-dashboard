
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const Note = require("./models/Note")
const User = require("./models/User")
const Attendance = require("./models/Attendance")

const app = express()

app.use(express.json())
app.use(cors())

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/lecture")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))

// ==============================
// Add Note
// ==============================

app.post("/add", async (req, res) => {

const note = new Note(req.body)
await note.save()

res.json(note)

})

// ==============================
// Get All Notes
// ==============================

app.get("/notes", async (req, res) => {

const notes = await Note.find()
res.json(notes)

})

// ==============================
// Update Note
// ==============================

app.put("/update/:id", async (req, res) => {

const note = await Note.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
)

res.json(note)

})

// ==============================
// Delete Note
// ==============================

app.delete("/delete/:id", async (req, res) => {

await Note.findByIdAndDelete(req.params.id)

res.json("Deleted")

})

// ==============================
// Rate Note
// ==============================

app.put("/rate/:id", async (req, res) => {

const note = await Note.findByIdAndUpdate(
req.params.id,
{ rating: req.body.rating },
{ new: true }
)

res.json(note)

})

// ==============================
// Signup
// ==============================

app.post("/signup", async (req, res) => {

const user = new User(req.body)

await user.save()

res.json({
message: "Signup Success",
user
})

})

// ==============================
// Login
// ==============================

app.post("/login", async (req, res) => {

const { email, password } = req.body

const user = await User.findOne({ email, password })

if (user) {

res.json({
message: "Login Success",
user
})

} else {

res.status(400).json({
message: "Invalid Credentials"
})

}

})

// ==============================
// Mark Attendance
// ==============================

app.post("/attendance", async (req, res) => {

const attendance = new Attendance(req.body)

await attendance.save()

res.json(attendance)

})

// ==============================
// Get Attendance Count
// ==============================

app.get("/attendance/:student", async (req, res) => {

const count = await Attendance.countDocuments({
student: req.params.student
})

res.json({ count })

})

// ==============================
// Server Start
// ==============================

app.listen(5000, () => {
console.log("Server running on port 5000")
})