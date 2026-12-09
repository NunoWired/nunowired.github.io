(function () {
  var params = new URLSearchParams(window.location.search);
  var themeFromUrl = params.get("theme");
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch (error) {}
  var systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  // Priority: explicit ?theme= override, then the visitor's saved
  // choice, then the system theme (dark when the system is dark).
  var theme =
    themeFromUrl === "dark" || themeFromUrl === "light"
      ? themeFromUrl
      : savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : systemPrefersDark
          ? "dark"
          : "light";
  document.documentElement.setAttribute("data-theme", theme);
})();
