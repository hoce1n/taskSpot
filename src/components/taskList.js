import {
  createIcons,
  Edit,
  Ellipsis,
  Trash,
} from "lucide";
import { openDialog } from "./ui/dialog.js";

export function renderTaskList(tasks, onEdit, onDelete, onToggle) {
  const section = document.createElement("section");
  section.className = "task-list";
  section.setAttribute("aria-labelledby", "task-list-heading");

  const header = document.createElement("div");
  header.className = "task-list__header";

  const heading = document.createElement("h2");
  heading.className = "task-list__heading";
  heading.id = "task-list-heading";
  heading.textContent = "Your tasks";

  const count = document.createElement("span");
  count.className = "task-list__count";
  count.setAttribute("aria-label", `${tasks.filter(task => !task.done).length} ${tasks.length === 1 ? "task" : "tasks"}`);
  count.textContent = String(tasks.filter(task => !task.done).length);
  header.append(heading, count);
  section.append(header);

  if (tasks.length === 0) {
    const empty = document.createElement("div");
    empty.className = "task-list__empty";
    empty.setAttribute("role", "status");

    const icon = document.createElement("span");
    icon.className = "task-list__empty-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "✦";

    const title = document.createElement("p");
    title.className = "task-list__empty-title";
    title.textContent = "Nothing on your list yet";

    const description = document.createElement("p");
    description.className = "task-list__empty-description";
    description.textContent = "Add a task above and make a little progress.";

    empty.append(icon, title, description);
    section.append(empty);
    return section;
  }

  const list = document.createElement("ul");
  list.className = "task-list__items";
  list.setAttribute("aria-label", "Task list");

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-list__item";
    if (task.done) item.classList.add("task-list__item--completed")
    item.dataset.id = task.id;

    const marker = document.createElement("input");
    marker.type = "checkbox"
    if (task.done) marker.checked = true
    marker.className = "task-list__marker";

    const title = document.createElement("span");
    title.className = "task-list__title";
    if (task.done) item.classList.add("task-list__title--completed")
    title.textContent = task.title;

    const wrapper = document.createElement("div");
    wrapper.className = "task-list__wrapper";
    wrapper.append(marker, title);

    const actions = document.createElement("div");
    actions.className = "task-list__actions";

    const updateButton = document.createElement("button");
    updateButton.className = "task-list__update";
    updateButton.type = "button";
    updateButton.dataset.action = "edit";
    updateButton.setAttribute("aria-label", `Edit ${task.title}`);
    updateButton.innerHTML = '<i data-lucide="edit" width="16" height="16" aria-hidden="true"></i>';

    const deleteButton = document.createElement("button")
    deleteButton.className = "task-list__delete"
    deleteButton.type = "button"
    deleteButton.dataset.action = "delete"
    deleteButton.setAttribute('aria-label', `Delete ${task.title}`)
    deleteButton.innerHTML = '<i data-lucide="trash" width="16" height="16" aria-hidden="true"></i>'

    const ellipsisButton = document.createElement("button")
    ellipsisButton.classList = "task-list__ellipsis"
    ellipsisButton.type = "button"
    ellipsisButton.dataset.action = "ellipsis"
    ellipsisButton.innerHTML = '<i data-lucide="ellipsis" width="16" height="16"></i>'

    actions.append(updateButton, deleteButton, ellipsisButton);
    item.append(wrapper, actions);
    list.appendChild(item);
  });

  list.addEventListener("click", (event) => {
    const editButton = event.target.closest('button[data-action="edit"]');
    const deleteButton = event.target.closest('button[data-action="delete"]')
    const checkbox = event.target.closest('input[type=checkbox]')
    
    if (editButton || list.contains(editButton)) {
      const item = editButton.closest(".task-list__item");
      if (item) onEdit(item.dataset.id);
    };

    if (deleteButton || list.contains(deleteButton)) {
      const item = deleteButton.closest(".task-list__item");
      if (item) {
        const title = item.querySelector(".task-list__title").textContent;
        openDialog(item.dataset.id, title, onDelete);
      }
    }

    if (checkbox || list.contains(checkbox)) {
      const item = checkbox.closest(".task-list__item")
      if (item) onToggle(item.dataset.id)
    }
  });


  section.append(list);

  createIcons({
    icons: { Edit, Trash, Ellipsis },
    root: section,
  });

  return section;
}
