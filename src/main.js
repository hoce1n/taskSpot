import { renderTaskForm } from "./components/taskForm.js";
import { renderTaskList } from "./components/taskList.js";
import { state } from "./core/state.js";
import { loadTasks, saveTasks } from "./core/storage.js";
import { addTask } from "./core/task.js";

import "./style.css";

const app = document.getElementById("app");

function render() {
  app.replaceChildren(
    renderTaskForm(onSubmit), 
    renderTaskList(state.tasks)
  );
}

function onSubmit(title) {
  addTask(state.tasks, title);
  saveTasks(state.tasks);
  render();
}

render();