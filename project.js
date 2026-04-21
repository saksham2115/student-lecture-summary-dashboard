
const API = "http://localhost:5000"

// Protect Page
let user = localStorage.getItem("user")

if(!user){
window.location.href = "login.html"
}

// Navigation Section
function showSection(section){

document.getElementById("formSection").style.display="none"
document.getElementById("attendanceSection").style.display="none"
document.getElementById("dashboardSection").style.display="none"
document.getElementById("notesSection").style.display="none"

document.getElementById(section).style.display="block"

}

// Logout
function logout(){
localStorage.removeItem("user")
window.location.href="login.html"
}

// Show Form
document.getElementById("addBtn").onclick = showForm

function showForm(){
showSection("formSection")
}

// Add Summary
async function addSummary(){

let course = document.getElementById("course").value
let date = document.getElementById("date").value
let summary = document.getElementById("summary").value

await fetch(`${API}/add`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
course,
date,
summary
})

})

loadNotes()

alert("Summary Added")

}

// Load Notes
async function loadNotes(){

let res = await fetch(`${API}/notes`)
let notes = await res.json()

displayNotes(notes)
updateDashboard(notes)

}

// Display Notes
function displayNotes(notes){

let container = document.getElementById("notesContainer")

container.innerHTML=""

notes.forEach(note=>{

let card = document.createElement("div")

card.classList.add("note-card")

if(note.rating >=4){
card.classList.add("top-rated")
}

card.innerHTML=`

<h3>${note.course}</h3>
<p>${note.date}</p>
<p>${note.summary}</p>

<div>

<span onclick="rate('${note._id}',1)">⭐</span>
<span onclick="rate('${note._id}',2)">⭐</span>
<span onclick="rate('${note._id}',3)">⭐</span>
<span onclick="rate('${note._id}',4)">⭐</span>
<span onclick="rate('${note._id}',5)">⭐</span>

</div>

<button onclick="editNote('${note._id}','${note.course}','${note.date}','${note.summary}')">Edit</button>

<button onclick="deleteNote('${note._id}')">Delete</button>

`

container.appendChild(card)

})

}

// Edit Note
function editNote(id,course,date,summary){

showSection("formSection")

document.getElementById("course").value = course
document.getElementById("date").value = date
document.getElementById("summary").value = summary

document.querySelector(".form-section button").innerText="Update"

document.querySelector(".form-section button").onclick = async function(){

let updatedCourse = document.getElementById("course").value
let updatedDate = document.getElementById("date").value
let updatedSummary = document.getElementById("summary").value

await fetch(`${API}/update/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
course:updatedCourse,
date:updatedDate,
summary:updatedSummary
})

})

loadNotes()

alert("Updated Successfully")

}

}

// Delete Note
async function deleteNote(id){

await fetch(`${API}/delete/${id}`,{
method:"DELETE"
})

loadNotes()

}

// Rate Notes
async function rate(id,value){

await fetch(`${API}/rate/${id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({rating:value})

})

loadNotes()

}

// Search Notes
async function searchNotes(){

let search = document.getElementById("search").value.toLowerCase()
let date = document.getElementById("filterDate").value

let res = await fetch(`${API}/notes`)
let notes = await res.json()

let filtered = notes.filter(note => {

let matchCourse = note.course.toLowerCase().includes(search)

let matchDate = date ? note.date === date : true

return matchCourse && matchDate

})

displayNotes(filtered)

}

// Dashboard
function updateDashboard(notes){

document.getElementById("totalNotes").innerText = notes.length

let top = notes.filter(n=>n.rating>=4)

document.getElementById("topRated").innerText = top.length

}

// Mark Attendance
async function markAttendance(){

let student = document.getElementById("student").value
let course = document.getElementById("courseAttend").value

await fetch(`${API}/attendance`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
student,
course,
date:new Date().toISOString().split("T")[0]
})

})

alert("Attendance Marked")

}

// Check Attendance
async function checkAttendance(){

let student = document.getElementById("student").value

let res = await fetch(`${API}/attendance/${student}`)

let data = await res.json()

document.getElementById("attendanceCount").innerText =
"Total Attendance: " + data.count

}

// Load Notes Automatically
loadNotes()