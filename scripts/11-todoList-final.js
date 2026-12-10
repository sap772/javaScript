
const todoList = JSON.parse(localStorage.getItem('TodoList')) || [];

displayTodoElements();


function pushToArray() {
    const todoInput = document.querySelector('.todo');
    const dateInput = document.querySelector('.dueDate');

    todoList.push({
        Todo: todoInput.value,
        dueDate: dateInput.value
    });

    document.querySelector('.todo').value = '';

    localStorage.setItem('TodoList', JSON.stringify(todoList));

}

function displayTodoElements() {
    let displayString = '';

    for (let i = 0; i < todoList.length; i++) {
        const { Todo, dueDate } = todoList[i]; //destructoring , the curly braces represent the object to be destructored
        // its shorthand for const Todo = todoList[i].Todo;
        //const dueDate = todoList[i].dueDate;

        const html =
            `
            <div>${Todo}</div>
            <div>${dueDate}</div> 

                <button class="delete-button" onclick="  todoList.splice(${i}, 1); localStorage.setItem('TodoList',JSON.stringify(todoList)); displayTodoElements();"
                >Delete</button>

        `;

        displayString += html;
    }

    document.querySelector('.displayTodo').innerHTML = displayString;
}