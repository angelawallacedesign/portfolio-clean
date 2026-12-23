const STORAGE_KEY = "awd-theme";
const THEMES = ["default", "dark", "night"];
let initialized = false;

function normalizeTheme(theme) {
  return THEMES.includes(theme) ? theme : "default";
}

function applyTheme(theme) {
  const nextTheme = normalizeTheme(theme);
  if (nextTheme === "default") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.dataset.theme = nextTheme;

  document.querySelectorAll("[data-theme-option]").forEach(control => {
    const isActive = control.dataset.themeOption === nextTheme;
    control.classList.toggle("is-active", isActive);
    control.setAttribute("aria-pressed", String(isActive));
  });
  document.querySelectorAll("[data-theme-toggle]").forEach(control => {
    control.setAttribute("aria-pressed", String(nextTheme !== "default"));
  });
  try { localStorage.setItem(STORAGE_KEY, nextTheme); } catch {}
}

export function initThemeControls() {
  if (initialized) return;
  initialized = true;
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch {}
  const hasToggle = Boolean(document.querySelector("[data-theme-toggle]"));
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  // Older Dark selections map to Night on pages using the new two-state toggle.
  applyTheme(hasToggle ? (saved ? (saved === "default" ? "default" : "night") : (systemDark.matches ? "night" : "default")) : normalizeTheme(saved));
  let userSelected = Boolean(saved);
  systemDark.addEventListener("change", event => {
    if (hasToggle && !userSelected) applyTheme(event.matches ? "night" : "default");
  });
  document.addEventListener("click", event => {
    const control = event.target.closest("[data-theme-toggle], [data-theme-option]");
    if (!control) return;
    event.preventDefault();
    userSelected = true;
    if (control.hasAttribute("data-theme-toggle")) {
      applyTheme(document.documentElement.dataset.theme === "night" ? "default" : "night");
    } else applyTheme(control.dataset.themeOption);
  });
}
