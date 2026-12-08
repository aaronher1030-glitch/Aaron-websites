(function () {
  try {
    var stored = localStorage.getItem("shs:theme");
    var theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    document.documentElement.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#141412" : "#f7f5ef");
    }
  } catch (error) {
    document.documentElement.dataset.theme = "light";
  }
})();
