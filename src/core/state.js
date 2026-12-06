import { loadTasks } from "./storage.js";

export const state = {
  tasks: loadTasks(),
  editingTaskId: null
};
