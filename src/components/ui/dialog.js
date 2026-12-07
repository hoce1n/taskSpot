let pendingId = null;
let lastFocused = null;
let onConfirm = null;

const deleteDialog = document.getElementById("delete-dialog")
console.log(deleteDialog);

const nameEl = document.getElementById("delete-dialog-task-name")
const confirmBtn = document.querySelector('[data-action="confirm"]')

function openDialog(taskId, taskTitle, confirmCallback) {
  pendingId = taskId;
  onConfirm = confirmCallback;
  nameEl.textContent = taskTitle;

  lastFocused = document.activeElement;
  deleteDialog.hidden = false;
  document.body.classList.add("dialog-open");
  confirmBtn.focus();                        
}

function closeDialog() {
  deleteDialog.hidden = true;
  document.body.classList.remove("dialog-open");
  pendingId = null;
  onConfirm = null;
  if (lastFocused) lastFocused.focus();
}

deleteDialog.addEventListener("click", (e) => {
    if (e.target.closest('[data-action="cancel"]')) closeDialog();
})

confirmBtn.addEventListener("click", () => {
  if (pendingId !== null && onConfirm) onConfirm(pendingId);
  closeDialog();
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !deleteDialog.hidden) closeDialog();
});

export { openDialog, closeDialog }