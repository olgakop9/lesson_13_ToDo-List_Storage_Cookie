const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoComleted = document.querySelector('.todo-completed')

const toDoData = [
{
        text: 'Сварить кофе',
        completed: false
},
{
        text: 'Помыть посуду',
        completed: true
},
]

const render = function () {
        toDoData.forEach(function(item) {
                console.log(item);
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
