const themeStorageKey = "niouf-portfolio-theme";
const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const savedTheme = localStorage.getItem(themeStorageKey);
let hasManualTheme = savedTheme === "light" || savedTheme === "dark";

if (!(themeToggle instanceof HTMLButtonElement)) {
  throw new Error("Theme toggle button was not found.");
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

applyTheme(
  hasManualTheme ? savedTheme : systemTheme.matches ? "dark" : "light"
);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(themeStorageKey, nextTheme);
  hasManualTheme = true;
  applyTheme(nextTheme);
});

systemTheme.addEventListener("change", (event) => {
  if (!hasManualTheme) {
    applyTheme(event.matches ? "dark" : "light");
  }
});
