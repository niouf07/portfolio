const copyButtons = document.querySelectorAll("[data-copy-value]");
const copyStatus = document.querySelector("#copy-status");

if (copyButtons.length === 0) {
  throw new Error("No copy buttons were found.");
}

if (!(copyStatus instanceof HTMLElement)) {
  throw new Error("Copy status message was not found.");
}

copyButtons.forEach((button) => {
  if (!(button instanceof HTMLButtonElement)) {
    throw new Error("A copy control is not a button.");
  }

  const value = button.dataset.copyValue;
  const label = button.dataset.copyLabel;

  if (!value || !label) {
    throw new Error("A copy button is missing its value or label.");
  }

  button.addEventListener("click", async () => {
    if (!navigator.clipboard) {
      copyStatus.textContent =
        "Clipboard access isn't available. Select and copy the value instead.";
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      copyStatus.textContent = `${label} copied.`;
    } catch (error) {
      console.error(`Failed to copy ${label.toLowerCase()}.`, error);
      copyStatus.textContent =
        `Couldn't copy ${label.toLowerCase()}. Please select and copy it manually.`;
    }
  });
});
