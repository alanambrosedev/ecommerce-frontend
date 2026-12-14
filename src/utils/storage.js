export function safeGetJson(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
  } catch {
    localStorage.removeItem(key);
    return fallback;
  }
}
