const saveButton = document.querySelector(".save-button");
const diskDialog = document.querySelector(".disk-dialog");

saveButton.addEventListener("click", () => {
  if (!diskDialog.open) diskDialog.showModal();
});

diskDialog.addEventListener("close", () => {
  saveButton.focus();
});

document.querySelectorAll(".card__actions").forEach((actions) => {
  const icon = actions.querySelector(".like-icon");
  const toggles = actions.querySelectorAll("button");
  const syncPressed = () => {
    const pressed = String(icon.classList.contains("is-liked"));
    toggles.forEach((button) => button.setAttribute("aria-pressed", pressed));
  };

  new MutationObserver(syncPressed).observe(icon, {
    attributes: true,
    attributeFilter: ["class"],
  });
});
