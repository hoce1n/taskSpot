export function renderTaskForm(state, onSubmit, onCancel) {
  const editingTask = state.editingTaskId
    ? state.tasks.find((task) => task.id === state.editingTaskId)
    : null;

  const section = document.createElement("section");
  section.className = "task-form";
  section.setAttribute("aria-labelledby", "task-form-heading");

  const heading = document.createElement("h2");
  heading.className = "task-form__heading";
  heading.id = "task-form-heading";
  heading.textContent = editingTask ? "Edit task" : "Add a task";

  const hint = document.createElement("p");
  hint.className = "task-form__hint";
  hint.textContent = editingTask
    ? "Make a quick change and save when you’re ready."
    : "Write it down now. You can focus on it later.";

  const form = document.createElement("form");
  form.className = "task-form__controls";

  const wrapper = document.createElement("div");
  wrapper.className = "task-form__wrapper";

  const input = document.createElement("input");
  input.className = "task-form__input";
  input.type = "text";
  input.name = "title";
  input.placeholder = "What needs your attention?";
  input.setAttribute("aria-label", "Task title");
  input.setAttribute("aria-describedby", "task-form-error");
  input.autocomplete = "off";
  input.required = true;
  input.value = editingTask?.title ?? "";

  const error = document.createElement("p");
  error.className = "task-form__error";
  error.id = "task-form-error";
  error.setAttribute("role", "alert");

  const button = document.createElement("button");
  button.className = "task-form__button";
  button.type = "submit";

  const icon = document.createElement("span");
  icon.className = "task-form__button-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = editingTask ? "✓" : "+";

  const label = document.createElement("span");
  label.textContent = editingTask ? "Save changes" : "Add task";
  button.append(icon, label);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = onSubmit(input.value, state.editingTaskId);

    if (!result?.ok) {
      error.textContent = result?.reason ?? "Could not save this task.";
      input.setAttribute("aria-invalid", "true");
      return;
    }
  });

  input.addEventListener("input", () => {
    error.textContent = "";
    input.removeAttribute("aria-invalid");
  });

  wrapper.append(input, button);

  if (editingTask) {
    const cancelButton = document.createElement("button");
    cancelButton.className = "task-form__cancel";
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";
    cancelButton.addEventListener("click", onCancel);
    wrapper.append(cancelButton);
  }

  form.append(wrapper, error);
  section.append(heading, hint, form);
  return section;
}
