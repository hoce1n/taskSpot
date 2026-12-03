export function renderTaskList(tasks) {
  const ul = document.createElement("ul");

  if (tasks.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "no task to see";
    return empty;
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.textContent = task.title;
    ul.appendChild(li);
  });

  return ul;
}
