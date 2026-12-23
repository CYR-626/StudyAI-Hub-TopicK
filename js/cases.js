/**
 * StudyAI Hub 智学领航（主题 K）— 6 大应用场景实战对比 & RTCO Prompt 组装器
 * 功能：场景切换、差提问 vs 好提问对比、Clipboard 降级复制、实时 RTCO 提示词拼装。
 */

(function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast && window.showToast(successMsg || "已复制到剪贴板"),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (window.showToast) window.showToast(successMsg || "已复制到剪贴板");
    } catch (_) {
      if (window.showToast) window.showToast("复制失败，请手动选中复制");
    }
    document.body.removeChild(ta);
  }

  function initCases() {
    const tabsEl = document.getElementById("caseTabs");
    const detailEl = document.getElementById("caseDetail");
    if (!tabsEl || !detailEl || !window.STUDY_AI_DATA) return;

    const cases = window.STUDY_AI_DATA.learningCases;
    let activeId = cases[0].id;

    function render() {
      tabsEl.innerHTML = cases
        .map(
          (c) => `
        <button type="button" role="tab" aria-selected="${c.id === activeId}" class="filter-chip ${c.id === activeId ? "active" : ""}" data-case="${escapeHtml(c.id)}">
          ${escapeHtml(c.subject)}
        </button>
      `
        )
        .join("");

      const cur = cases.find((c) => c.id === activeId) || cases[0];
      detailEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <div>
            <span class="tag-pill">${escapeHtml(cur.subject)}</span>
            <span class="tag-pill" style="background:var(--color-accent-soft);color:var(--color-accent);">推荐模型：${escapeHtml(cur.tool)}</span>
            <h3 style="margin-top:8px;">${escapeHtml(cur.title)}</h3>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="copyGoodCaseBtn">一键复制高效提示词</button>
        </div>
        <div class="compare-grid">
          <div class="prompt-box bad">
            <strong>低效盲问（不推荐）</strong>
            <p>${escapeHtml(cur.badPrompt)}</p>
          </div>
          <div class="prompt-box good">
            <strong>RTCO 高效提问（推荐）</strong>
            <p>${escapeHtml(cur.goodPrompt)}</p>
          </div>
        </div>
        <p class="verify-note" style="margin-top:12px;">${escapeHtml(cur.verify)}</p>
      `;

      const copyBtn = document.getElementById("copyGoodCaseBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => copyText(cur.goodPrompt, `已复制「${cur.subject}」高效提示词`));
      }
    }

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-case]");
      if (!btn) return;
      activeId = btn.dataset.case;
      render();
    });
    render();
  }

  function initBuilder() {
    const subj = document.getElementById("pbSubject");
    const topic = document.getElementById("pbTopic");
    const socratic = document.getElementById("pbSocratic");
    const antiHal = document.getElementById("pbAntiHallucination");
    const stepByStep = document.getElementById("pbStepByStep");
    const preview = document.getElementById("pbPreview");
    const copyBtn = document.getElementById("pbCopyBtn");
    if (!subj || !topic || !preview) return;

    function buildPrompt() {
      const s = subj.value;
      const t = (topic.value || "").trim() || "请帮我梳理本章节核心知识点";
      const constraints = [];
      if (socratic && socratic.checked) {
        constraints.push("采用苏格拉底式引导：先讲思路与关键卡点，不要直接替我写出完整作业成品");
      }
      if (antiHal && antiHal.checked) {
        constraints.push("严禁编造不存在的论文、链接或统计数据；不确定的内容请明确标注“需人工核验”");
      }
      if (stepByStep && stepByStep.checked) {
        constraints.push("用清晰的分步结构讲解，并在最后出 1 道同类型自测变式题（先不公布答案）");
      }
      const text = [
        `【Role 角色】请你扮演「${s}」方向的高校专业助教，表达通俗严谨。`,
        `【Task 任务】围绕以下主题辅导我：${t}`,
        `【Constraints 约束】${constraints.length ? constraints.join("；") + "。" : "回答简洁准确，突出重点。"}`,
        `【Output 输出】先给 1 句核心结论，再用编号列出关键步骤与 1 条避坑提醒。`
      ].join("\n");
      preview.textContent = text;
      return text;
    }

    [subj, topic, socratic, antiHal, stepByStep].forEach((el) => {
      if (el) el.addEventListener("input", buildPrompt);
      if (el) el.addEventListener("change", buildPrompt);
    });
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(buildPrompt(), "专属 RTCO 提示词已复制，快去 DeepSeek/千问/Kimi 试试吧！"));
    }
    buildPrompt();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCases();
    initBuilder();
  });
})();
