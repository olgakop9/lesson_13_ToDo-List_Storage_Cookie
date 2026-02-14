const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoComleted = document.querySelector('.todo-completed')

const toDoData = []


const render = function () {
        todoList.innerHTML = ''
        todoComleted.innerHTML = ''
        toDoData.forEach(function(item) {
                const li = document.createElement('li')
                li.classList.add('todo-item')

                li.innerHTML = '<span class="text-todo">' + item.text + '</span>'
				'<div class="todo-buttons">' +
					'<button class="todo-remove"></button>' +
					'<button class="todo-complete"></button>' +
				'</div>'

                                if(item.completed) {
                                todoComleted.append(li)
                                } else {
                                todoList.append(li)
                                }
                        li.querySelector('.todo-completed').addEventListener('click', function() {
                                item.completed = !item.completed
                        })
        })
}
todoControl.addEventListener('submit', function (event) {
        event.preventDefault()

        const newToDo = {
                text: headerInput.ariaValueMax,
                completed: false
        }
        toDoData.push(newToDo)
        headerInput.value = ''

        render()
})
