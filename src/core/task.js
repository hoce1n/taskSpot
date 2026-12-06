export function addTask(tasks, title) {
  const cleanTitle = title.trim()
  if (cleanTitle.length === 0) {
    return {
      ok: false,
      reason: "task title can not be empty.",
    }
  }
  const task = {
    id: crypto.randomUUID(),
    title: cleanTitle,
    done: false,
  }
  return {
    ok: true,
    data: tasks.push(task)
  }
}
