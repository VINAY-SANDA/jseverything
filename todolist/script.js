let inp = document.querySelectorAll("input");
let bt = document.querySelector("button");
let main = document.querySelector("#main");

bt.addEventListener("click", function(){
    if(inp[0].value.trim() === "") return; // Don't create empty tasks
    
    createTask(inp[0].value);
    
    inp.forEach(function(input){
        input.value = "";
    })
})

// Add task on Enter key
inp[0].addEventListener("keypress", function(e){
    if(e.key === "Enter" && inp[0].value.trim() !== ""){
        createTask(inp[0].value);
        inp[0].value = "";
    }
})

function createTask(taskText){
    let div = document.createElement("div");
    div.classList.add("card");
    
    let taskContent = document.createElement("div");
    taskContent.classList.add("task-content");
    
    let p = document.createElement("p");
    p.textContent = taskText;
    p.classList.add("task-text");
    
    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    
    // Create complete button
    let completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.classList.add("complete-btn");
    
    // Delete task
    deleteBtn.addEventListener("click", function(){
        div.remove();
    })
    
    // Toggle complete/incomplete
    completeBtn.addEventListener("click", function(){
        p.classList.toggle("completed");
        if(p.classList.contains("completed")){
            completeBtn.textContent = "↺";
        } else {
            completeBtn.textContent = "✓";
        }
    })
    
    taskContent.appendChild(p);
    div.appendChild(taskContent);
    div.appendChild(completeBtn);
    div.appendChild(deleteBtn);
    main.appendChild(div);
}