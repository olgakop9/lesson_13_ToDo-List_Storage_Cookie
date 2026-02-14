const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoComleted = document.querySelector('.todo-completed')

// Загружаем данные из localStorage или создаем пустой массив
const toDoData = JSON.parse(localStorage.getItem('toDoData')) || []

const render = function () {
        todoList.innerHTML = ''
        todoComleted.innerHTML = ''
        toDoData.forEach(function(item, index) {
                const li = document.createElement('li')
                li.classList.add('todo-item')

                li.innerHTML = '<span class="text-todo">' + item.text + '</span>' +
                '<div class="todo-buttons">' +
                    '<button class="todo-remove"></button>' +
                    '<button class="todo-complete"></button>' +
                '</div>'

                li.querySelector('.todo-remove').addEventListener('click', function() {
                    toDoData.splice(index, 1)
                    // Сохраняем в localStorage после удаления
                    localStorage.setItem('toDoData', JSON.stringify(toDoData))
                    render()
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
                text: headerInput.value,
                completed: false
        }
        toDoData.push(newToDo)
        // Сохраняем в localStorage после добавления
        localStorage.setItem('toDoData', JSON.stringify(toDoData))
        headerInput.value = ''

        render()
})

// Загружаем при старте
render()