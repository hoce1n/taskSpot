import { createIcons, Loader } from "lucide";
import { renderTaskForm } from "./components/taskForm.js";
import { renderTaskList } from "./components/taskList.js";
import { state } from "./core/state.js";
import { saveTasks } from "./core/storage.js";
import { addTask, deleteTask, toggleTask, updateTask } from "./core/task.js";
import { listTaks } from "./core/taskRepository.js";

import "./style.scss";

const app = document.getElementById("app");

function createHeader() {
  const header = document.createElement("header");
  header.className = "app-header";

  const brand = document.createElement("a");
  brand.className = "app-header__brand";
  brand.href = "#main-content";
  brand.setAttribute("aria-label", "TaskSpot home");

  const mark = document.createElement("span");
  mark.className = "app-header__mark";
  mark.setAttribute("aria-hidden", "true");
  mark.innerHTML = '<svg viewBox="0 0 24 24" fill="none"><path d="m5.5 12.5 4.1 4.1L18.8 7.4" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const name = document.createElement("span");
  name.className = "app-header__name";
  name.textContent = "taskspot";
  brand.append(mark, name);

  const status = document.createElement("span");
  status.className = "app-header__status";
  status.innerHTML = '<span class="app-header__status-dot" aria-hidden="true"></span><span>Your personal space</span>';

  header.append(brand, status);
  return header;
}

function createIntro() {
  const intro = document.createElement("section");
  intro.className = "page-intro";
  intro.setAttribute("aria-labelledby", "page-title");

  const eyebrow = document.createElement("p");
  eyebrow.className = "page-intro__eyebrow";
  eyebrow.textContent = "A little more clarity";

  const title = document.createElement("h1");
  title.className = "page-intro__title";
  title.id = "page-title";
  title.append("Make space for ");
  const accent = document.createElement("span");
  accent.className = "page-intro__title-accent";
  accent.textContent = "what matters.";
  title.append(accent);

  const description = document.createElement("p");
  description.className = "page-intro__description";
  description.textContent = "Capture the things on your mind and take them one step at a time.";

  intro.append(eyebrow, title, description);
  return intro;
}

function onSubmit(title, editingTaskId) {
  const result = editingTaskId
    ? updateTask(state.tasks, editingTaskId, title)
    : addTask(state.tasks, title);

  if (result.ok) {
    saveTasks(state.tasks);
    state.editingTaskId = null;
    render();
  }

  return result;
}

function onEdit(id) {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) return;

  state.editingTaskId = task.id;
  render();
  document.querySelector(".task-form__input")?.focus();
}

function onCancelEdit() {
  state.editingTaskId = null;
  render();
}

function onDelete(id) {
  deleteTask(state.tasks, id)
  saveTasks(state.tasks)
  render()
}

function onToggle(id) {
  toggleTask(state.tasks, id)
  saveTasks(state.tasks)
  render()
}

function loadInitialTasks() {
  state.isLoading = true
  state.error = null // clear a stale error on retry
  render()

  listTaks()
    .then((tasks) => {
      state.tasks = tasks
    })
    .catch((error) => {
      console.error(error)
      state.error = "Could not load your tasks. please try again."
    })
    .finally(() => {
      state.isLoading = false
      render()
    })
}

function createLoading() {
  const el = document.createElement('p')
  el.className = "status status--loading"
  el.setAttribute("role", "status")
  el.innerHTML = '<i data-lucide="loader" class="loader"></i>'
  createIcons({
    icons: { Loader },
    root: el
  })
  return el
}

function createError(message) {
  const el = document.createElement("div")
  el.className = "status status--error"
  el.setAttribute("role", "alert")

  const text = document.createElement('p')
  text.textContent = message

  const retry = document.createElement('button')
  retry.type = "button"
  retry.textContent = "Try again"

  retry.addEventListener("click", loadInitialTasks)

  el.append(text, retry)
  return el
}

function render() {
  const main = document.createElement("main");
  main.className = "app-main";
  main.id = "main-content";
  const workspace = document.createElement("div");
  workspace.className = "workspace";

  if (state.isLoading) {
    workspace.append(
      renderTaskForm(state, onSubmit, onCancelEdit),
      createLoading()
    )
  } else if (state.error) {
    workspace.append(
      renderTaskForm(state, onSubmit, onCancelEdit),
      createError(state.error)
    )
  } else {
    workspace.append(
      renderTaskForm(state, onSubmit, onCancelEdit),
      renderTaskList(state.tasks, onEdit, onDelete, onToggle),
    );
  }

  main.append(createIntro(), workspace);

  const footer = document.createElement("footer");
  footer.className = "app-footer";
  footer.textContent = "One task at a time. You’ve got this.";

  app.replaceChildren(createHeader(), main, footer);
}

render();
loadInitialTasks()
