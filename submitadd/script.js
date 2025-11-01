let a =document.querySelectorAll("input");
let form =document.querySelector("form");
let main =document.querySelector("#main");
form.addEventListener("submit",function(d){
    d.preventDefault();
   let happy = document.createElement("div");
   happy.classList.add("happy");
   let h1 =document.createElement("h1");
   h1.textContent=a[0].value;
   let h2 = document.createElement("h2");
   h2.textContent=a[1].value;
   let p = document.createElement("p");
   p.textContent=a[2].value;
   happy.appendChild(h1);
   happy.appendChild(h2);
   happy.appendChild(p);
   main.appendChild(happy);
   
   a.forEach(function(inp){
    if(inp.type !== "submit" ){
      inp.value="";
    }
   })
})