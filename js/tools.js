/**
 * StudyAI Hub 智学领航 — AI 学习工具网址库交互引擎
 * 答辩代码亮点 1：
 * 1) 多维组合过滤（学习场景分类 + 仅看国内直连 + 仅看我的收藏 + 关键词实时搜索）；
 * 2) 基于 localStorage 的个人收藏夹与“自定义添加常用 AI 网址”功能（含 https:// URL 校验）；
 * 3) 模块通过原生 DOM 事件与全局 Toast 联动，零框架依赖、代码清晰易讲。
 */

(function () {
  const FAV_KEY = "studyai_fav_tools_v1";
  const CUSTOM_KEY = "studyai_custom_tools_v1";

  let activeCat = "全部";
  let onlyDirectCN = false;
  let onlyFav = false;
  let keyword = "";
  let favSet = new Set();
  let customTools = [];

  function loadState() {
    try {
      const favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
      if (Array.isArray(favs)) favSet = new Set(favs);
      const customs = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]");
      if (Array.isArray(customs)) customTools = customs;
    } catch (_) {
      favSet = new Set();
      customTools = [];
    }
  }

  function saveFavs() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...favSet]));
    } catch (_) {}
  }

  function saveCustomTools() {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customTools));
    } catch (_) {}
  }

  function getAllTools() {
    const base = window.STUDY_AI_DATA ? window.STUDY_AI_DATA.aiTools : [];
    return [...customTools, ...base];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTools() {
    const grid = document.getElementById("toolsGrid");
    const countEl = document.getElementById("toolCountHint");
    if (!grid) return;

    const kw = keyword.trim().toLowerCase();
    const filtered = getAllTools().filter((t) => {
      if (activeCat !== "全部" && t.category !== activeCat) return false;
      if (onlyDirectCN && !t.directCN) return false;
      if (onlyFav && !favSet.has(t.id)) return false;
      if (kw) {
        const hay = `${t.name} ${t.category} ${t.desc} ${t.tip} ${(t.tags || []).join(" ")}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `当前显示 ${filtered.length} 款 AI 学习工具（已收藏 ${favSet.size} 款）`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;"><p style="margin:0;">没有匹配条件的 AI 工具，请切换分类、取消勾选筛选条件或清空搜索词。</p></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((t) => {
        const isFav = favSet.has(t.id);
        const host = t.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
        return `
          <article class="card tool-card">
            <div>
              <div class="tool-head">
                <div class="tool-title-wrap">
                  <div class="tool-avatar" aria-hidden="true">
                    <img
                      class="tool-avatar-img"
                      src="${escapeHtml(t.icon || ("https://" + host + "/favicon.ico"))}"
                      alt="${escapeHtml(t.name)} 图标"
                      loading="lazy"
                      data-fallback="${escapeHtml(t.short || t.name.slice(0, 2))}"
                    />
                  </div>
                  <div>
                    <h3 class="tool-name">${escapeHtml(t.name)}</h3>
                    <div class="tool-url">${escapeHtml(host)}</div>
                  </div>
                </div>
                <button type="button" class="btn-fav ${isFav ? "active" : ""}" data-fav-id="${escapeHtml(t.id)}" aria-pressed="${isFav}">
                  ${isFav ? "★ 已收藏" : "☆ 收藏"}
                </button>
              </div>
              <p class="tool-desc" style="margin-top:10px;">${escapeHtml(t.desc)}</p>
              <div class="tool-tip" style="margin-top:8px;"><strong>使用建议：</strong>${escapeHtml(t.tip)}</div>
            </div>
            <div>
              <div class="tool-tags" style="margin-bottom:10px;">
                <span class="badge badge-primary">${escapeHtml(t.category)}</span>
                <span class="badge ${t.directCN ? "badge-success" : "badge-info"}">${t.directCN ? "国内直连" : "国际工具"}</span>
                <span class="badge badge-accent">${escapeHtml(t.priceTag || "推荐")}</span>
              </div>
              <div class="tool-footer">
                <a class="btn btn-primary btn-sm" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer">访问官网 ↗</a>
                ${
                  t.isCustom
                    ? `<button type="button" class="btn btn-secondary btn-sm del-custom-btn" data-del-id="${escapeHtml(t.id)}">移除</button>`
                    : `<span style="font-size:0.78rem;color:var(--text-muted);">官方核验网址</span>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

      // 图片加载失败时自动降级为缩写徽章（适配自定义添加网址或断网场景）
      grid.querySelectorAll(".tool-avatar-img").forEach((img) => {
        img.addEventListener("error", () => {
          const wrap = img.parentElement;
          if (wrap) {
            wrap.textContent = img.dataset.fallback || "AI";
          }
        }, { once: true });
      });


    grid.querySelectorAll("[data-fav-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.favId;
        if (favSet.has(id)) {
          favSet.delete(id);
          if (window.showToast) window.showToast("已取消收藏");
        } else {
          favSet.add(id);
          if (window.showToast) window.showToast("已加入我的常用 AI 收藏夹");
        }
        saveFavs();
        renderTools();
      });
    });

    grid.querySelectorAll(".del-custom-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delId;
        customTools = customTools.filter((x) => x.id !== id);
        favSet.delete(id);
        saveCustomTools();
        saveFavs();
        renderTools();
        if (window.showToast) window.showToast("已移除自定义网址");
      });
    });
  }

  function initToolsModule() {
    loadState();

    const catButtons = document.querySelectorAll("#toolCategoryFilters [data-cat], [data-tool-cat]");
    catButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.classList.contains("active")));
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat || btn.dataset.toolCat || "全部";
        catButtons.forEach((b) => {
          const isCur = b === btn;
          b.classList.toggle("active", isCur);
          b.setAttribute("aria-pressed", String(isCur));
        });
        renderTools();
      });
    });

    const directCb = document.getElementById("onlyDirectCN");
    const favCb = document.getElementById("onlyFav");
    const searchEl = document.getElementById("toolSearchInput");

    if (directCb) {
      directCb.addEventListener("change", () => {
        onlyDirectCN = directCb.checked;
        renderTools();
      });
    }
    if (favCb) {
      favCb.addEventListener("change", () => {
        onlyFav = favCb.checked;
        renderTools();
      });
    }
    if (searchEl) {
      searchEl.addEventListener("input", () => {
        keyword = searchEl.value;
        renderTools();
      });
    }

    // 自定义新增 AI 学习网址表单（含前端格式校验）
    const addForm = document.getElementById("addToolForm");
    const addErr = document.getElementById("customToolError");
    if (addForm) {
      addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (addErr) addErr.textContent = "";
        const name = document.getElementById("customToolName").value.trim();
        const url = document.getElementById("customToolUrl").value.trim();
        const category = document.getElementById("customToolCat").value;
        const desc = document.getElementById("customToolDesc").value.trim();

        if (name.length < 2 || name.length > 24) {
          if (addErr) addErr.textContent = "工具名称需在 2～24 个字符之间。";
          return;
        }
        if (!/^https?:\/\/.+\..+/i.test(url)) {
          if (addErr) addErr.textContent = "请输入以 http:// 或 https:// 开头的有效网址。";
          return;
        }

        const newItem = {
          id: `custom-${Date.now()}`,
          name,
          short: name.slice(0, 2).toUpperCase(),
          category,
          url,
          directCN: document.getElementById("customToolCN") ? document.getElementById("customToolCN").checked : true,
          priceTag: "自定义添加",
          desc: desc || "用户自行添加的个人常用 AI 学习工具。",
          tip: "建议配合核验清单交叉确认 AI 输出内容。",
          tags: [category, "自定义"],
          isCustom: true
        };
        customTools.unshift(newItem);
        favSet.add(newItem.id);
        saveCustomTools();
        saveFavs();
        addForm.reset();
        activeCat = "全部";
        catButtons.forEach((b) => {
          const isAll = (b.dataset.cat || b.dataset.toolCat) === "全部";
          b.classList.toggle("active", isAll);
          b.setAttribute("aria-pressed", String(isAll));
        });
        renderTools();
        if (window.showToast) window.showToast(`已添加「${name}」并自动收藏！`);
      });
    }

    renderTools();
  }

  document.addEventListener("DOMContentLoaded", initToolsModule);
})();
