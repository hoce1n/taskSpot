export function addTask(tasks, title) {
  const cleanTitle = title.trim()
  if (cleanTitle.length === 0) return

  const task = {
    id: crypto.randomUUID(),
    title: cleanTitle,
    done: false,
  };
  return tasks.push(task);
}
