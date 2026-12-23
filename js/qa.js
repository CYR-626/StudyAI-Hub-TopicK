/**
 * StudyAI Hub 智学领航（主题 K）— 答辩现场高人气互动问答墙
 * 紧扣答辩要求：“可以设置问答环节，问题越多说明你的项目越受欢迎”
 * 支持：点击展开科普解答、点赞“我也想问 +1”实时按热度排序、现场新增同学提问、
 *      提问后随时加入/删除自定义答案、localStorage 本地持久化与 XSS 转义防护。
 */

(function () {
  const QA_STORAGE_KEY = "studyai_qa_wall_v2";
  const DEFAULT_PENDING_ANSWER =
    "【现场互动问题已上墙】答辩成员将结合网页演示与模型原理现场作答，答辩后可点击下方“加入答案”补充标准解答。";

  let qaList = [];
  let editingQaId = null; // 当前正打开“加入答案”输入框的问题 ID
  const openDetailsIds = new Set(); // 记录保持展开状态的 <details> 问题 ID

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatNowTime() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  function normalizeItem(item) {
    return {
      ...item,
      extraAnswers: Array.isArray(item.extraAnswers) ? item.extraAnswers : []
    };
  }

  function loadQA() {
    try {
      const raw = localStorage.getItem(QA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(normalizeItem);
        }
      }
    } catch (_) {}
    return (window.STUDY_AI_DATA ? window.STUDY_AI_DATA.initialQA : []).map(normalizeItem);
  }

  function saveQA() {
    try {
      localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(qaList));
    } catch (_) {}
  }

  function isPendingPlaceholder(answer) {
    return !answer || answer.indexOf("【现场互动问题已上墙】") === 0;
  }

  function renderAnswersHtml(item) {
    const parts = [];
    const hasExtra = Array.isArray(item.extraAnswers) && item.extraAnswers.length > 0;
    const isPlaceholder = isPendingPlaceholder(item.answer);

    // 若仍是默认占位文案且尚未追加答案，显示待补充提示；一旦已有用户答案，则隐藏占位文案
    if (!isPlaceholder) {
      parts.push(`<div class="qa-answer">${escapeHtml(item.answer)}</div>`);
    } else if (!hasExtra) {
      parts.push(`<div class="qa-answer qa-answer-pending">${escapeHtml(item.answer)}</div>`);
    }

    if (hasExtra) {
      const extraHtml = item.extraAnswers
        .map(
          (ans) => `
        <div class="qa-extra-answer">
          <div class="qa-extra-head">
            <span class="qa-extra-author">补充解答 · ${escapeHtml(ans.author || "答辩成员")}</span>
            <div class="qa-extra-tools">
              <span class="qa-extra-time">${escapeHtml(ans.time || "刚刚")}</span>
              <button type="button" class="qa-del-reply-btn" data-del-reply="${escapeHtml(item.id)}" data-reply-id="${escapeHtml(ans.id)}" aria-label="删除此条补充答案">删除</button>
            </div>
          </div>
          <div class="qa-extra-text">${escapeHtml(ans.text)}</div>
        </div>
      `
        )
        .join("");
      parts.push(`<div class="qa-extra-list">${extraHtml}</div>`);
    }

    return parts.join("");
  }

  function renderReplyFormHtml(item) {
    if (editingQaId !== item.id) return "";
    return `
      <form class="qa-reply-form" data-reply-form="${escapeHtml(item.id)}" novalidate>
        <label class="qa-reply-label">
          <span>为该问题加入答案 *</span>
          <textarea class="qa-reply-textarea" rows="3" required placeholder="输入你的解答、补充说明或答辩回应要点..."></textarea>
        </label>
        <div class="qa-reply-footer">
          <input type="text" class="qa-reply-author" maxlength="20" placeholder="回答人昵称（可选，默认：答辩成员）" />
          <div class="qa-reply-actions">
            <button type="button" class="btn btn-outline btn-sm" data-cancel-reply="${escapeHtml(item.id)}">取消</button>
            <button type="submit" class="btn btn-primary btn-sm">保存并发布答案</button>
          </div>
        </div>
      </form>
    `;
  }

  function renderQA(highlightId) {
    const listEl = document.getElementById("qaList");
    const countEl = document.getElementById("qaTotalCount");
    const voteSumEl = document.getElementById("qaTotalVotes");
    if (!listEl) return;

    const sorted = [...qaList].sort((a, b) => (b.votes || 0) - (a.votes || 0));
    const totalVotes = sorted.reduce((s, item) => s + (item.votes || 0), 0);

    if (countEl) countEl.textContent = String(sorted.length);
    if (voteSumEl) voteSumEl.textContent = String(totalVotes);

    listEl.innerHTML = sorted
      .map((item) => {
        const extraCount = Array.isArray(item.extraAnswers) ? item.extraAnswers.length : 0;
        const hasRealAnswer = !isPendingPlaceholder(item.answer) || extraCount > 0;
        const isOpen = openDetailsIds.has(item.id) || editingQaId === item.id;
        const isEditing = editingQaId === item.id;
        const highlightClass = highlightId && highlightId === item.id ? " is-highlight" : "";
        const answerBadge = extraCount > 0 ? `（含 ${extraCount} 条补充答案）` : hasRealAnswer ? "" : "（待补充）";

        return `
      <article class="qa-item${highlightClass}" data-qa-id="${escapeHtml(item.id)}">
        <div class="qa-item-top">
          <div>
            <h4>${escapeHtml(item.question)}</h4>
            <div class="qa-meta">
              <span class="tag-pill">${escapeHtml(item.tag)}</span>
              <span>来源：${escapeHtml(item.author || "现场互动")}</span>
              ${extraCount > 0 ? `<span class="qa-answered-badge">已补充 ${extraCount} 条答案</span>` : ""}
            </div>
          </div>
          <button type="button" class="qa-vote-btn" data-vote="${escapeHtml(item.id)}">
            我也想问 +1 (${item.votes || 0})
          </button>
        </div>

        <div class="qa-card-bar">
          <details class="qa-details" data-details-id="${escapeHtml(item.id)}"${isOpen ? " open" : ""}>
            <summary class="qa-summary">查看科普解答 / 答辩回应要点${answerBadge}</summary>
            ${renderAnswersHtml(item)}
          </details>
          <button type="button" class="qa-reply-toggle-btn" data-open-reply="${escapeHtml(item.id)}">
            ${isEditing ? "收起答题框" : "+ 加入答案"}
          </button>
        </div>

        ${renderReplyFormHtml(item)}
      </article>
    `;
      })
      .join("");

    if (highlightId) {
      const targetCard = listEl.querySelector(`[data-qa-id="${highlightId}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    qaList = loadQA();
    renderQA();

    const listEl = document.getElementById("qaList");
    if (listEl) {
      // 同步记录用户手动展开/折叠的 <details> 状态
      listEl.addEventListener(
        "toggle",
        (e) => {
          const details = e.target;
          if (!details || !details.matches("details[data-details-id]")) return;
          const id = details.dataset.detailsId;
          if (details.open) {
            openDetailsIds.add(id);
          } else {
            openDetailsIds.delete(id);
          }
        },
        true
      );

      // 事件委托处理点赞、展开/取消答题框、删除补充答案
      listEl.addEventListener("click", (e) => {
        const voteBtn = e.target.closest("[data-vote]");
        if (voteBtn) {
          const id = voteBtn.dataset.vote;
          const target = qaList.find((x) => x.id === id);
          if (!target) return;
          target.votes = (target.votes || 0) + 1;
          saveQA();
          renderQA();
          if (window.showToast) window.showToast("已为该问题投票，问答热度 +1！");
          return;
        }

        const openReplyBtn = e.target.closest("[data-open-reply]");
        if (openReplyBtn) {
          const id = openReplyBtn.dataset.openReply;
          if (editingQaId === id) {
            editingQaId = null;
          } else {
            editingQaId = id;
            openDetailsIds.add(id);
          }
          renderQA();
          if (editingQaId) {
            const ta = listEl.querySelector(`[data-reply-form="${editingQaId}"] .qa-reply-textarea`);
            if (ta) ta.focus();
          }
          return;
        }

        const cancelBtn = e.target.closest("[data-cancel-reply]");
        if (cancelBtn) {
          editingQaId = null;
          renderQA();
          return;
        }

        const delBtn = e.target.closest("[data-del-reply]");
        if (delBtn) {
          const qaId = delBtn.dataset.delReply;
          const replyId = delBtn.dataset.replyId;
          const target = qaList.find((x) => x.id === qaId);
          if (!target || !Array.isArray(target.extraAnswers)) return;
          target.extraAnswers = target.extraAnswers.filter((a) => a.id !== replyId);
          saveQA();
          renderQA();
          if (window.showToast) window.showToast("已删除该条补充答案");
        }
      });

      // 事件委托处理“加入答案”表单提交
      listEl.addEventListener("submit", (e) => {
        const replyForm = e.target.closest("[data-reply-form]");
        if (!replyForm) return;
        e.preventDefault();

        const qaId = replyForm.dataset.replyForm;
        const target = qaList.find((x) => x.id === qaId);
        if (!target) return;

        const textEl = replyForm.querySelector(".qa-reply-textarea");
        const authorEl = replyForm.querySelector(".qa-reply-author");
        const ansText = (textEl ? textEl.value : "").trim();

        if (ansText.length < 2) {
          if (window.showToast) window.showToast("请输入至少 2 个字的答案内容");
          if (textEl) textEl.focus();
          return;
        }

        if (!Array.isArray(target.extraAnswers)) {
          target.extraAnswers = [];
        }

        target.extraAnswers.push({
          id: "ans-" + Date.now(),
          text: ansText,
          author: (authorEl && authorEl.value.trim()) || "答辩成员",
          time: formatNowTime()
        });

        editingQaId = null;
        openDetailsIds.add(qaId);
        saveQA();
        renderQA(qaId);
        if (window.showToast) window.showToast("答案已成功添加并保存到本地！");
      });
    }

    const form = document.getElementById("qaAskForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const qInput = document.getElementById("qaQuestionInput");
        const tagSelect = document.getElementById("qaTagSelect");
        const authorInput = document.getElementById("qaAuthorInput");
        const qText = (qInput.value || "").trim();

        if (qText.length < 4) {
          if (window.showToast) window.showToast("请输入至少 4 个字的提问内容");
          qInput.focus();
          return;
        }

        const newId = "qa-live-" + Date.now();
        const newItem = {
          id: newId,
          tag: tagSelect ? tagSelect.value : "现场提问",
          question: qText,
          answer: DEFAULT_PENDING_ANSWER,
          extraAnswers: [],
          votes: 1,
          author: (authorInput && authorInput.value.trim()) || "答辩现场同学"
        };

        qaList.unshift(newItem);
        openDetailsIds.add(newId);
        editingQaId = newId; // 提问上墙后自动展开答题框，方便立即加入答案
        saveQA();
        renderQA(newId);
        form.reset();
        if (window.showToast) window.showToast("提问已实时上墙！你可以直接在下方加入答案");
      });
    }
  });
})();
