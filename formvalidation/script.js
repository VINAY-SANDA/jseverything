let form = document.querySelector("form");
let nme = document.querySelector("#name");


form.addEventListener("submit", function(dets){
     dets.preventDefault();
if(nme.value.length<=2){
     document.querySelector("#hide").style.display="initial";
}else{
     document.querySelector("#hide").style.display="none";
}
});