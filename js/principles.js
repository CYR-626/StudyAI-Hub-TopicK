/**
 * StudyAI Hub 智学领航（主题 K）— AI 大模型原理交互实验室
 * 功能：
 * 1) 渲染 4 大核心原理科普卡片（分词Token / Transformer自注意力 / 预训练与深度推理 / 概率生成与幻觉）
 * 2) 互动实验 1：Token 实时切分估算与上下文窗口占比可视化
 * 3) 互动实验 2：大模型场景选型速配器（DeepSeek / 通义千问 / Kimi / 豆包）
 */

(function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPrincipleCards() {
    const grid = document.getElementById("principleGrid");
    if (!grid || !window.STUDY_AI_DATA) return;
    grid.innerHTML = window.STUDY_AI_DATA.llmPrinciples
      .map(
        (p) => `
      <article class="principle-card">
        <div class="principle-head">
          <span class="principle-badge">${escapeHtml(p.badge)}</span>
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.summary)}</p>
        <div class="principle-analogy">${escapeHtml(p.analogy)}</div>
        <p class="principle-myth"><strong>避坑提示：</strong>${escapeHtml(p.myth)}</p>
      </article>
    `
      )
      .join("");
  }

  // 轻量级中英文教学估算分词器（直观展示“模型按块切分”原理）
  function tokenizeForDemo(text) {
    const raw = (text || "").trim();
    if (!raw) return [];
    const chunks = [];
    // 匹配英文单词/数字、单个或双汉字、标点
    const regex = /[A-Za-z0-9_]+|[\u4e00-\u9fa5]{1,2}|[^\s]/g;
    let match;
    while ((match = regex.exec(raw)) !== null) {
      chunks.push(match[0]);
    }
    return chunks;
  }

  function updateTokenDemo() {
    const input = document.getElementById("tokenInput");
    const charEl = document.getElementById("tokenCharCount");
    const tokEl = document.getElementById("tokenEstCount");
    const pctEl = document.getElementById("tokenWindowPct");
    const chipsEl = document.getElementById("tokenChips");
    if (!input || !chipsEl) return;

    const text = input.value;
    const chars = text.length;
    const tokens = tokenizeForDemo(text);
    const estCount = tokens.length;
    // 以常见 128K 上下文窗口做直观教学占比
    const pct = estCount === 0 ? "0%" : Math.max(0.01, (estCount / 128000) * 100).toFixed(3) + "%";

    if (charEl) charEl.textContent = String(chars);
    if (tokEl) tokEl.textContent = String(estCount);
    if (pctEl) pctEl.textContent = pct;

    if (tokens.length === 0) {
      chipsEl.innerHTML = '<span class="muted-text">在上方输入任意中文、英文或代码，即可实时看到大模型视角的 Token 切分块。</span>';
      return;
    }

    const displayTokens = tokens.slice(0, 36);
    chipsEl.innerHTML =
      displayTokens.map((t) => `<span class="token-chip">${escapeHtml(t)}</span>`).join("") +
      (tokens.length > 36 ? `<span class="token-chip">...共 ${tokens.length} 块</span>` : "");
  }

  function initMatcher() {
    const btnWrap = document.getElementById("matcherBtns");
    const resWrap = document.getElementById("matcherResult");
    if (!btnWrap || !resWrap || !window.STUDY_AI_DATA) return;

    const list = window.STUDY_AI_DATA.modelMatcher;
    let activeId = list[0].id;

    function render() {
      btnWrap.innerHTML = list
        .map(
          (item) => `
        <button type="button" class="filter-chip ${item.id === activeId ? "active" : ""}" data-match="${escapeHtml(item.id)}">
          ${escapeHtml(item.label)}
        </button>
      `
        )
        .join("");
      const cur = list.find((x) => x.id === activeId) || list[0];
      resWrap.innerHTML = `
        <h4>推荐组合：${escapeHtml(cur.recommend)}</h4>
        <p>${escapeHtml(cur.reason)}</p>
        <p style="margin-top:8px;font-size:0.9rem;"><strong>实战技巧：</strong>${escapeHtml(cur.tip)}</p>
      `;
    }

    btnWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-match]");
      if (!btn) return;
      activeId = btn.dataset.match;
      render();
    });
    render();
  }

  function renderCompareTable() {
    const grid = document.getElementById("flagshipCompareGrid");
    if (!grid || !window.STUDY_AI_DATA) return;
    grid.innerHTML = window.STUDY_AI_DATA.flagshipCompare
      .map((m) => {
        const isCN = String(m.access || "").includes("国内直连");
        return `
      <article class="flagship-card">
        <div class="flagship-card-head">
          <div>
            <h3 class="flagship-name">${escapeHtml(m.name)}</h3>
            <span class="flagship-maker">${escapeHtml(m.maker)}</span>
          </div>
          <span class="badge ${isCN ? "badge-success" : "badge-info"}">${escapeHtml(m.access)}</span>
        </div>
        <p class="flagship-row"><strong>核心特长：</strong>${escapeHtml(m.strength)}</p>
        <p class="flagship-row flagship-scene"><strong>适用场景：</strong>${escapeHtml(m.bestFor)}</p>
      </article>
    `;
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPrincipleCards();
    renderCompareTable();
    initMatcher();

    const input = document.getElementById("tokenInput");
    const sampleBtn = document.getElementById("tokenSampleBtn");
    if (input) {
      input.addEventListener("input", updateTokenDemo);
      updateTokenDemo();
    }
    if (sampleBtn && input) {
      sampleBtn.addEventListener("click", () => {
        input.value = "请用通俗类比向计科 2503 同学解释 Transformer 的 Attention 机制，并对比 DeepSeek、通义千问和 Kimi 的核心优势。";
        updateTokenDemo();
        if (window.showToast) window.showToast("已填入答辩演示示例句，可查看下方 Token 切分");
      });
    }
  });
})();
