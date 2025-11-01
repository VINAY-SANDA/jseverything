let abc = document.querySelector("#abcd");

window.addEventListener("mousemove", function(e) {
       
        abc.style.top = e.clientY + "px";
        abc.style.left = e.clientX + "px";
     });

