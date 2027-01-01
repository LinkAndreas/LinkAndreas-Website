const STORAGE_KEY = "theme";
const DEVICE_QUERY = "(prefers-color-scheme: light)";

/**
 * Sets data-theme on <html> to "light" or "dark": the visitor's choice or else the device setting.
 * Runs in the <head>, before the page is drawn, so that it never flashes in the other mode.
 */
export const themeScript = `(function () {
  var device = matchMedia("${DEVICE_QUERY}");
  function apply() {
    var choice = null;
    try { choice = localStorage.getItem("${STORAGE_KEY}"); } catch (error) {}
    if (choice !== "light" && choice !== "dark") choice = device.matches ? "light" : "dark";
    document.documentElement.dataset.theme = choice;
  }
  apply();
  device.addEventListener("change", apply);
  addEventListener("storage", apply);
})();`;

/** Switches the mode. Only a choice that differs from the device setting is stored. */
export function switchTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  const deviceTheme = matchMedia(DEVICE_QUERY).matches ? "light" : "dark";
  root.dataset.theme = theme;

  try {
    if (theme === deviceTheme) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the choice lasts until the next page load.
  }
}
