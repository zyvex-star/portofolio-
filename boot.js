/* Runs in <head>, before first paint: applies saved theme and decides whether to show the splash. */
(function () {
  var root = document.documentElement;

  try {
    var theme = localStorage.getItem("zyvex-theme");
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  } catch (e) {
    /* storage blocked — fall back to default theme */
  }

  var showSplash;
  try {
    showSplash = !sessionStorage.getItem("zyvex-splash");
  } catch (e) {
    showSplash = true;
  }
  // Add ?intro to the URL to replay the splash
  if (showSplash || /[?&]intro\b/.test(location.search)) {
    root.classList.add("has-splash");
  }
})();
