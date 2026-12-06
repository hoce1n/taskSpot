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

export function updateTask(tasks, id, title) {
  const cleanTitle = title.trim()
  if (cleanTitle.length === 0) {
    return {
      ok: false,
      reason: "task title can not be empty.",
    }
  }

  const task = tasks.find((item) => item.id === id)
  if (!task) {
    return {
      ok: false,
      reason: "Could not find that task. Please try again.",
    }
  }

  task.title = cleanTitle
  return {
    ok: true,
    data: task,
  }
}
