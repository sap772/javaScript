
const todoList = [];


function pushToArray() {
    const todoInput = document.querySelector('.todo');
    const dateInput = document.querySelector('.dueDate');

    todoList.push({
        Todo: todoInput.value,
        dueDate: dateInput.value
    });

    document.querySelector('.todo').value = '';

}

function displayTodoElements() {
    let displayString = '';

    for (let i = 0; i < todoList.length; i++) {
        const { Todo, dueDate } = todoList[i];

        const html =
            `
            <div>${Todo}</div>
            <div>${dueDate}</div> 

                <button class="delete-button"onclick="
                    todoList.splice(${i}, 1);
                    displayTodoElements();
                ">Delete</button>

        `;

        displayString += html;
    }

    document.querySelector('.displayTodo').innerHTML = displayString;
}