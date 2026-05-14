const STORAGE_KEY = "certprep_history";
function saveAttempt(entry) {
  const existing = getHistory();
  if (existing.some((e) => e.id === entry.id)) return;
  const updated = [entry, ...existing];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
  }
}
function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  } catch {
    return [];
  }
}
function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}
export {
  clearHistory as c,
  getHistory as g,
  saveAttempt as s
};
