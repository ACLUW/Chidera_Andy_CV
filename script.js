/*
Simple Enhancement Script
Signature: ACL
*/

console.log("Professional CV Website Loaded - ACL");

// smooth scroll enhancement (future expansion ready)
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
anchor.addEventListener("click",function(e){
e.preventDefault();
document.querySelector(this.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
});
});