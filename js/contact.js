const copyEmailButton = document.querySelector("#copy-email");
const copyStatus = document.querySelector("#copy-status");

if (!(copyEmailButton instanceof HTMLButtonElement)) {
  throw new Error("Copy email button was not found.");
}

if (!(copyStatus instanceof HTMLElement)) {
  throw new Error("Copy email status message was not found.");
}

copyEmailButton.addEventListener("click", async () => {
  if (!navigator.clipboard) {
    copyStatus.textContent =
      "Clipboard access isn't available. Select and copy the email address.";
    return;
  }

  try {
    await navigator.clipboard.writeText(copyEmailButton.textContent.trim());
    copyStatus.textContent = "Email address copied.";
  } catch (error) {
    console.error("Failed to copy the email address.", error);
    copyStatus.textContent =
      "Couldn't copy the address. Please select and copy it manually.";
  }
});
