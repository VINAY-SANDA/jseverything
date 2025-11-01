let form = document.querySelector("form");
let email= document.querySelector("#email")

form.addEventListener("submit", function(dets){
dets.preventDefault();
const usernameregex= /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let emailans = emailRegex.test(email.value);
let userans = usernameregex.test(usernameregex.value);

if(!emailans){
document.querySelector("h3").textContent="email.error";   
}
});