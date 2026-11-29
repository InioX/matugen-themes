// Keep Fresh's theme in sync with the matugen-generated theme file.
// Uses editor.delay() instead of setInterval() for Fresh 0.4.x compatibility.
// Polling avoids inotify/atomic-rename issues entirely.

const editor = getEditor();
const themePath = editor.pathJoin(editor.getThemesDir(), "matugen.json");

function matugenThemeName(): string {
  const themes = editor.getAllThemes() as Record<string, unknown>;
  const match = Object.keys(themes).find((k) => k.toLowerCase().includes("matugen"));
  return match ?? "matugen.json";
}

const themeName = matugenThemeName();
let lastContents = editor.readFile(themePath) ?? "";

async function pollTheme(): Promise<void> {
  while (true) {
    await editor.delay(1000);
    try {
      const current = editor.readFile(themePath) ?? "";
      if (current === lastContents) continue;
      lastContents = current;
      editor.reloadAndApplyTheme(themeName);
      editor.setStatus(`matugen theme reloaded (${themeName})`);
    } catch {
      // Transient read failure; try again next tick.
    }
  }
}

const globals = globalThis as unknown as { matugenThemePolling?: boolean };
if (!globals.matugenThemePolling) {
  globals.matugenThemePolling = true;
  void pollTheme();
}
