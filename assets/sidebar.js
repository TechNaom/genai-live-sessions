/*
  Renders the persistent left-hand "day list" sidebar on every page, from
  the single day roster in assets/days-data.js.

  Expects a placeholder element already in the page:
    <aside id="day-sidebar" class="sidebar" data-root="../../"></aside>
  `data-root` is the relative path back to the repo root from that page's
  location (e.g. "" for index.html, "../../" for a day's lesson.html).

  The current page's day can be highlighted by setting
  `data-active-day="day-01"` on <body>. Attended checkmarks are read from
  assets/progress.js's localStorage-backed tracker.
*/

(function () {
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function isComplete(dayId) {
    return !!(window.GLSProgress && window.GLSProgress.isComplete(dayId));
  }

  function buildSidebarHtml(root, activeDay) {
    const days = window.GLS_DAYS || [];
    let html = `<a href="${root}index.html" class="sidebar-brand"><span class="ico ico-rocket" aria-hidden="true"></span> GenAI Live Sessions</a>`;
    html += `<span class="sidebar-subtitle">Day-by-day session content</span>`;
    html += `<ul class="sidebar-chapter-list">`;
    days.forEach((day) => {
      const activeClass = day.id === activeDay ? "active" : "";
      const check = isComplete(day.id) ? `<span class="sidebar-check">✓</span>` : `<span>${day.num}.</span>`;
      html += `<li class="${activeClass}"><a href="${root}${day.path}">${check} ${escapeHtml(day.title)}</a>`;
      html += `<ul class="sidebar-subtopic-list"><li><span>${escapeHtml(day.date)}</span></li></ul>`;
      html += `</li>`;
    });
    html += `</ul>`;
    return html;
  }

  function wireMobileToggle() {
    const sidebar = document.getElementById("day-sidebar");
    const toggle = document.getElementById("sidebar-toggle");
    const scrim = document.getElementById("sidebar-scrim");
    if (!sidebar || !toggle || !scrim) return;

    function open() {
      sidebar.classList.add("open");
      scrim.classList.add("show");
      toggle.setAttribute("aria-expanded", "true");
    }
    function close() {
      sidebar.classList.remove("open");
      scrim.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", () => {
      sidebar.classList.contains("open") ? close() : open();
    });
    scrim.addEventListener("click", close);
  }

  function init() {
    const sidebar = document.getElementById("day-sidebar");
    if (!sidebar) return;
    const root = sidebar.getAttribute("data-root") || "";
    const activeDay = document.body.getAttribute("data-active-day") || "";
    sidebar.innerHTML = buildSidebarHtml(root, activeDay);
    wireMobileToggle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
