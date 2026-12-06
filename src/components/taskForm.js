export function renderTaskForm(state, onSubmit) {
  const section = document.createElement("section");
  section.className = "task-form";
  section.setAttribute("aria-labelledby", "task-form-heading");

  const heading = document.createElement("h2");
  heading.className = "task-form__heading";
  heading.id = "task-form-heading";
  heading.textContent = "Add a task";

  const hint = document.createElement("p");
  hint.className = "task-form__hint";
  hint.textContent = "Write it down now. You can focus on it later.";

  const form = document.createElement("form");
  form.className = "task-form__controls";

  const wrapper = document.createElement("div")
  wrapper.className = "task-form__wrapper"

  const input = document.createElement("input");
  input.className = "task-form__input";
  input.type = "text";
  input.name = "title";
  input.placeholder = "What needs your attention?";
  input.setAttribute("aria-label", "Task title");
  input.autocomplete = "off";
  input.required = true;

  const error = document.createElement("p")
  error.className = "task-form__error"

  const button = document.createElement("button");
  button.className = "task-form__button";
  button.type = "submit";

  const icon = document.createElement("span");
  icon.className = "task-form__button-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "+";

  const label = document.createElement("span");
  label.textContent = "Add task";
  button.append(icon, label);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value) return;
    const result = onSubmit(input.value.trim());
    if (!result.ok) {
      error.textContent = result.reason
    }
    input.value = "";
    input.focus();
  });
  wrapper.append(input, button)
  form.append(wrapper, error);
  section.append(heading, hint, form);
  return section;
}
