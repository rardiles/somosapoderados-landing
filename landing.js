const choices = document.querySelectorAll(".choices button");
const panels = document.querySelectorAll("#demo article");

function selectView(button) {
  for (const choice of choices) {
    choice.setAttribute("aria-pressed", String(choice === button));
  }
  for (const panel of panels) {
    panel.hidden = panel.id !== button.dataset.view;
  }
}

for (const choice of choices) {
  choice.addEventListener("click", () => selectView(choice));
}

const copy = document.querySelector("#copy");
const feedback = document.querySelector("#copy-status");
copy.addEventListener("click", async () => {
  const address = copy.textContent.trim();
  try {
    await navigator.clipboard.writeText(address);
    feedback.textContent = "Correo copiado";
  } catch {
    feedback.textContent = "Copia el correo manualmente.";
    const range = document.createRange();
    range.selectNodeContents(copy);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});
