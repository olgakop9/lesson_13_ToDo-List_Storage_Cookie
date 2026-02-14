const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoComleted = document.querySelector('.todo-completed')

const toDoData = []

const render = function () {
        todoList.innerHTML = ''
        todoComleted.innerHTML = ''
        toDoData.forEach(function(item, index) { // Добавить index
                const li = document.createElement('li')
                li.classList.add('todo-item')

                li.innerHTML = '<span class="text-todo">' + item.text + '</span>' +
                '<div class="todo-buttons">' +
                    '<button class="todo-remove"></button>' +
                    '<button class="todo-complete"></button>' +
                '</div>'

                // Добавить обработчик для кнопки удаления
                li.querySelector('.todo-remove').addEventListener('click', function() {
                    toDoData.splice(index, 1) // Удалить элемент
                    render() // Перерисовать
                })

                if(item.completed) {
                    todoComleted.append(li)
                } else {
                    todoList.append(li)
                }
        })
}

todoControl.addEventListener('submit', function (event) {
        event.preventDefault()

        const newToDo = {
                text: headerInput.value, // Исправить на value
                completed: false
        }
        toDoData.push(newToDo)
        headerInput.value = ''

        render()
})