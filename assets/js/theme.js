(function () {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let savedTheme;

  try {
    savedTheme = localStorage.getItem("theme");
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
  }

  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : systemTheme.matches;
  }

  function updateGiscus() {
    const frame = document.querySelector("iframe.giscus-frame");
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage(
        { giscus: { setConfig: { theme: isDark() ? "dark" : "light" } } },
        "https://giscus.app"
      );
    }
  }

  let syncedFrame;
  window.addEventListener("message", function (event) {
    const frame = document.querySelector("iframe.giscus-frame");
    if (
      event.origin === "https://giscus.app" &&
      event.data && event.data.giscus &&
      frame && event.source === frame.contentWindow &&
      frame !== syncedFrame
    ) {
      syncedFrame = frame;
      updateGiscus();
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;

    function updateButton() {
      button.setAttribute("aria-pressed", String(isDark()));
    }

    button.addEventListener("click", function () {
      const theme = isDark() ? "light" : "dark";
      root.dataset.theme = theme;
      try {
        localStorage.setItem("theme", theme);
      } catch (error) {
        console.warn("Unable to save the theme preference.", error);
      }
      updateButton();
      updateGiscus();
    });

    systemTheme.addEventListener("change", function () {
      if (!root.dataset.theme) {
        updateButton();
        updateGiscus();
      }
    });

    updateButton();
    button.hidden = false;
  });
})();
