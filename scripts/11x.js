const todoList = JSON.parse(localStorage.getItem("todoList")) || [
  { name: "make dinner", dueDate: "2022-12-22" },
  { name: "wash dishes", dueDate: "2026-12-29" },
];

renderTodoList();

function renderTodoList() {
  let todoListHtml = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const { name, dueDate } = todoObject;
    const html = `
    <div>${name}</div>
    <div>${dueDate}</div>
    <button onclick="
      todoList.splice(${i}, 1)
      renderTodoList()
    " class="delete-todo-button">Delete
    </button>
    `;
    todoListHtml += html;
  }

  document.querySelector(".js-list").innerHTML = todoListHtml;
}

function addTodo() {
  const dateInputElement = document.querySelector(".js-due-date-input");
  const inputElement = document.querySelector(".js-name-input");
  const name = inputElement.value;

  const dueDate = dateInputElement.value;

  todoList.push({ name, dueDate });

  localStorage.setItem("todoList", JSON.stringify(todoList));

  inputElement.value = "";

  renderTodoList();
}
