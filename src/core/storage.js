const STORAGE_KEY = "taskItems";

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function loadTasks() {
  if (typeof localStorage === 'undefined') return []

  const item = localStorage.getItem(STORAGE_KEY);
  if (!item) return [];
  
  try {
    const parsed = JSON.parse(item);
    if (!Array.isArray(parsed)) return [];
    return parsed
  } catch (e) {
    console.warn("failed to parse localStorage", e);
    return []
  }
}
