const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");
  const themeText = themeToggle.querySelector(".theme-text");
  const themeIcon = themeToggle.querySelector(".theme-icon");

  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark", isDark);
    themeToggle.setAttribute("aria-label", isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap");
    if (themeText) themeText.textContent = isDark ? "Tema Terang" : "Tema Gelap";
    if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
  };

  applyTheme(savedTheme === "dark");

  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}
