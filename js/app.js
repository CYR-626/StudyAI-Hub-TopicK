/**
 * StudyAI Hub 智学领航（主题 K：AI 大模型介绍）— 主应用控制器
 * 负责：全局 Toast、三档主题下拉子菜单切换、回到顶部按钮、移动端导航折叠与权威参考来源渲染。
 */

(function () {
  const STORAGE_KEY_THEME = "studyai_hub_theme_v2";
  const THEMES = [
    { key: "light", label: "清爽科技" },
    { key: "warm", label: "暖纸阅读" },
    { key: "dark", label: "夜间深色" }
  ];

  let toastTimer = null;

  window.showToast = function (msg) {
    const el = document.getElementById("globalToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderReferences() {
    const grid = document.getElementById("refGrid");
    if (!grid || !window.STUDY_AI_DATA) return;
    grid.innerHTML = window.STUDY_AI_DATA.references
      .map(
        (r, i) => `
      <article class="ref-card">
        <h3>${i + 1}. ${escapeHtml(r.org)}</h3>
        <p style="font-weight:600;margin:4px 0;">${escapeHtml(r.doc)}</p>
        <p class="muted-text" style="font-size:0.9rem;">${escapeHtml(r.summary)}</p>
        <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="text-link">查看官方来源 →</a>
      </article>
    `
      )
      .join("");
  }

  function applyTheme(themeKey) {
    const found = THEMES.find((t) => t.key === themeKey) || THEMES[0];
    document.documentElement.setAttribute("data-theme", found.key);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, found.key);
    } catch (_) {}

    const labelEl = document.getElementById("themeToggleLabel");
    if (labelEl) {
      labelEl.textContent = `主题：${found.label}`;
    } else {
      const btn = document.getElementById("themeToggleBtn");
      if (btn) btn.textContent = `主题：${found.label}`;
    }

    document.querySelectorAll("[data-theme-option]").forEach((opt) => {
      const isActive = opt.dataset.themeOption === found.key;
      opt.classList.toggle("active", isActive);
      opt.setAttribute("aria-checked", String(isActive));
    });
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(STORAGE_KEY_THEME) || "light";
    } catch (_) {}
    applyTheme(saved);

    const wrap = document.getElementById("themeMenuWrap");
    const btn = document.getElementById("themeToggleBtn");
    const dropdown = document.getElementById("themeDropdown");

    if (!btn) return;

    function setMenuOpen(open) {
      if (!wrap) return;
      wrap.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    }

    if (wrap && dropdown) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        setMenuOpen(!wrap.classList.contains("open"));
      });

      dropdown.addEventListener("click", (e) => {
        const opt = e.target.closest("[data-theme-option]");
        if (!opt) return;
        const nextKey = opt.dataset.themeOption;
        const found = THEMES.find((t) => t.key === nextKey);
        if (!found) return;
        applyTheme(found.key);
        setMenuOpen(false);
        window.showToast(`已切换为「${found.label}」主题`);
      });

      document.addEventListener("click", (e) => {
        if (!wrap.contains(e.target)) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          setMenuOpen(false);
        }
      });
    } else {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        const idx = THEMES.findIndex((t) => t.key === cur);
        const next = THEMES[(idx + 1) % THEMES.length];
        applyTheme(next.key);
        window.showToast(`已切换为「${next.label}」主题`);
      });
    }
  }

  function initBackToTop() {
    const btn = document.getElementById("backToTopBtn");
    if (!btn) return;

    function updateVisibility() {
      btn.classList.toggle("visible", window.scrollY > 260);
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navLinks");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initBackToTop();
    initMobileNav();
    renderReferences();
  });
})();
