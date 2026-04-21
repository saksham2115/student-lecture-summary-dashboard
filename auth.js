
const API = "http://localhost:5000"

async function signup(){

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let password = document.getElementById("password").value

let res = await fetch(`${API}/signup`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
password
})

})

if(res.ok){
alert("Signup Successful")
window.location.href="login.html"
}else{
alert("Signup Failed")
}

}