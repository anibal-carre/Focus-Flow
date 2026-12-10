export const MODES = {
  focus: { label: "Focus", shortLabel: "FOCUS", defaultMinutes: 25, color: "#6C63FF" },
  shortBreak: { label: "Short break", shortLabel: "SHORT BREAK", defaultMinutes: 5, color: "#22A699" },
  longBreak: { label: "Long break", shortLabel: "LONG BREAK", defaultMinutes: 15, color: "#E39A42" }
};

export const DEFAULT_SETTINGS = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  vibrationEnabled: true
};

export const STORAGE_KEYS = {
  settings: "@focusflow/settings",
  sessions: "@focusflow/sessions"
};
