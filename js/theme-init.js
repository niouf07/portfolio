(() => {
  const savedTheme = localStorage.getItem("niouf-portfolio-theme");
  const isDark = savedTheme === "dark" || (savedTheme !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
})();
