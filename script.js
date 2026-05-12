const newTaskBtn = document.getElementById("newTaskBtn");

newTaskBtn.addEventListener("click", () => {
  const taskName = prompt("Enter new task:");

  if (taskName) {
    const todoBox = document.querySelector(".todo-box");

    const task = document.createElement("div");
    task.classList.add("task");

    task.innerHTML = `
      <input type="radio" name="task">
      <span>${taskName}</span>
    `;

    todoBox.insertBefore(task, document.querySelector(".add-task"));
  }
});
