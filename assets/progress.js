/*
  Client-side progress tracker for GenAI Live Sessions.
  No backend, no accounts — progress is stored in this browser's
  localStorage only, keyed by day id (e.g. "day-01").
*/

window.GLSProgress = (function () {
  const STORAGE_KEY = "gls-progress-v1";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function save(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      /* localStorage unavailable (private browsing, etc.) — fail silently */
    }
  }

  function markComplete(dayId) {
    if (!dayId) return;
    const data = load();
    data[dayId] = true;
    save(data);
  }

  function isComplete(dayId) {
    return !!load()[dayId];
  }

  function renderBadges() {
    document.querySelectorAll("[data-day-link]").forEach((el) => {
      const id = el.getAttribute("data-day-link");
      if (isComplete(id) && !el.querySelector(".complete-badge")) {
        el.classList.add("chapter-complete");
        const badge = document.createElement("span");
        badge.className = "complete-badge";
        badge.textContent = "✓ Attended";
        el.appendChild(badge);
      }
    });
  }

  return { markComplete, isComplete, renderBadges };
})();

document.addEventListener("DOMContentLoaded", function () {
  if (window.GLSProgress) window.GLSProgress.renderBadges();
});
