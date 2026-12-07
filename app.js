const STORAGE_KEYS = {
  theme: "mishkat_theme_v1",
  brightness: "mishkat_brightness_v1",
  khatmah: "mishkat_khatmah_v1",
  lastSurah: "mishkat_last_surah_v1",
  fontSize: "mishkat_font_size_v1",
  adhkarCounts: "mishkat_adhkar_counts_v1",
  ruqyahCounts: "mishkat_ruqyah_counts_v1"
};

const state = {
  activeTab: "quran",
  surahFilter: "all",
  surahQuery: "",
  currentSurah: null,
  fontSize: 1.55,
  completedSurahs: [],
  reciters: [],
  selectedReciter: null,
  selectedReciterSurah: 1,
  adhkarPeriod: "morning",
  adhkarCounts: {},
  ruqyahCounts: {}
};

const surahCache = new Map();

const el = {
  brightnessOverlay: document.getElementById("brightnessOverlay"),
  brightnessPanel: document.getElementById("brightnessPanel"),
  brightnessBtn: document.getElementById("brightnessBtn"),
  brightnessRange: document.getElementById("brightnessRange"),
  brightnessValue: document.getElementById("brightnessValue"),
  brightnessResetBtn: document.getElementById("brightnessResetBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  themeIcon: document.getElementById("themeIcon"),
  offlineBanner: document.getElementById("offlineBanner"),
  toast: document.getElementById("toast"),

  khatmahBar: document.getElementById("khatmahBar"),
  khatmahPercent: document.getElementById("khatmahPercent"),
  resumeLastBtn: document.getElementById("resumeLastBtn"),
  resetKhatmahBtn: document.getElementById("resetKhatmahBtn"),
  surahSearchInput: document.getElementById("surahSearchInput"),
  surahListView: document.getElementById("surahListView"),
  surahReaderView: document.getElementById("surahReaderView"),
  backToSurahsBtn: document.getElementById("backToSurahsBtn"),
  readerSurahName: document.getElementById("readerSurahName"),
  readerSurahMeta: document.getElementById("readerSurahMeta"),
  fontDecBtn: document.getElementById("fontDecBtn"),
  fontIncBtn: document.getElementById("fontIncBtn"),
  toggleSurahDoneBtn: document.getElementById("toggleSurahDoneBtn"),
  readerStatus: document.getElementById("readerStatus"),
  basmalaBanner: document.getElementById("basmalaBanner"),
  ayahsContainer: document.getElementById("ayahsContainer"),
  prevSurahBtn: document.getElementById("prevSurahBtn"),
  nextSurahBtn: document.getElementById("nextSurahBtn"),

  recitersCountBadge: document.getElementById("recitersCountBadge"),
  reciterSearchInput: document.getElementById("reciterSearchInput"),
  reciterSelect: document.getElementById("reciterSelect"),
  reciterSurahSelect: document.getElementById("reciterSurahSelect"),
  recitersStatus: document.getElementById("recitersStatus"),
  featuredRecitersGrid: document.getElementById("featuredRecitersGrid"),

  adhkarMorningBtn: document.getElementById("adhkarMorningBtn"),
  adhkarEveningBtn: document.getElementById("adhkarEveningBtn"),
  resetAdhkarCountersBtn: document.getElementById("resetAdhkarCountersBtn"),
  adhkarList: document.getElementById("adhkarList"),
  ruqyahList: document.getElementById("ruqyahList"),

  audioPlayerBar: document.getElementById("audioPlayerBar"),
  audioElement: document.getElementById("audioElement"),
  playerTitle: document.getElementById("playerTitle"),
  playerSub: document.getElementById("playerSub"),
  playerPrevBtn: document.getElementById("playerPrevBtn"),
  playerPlayPauseBtn: document.getElementById("playerPlayPauseBtn"),
  playerNextBtn: document.getElementById("playerNextBtn"),
  playerCurrentTime: document.getElementById("playerCurrentTime"),
  playerSeekBar: document.getElementById("playerSeekBar"),
  playerDuration: document.getElementById("playerDuration"),

  supportOpenBtn: document.getElementById("supportOpenBtn"),
  supportCloseBtn: document.getElementById("supportCloseBtn"),
  supportModal: document.getElementById("supportModal")
};

function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.toast.classList.add("hidden"), 2200);
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function loadSavedState() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  const savedBrightness = Number(localStorage.getItem(STORAGE_KEYS.brightness));
  if (savedBrightness >= 35 && savedBrightness <= 100) {
    applyBrightness(savedBrightness);
  } else {
    applyBrightness(100);
  }

  const savedFont = Number(localStorage.getItem(STORAGE_KEYS.fontSize));
  if (savedFont >= 1.1 && savedFont <= 2.6) {
    state.fontSize = savedFont;
    document.documentElement.style.setProperty("--ayah-size", `${state.fontSize}rem`);
  }

  try {
    const k = JSON.parse(localStorage.getItem(STORAGE_KEYS.khatmah) || "[]");
    if (Array.isArray(k)) state.completedSurahs = k;
  } catch { state.completedSurahs = []; }

  try {
    state.adhkarCounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.adhkarCounts) || "{}") || {};
  } catch { state.adhkarCounts = {}; }

  try {
    state.ruqyahCounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.ruqyahCounts) || "{}") || {};
  } catch { state.ruqyahCounts = {}; }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  el.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

function applyBrightness(val) {
  const cleanVal = Math.max(35, Math.min(100, Number(val) || 100));
  const overlayOpacity = ((100 - cleanVal) / 100) * 0.72;
  document.documentElement.style.setProperty("--brightness-opacity", overlayOpacity.toFixed(3));
  el.brightnessRange.value = String(cleanVal);
  el.brightnessValue.textContent = `${cleanVal}%`;
  localStorage.setItem(STORAGE_KEYS.brightness, String(cleanVal));
}

function updateNetworkBanner() {
  if (navigator.onLine) {
    el.offlineBanner.classList.add("hidden");
  } else {
    el.offlineBanner.classList.remove("hidden");
  }
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  if (tabName === "reciters" && state.reciters.length === 0) {
    loadReciters();
  }
}

function updateKhatmahUI() {
  const total = SURAHS_META.length;
  const doneCount = state.completedSurahs.length;
  const pct = Math.round((doneCount / total) * 100);
  el.khatmahBar.style.width = `${pct}%`;
  el.khatmahPercent.textContent = `${pct}% (${doneCount} / ${total})`;

  const lastId = Number(localStorage.getItem(STORAGE_KEYS.lastSurah));
  if (lastId >= 1 && lastId <= 114) {
    const s = SURAHS_META.find((item) => item.number === lastId);
    if (s) {
      el.resumeLastBtn.textContent = `متابعة: ${s.name}`;
      el.resumeLastBtn.classList.remove("hidden");
    }
  } else {
    el.resumeLastBtn.classList.add("hidden");
  }
}

function toggleSurahCompleted(surahNum, event) {
  if (event) event.stopPropagation();
  const idx = state.completedSurahs.indexOf(surahNum);
  if (idx >= 0) {
    state.completedSurahs.splice(idx, 1);
    showToast("تمت إزالة السورة من المكتمل");
  } else {
    state.completedSurahs.push(surahNum);
    showToast("تمت إضافة السورة إلى الختمة ✓");
  }
  localStorage.setItem(STORAGE_KEYS.khatmah, JSON.stringify(state.completedSurahs));
  updateKhatmahUI();
  renderSurahList();
  if (state.currentSurah === surahNum) {
    syncReaderDoneBtn();
  }
}

function syncReaderDoneBtn() {
  const isDone = state.completedSurahs.includes(state.currentSurah);
  el.toggleSurahDoneBtn.textContent = isDone ? "مكتملة ✓" : "تحديد كمكتملة";
}

function renderSurahList() {
  const q = state.surahQuery.trim();
  const filtered = SURAHS_META.filter((s) => {
    const isDone = state.completedSurahs.includes(s.number);
    if (state.surahFilter === "done" && !isDone) return false;
    if (state.surahFilter === "remaining" && isDone) return false;
    if (!q) return true;
    return s.name.includes(q) || String(s.number) === q;
  });

  if (filtered.length === 0) {
    el.surahListView.innerHTML = `<div class="status-box">لا توجد سور مطابقة لبحثك.</div>`;
    return;
  }

  el.surahListView.innerHTML = filtered.map((s) => {
    const isDone = state.completedSurahs.includes(s.number);
    return `
      <div class="surah-card ${isDone ? "completed" : ""}" data-surah="${s.number}">
        <div class="surah-num-badge">${s.number}</div>
        <div class="surah-info">
          <h3 class="surah-name">${s.name}</h3>
          <span class="surah-meta">${s.revelation} • ${s.ayahs} آية</span>
        </div>
        <button class="check-toggle" type="button" title="تحديد كمكتملة" data-toggle-done="${s.number}">
          ${isDone ? "✓" : ""}
        </button>
      </div>
    `;
  }).join("");

  el.surahListView.querySelectorAll(".surah-card").forEach((card) => {
    card.addEventListener("click", () => openSurahReader(Number(card.dataset.surah)));
  });

  el.surahListView.querySelectorAll("[data-toggle-done]").forEach((btn) => {
    btn.addEventListener("click", (e) => toggleSurahCompleted(Number(btn.dataset.toggleDone), e));
  });
}

async function openSurahReader(surahNum) {
  const meta = SURAHS_META.find((s) => s.number === surahNum);
  if (!meta) return;

  state.currentSurah = surahNum;
  localStorage.setItem(STORAGE_KEYS.lastSurah, String(surahNum));
  updateKhatmahUI();
  syncReaderDoneBtn();

  el.surahListView.classList.add("hidden");
  el.surahReaderView.classList.remove("hidden");
  el.readerSurahName.textContent = `سورة ${meta.name}`;
  el.readerSurahMeta.textContent = `${meta.revelation} • ${meta.ayahs} آية`;
  el.basmalaBanner.classList.toggle("hidden", surahNum === 1 || surahNum === 9);
  el.prevSurahBtn.disabled = surahNum <= 1;
  el.nextSurahBtn.disabled = surahNum >= 114;

  if (surahCache.has(surahNum)) {
    el.readerStatus.classList.add("hidden");
    renderAyahs(surahCache.get(surahNum));
    return;
  }

  el.ayahsContainer.innerHTML = "";
  el.readerStatus.classList.remove("hidden");
  el.readerStatus.textContent = "جاري تحميل نص السورة...";

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
    if (!res.ok) throw new Error("Network error");
    const json = await res.json();
    const ayahs = json?.data?.ayahs || [];
    if (!ayahs.length) throw new Error("Empty data");
    surahCache.set(surahNum, ayahs);
    el.readerStatus.classList.add("hidden");
    renderAyahs(ayahs);
  } catch {
    el.readerStatus.textContent = "تعذر تحميل نص السورة حاليًا. يرجى التحقق من الاتصال بالإنترنت والمحاولة مرة أخرى.";
  }
}

function renderAyahs(ayahs) {
  el.ayahsContainer.innerHTML = ayahs
    .map((a) => `<span>${a.text}</span><span class="ayah-num">${a.numberInSurah}</span>`)
    .join(" ");
}

function closeSurahReader() {
  state.currentSurah = null;
  el.surahReaderView.classList.add("hidden");
  el.surahListView.classList.remove("hidden");
  renderSurahList();
}

function populateSurahSelects() {
  const optionsHtml = SURAHS_META.map((s) => `<option value="${s.number}">${s.number}. ${s.name}</option>`).join("");
  el.reciterSurahSelect.innerHTML = optionsHtml;
  el.reciterSurahSelect.value = String(state.selectedReciterSurah);
}

async function loadReciters() {
  el.recitersStatus.classList.remove("hidden");
  el.recitersStatus.textContent = "جاري جلب قائمة القراء والشيوخ...";
  try {
    const res = await fetch("https://www.mp3quran.net/api/v3/reciters?language=ar");
    if (!res.ok) throw new Error("Failed to fetch reciters");
    const data = await res.json();
    const list = Array.isArray(data?.reciters) ? data.reciters : [];

    const validReciters = list
      .map((r) => {
        const moshaf = Array.isArray(r.moshaf) && r.moshaf.length > 0 ? r.moshaf[0] : null;
        if (!moshaf || !moshaf.server) return null;
        return {
          id: r.id,
          name: r.name,
          moshafName: moshaf.name || "حفص عن عاصم",
          server: moshaf.server.endsWith("/") ? moshaf.server : `${moshaf.server}/`,
          surahList: String(moshaf.surah_list || "").split(",").map((x) => Number(x.trim())).filter(Boolean)
        };
      })
      .filter(Boolean);

    state.reciters = validReciters;
    el.recitersCountBadge.textContent = `${validReciters.length} قارئ متاح`;
    el.recitersStatus.classList.add("hidden");
    renderRecitersFilter("");
  } catch {
    el.recitersCountBadge.textContent = "غير متاح";
    el.recitersStatus.textContent = "تعذر تحميل قائمة القراء حاليًا. تأكد من اتصالك بالإنترنت.";
  }
}

function renderRecitersFilter(query) {
  const q = query.trim();
  const filtered = q
    ? state.reciters.filter((r) => r.name.includes(q) || r.moshafName.includes(q))
    : state.reciters;

  el.reciterSelect.innerHTML = filtered
    .map((r) => `<option value="${r.id}">${r.name} — (${r.moshafName})</option>`)
    .join("");

  if (filtered.length > 0) {
    if (!state.selectedReciter || !filtered.some((r) => r.id === state.selectedReciter.id)) {
      state.selectedReciter = filtered[0];
    }
    el.reciterSelect.value = String(state.selectedReciter.id);
  } else {
    state.selectedReciter = null;
  }

  const preview = filtered.slice(0, 12);
  el.featuredRecitersGrid.innerHTML = preview.map((r) => {
    const isSel = state.selectedReciter && state.selectedReciter.id === r.id;
    return `
      <div class="reciter-mini-card ${isSel ? "selected" : ""}" data-reciter-id="${r.id}">
        <strong>${r.name}</strong>
        <span>${r.moshafName}</span>
      </div>
    `;
  }).join("");

  el.featuredRecitersGrid.querySelectorAll(".reciter-mini-card").forEach((card) => {
    card.addEventListener("click", () => {
      const found = state.reciters.find((item) => String(item.id) === card.dataset.reciterId);
      if (found) {
        state.selectedReciter = found;
        el.reciterSelect.value = String(found.id);
        renderRecitersFilter(el.reciterSearchInput.value);
        playSelectedRecitation();
      }
    });
  });
}

function playSelectedRecitation() {
  if (!state.selectedReciter) {
    showToast("اختر قارئًا أولًا");
    return;
  }
  const surahNum = Number(el.reciterSurahSelect.value) || 1;
  state.selectedReciterSurah = surahNum;

  if (state.selectedReciter.surahList.length > 0 && !state.selectedReciter.surahList.includes(surahNum)) {
    showToast("هذه السورة غير متوفرة في هذا المصحف للقارئ، اختر سورة أخرى");
    return;
  }

  const surahMeta = SURAHS_META.find((s) => s.number === surahNum);
  const padded = String(surahNum).padStart(3, "0");
  const url = `${state.selectedReciter.server}${padded}.mp3`;

  el.audioPlayerBar.classList.remove("hidden");
  el.playerTitle.textContent = `سورة ${surahMeta ? surahMeta.name : surahNum}`;
  el.playerSub.textContent = `${state.selectedReciter.name} • ${state.selectedReciter.moshafName}`;
  el.audioElement.src = url;
  el.audioElement.play().then(() => {
    el.playerPlayPauseBtn.textContent = "إيقاف مؤقت";
  }).catch(() => {
    el.playerPlayPauseBtn.textContent = "تشغيل";
    showToast("تعذر تشغيل المقطع الصوتي حاليًا");
  });
}

function renderAdhkar() {
  const items = ADHKAR_DATA[state.adhkarPeriod] || [];
  el.adhkarList.innerHTML = items.map((item) => {
    const count = Number(state.adhkarCounts[item.id] || 0);
    const done = count >= item.repeat;
    return `
      <div class="dhikr-card">
        <p class="dhikr-text">${item.text}</p>
        <div class="dhikr-note">${item.note}</div>
        <div class="dhikr-footer">
          <button class="counter-btn ${done ? "done" : ""}" data-adhkar-id="${item.id}" data-max="${item.repeat}" type="button">
            ${done ? `مكتمل (${count}/${item.repeat}) ✓` : `تكرار (${count}/${item.repeat})`}
          </button>
          <button class="btn-secondary sm" data-copy-text="${encodeURIComponent(item.text)}" type="button">نسخ الذكر</button>
        </div>
      </div>
    `;
  }).join("");

  el.adhkarList.querySelectorAll("[data-adhkar-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.adhkarId;
      const max = Number(btn.dataset.max) || 1;
      const current = Number(state.adhkarCounts[id] || 0);
      if (current < max) {
        state.adhkarCounts[id] = current + 1;
        localStorage.setItem(STORAGE_KEYS.adhkarCounts, JSON.stringify(state.adhkarCounts));
        renderAdhkar();
      }
    });
  });

  bindCopyButtons(el.adhkarList);
}

function renderRuqyah() {
  el.ruqyahList.innerHTML = RUQYAH_DATA.map((item) => {
    const count = Number(state.ruqyahCounts[item.id] || 0);
    const done = count >= item.repeat;
    return `
      <div class="dhikr-card">
        <h3 class="section-title">${item.title}</h3>
        <p class="dhikr-text">${item.text}</p>
        <div class="dhikr-note">${item.note}</div>
        <div class="dhikr-footer">
          <button class="counter-btn ${done ? "done" : ""}" data-ruqyah-id="${item.id}" data-max="${item.repeat}" type="button">
            ${done ? `مكتمل (${count}/${item.repeat}) ✓` : `تكرار (${count}/${item.repeat})`}
          </button>
          <button class="btn-secondary sm" data-copy-text="${encodeURIComponent(item.text)}" type="button">نسخ الرقية</button>
        </div>
      </div>
    `;
  }).join("");

  el.ruqyahList.querySelectorAll("[data-ruqyah-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.ruqyahId;
      const max = Number(btn.dataset.max) || 1;
      const current = Number(state.ruqyahCounts[id] || 0);
      if (current < max) {
        state.ruqyahCounts[id] = current + 1;
        localStorage.setItem(STORAGE_KEYS.ruqyahCounts, JSON.stringify(state.ruqyahCounts));
        renderRuqyah();
      }
    });
  });

  bindCopyButtons(el.ruqyahList);
}

function bindCopyButtons(container) {
  container.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = decodeURIComponent(btn.dataset.copyText);
      try {
        await navigator.clipboard.writeText(text);
        showToast("تم نسخ النص بنجاح");
      } catch {
        showToast("تعذر النسخ تلقائيًا");
      }
    });
  });
}

function bindEvents() {
  window.addEventListener("online", updateNetworkBanner);
  window.addEventListener("offline", updateNetworkBanner);

  el.themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  el.brightnessBtn.addEventListener("click", () => {
    el.brightnessPanel.classList.toggle("hidden");
  });

  el.brightnessRange.addEventListener("input", (e) => applyBrightness(e.target.value));
  el.brightnessResetBtn.addEventListener("click", () => applyBrightness(100));

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  el.surahSearchInput.addEventListener("input", (e) => {
    state.surahQuery = e.target.value;
    renderSurahList();
  });

  document.querySelectorAll("[data-surah-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-surah-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.surahFilter = btn.dataset.surahFilter;
      renderSurahList();
    });
  });

  el.backToSurahsBtn.addEventListener("click", closeSurahReader);
  el.prevSurahBtn.addEventListener("click", () => {
    if (state.currentSurah > 1) openSurahReader(state.currentSurah - 1);
  });
  el.nextSurahBtn.addEventListener("click", () => {
    if (state.currentSurah < 114) openSurahReader(state.currentSurah + 1);
  });

  el.toggleSurahDoneBtn.addEventListener("click", () => {
    if (state.currentSurah) toggleSurahCompleted(state.currentSurah);
  });

  el.fontIncBtn.addEventListener("click", () => {
    state.fontSize = Math.min(2.6, Number((state.fontSize + 0.15).toFixed(2)));
    document.documentElement.style.setProperty("--ayah-size", `${state.fontSize}rem`);
    localStorage.setItem(STORAGE_KEYS.fontSize, String(state.fontSize));
  });

  el.fontDecBtn.addEventListener("click", () => {
    state.fontSize = Math.max(1.15, Number((state.fontSize - 0.15).toFixed(2)));
    document.documentElement.style.setProperty("--ayah-size", `${state.fontSize}rem`);
    localStorage.setItem(STORAGE_KEYS.fontSize, String(state.fontSize));
  });

  el.resumeLastBtn.addEventListener("click", () => {
    const lastId = Number(localStorage.getItem(STORAGE_KEYS.lastSurah));
    if (lastId >= 1 && lastId <= 114) {
      switchTab("quran");
      openSurahReader(lastId);
    }
  });

  el.resetKhatmahBtn.addEventListener("click", () => {
    state.completedSurahs = [];
    localStorage.setItem(STORAGE_KEYS.khatmah, "[]");
    updateKhatmahUI();
    renderSurahList();
    syncReaderDoneBtn();
    showToast("تم تصفير سجل الختمة");
  });

  el.reciterSearchInput.addEventListener("input", (e) => renderRecitersFilter(e.target.value));
  el.reciterSelect.addEventListener("change", (e) => {
    const found = state.reciters.find((r) => String(r.id) === e.target.value);
    if (found) {
      state.selectedReciter = found;
      renderRecitersFilter(el.reciterSearchInput.value);
      playSelectedRecitation();
    }
  });
  el.reciterSurahSelect.addEventListener("change", playSelectedRecitation);

  el.playerPlayPauseBtn.addEventListener("click", () => {
    if (!el.audioElement.src) return;
    if (el.audioElement.paused) {
      el.audioElement.play().then(() => { el.playerPlayPauseBtn.textContent = "إيقاف مؤقت"; }).catch(() => {});
    } else {
      el.audioElement.pause();
      el.playerPlayPauseBtn.textContent = "تشغيل";
    }
  });

  el.playerPrevBtn.addEventListener("click", () => {
    const cur = Number(el.reciterSurahSelect.value) || 1;
    if (cur > 1) {
      el.reciterSurahSelect.value = String(cur - 1);
      playSelectedRecitation();
    }
  });

  el.playerNextBtn.addEventListener("click", () => {
    const cur = Number(el.reciterSurahSelect.value) || 1;
    if (cur < 114) {
      el.reciterSurahSelect.value = String(cur + 1);
      playSelectedRecitation();
    }
  });

  el.audioElement.addEventListener("loadedmetadata", () => {
    el.playerDuration.textContent = formatTime(el.audioElement.duration);
  });

  el.audioElement.addEventListener("timeupdate", () => {
    el.playerCurrentTime.textContent = formatTime(el.audioElement.currentTime);
    if (el.audioElement.duration > 0) {
      el.playerSeekBar.value = String(Math.round((el.audioElement.currentTime / el.audioElement.duration) * 100));
    }
  });

  el.playerSeekBar.addEventListener("input", (e) => {
    if (el.audioElement.duration > 0) {
      el.audioElement.currentTime = (Number(e.target.value) / 100) * el.audioElement.duration;
    }
  });

  el.audioElement.addEventListener("ended", () => {
    el.playerPlayPauseBtn.textContent = "تشغيل";
    const cur = Number(el.reciterSurahSelect.value) || 1;
    if (cur < 114) {
      el.reciterSurahSelect.value = String(cur + 1);
      playSelectedRecitation();
    }
  });

  el.adhkarMorningBtn.addEventListener("click", () => {
    state.adhkarPeriod = "morning";
    el.adhkarMorningBtn.classList.add("active");
    el.adhkarEveningBtn.classList.remove("active");
    renderAdhkar();
  });

  el.adhkarEveningBtn.addEventListener("click", () => {
    state.adhkarPeriod = "evening";
    el.adhkarEveningBtn.classList.add("active");
    el.adhkarMorningBtn.classList.remove("active");
    renderAdhkar();
  });

  el.resetAdhkarCountersBtn.addEventListener("click", () => {
    state.adhkarCounts = {};
    localStorage.setItem(STORAGE_KEYS.adhkarCounts, "{}");
    renderAdhkar();
    showToast("تمت إعادة ضبط عدادات الأذكار");
  });

  el.supportOpenBtn.addEventListener("click", () => el.supportModal.classList.remove("hidden"));
  el.supportCloseBtn.addEventListener("click", () => el.supportModal.classList.add("hidden"));
  el.supportModal.addEventListener("click", (e) => {
    if (e.target === el.supportModal) el.supportModal.classList.add("hidden");
  });
}

function init() {
  loadSavedState();
  updateNetworkBanner();
  populateSurahSelects();
  updateKhatmahUI();
  renderSurahList();
  renderAdhkar();
  renderRuqyah();
  bindEvents();
}

init();
