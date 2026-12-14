// 新高考高中數學 · 全章節公式與破題寶典 — Apple HIG 互動引擎 (iOS / iPadOS / macOS 自適應)
(function () {
  const STORAGE_KEYS = {
    lang: "gk_math_lang_v2",
    starred: "gk_math_starred_v1",
    mastered: "gk_math_mastered_v1",
    lastChapter: "gk_math_chapter_v1"
  };

  // Cohesive Lucide-style vector icon set (1.9px stroke, matches SF Pro Semibold)
  const ICONS = {
    star: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`,
    check: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    circle: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle></svg>`,
    copy: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2.5"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    eye: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    eyeOff: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3.6 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path><line x1="2" y1="2" x2="22" y2="22"></line></svg>`,
    bolt: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
    alert: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    layers: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
    compass: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:14px;height:14px"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
    lightbulb: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>`,
    doc: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`,
    reset: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>`,
    printer: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`,
    graph: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px"><path d="M3 3v18h18"></path><path d="m19 9-5 5-4-4-3 3"></path></svg>`,
    chevronRight: `<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true" style="width:15px;height:15px"><polyline points="9 18 15 12 9 6"></polyline></svg>`
  };

  const ALL_CHAPTERS = [
    ...(window.BOOK1_CHAPTERS || []),
    ...(window.BOOK2_CHAPTERS || []),
    ...(window.BOOK3_CHAPTERS || []),
    ...(window.BOOK4_CHAPTERS || []),
    ...(window.BOOK5_CHAPTERS || [])
  ];

  const CHAPTER_MAP = new Map(ALL_CHAPTERS.map((ch) => [ch.id, ch]));
  const BOOK_SHORT_MAP = new Map((window.GAOKAO_BLUEPRINT?.books || []).map((b) => [b.id, b.shortName]));

  const ALL_FORMULAS_FLAT = [];
  const ALL_TRICKS_FLAT = [];
  ALL_CHAPTERS.forEach((ch) => {
    ch.formulaGroups.forEach((grp) => {
      grp.items.forEach((item) => {
        ALL_FORMULAS_FLAT.push({
          ...item,
          chapterId: ch.id,
          chapterNumber: ch.number,
          chapterTitle: ch.title,
          bookId: ch.bookId,
          module: ch.module
        });
      });
    });
    ch.tricks.forEach((tr) => {
      ALL_TRICKS_FLAT.push({
        ...tr,
        chapterId: ch.id,
        chapterNumber: ch.number,
        chapterTitle: ch.title,
        bookId: ch.bookId,
        module: ch.module
      });
    });
  });

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify([...setObj]));
    } catch (_) {}
  }

  const state = {
    view: "chapter", // 'chapter' | 'tricks' | 'favorites' | 'blueprint'
    activeChapterId: localStorage.getItem(STORAGE_KEYS.lastChapter) || "ch01",
    sidebarModule: "all",
    chapterSubTab: "all", // 'all' | 'formulas' | 'tricks' | 'examples'
    clozeMode: false,
    diagramCollapsed: false,
    tricksTypeFilter: "all",
    tricksModuleFilter: "all",
    favSubTab: "starred", // 'starred' | 'unmastered'
    lang: localStorage.getItem(STORAGE_KEYS.lang) || "trad",
    starred: loadSet(STORAGE_KEYS.starred),
    mastered: loadSet(STORAGE_KEYS.mastered),
    quizState: {}
  };

  if (!CHAPTER_MAP.has(state.activeChapterId)) {
    state.activeChapterId = "ch01";
  }

  // ==================== 簡繁轉換與 KaTeX 安全排版 ====================
  function tr(str) {
    if (!str) return "";
    return window.ZH_CONVERT ? window.ZH_CONVERT.convert(str, state.lang) : str;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLatexDisplay(latexStr) {
    const localizedLatex = tr(latexStr);
    if (window.katex) {
      try {
        return window.katex.renderToString(localizedLatex, {
          displayMode: true,
          throwOnError: false,
          strict: false
        });
      } catch (_) {
        return `<code>${escapeHtml(localizedLatex)}</code>`;
      }
    }
    return `<code>${escapeHtml(localizedLatex)}</code>`;
  }

  function renderRichMath(text) {
    if (!text) return "";
    const tokens = [];
    let i = 0;
    let buf = "";
    while (i < text.length) {
      if (text[i] === "\\" && text[i + 1] === "$") {
        buf += "$";
        i += 2;
        continue;
      }
      if (text[i] === "$") {
        if (buf) {
          tokens.push({ type: "text", val: buf });
          buf = "";
        }
        let j = i + 1;
        while (j < text.length) {
          if (text[j] === "\\" && text[j + 1] === "$") {
            j += 2;
            continue;
          }
          if (text[j] === "$") break;
          j++;
        }
        if (j < text.length && text[j] === "$") {
          tokens.push({ type: "math", val: text.slice(i + 1, j) });
          i = j + 1;
        } else {
          buf += text.slice(i);
          break;
        }
      } else {
        buf += text[i];
        i++;
      }
    }
    if (buf) tokens.push({ type: "text", val: buf });

    return tokens
      .map((tk) => {
        if (tk.type === "math") {
          const localizedMath = tr(tk.val);
          if (window.katex) {
            try {
              return window.katex.renderToString(localizedMath, {
                displayMode: false,
                throwOnError: false,
                strict: false
              });
            } catch (_) {
              return `<code>${escapeHtml(localizedMath)}</code>`;
            }
          }
          return `<code>${escapeHtml(localizedMath)}</code>`;
        } else {
          let html = escapeHtml(tr(tk.val));
          html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
          html = html.replace(/\n/g, "<br/>");
          return html;
        }
      })
      .join("");
  }

  function showFeedback(msg) {
    const host = document.getElementById("toastContainer");
    if (!host) return;
    host.innerHTML = "";
    const el = document.createElement("div");
    el.className = "feedback-pill";
    el.textContent = tr(msg);
    host.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 2000);
  }

  // ==================== 頂部導覽與靜態文字同步 ====================
  const staticOriginalMap = new WeakMap();
  function refreshChrome() {
    document.documentElement.lang = state.lang === "trad" ? "zh-Hant" : "zh-CN";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      if (!staticOriginalMap.has(el)) {
        staticOriginalMap.set(el, el.textContent);
      }
      el.textContent = tr(staticOriginalMap.get(el));
    });

    const searchInput = document.getElementById("globalSearchInput");
    if (searchInput) {
      if (!staticOriginalMap.has(searchInput)) {
        staticOriginalMap.set(searchInput, searchInput.getAttribute("placeholder"));
      }
      searchInput.setAttribute("placeholder", tr(staticOriginalMap.get(searchInput)));
    }

    document.title = tr("新高考高中数学 · 全章节公式与破题宝典");

    // 語言按鈕狀態
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === state.lang));
    });

    // 默寫按鈕狀態
    const clozeBtn = document.getElementById("clozeToolbarBtn");
    if (clozeBtn) {
      clozeBtn.setAttribute("aria-pressed", String(state.clozeMode));
      const iconWrap = clozeBtn.querySelector("svg");
      if (iconWrap) {
        iconWrap.outerHTML = state.clozeMode ? ICONS.eyeOff : ICONS.eye;
      }
    }

    // 窄螢幕頂部當前章節選擇器文字
    const activeCh = CHAPTER_MAP.get(state.activeChapterId) || ALL_CHAPTERS[0];
    const shortBook = BOOK_SHORT_MAP.get(activeCh.bookId) || activeCh.bookName;
    const badgeEl = document.getElementById("mobileBookBadge");
    const titleEl = document.getElementById("mobileChapterTitle");
    if (badgeEl && titleEl) {
      badgeEl.textContent = tr(shortBook);
      titleEl.textContent = `${activeCh.number} ${tr(activeCh.title)}`;
    }

    // 桌面導覽與手機底部 Tab Bar 狀態
    document.querySelectorAll(".nav-seg-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.view === state.view));
    });
    document.querySelectorAll(".tab[data-tab-view]").forEach((t) => {
      if (t.dataset.tabView === state.view) {
        t.setAttribute("aria-current", "page");
      } else {
        t.removeAttribute("aria-current");
      }
    });

    // 收藏徽章
    const favCount = state.starred.size;
    const deskFav = document.getElementById("desktopFavCount");
    if (deskFav) deskFav.textContent = String(favCount);
    const mobFav = document.getElementById("mobileFavBadge");
    if (mobFav) {
      mobFav.textContent = String(favCount);
      mobFav.hidden = favCount === 0;
    }
  }

  // ==================== 桌面側邊欄 & 手機章節面板渲染 ====================
  function renderNavigationLists() {
    const totalF = ALL_FORMULAS_FLAT.length;
    let doneF = 0;
    ALL_FORMULAS_FLAT.forEach((f) => {
      if (state.mastered.has(f.id)) doneF++;
    });
    const pct = totalF > 0 ? Math.round((doneF / totalF) * 100) : 0;

    // 桌面進度
    const deskCount = document.getElementById("desktopMasteryCount");
    const deskFill = document.getElementById("desktopMasteryFill");
    const deskTrack = document.getElementById("desktopProgressTrack");
    if (deskCount) deskCount.textContent = `${doneF} / ${totalF}`;
    if (deskFill) deskFill.style.width = `${pct}%`;
    if (deskTrack) deskTrack.setAttribute("aria-valuenow", String(pct));

    // 手機 Sheet 進度摘要
    const mobSummary = document.getElementById("mobileMasterySummary");
    if (mobSummary) {
      mobSummary.textContent = tr(`已掌握 ${doneF} / ${totalF} 核心公式（${pct}%）`);
    }

    // 專題模塊篩選膠囊
    const chipsHtml = window.GAOKAO_BLUEPRINT.modules
      .map(
        (m) =>
          `<button type="button" class="scope-chip" data-mod-id="${m.id}" aria-pressed="${state.sidebarModule === m.id}">${escapeHtml(tr(m.name))}</button>`
      )
      .join("");
    document.getElementById("desktopModuleChips").innerHTML = chipsHtml;
    document.getElementById("mobileModuleChips").innerHTML = chipsHtml;

    // 桌面樹 + 手機 iOS Inset Grouped List
    let deskHtml = "";
    let mobHtml = "";

    window.GAOKAO_BLUEPRINT.books.forEach((bk) => {
      const chapters = ALL_CHAPTERS.filter(
        (c) => c.bookId === bk.id && (state.sidebarModule === "all" || c.module === state.sidebarModule)
      );
      if (chapters.length === 0) return;

      deskHtml += `<div class="sidebar-group-header">${escapeHtml(tr(bk.fullName))}</div>`;
      mobHtml += `<div class="list-section-header">${escapeHtml(tr(`${bk.fullName} · ${bk.desc}`))}</div><div class="list">`;

      chapters.forEach((ch) => {
        const chFormulas = ALL_FORMULAS_FLAT.filter((f) => f.chapterId === ch.id);
        const chDone = chFormulas.filter((f) => state.mastered.has(f.id)).length;
        const allDone = chFormulas.length > 0 && chDone === chFormulas.length;
        const isCurrent = state.activeChapterId === ch.id;

        deskHtml += `
          <button type="button" class="sidebar-item" data-select-ch="${ch.id}" ${isCurrent && state.view === "chapter" ? 'aria-current="page"' : ""}>
            <span class="sb-num">${ch.number}</span>
            <div class="sb-body">
              <div class="sb-title">${escapeHtml(tr(ch.title))}</div>
            </div>
            <span class="sb-count ${allDone ? "is-complete" : ""}">${allDone ? "✓" : `${chDone}/${chFormulas.length}`}</span>
          </button>`;

        mobHtml += `
          <button type="button" class="list-row" data-select-ch="${ch.id}" ${isCurrent ? 'aria-current="true"' : ""}>
            <div style="min-width:0; flex:1;">
              <div class="t-headline" style="display:flex; align-items:center; gap:8px;">
                <span class="t-accent" style="font-family:var(--font-mono); font-size:var(--text-footnote);">${ch.number}</span>
                <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(tr(ch.title))}</span>
              </div>
              <div class="t-caption-1 t-secondary" style="margin-top:2px;">
                ${escapeHtml(tr(`${ch.examScore} · ${ch.questionSlots}`))}
              </div>
            </div>
            <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
              <span class="t-caption-1 ${allDone ? "" : "t-secondary"}" style="${allDone ? "color:var(--green-text);font-weight:700;" : ""}">
                ${allDone ? tr("已通關") : `${chDone}/${chFormulas.length}`}
              </span>
              ${isCurrent ? `<span style="color:var(--accent-text)">${ICONS.check}</span>` : `<span style="color:var(--label-3)">${ICONS.chevronRight}</span>`}
            </div>
          </button>`;
      });

      mobHtml += `</div>`;
    });

    document.getElementById("desktopChapterTree").innerHTML = deskHtml;
    document.getElementById("mobileChapterList").innerHTML = mobHtml;
  }

  // ==================== 卡片元件渲染 ====================
  function getFormulaTagPill(tag) {
    if (tag === "核心必背") return `<span class="signal-pill signal-pill--red">${escapeHtml(tr(tag))}</span>`;
    if (tag === "高频考点") return `<span class="signal-pill signal-pill--blue">${escapeHtml(tr(tag))}</span>`;
    if (tag === "易混定理") return `<span class="signal-pill signal-pill--orange">${escapeHtml(tr(tag))}</span>`;
    return `<span class="signal-pill signal-pill--indigo">${escapeHtml(tr(tag))}</span>`;
  }

  function getTrickBadge(type) {
    if (type === "秒杀技巧") return `<span class="signal-pill signal-pill--green">${ICONS.bolt}<span>${escapeHtml(tr(type))}</span></span>`;
    if (type === "高频避坑") return `<span class="signal-pill signal-pill--red">${ICONS.alert}<span>${escapeHtml(tr(type))}</span></span>`;
    if (type === "通法套路") return `<span class="signal-pill signal-pill--blue">${ICONS.compass}<span>${escapeHtml(tr(type))}</span></span>`;
    return `<span class="signal-pill signal-pill--indigo">${ICONS.layers}<span>${escapeHtml(tr(type))}</span></span>`;
  }

  function renderFormulaCard(item, showChapterJump = false) {
    const isStarred = state.starred.has(item.id);
    const isMastered = state.mastered.has(item.id);

    const jumpHtml = showChapterJump
      ? `<button type="button" class="chapter-jump-pill" data-jump-ch="${item.chapterId}">
           <span>${escapeHtml(tr(`第${item.chapterNumber}章 · ${item.chapterTitle}`))}</span>
           ${ICONS.chevronRight}
         </button>`
      : "";

    return `
      <article class="folio-card" id="card-${item.id}">
        <div class="card-top-row">
          <div class="card-title-group">
            ${getFormulaTagPill(item.tag)}
            <h3 class="card-title">${renderRichMath(item.name)}</h3>
            ${jumpHtml}
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="icon-action-btn ${isStarred ? "is-starred" : ""}"
              data-action="star"
              data-id="${item.id}"
              aria-pressed="${isStarred}"
              aria-label="${escapeHtml(tr(isStarred ? "取消收藏此公式" : "收藏此公式"))}"
            >
              ${ICONS.star}
              <span>${escapeHtml(tr(isStarred ? "已收藏" : "收藏"))}</span>
            </button>
            <button
              type="button"
              class="icon-action-btn ${isMastered ? "is-mastered" : ""}"
              data-action="master"
              data-id="${item.id}"
              aria-pressed="${isMastered}"
              aria-label="${escapeHtml(tr(isMastered ? "取消已掌握標記" : "標記為已掌握"))}"
            >
              ${isMastered ? ICONS.check : ICONS.circle}
              <span>${escapeHtml(tr(isMastered ? "已掌握" : "標記掌握"))}</span>
            </button>
            <button
              type="button"
              class="icon-action-btn"
              data-action="copy-latex"
              data-latex="${escapeHtml(item.latex)}"
              aria-label="${escapeHtml(tr("複製 LaTeX 公式"))}"
            >
              ${ICONS.copy}
              <span>${escapeHtml(tr("複製"))}</span>
            </button>
          </div>
        </div>

        <div class="equation-slate" data-action="reveal-cloze">
          <div class="equation-content">${renderLatexDisplay(item.latex)}</div>
          <div class="cloze-veil-pill">${ICONS.eye}<span>${escapeHtml(tr("點擊揭曉公式核對默寫"))}</span></div>
        </div>

        ${item.note ? `<div class="card-note"><strong>${escapeHtml(tr("要點與前提："))}</strong>${renderRichMath(item.note)}</div>` : ""}
      </article>
    `;
  }

  function renderTrickCard(trItem, showChapterJump = false) {
    const isStarred = state.starred.has(trItem.id);
    const jumpHtml = showChapterJump
      ? `<button type="button" class="chapter-jump-pill" data-jump-ch="${trItem.chapterId}">
           <span>${escapeHtml(tr(`第${trItem.chapterNumber}章 · ${trItem.chapterTitle}`))}</span>
           ${ICONS.chevronRight}
         </button>`
      : "";

    return `
      <article class="folio-card" id="card-${trItem.id}">
        <div class="card-top-row">
          <div class="card-title-group">
            ${getTrickBadge(trItem.type)}
            <h3 class="card-title">${renderRichMath(trItem.title)}</h3>
            ${jumpHtml}
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="icon-action-btn ${isStarred ? "is-starred" : ""}"
              data-action="star"
              data-id="${trItem.id}"
              aria-pressed="${isStarred}"
            >
              ${ICONS.star}
              <span>${escapeHtml(tr(isStarred ? "已收藏" : "收藏"))}</span>
            </button>
          </div>
        </div>

        <div class="scenario-callout">
          <strong>${escapeHtml(tr("破題信號："))}</strong>${renderRichMath(trItem.scenario)}
        </div>

        ${
          trItem.formula
            ? `<div class="equation-slate" data-action="reveal-cloze">
                 <div class="equation-content">${renderLatexDisplay(trItem.formula)}</div>
                 <div class="cloze-veil-pill">${ICONS.eye}<span>${escapeHtml(tr("點擊揭曉二級結論"))}</span></div>
               </div>`
            : ""
        }

        <div class="card-note">${renderRichMath(trItem.detail)}</div>

        ${
          trItem.warning
            ? `<div class="warning-callout"><span class="warning-callout-label">${escapeHtml(tr("易錯與閱卷邊界："))}</span>${renderRichMath(trItem.warning)}</div>`
            : ""
        }
      </article>
    `;
  }

  function renderExampleCard(ex, idx) {
    const qState = state.quizState[ex.id] || {
      selected: new Set(),
      submitted: false,
      showHint: false,
      showSol: false
    };
    const isMulti = Array.isArray(ex.correctOption);
    const hasOptions = Array.isArray(ex.options) && ex.options.length > 0;

    let optionsHtml = "";
    let feedbackHtml = "";

    if (hasOptions) {
      const correctSet = new Set(isMulti ? ex.correctOption : [ex.correctOption]);
      optionsHtml = `<div class="options-stack" role="group" aria-label="${escapeHtml(tr("選擇題選項"))}">`;

      ex.options.forEach((optText, oIdx) => {
        let cls = "option-row-btn";
        let statusTag = "";
        if (qState.submitted) {
          if (correctSet.has(oIdx) && qState.selected.has(oIdx)) {
            cls += " is-correct";
            statusTag = `<span class="option-state-tag">${escapeHtml(tr("正確 ✓"))}</span>`;
          } else if (!correctSet.has(oIdx) && qState.selected.has(oIdx)) {
            cls += " is-wrong";
            statusTag = `<span class="option-state-tag">${escapeHtml(tr("誤選 ✕"))}</span>`;
          } else if (correctSet.has(oIdx) && !qState.selected.has(oIdx)) {
            cls += " is-missed";
            statusTag = `<span class="option-state-tag" style="color:var(--green-text)">${escapeHtml(tr("漏選"))}</span>`;
          }
        } else if (qState.selected.has(oIdx)) {
          cls += " is-selected";
          statusTag = `<span class="option-state-tag" style="color:var(--accent-text)">${escapeHtml(tr("已選"))}</span>`;
        }

        optionsHtml += `
          <button
            type="button"
            class="${cls}"
            data-action="pick-opt"
            data-ex-id="${ex.id}"
            data-opt-idx="${oIdx}"
            data-multi="${isMulti ? "1" : "0"}"
          >
            <span>${renderRichMath(optText)}</span>
            ${statusTag}
          </button>`;
      });
      optionsHtml += `</div>`;

      if (isMulti && !qState.submitted) {
        optionsHtml += `
          <div class="multi-submit-bar">
            <button type="button" class="btn btn--prominent" data-action="submit-multi" data-ex-id="${ex.id}">
              <span>${escapeHtml(tr("核對多選答案（6分制）"))}</span>
            </button>
            <span class="t-footnote t-secondary">${escapeHtml(tr("少選按比例得部分分，有錯選得 0 分"))}</span>
          </div>`;
      }

      if (qState.submitted) {
        const letters = ["A", "B", "C", "D"];
        const rightStr = [...correctSet].map((i) => letters[i]).join("");
        if (!isMulti) {
          const picked = [...qState.selected][0];
          if (correctSet.has(picked)) {
            feedbackHtml = `<div class="quiz-result-banner quiz-result-banner--ok">${escapeHtml(tr(`回答正確（+5 分）· 標準答案：${rightStr}`))}</div>`;
          } else {
            feedbackHtml = `<div class="quiz-result-banner quiz-result-banner--bad">${escapeHtml(tr(`回答有誤 · 正確答案為 ${rightStr}，可展開下方詳解核對步驟。`))}</div>`;
          }
        } else {
          let hasWrong = false;
          let hitCount = 0;
          qState.selected.forEach((i) => {
            if (correctSet.has(i)) hitCount++;
            else hasWrong = true;
          });
          if (hasWrong || hitCount === 0) {
            feedbackHtml = `<div class="quiz-result-banner quiz-result-banner--bad">${escapeHtml(tr(`本題得分：0 / 6 分（存在錯選）· 標準答案：${rightStr}`))}</div>`;
          } else if (hitCount === correctSet.size) {
            feedbackHtml = `<div class="quiz-result-banner quiz-result-banner--ok">${escapeHtml(tr(`滿分通過：6 / 6 分 · 標準答案：${rightStr}`))}</div>`;
          } else {
            const partialScore = correctSet.size === 2 ? 3 : hitCount * 2;
            feedbackHtml = `<div class="quiz-result-banner quiz-result-banner--partial">${escapeHtml(tr(`穩健得分：${partialScore} / 6 分（少選無錯選）· 完整答案：${rightStr}`))}</div>`;
          }
        }
      }
    }

    const targetsHtml = (ex.targetFormulas || [])
      .map((t) => `<span class="signal-pill signal-pill--indigo">${escapeHtml(tr(t))}</span>`)
      .join("");

    const stepsHtml = (ex.steps || []).map((st) => `<li>${renderRichMath(st)}</li>`).join("");

    return `
      <article class="folio-card" id="card-${ex.id}">
        <div class="card-top-row" style="margin-bottom:12px;">
          <div class="card-title-group">
            <span class="signal-pill signal-pill--blue">${escapeHtml(tr(`例題 ${idx + 1} · ${ex.qType}`))}</span>
            <span class="signal-pill signal-pill--orange">${escapeHtml(tr(`難度：${ex.difficulty}`))}</span>
            <h3 class="card-title">${escapeHtml(tr(ex.source))}</h3>
          </div>
          <div class="card-title-group">${targetsHtml}</div>
        </div>

        <div class="example-question">${renderRichMath(ex.question)}</div>
        ${optionsHtml}
        ${feedbackHtml}

        <div class="example-actions-bar">
          <button type="button" class="btn btn--neutral" data-action="toggle-hint" data-ex-id="${ex.id}">
            ${ICONS.lightbulb}
            <span>${escapeHtml(tr(qState.showHint ? "隱藏提示" : "查看提示"))}</span>
          </button>
          <button type="button" class="btn btn--tinted" data-action="toggle-sol" data-ex-id="${ex.id}">
            ${ICONS.doc}
            <span>${escapeHtml(tr(qState.showSol ? "收起詳解" : "展開詳解與秒殺"))}</span>
          </button>
          ${
            qState.submitted
              ? `<button type="button" class="btn btn--neutral" data-action="reset-quiz" data-ex-id="${ex.id}">
                   ${ICONS.reset}
                   <span>${escapeHtml(tr("重新作答"))}</span>
                 </button>`
              : ""
          }
        </div>

        ${
          qState.showHint
            ? `<div class="hint-panel"><strong>${escapeHtml(tr("破題切入點："))}</strong>${renderRichMath(ex.hint)}</div>`
            : ""
        }

        ${
          qState.showSol
            ? `<div class="solution-panel">
                 <div class="answer-chip">${ICONS.check}<span>${escapeHtml(tr("標準答案："))}${renderRichMath(ex.answer)}</span></div>
                 <ol class="steps-ordered">${stepsHtml}</ol>
                 ${
                   ex.fastMethod
                     ? `<div class="fast-method-panel"><span class="fast-method-title">${escapeHtml(tr("秒殺與避坑復盤："))}</span>${renderRichMath(ex.fastMethod)}</div>`
                     : ""
                 }
               </div>`
            : ""
        }
      </article>
    `;
  }

  // ==================== 四大主視圖渲染 ====================
  function renderChapterView() {
    const ch = CHAPTER_MAP.get(state.activeChapterId) || ALL_CHAPTERS[0];
    const chIndex = ALL_CHAPTERS.findIndex((c) => c.id === ch.id);
    const prevCh = chIndex > 0 ? ALL_CHAPTERS[chIndex - 1] : null;
    const nextCh = chIndex < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[chIndex + 1] : null;
    const totalFormulaCount = ch.formulaGroups.reduce((acc, g) => acc + g.items.length, 0);

    const diag = ch.diagramKey && window.CHAPTER_DIAGRAMS ? window.CHAPTER_DIAGRAMS[ch.diagramKey] : null;
    const diagramHtml = diag
      ? `<div class="diagram-disclosure">
           <button type="button" class="diagram-trigger" data-action="toggle-diagram" aria-expanded="${!state.diagramCollapsed}">
             <span class="diagram-trigger-label">${ICONS.graph}<span>${escapeHtml(tr(diag.title))}</span></span>
             <span class="diagram-trigger-state">${escapeHtml(tr(state.diagramCollapsed ? "展開圖解" : "收起圖解"))}</span>
           </button>
           <div class="diagram-panel" ${state.diagramCollapsed ? "hidden" : ""}>
             ${tr(diag.svg)}
             <div class="diagram-caption">${escapeHtml(tr(diag.caption))}</div>
           </div>
         </div>`
      : "";

    let formulasHtml = "";
    if (state.chapterSubTab === "all" || state.chapterSubTab === "formulas") {
      let groups = "";
      ch.formulaGroups.forEach((grp) => {
        groups += `
          <div class="group-eyebrow">${escapeHtml(tr(grp.groupTitle))}</div>
          <div class="card-stack">${grp.items.map((it) => renderFormulaCard(it, false)).join("")}</div>`;
      });
      formulasHtml = `
        <section class="content-section" aria-label="${escapeHtml(tr("核心公式定理"))}">
          <div class="section-header-row">
            <h2 class="t-title-3">${escapeHtml(tr("核心公式與定理"))}</h2>
            <span class="t-footnote t-secondary">${escapeHtml(tr(`共 ${totalFormulaCount} 組核心公式 · 點擊右上「默寫」可遮罩自測`))}</span>
          </div>
          ${groups}
        </section>`;
    }

    let tricksHtml = "";
    if (state.chapterSubTab === "all" || state.chapterSubTab === "tricks") {
      tricksHtml = `
        <section class="content-section" aria-label="${escapeHtml(tr("二級結論與做題技巧"))}">
          <div class="section-header-row">
            <h2 class="t-title-3">${escapeHtml(tr("二級結論與破題技巧"))}</h2>
            <span class="t-footnote t-secondary">${escapeHtml(tr(`本章 ${ch.tricks.length} 條實戰技巧與避坑鐵律`))}</span>
          </div>
          <div class="card-stack">${ch.tricks.map((t) => renderTrickCard(t, false)).join("")}</div>
        </section>`;
    }

    let examplesHtml = "";
    if (state.chapterSubTab === "all" || state.chapterSubTab === "examples") {
      examplesHtml = `
        <section class="content-section" aria-label="${escapeHtml(tr("高考典型例題"))}">
          <div class="section-header-row">
            <h2 class="t-title-3">${escapeHtml(tr("對應高考真題與典型例題"))}</h2>
            <span class="t-footnote t-secondary">${escapeHtml(tr("點擊選項直接作答，支援先看提示再展詳解"))}</span>
          </div>
          <div class="card-stack">${ch.examples.map((ex, i) => renderExampleCard(ex, i)).join("")}</div>
        </section>`;
    }

    const pagerHtml = `
      <nav class="chapter-pager" aria-label="${escapeHtml(tr("章節前後翻頁"))}">
        ${
          prevCh
            ? `<button type="button" class="pager-btn" data-jump-ch="${prevCh.id}">
                 <span class="t-caption-1 t-secondary">← ${escapeHtml(tr(`上一章 · ${prevCh.bookName}`))}</span>
                 <span class="t-headline t-accent">${prevCh.number} ${escapeHtml(tr(prevCh.title))}</span>
               </button>`
            : `<div></div>`
        }
        ${
          nextCh
            ? `<button type="button" class="pager-btn pager-btn--next" data-jump-ch="${nextCh.id}">
                 <span class="t-caption-1 t-secondary">${escapeHtml(tr(`下一章 · ${nextCh.bookName}`))} →</span>
                 <span class="t-headline t-accent">${nextCh.number} ${escapeHtml(tr(nextCh.title))}</span>
               </button>`
            : `<div></div>`
        }
      </nav>`;

    return `
      <div class="${state.clozeMode ? "cloze-mode" : ""}">
        <section class="hero-card">
          <div class="hero-eyebrow-row">
            <span class="hero-eyebrow">${escapeHtml(tr(ch.bookName))} · CHAPTER ${ch.number}</span>
            <span class="t-footnote t-secondary">${escapeHtml(tr(`難度 ${ch.difficulty} / 5`))}</span>
          </div>
          <h1 class="t-title-1 hero-title">${escapeHtml(tr(ch.title))}</h1>
          <p class="hero-subtitle">${escapeHtml(tr(ch.subtitle))}</p>
          <div class="meta-pills">
            <span class="signal-pill signal-pill--green">${escapeHtml(tr(`高考分值：${ch.examScore}（${ch.examFreq}）`))}</span>
            <span class="signal-pill signal-pill--blue">${escapeHtml(tr(ch.module))}</span>
            <span class="signal-pill signal-pill--orange">${escapeHtml(tr(ch.questionSlots))}</span>
          </div>
          <div class="hero-overview-box">
            <strong>${escapeHtml(tr("考情綱領："))}</strong>${renderRichMath(ch.overview)}
          </div>
          ${diagramHtml}
        </section>

        <!-- Apple Equal-Width Noun Segmented Control (segmented-controls.md) -->
        <div class="subview-bar">
          <div class="segmented segmented--full" role="group" aria-label="${escapeHtml(tr("本章內容篩選"))}">
            <button type="button" data-subtab="all" aria-pressed="${state.chapterSubTab === "all"}">${escapeHtml(tr("全部"))}</button>
            <button type="button" data-subtab="formulas" aria-pressed="${state.chapterSubTab === "formulas"}">${escapeHtml(tr("公式"))}</button>
            <button type="button" data-subtab="tricks" aria-pressed="${state.chapterSubTab === "tricks"}">${escapeHtml(tr("技巧"))}</button>
            <button type="button" data-subtab="examples" aria-pressed="${state.chapterSubTab === "examples"}">${escapeHtml(tr("例題"))}</button>
          </div>
          <button type="button" class="btn btn--neutral print-btn-desktop" data-action="print-page">
            ${ICONS.printer}
            <span>${escapeHtml(tr("列印講義"))}</span>
          </button>
        </div>

        ${formulasHtml}
        ${tricksHtml}
        ${examplesHtml}
        ${pagerHtml}
      </div>
    `;
  }

  function renderTricksWallView() {
    const types = [
      { id: "all", label: "全部" },
      { id: "二级结论", label: "二級結論" },
      { id: "秒杀技巧", label: "秒殺" },
      { id: "高频避坑", label: "避坑" },
      { id: "通法套路", label: "通法" }
    ];

    const filtered = ALL_TRICKS_FLAT.filter((t) => {
      const okType = state.tricksTypeFilter === "all" || t.type === state.tricksTypeFilter;
      const okMod = state.tricksModuleFilter === "all" || t.module === state.tricksModuleFilter;
      return okType && okMod;
    });

    return `
      <div class="${state.clozeMode ? "cloze-mode" : ""}">
        <section class="hero-card">
          <span class="hero-eyebrow">TACTICAL COMPENDIUM · 18 CHAPTERS</span>
          <h1 class="t-title-1 hero-title">${escapeHtml(tr("全書二級結論與秒殺技巧牆"))}</h1>
          <p class="hero-subtitle">${escapeHtml(tr(`匯集新高考 5 冊 18 章共 ${ALL_TRICKS_FLAT.length} 條破題大招、二級結論與高頻避坑清單。`))}</p>

          <div style="margin-top:16px;">
            <div class="segmented segmented--full" role="group" aria-label="${escapeHtml(tr("技巧類別篩選"))}">
              ${types
                .map(
                  (tp) =>
                    `<button type="button" data-trick-filter="${tp.id}" aria-pressed="${state.tricksTypeFilter === tp.id}">${escapeHtml(tr(tp.label))}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="scope-chips scope-chips--scroll" style="margin-top:12px;">
            ${window.GAOKAO_BLUEPRINT.modules
              .map(
                (m) =>
                  `<button type="button" class="scope-chip" data-trick-mod="${m.id}" aria-pressed="${state.tricksModuleFilter === m.id}">${escapeHtml(tr(m.name))}</button>`
              )
              .join("")}
          </div>
        </section>

        <div class="section-header-row">
          <h2 class="t-title-3">${escapeHtml(tr(`篩選結果（${filtered.length} 條）`))}</h2>
        </div>
        <div class="card-stack">
          ${filtered.map((t) => renderTrickCard(t, true)).join("")}
        </div>
      </div>
    `;
  }

  function renderFavoritesView() {
    const starredFormulas = ALL_FORMULAS_FLAT.filter((f) => state.starred.has(f.id));
    const starredTricks = ALL_TRICKS_FLAT.filter((t) => state.starred.has(t.id));
    const unmasteredFormulas = ALL_FORMULAS_FLAT.filter((f) => !state.mastered.has(f.id));

    let contentHtml = "";
    if (state.favSubTab === "starred") {
      if (starredFormulas.length === 0 && starredTricks.length === 0) {
        contentHtml = `
          <div class="empty-card">
            <h2 class="t-title-3" style="margin:0 0 8px;">${escapeHtml(tr("尚未收藏重點公式或技巧"))}</h2>
            <p class="t-subhead t-secondary" style="margin:0 0 18px;">${escapeHtml(tr("在章節閱讀時點擊卡片上的「收藏」，即可將易忘公式與秒殺結論匯集於此，考前配合「默寫」極速複習。"))}</p>
            <button type="button" class="btn btn--prominent" data-jump-ch="${state.activeChapterId}">
              <span>${escapeHtml(tr("前往章節開始複習"))}</span>
            </button>
          </div>`;
      } else {
        if (starredFormulas.length > 0) {
          contentHtml += `
            <section class="content-section">
              <div class="section-header-row"><h2 class="t-title-3">${escapeHtml(tr(`收藏的公式定理（${starredFormulas.length}）`))}</h2></div>
              <div class="card-stack">${starredFormulas.map((f) => renderFormulaCard(f, true)).join("")}</div>
            </section>`;
        }
        if (starredTricks.length > 0) {
          contentHtml += `
            <section class="content-section">
              <div class="section-header-row"><h2 class="t-title-3">${escapeHtml(tr(`收藏的二級結論與技巧（${starredTricks.length}）`))}</h2></div>
              <div class="card-stack">${starredTricks.map((t) => renderTrickCard(t, true)).join("")}</div>
            </section>`;
        }
      }
    } else {
      if (unmasteredFormulas.length === 0) {
        contentHtml = `
          <div class="empty-card">
            <h2 class="t-title-3" style="margin:0 0 8px;">${escapeHtml(tr("全書 95 組核心公式已全部通關！"))}</h2>
            <p class="t-subhead t-secondary" style="margin:0;">${escapeHtml(tr("可開啟頂部「默寫」遮罩進行全盲抽查檢驗。"))}</p>
          </div>`;
      } else {
        contentHtml = `
          <section class="content-section">
            <div class="section-header-row">
              <h2 class="t-title-3">${escapeHtml(tr(`待攻克的未掌握公式（${unmasteredFormulas.length}）`))}</h2>
              <span class="t-footnote t-secondary">${escapeHtml(tr("點擊「標記掌握」將其移出待辦清單"))}</span>
            </div>
            <div class="card-stack">${unmasteredFormulas.map((f) => renderFormulaCard(f, true)).join("")}</div>
          </section>`;
      }
    }

    return `
      <div class="${state.clozeMode ? "cloze-mode" : ""}">
        <section class="hero-card">
          <span class="hero-eyebrow">PERSONAL STUDY DECK</span>
          <h1 class="t-title-1 hero-title">${escapeHtml(tr("重點收藏與薄弱攻克本"))}</h1>
          <p class="hero-subtitle">${escapeHtml(tr("進度自動保存於本機瀏覽器，支援搭配頂部「默寫」按鈕進行考前主動回憶訓練。"))}</p>
          <div style="margin-top:16px;">
            <div class="segmented segmented--full" role="group" aria-label="${escapeHtml(tr("收藏與待攻克切換"))}">
              <button type="button" data-fav-tab="starred" aria-pressed="${state.favSubTab === "starred"}">
                ${escapeHtml(tr(`重點收藏 (${starredFormulas.length + starredTricks.length})`))}
              </button>
              <button type="button" data-fav-tab="unmastered" aria-pressed="${state.favSubTab === "unmastered"}">
                ${escapeHtml(tr(`未掌握公式 (${unmasteredFormulas.length})`))}
              </button>
            </div>
          </div>
        </section>
        ${contentHtml}
      </div>
    `;
  }

  function renderBlueprintView() {
    const bp = window.GAOKAO_BLUEPRINT;
    const modulesReal = bp.modules.filter((m) => m.id !== "all");

    return `
      <div>
        <section class="hero-card">
          <span class="hero-eyebrow">NEW GAOKAO 19-QUESTION STRUCTURE</span>
          <h1 class="t-title-1 hero-title">${escapeHtml(tr("大陸新高考數學 · 19題考情全景"))}</h1>
          <p class="hero-subtitle">${escapeHtml(tr(`${bp.meta.curriculum} · ${bp.meta.examFormat}`))}</p>
        </section>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">150 ${escapeHtml(tr("分"))}</div>
            <div class="t-footnote t-secondary" style="margin-top:4px;">${escapeHtml(tr("滿分總分 · 120 分鐘"))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">8+3+3+5</div>
            <div class="t-footnote t-secondary" style="margin-top:4px;">${escapeHtml(tr("單選·多選·填空·解答"))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">73 : 77</div>
            <div class="t-footnote t-secondary" style="margin-top:4px;">${escapeHtml(tr("選填 73 分 : 解答 77 分"))}</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">5${escapeHtml(tr("冊"))}18${escapeHtml(tr("章"))}</div>
            <div class="t-footnote t-secondary" style="margin-top:4px;">${escapeHtml(tr(`${ALL_FORMULAS_FLAT.length} 公式 · ${ALL_TRICKS_FLAT.length} 技巧`))}</div>
          </div>
        </div>

        <section class="folio-card content-section">
          <h2 class="t-title-3" style="margin:0 0 12px;">${escapeHtml(tr("七大知識模塊分值比重與章節直達"))}</h2>
          ${modulesReal
            .map((m) => {
              const chips = (m.chapters || [])
                .map((cid) => {
                  const c = CHAPTER_MAP.get(cid);
                  return c
                    ? `<button type="button" class="chapter-jump-pill" data-jump-ch="${c.id}"><span>${c.number} ${escapeHtml(tr(c.title))}</span>${ICONS.chevronRight}</button>`
                    : "";
                })
                .join("");
              return `
                <div class="module-dist-row">
                  <div class="module-dist-head">
                    <span class="t-headline">${escapeHtml(tr(m.name))}</span>
                    <span class="t-subhead t-accent" style="font-weight:700;">${escapeHtml(tr(m.scoreRange))}（~${m.percent}%）</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${Math.min(m.percent * 3.5, 100)}%"></div>
                  </div>
                  <div class="chip-flow">${chips}</div>
                </div>`;
            })
            .join("")}
        </section>

        <section class="content-section">
          <div class="section-header-row">
            <h2 class="t-title-3">${escapeHtml(tr("全卷四大題型時間分配與搶分策略"))}</h2>
          </div>
          <div class="card-stack">
            ${bp.paperStructure
              .map((ps) => {
                const chips = (ps.linkedChapters || [])
                  .map((cid) => {
                    const c = CHAPTER_MAP.get(cid);
                    return c
                      ? `<button type="button" class="chapter-jump-pill" data-jump-ch="${c.id}"><span>${c.number} ${escapeHtml(tr(c.title))}</span>${ICONS.chevronRight}</button>`
                      : "";
                  })
                  .join("");
                return `
                  <article class="folio-card">
                    <div class="card-top-row" style="margin-bottom:8px;">
                      <h3 class="card-title">${escapeHtml(tr(ps.section))}</h3>
                      <span class="signal-pill signal-pill--green">${escapeHtml(tr(ps.score))}</span>
                    </div>
                    <div class="t-footnote t-accent" style="font-weight:600; margin-bottom:10px;">
                      ${escapeHtml(tr(`${ps.count} · ${ps.timeTarget}`))}
                    </div>
                    <div class="card-note" style="margin-bottom:12px;">${renderRichMath(ps.strategy)}</div>
                    <div class="chip-flow">${chips}</div>
                  </article>`;
              })
              .join("")}
          </div>
        </section>

        <section class="content-section">
          <div class="section-header-row">
            <h2 class="t-title-3">${escapeHtml(tr("考場全局四大通用高分心法"))}</h2>
          </div>
          <div class="card-stack">
            ${bp.universalTactics
              .map(
                (ut) => `
                  <article class="folio-card">
                    <div class="card-title-group" style="margin-bottom:10px;">
                      <span class="signal-pill signal-pill--blue">${escapeHtml(tr(ut.tag))}</span>
                      <h3 class="card-title">${escapeHtml(tr(ut.title))}</h3>
                    </div>
                    <div class="card-note">${renderRichMath(ut.desc)}</div>
                  </article>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderApp() {
    const splitEl = document.getElementById("workspaceSplit");
    const canvas = document.getElementById("mainCanvas");
    splitEl.classList.toggle("split--full", state.view !== "chapter");

    if (state.view === "chapter") {
      canvas.innerHTML = renderChapterView();
    } else if (state.view === "tricks") {
      canvas.innerHTML = renderTricksWallView();
    } else if (state.view === "favorites") {
      canvas.innerHTML = renderFavoritesView();
    } else {
      canvas.innerHTML = renderBlueprintView();
    }

    refreshChrome();
    renderNavigationLists();
  }

  // ==================== iOS Bottom Sheets 控制（確保同一時間僅開啟一個 Sheet） ====================
  function openChapterSheet() {
    closeSearchSheet();
    const overlay = document.getElementById("chapterSheetOverlay");
    const btn = document.getElementById("openChapterSheetBtn");
    overlay.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    renderNavigationLists();
    setTimeout(() => {
      const currentRow = overlay.querySelector('[aria-current="true"]');
      if (currentRow) currentRow.scrollIntoView({ block: "center" });
    }, 30);
  }

  function closeChapterSheet() {
    const overlay = document.getElementById("chapterSheetOverlay");
    const btn = document.getElementById("openChapterSheetBtn");
    overlay.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }

  const QUICK_SEARCH_KEYWORDS = [
    "极化恒等式",
    "外接球",
    "错位相减",
    "裂项相消",
    "切线放缩",
    "点差法",
    "焦点弦",
    "全概率",
    "法向量",
    "奇函数",
    "基本不等式",
    "独立性检验"
  ];

  const SEARCH_INDEX = (function buildIndex() {
    const entries = [];
    ALL_CHAPTERS.forEach((ch) => {
      entries.push({
        kind: "章節",
        chapterId: ch.id,
        cardId: null,
        title: `${ch.number} ${ch.title}`,
        snippet: `${ch.bookName} · ${ch.subtitle}`,
        haystack: `${ch.number} ${ch.title} ${ch.subtitle} ${ch.overview} ${ch.bookName} ${ch.module}`.toLowerCase()
      });
      ch.formulaGroups.forEach((g) => {
        g.items.forEach((f) => {
          entries.push({
            kind: "公式",
            chapterId: ch.id,
            cardId: f.id,
            title: f.name,
            snippet: `第${ch.number}章 ${ch.title} · ${(f.note || "").replace(/\$[^$]+\$/g, "")}`,
            haystack: `${f.name} ${f.tag} ${f.note || ""} ${f.latex} ${ch.title}`.toLowerCase()
          });
        });
      });
      ch.tricks.forEach((t) => {
        entries.push({
          kind: t.type,
          chapterId: ch.id,
          cardId: t.id,
          title: t.title.replace(/\$[^$]+\$/g, ""),
          snippet: `第${ch.number}章 ${ch.title} · ${t.scenario.replace(/\$[^$]+\$/g, "")}`,
          haystack: `${t.title} ${t.type} ${t.scenario} ${t.detail} ${t.warning || ""} ${ch.title}`.toLowerCase()
        });
      });
      ch.examples.forEach((ex) => {
        entries.push({
          kind: "例題",
          chapterId: ch.id,
          cardId: ex.id,
          title: `${ex.source}（${ex.qType}）`,
          snippet: `第${ch.number}章 ${ch.title} · ${(ex.targetFormulas || []).join(" / ")}`,
          haystack: `${ex.source} ${ex.question} ${(ex.targetFormulas || []).join(" ")} ${ex.fastMethod || ""} ${ch.title}`.toLowerCase()
        });
      });
    });
    return entries;
  })();

  function renderSearchResults(rawQuery) {
    const listEl = document.getElementById("searchResultsList");
    const clearBtn = document.getElementById("clearSearchInputBtn");
    if (clearBtn) clearBtn.hidden = !rawQuery;

    const qSimp = (window.ZH_CONVERT ? window.ZH_CONVERT.toSimp(rawQuery) : rawQuery).trim().toLowerCase();

    const items = !qSimp
      ? SEARCH_INDEX.filter((e) => e.kind === "章節")
      : SEARCH_INDEX.filter((e) => qSimp.split(/\s+/).every((tm) => e.haystack.includes(tm))).slice(0, 32);

    if (items.length === 0) {
      listEl.innerHTML = `
        <div class="empty-card">
          <div class="t-headline">${escapeHtml(tr("找不到相符的公式或技巧"))}</div>
          <p class="t-subhead t-secondary" style="margin:6px 0 0;">${escapeHtml(tr("請嘗試搜尋「極化」「外接球」「錯位」「切線」「正態」或「離心率」。"))}</p>
        </div>`;
      return;
    }

    listEl.innerHTML = `<div class="list">${items
      .map(
        (h) => `
          <button type="button" class="list-row" data-hit-ch="${h.chapterId}" data-hit-card="${h.cardId || ""}">
            <div style="min-width:0; flex:1;">
              <div class="t-headline" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(tr(h.title.replace(/\*\*/g, "")))}</div>
              <div class="t-caption-1 t-secondary" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">${escapeHtml(tr(h.snippet.replace(/\*\*/g, "")))}</div>
            </div>
            <span class="signal-pill signal-pill--blue" style="flex-shrink:0;">${escapeHtml(tr(h.kind))}</span>
          </button>`
      )
      .join("")}</div>`;
  }

  function openSearchSheet() {
    closeChapterSheet();
    const overlay = document.getElementById("searchSheetOverlay");
    const input = document.getElementById("globalSearchInput");
    const tagsEl = document.getElementById("searchQuickTags");
    overlay.hidden = false;

    tagsEl.innerHTML = QUICK_SEARCH_KEYWORDS.map(
      (kw) => `<button type="button" class="scope-chip" data-quick-kw="${escapeHtml(tr(kw))}">${escapeHtml(tr(kw))}</button>`
    ).join("");

    renderSearchResults(input.value);
    setTimeout(() => input.focus(), 40);
  }

  function closeSearchSheet() {
    document.getElementById("searchSheetOverlay").hidden = true;
  }

  // 支援 iOS 手勢下滑關閉底部面板 (sheets.md › Support swiping to dismiss a sheet)
  function attachSwipeToDismiss(grabberEl, panelEl, closeFn) {
    let startY = 0;
    let deltaY = 0;
    let dragging = false;

    grabberEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        startY = e.touches[0].clientY;
        deltaY = 0;
        dragging = true;
        panelEl.style.transition = "none";
      },
      { passive: true }
    );

    grabberEl.addEventListener(
      "touchmove",
      (e) => {
        if (!dragging) return;
        deltaY = Math.max(0, e.touches[0].clientY - startY);
        panelEl.style.transform = `translateY(${deltaY}px)`;
      },
      { passive: true }
    );

    grabberEl.addEventListener("touchend", () => {
      if (!dragging) return;
      dragging = false;
      panelEl.style.transition = "";
      panelEl.style.transform = "";
      if (deltaY > 72) {
        closeFn();
      }
    });
  }

  function jumpToChapterAndCard(chId, cardId) {
    state.view = "chapter";
    state.activeChapterId = chId;
    state.chapterSubTab = "all";
    localStorage.setItem(STORAGE_KEYS.lastChapter, chId);
    closeChapterSheet();
    closeSearchSheet();
    renderApp();

    if (cardId) {
      setTimeout(() => {
        const el = document.getElementById(`card-${cardId}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("highlight-flash");
          setTimeout(() => el.classList.remove("highlight-flash"), 1600);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // ==================== 事件綁定 ====================
  function bindEvents() {
    // 頂部與底部主視圖導覽
    document.querySelectorAll(".nav-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        renderApp();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (tab.dataset.tabAction === "search") {
          openSearchSheet();
          return;
        }
        if (tab.dataset.tabView) {
          state.view = tab.dataset.tabView;
          renderApp();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    document.getElementById("brandHome").addEventListener("click", () => {
      state.view = "chapter";
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 默寫開關
    document.getElementById("clozeToolbarBtn").addEventListener("click", () => {
      state.clozeMode = !state.clozeMode;
      renderApp();
      showFeedback(state.clozeMode ? "已開啟背誦默寫遮罩：點擊任意公式即可揭曉" : "已關閉背誦默寫遮罩");
    });

    // 繁簡切換
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.langBtn;
        if (state.lang === nextLang) return;
        state.lang = nextLang;
        localStorage.setItem(STORAGE_KEYS.lang, state.lang);
        renderApp();
        showFeedback(state.lang === "trad" ? "已切換為繁體中文" : "已切换为大陆高考原版简体");
      });
    });

    // 桌面側邊欄點擊
    document.getElementById("desktopSidebar").addEventListener("click", (e) => {
      const modChip = e.target.closest("[data-mod-id]");
      if (modChip) {
        state.sidebarModule = modChip.dataset.modId;
        renderNavigationLists();
        return;
      }
      const chItem = e.target.closest("[data-select-ch]");
      if (chItem) {
        jumpToChapterAndCard(chItem.dataset.selectCh, null);
      }
    });

    // 手機章節目錄 Sheet
    document.getElementById("openChapterSheetBtn").addEventListener("click", openChapterSheet);
    document.getElementById("closeChapterSheetBtn").addEventListener("click", closeChapterSheet);
    document.getElementById("chapterSheetOverlay").addEventListener("click", (e) => {
      if (e.target.id === "chapterSheetOverlay") {
        closeChapterSheet();
        return;
      }
      const modChip = e.target.closest("[data-mod-id]");
      if (modChip) {
        state.sidebarModule = modChip.dataset.modId;
        renderNavigationLists();
        return;
      }
      const chRow = e.target.closest("[data-select-ch]");
      if (chRow) {
        jumpToChapterAndCard(chRow.dataset.selectCh, null);
      }
    });

    attachSwipeToDismiss(
      document.getElementById("chapterSheetGrabber"),
      document.getElementById("chapterSheetPanel"),
      closeChapterSheet
    );

    // 搜尋 Sheet
    document.getElementById("openSearchDesktopBtn").addEventListener("click", openSearchSheet);
    document.getElementById("closeSearchSheetBtn").addEventListener("click", closeSearchSheet);
    document.getElementById("clearSearchInputBtn").addEventListener("click", () => {
      const inp = document.getElementById("globalSearchInput");
      inp.value = "";
      renderSearchResults("");
      inp.focus();
    });

    document.getElementById("searchSheetOverlay").addEventListener("click", (e) => {
      if (e.target.id === "searchSheetOverlay") {
        closeSearchSheet();
        return;
      }
      const qChip = e.target.closest("[data-quick-kw]");
      if (qChip) {
        const inp = document.getElementById("globalSearchInput");
        inp.value = qChip.dataset.quickKw;
        renderSearchResults(inp.value);
        return;
      }
      const hitRow = e.target.closest("[data-hit-ch]");
      if (hitRow) {
        jumpToChapterAndCard(hitRow.dataset.hitCh, hitRow.dataset.hitCard || null);
      }
    });

    document.getElementById("globalSearchInput").addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    attachSwipeToDismiss(
      document.getElementById("searchSheetGrabber"),
      document.getElementById("searchSheetPanel"),
      closeSearchSheet
    );

    // 主內容區事件委託
    document.getElementById("mainCanvas").addEventListener("click", (e) => {
      const subBtn = e.target.closest("[data-subtab]");
      if (subBtn) {
        state.chapterSubTab = subBtn.dataset.subtab;
        renderApp();
        return;
      }

      const tfBtn = e.target.closest("[data-trick-filter]");
      if (tfBtn) {
        state.tricksTypeFilter = tfBtn.dataset.trickFilter;
        renderApp();
        return;
      }

      const tmBtn = e.target.closest("[data-trick-mod]");
      if (tmBtn) {
        state.tricksModuleFilter = tmBtn.dataset.trickMod;
        renderApp();
        return;
      }

      const favBtn = e.target.closest("[data-fav-tab]");
      if (favBtn) {
        state.favSubTab = favBtn.dataset.favTab;
        renderApp();
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-ch]");
      if (jumpBtn) {
        jumpToChapterAndCard(jumpBtn.dataset.jumpCh, null);
        return;
      }

      const actEl = e.target.closest("[data-action]");
      if (!actEl) return;
      const action = actEl.dataset.action;

      if (action === "reveal-cloze") {
        if (state.clozeMode) {
          actEl.classList.toggle("cloze-revealed");
        }
      } else if (action === "toggle-diagram") {
        state.diagramCollapsed = !state.diagramCollapsed;
        renderApp();
      } else if (action === "print-page") {
        window.print();
      } else if (action === "star") {
        const id = actEl.dataset.id;
        if (state.starred.has(id)) {
          state.starred.delete(id);
          showFeedback("已移出重點收藏");
        } else {
          state.starred.add(id);
          showFeedback("已加入重點收藏");
        }
        saveSet(STORAGE_KEYS.starred, state.starred);
        renderApp();
      } else if (action === "master") {
        const id = actEl.dataset.id;
        if (state.mastered.has(id)) {
          state.mastered.delete(id);
        } else {
          state.mastered.add(id);
          showFeedback("已標記掌握，進度已更新");
        }
        saveSet(STORAGE_KEYS.mastered, state.mastered);
        renderApp();
      } else if (action === "copy-latex") {
        const latex = actEl.dataset.latex;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(latex).then(() => showFeedback("已複製 LaTeX 公式原始碼"));
        } else {
          showFeedback("已複製 LaTeX");
        }
      } else if (action === "pick-opt") {
        const exId = actEl.dataset.exId;
        const optIdx = Number(actEl.dataset.optIdx);
        const isMulti = actEl.dataset.multi === "1";
        if (!state.quizState[exId]) {
          state.quizState[exId] = { selected: new Set(), submitted: false, showHint: false, showSol: false };
        }
        const qs = state.quizState[exId];
        if (qs.submitted) return;
        if (!isMulti) {
          qs.selected = new Set([optIdx]);
          qs.submitted = true;
        } else {
          if (qs.selected.has(optIdx)) qs.selected.delete(optIdx);
          else qs.selected.add(optIdx);
        }
        renderApp();
      } else if (action === "submit-multi") {
        const exId = actEl.dataset.exId;
        if (!state.quizState[exId] || state.quizState[exId].selected.size === 0) {
          showFeedback("請至少選擇一個選項再核對");
          return;
        }
        state.quizState[exId].submitted = true;
        renderApp();
      } else if (action === "reset-quiz") {
        const exId = actEl.dataset.exId;
        if (state.quizState[exId]) {
          state.quizState[exId].selected = new Set();
          state.quizState[exId].submitted = false;
        }
        renderApp();
      } else if (action === "toggle-hint") {
        const exId = actEl.dataset.exId;
        if (!state.quizState[exId]) {
          state.quizState[exId] = { selected: new Set(), submitted: false, showHint: false, showSol: false };
        }
        state.quizState[exId].showHint = !state.quizState[exId].showHint;
        renderApp();
      } else if (action === "toggle-sol") {
        const exId = actEl.dataset.exId;
        if (!state.quizState[exId]) {
          state.quizState[exId] = { selected: new Set(), submitted: false, showHint: false, showSol: false };
        }
        state.quizState[exId].showSol = !state.quizState[exId].showSol;
        renderApp();
      }
    });

    // 全局鍵盤快捷鍵 ⌘K / "/" / Escape
    document.addEventListener("keydown", (e) => {
      const searchOverlay = document.getElementById("searchSheetOverlay");
      const chOverlay = document.getElementById("chapterSheetOverlay");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (searchOverlay.hidden) openSearchSheet();
        else closeSearchSheet();
      } else if (e.key === "/" && searchOverlay.hidden && chOverlay.hidden && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        openSearchSheet();
      } else if (e.key === "Escape") {
        if (!searchOverlay.hidden) closeSearchSheet();
        if (!chOverlay.hidden) closeChapterSheet();
      }
    });
  }

  bindEvents();
  renderApp();
})();
