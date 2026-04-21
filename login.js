
const API = "http://localhost:5000"

async function login(){

let email = document.getElementById("email").value
let password = document.getElementById("password").value

let res = await fetch(`${API}/login`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

})

let data = await res.json()

if(res.ok){

localStorage.setItem("user",JSON.stringify(data.user))

window.location.href="index.html"

}else{

document.getElementById("error").innerText="Invalid Login ❌"

}

}