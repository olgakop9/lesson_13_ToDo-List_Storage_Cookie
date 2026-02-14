const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoComleted = document.querySelector('.todo-completed')

// Загружаем данные из localStorage
let toDoData = JSON.parse(localStorage.getItem('toDoData'))

// Если в localStorage ничего нет, создаем с тестовыми данными
if (!toDoData) {
    toDoData = [
        {
            text: 'Сварить кофе',
            completed: false
        },
        {
            text: 'Помыть посуду',
            completed: true
        }
    ]
    // Сразу сохраняем тестовые данные в localStorage
    localStorage.setItem('toDoData', JSON.stringify(toDoData))
}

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
        localStorage.setItem('toDoData', JSON.stringify(toDoData))
        headerInput.value = ''

        render()
})

render()