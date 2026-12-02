// Input for Word Surgeon: physical keyboard (A–Z, Esc, Enter) wired to game actions.
// Mouse input lives on the buttons themselves (ui.js keyboard, index.html buttons).

export function attachKeyboard(handlers) {
  window.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === "Escape") { handlers.onEscape?.(); return; }
    if (key === "Enter") { handlers.onEnter?.(); return; }
    if (/^[a-zA-Z]$/.test(key)) {
      handlers.onLetter?.(key.toUpperCase());
    }
  });
}
