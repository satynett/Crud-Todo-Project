const todos = [];
let edit_index = null;

function add_todo(value){
     todos.push(value);
}

function read_value() {
    
    const input_element = document.getElementById("given_input");
    const input_value = input_element.value;
    if(edit_index === null){
    
        if (input_value.trim() === "") {
            return;
        }
        add_todo(input_value);


        draw_todo();
        input_element.value = "";
    }

    else{

        todos[edit_index] = input_value;
        edit_index = null;
        draw_todo();
        input_element.value = "";

        const button_name = document.getElementById("main_button");
        button_name.innerHTML = "Add todo";
        
}
}

function draw_todo(){

    const output_element = document.getElementById("todo_lists");
    output_element.innerHTML = "";

    for(let i = 0; i<todos.length;i++){
        const list = document.createElement("li");
        list.textContent = todos[i];
        output_element.appendChild(list);

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.addEventListener("click",function(){
            todos.splice(i,1);
            draw_todo();
        })
        list.appendChild(del);

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.addEventListener("click",function(){

            const button_name = document.getElementById("main_button");
            button_name.innerHTML = "Save";

            const input_element = document.getElementById("given_input")                        
            input_element.value = todos[i];
            edit_index = i;
        })
        list.appendChild(edit);

    }
    
    
}