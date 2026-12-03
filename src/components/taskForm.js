export function renderTaskForm(onSubmit) {
  const form = document.createElement("form");
  const input = document.createElement("input");
  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "+";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value) return;
    onSubmit(input.value.trim());
    input.value = null;
  });

  form.append(input, button);
  return form;
}
