(function () {
  const storageKey = "theme";

  function storedTheme() {
    try {
      const value = localStorage.getItem(storageKey);
      return value === "dark" || value === "light" ? value : null;
    } catch {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  const theme = storedTheme() || systemTheme();
  document.documentElement.setAttribute("data-theme", theme);
})();
