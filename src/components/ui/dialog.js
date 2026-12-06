let pendingId = null;
let lastFocused = null;
let onConfirm = null;

const modal = document.getElementById("delete-modal")
const nameEl = document.getElementById("delete-modal-task-name")
const confirmBtn = document.querySelector('[data-action="confirm"]')

function openModal(taskId, taskTitle, confirmCallback) {
  pendingId = taskId;
  onConfirm = confirmCallback;
  nameEl.textContent = taskTitle;

  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  confirmBtn.focus();                        
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  pendingId = null;
  onConfirm = null;
  if (lastFocused) lastFocused.focus();
}

modal.addEventListener("click", (e) => {
    if (e.target.closest('[data-action="cancel"]')) closeModal();
})

confirmBtn.addEventListener("click", () => {
  if (pendingId !== null && onConfirm) onConfirm(pendingId);
  closeModal();
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

export { openModal, closeModal }