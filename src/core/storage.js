const STORAGE_KEY = "taskItems";

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadTasks() {
  const item = localStorage.getItem(STORAGE_KEY);
  if (!item) return [];
  try {
    const parsed = JSON.parse(item);
    if (!Array.isArray(parsed)) return [];
    return parsed
  } catch (e) {
    console.warn("faild to parse localStorage", e);
  }
}
