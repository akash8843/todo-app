let btn = document.querySelector("button");

let ul = document.querySelector("ul");

let inp = document.querySelector("input");


// Add Task
btn.addEventListener("click", function(){

    // Empty task check
    if(inp.value.trim() === ""){
        return;
    }

    let item = document.createElement("li");

    item.innerText = inp.value;

    ul.appendChild(item);


    // Delete Button
    let delBtn = document.createElement("button");

    delBtn.innerText = "delete";

    delBtn.classList.add("del");

    item.appendChild(delBtn);


    // Clear Input
    inp.value = "";

});


// Delete Task
ul.addEventListener("click", function(event){

    if(event.target.nodeName == "BUTTON"){

        let listItem = event.target.parentElement;

        listItem.remove();

        console.log("deleted");
    }

});


// Add Task using Enter
inp.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        btn.click();

    }

});