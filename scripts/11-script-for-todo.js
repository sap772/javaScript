
const todoList = [];


function pushToArray() {
    todoList.push(document.querySelector('.todo').value);

    document.querySelector('.todo').value = '';

}

function displayTodoElements() {
    let displayString = ``;
    for (let i = 0; i < todoList.length; i++) {
        displayString = displayString + `<p>${todoList[i]}</p>`;

    }
    document.querySelector('.displayTodo').innerHTML = displayString;

}