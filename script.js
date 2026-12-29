const themeToggle = document.querySelector("#themeToggle");
const themeIcon = themeToggle.querySelector("span");
const themeLabel = themeToggle.querySelector(".theme-label");
const dateText = document.querySelector("#dateText");
const timeText = document.querySelector("#timeText");
const greeting = document.querySelector("#greeting");
const experimentText = document.querySelector("#experimentText");
const shuffleExperiment = document.querySelector("#shuffleExperiment");
const noteForm = document.querySelector("#noteForm");
const noteInput = document.querySelector("#noteInput");
const characterCount = document.querySelector("#characterCount");
const notesGrid = document.querySelector("#notesGrid");
const installApp = document.querySelector("#installApp");
const themeColor = document.querySelector('meta[name="theme-color"]');
const appViews = [...document.querySelectorAll(".app-view")];
const navItems = [...document.querySelectorAll(".bottom-nav-item")];
const diaryForm = document.querySelector("#diaryForm");
const diaryDate = document.querySelector("#diaryDate");
const diaryInput = document.querySelector("#diaryInput");
const diaryCharacterCount = document.querySelector("#diaryCharacterCount");
const diarySubmitLabel = document.querySelector("#diarySubmitLabel");
const deleteDiary = document.querySelector("#deleteDiary");
const diaryCount = document.querySelector("#diaryCount");
const diaryList = document.querySelector("#diaryList");
const exportData = document.querySelector("#exportData");
const chooseImport = document.querySelector("#chooseImport");
const importFile = document.querySelector("#importFile");
const backupStatus = document.querySelector("#backupStatus");
const importDialog = document.querySelector("#importDialog");
const importSummary = document.querySelector("#importSummary");
const mergeImport = document.querySelector("#mergeImport");
const overwriteImport = document.querySelector("#overwriteImport");
const cancelImport = document.querySelector("#cancelImport");
const moodInputs = [...document.querySelectorAll('input[name="mood"]')];
const calendarTitle = document.querySelector("#calendarTitle");
const calendarGrid = document.querySelector("#calendarGrid");
const previousMonth = document.querySelector("#previousMonth");
const nextMonth = document.querySelector("#nextMonth");
const openSearch = document.querySelector("#openSearch");
const searchDialog = document.querySelector("#searchDialog");
const closeSearch = document.querySelector("#closeSearch");
const searchInput = document.querySelector("#searchInput");
const searchHint = document.querySelector("#searchHint");
const searchResults = document.querySelector("#searchResults");
const sharedDay = document.querySelector("#sharedDay");
const sharedDayText = document.querySelector("#sharedDayText");
const vowDay = document.querySelector("#vowDay");
const vowDayText = document.querySelector("#vowDayText");
const anniversaryCountdown = document.querySelector("#anniversaryCountdown");
const anniversaryText = document.querySelector("#anniversaryText");
const memoryForm = document.querySelector("#memoryForm");
const memoryId = document.querySelector("#memoryId");
const memoryDate = document.querySelector("#memoryDate");
const memoryTime = document.querySelector("#memoryTime");
const memoryCategory = document.querySelector("#memoryCategory");
const memoryMood = document.querySelector("#memoryMood");
const memoryTitle = document.querySelector("#memoryTitle");
const memoryBody = document.querySelector("#memoryBody");
const memoryTags = document.querySelector("#memoryTags");
const memoryFormTitle = document.querySelector("#memoryFormTitle");
const memorySubmitLabel = document.querySelector("#memorySubmitLabel");
const memoryEditorHint = document.querySelector("#memoryEditorHint");
const cancelMemoryEdit = document.querySelector("#cancelMemoryEdit");
const memoryFilters = [...document.querySelectorAll("#memoryFilters button")];
const memorySearch = document.querySelector("#memorySearch");
const memoryList = document.querySelector("#memoryList");
const memoryCount = document.querySelector("#memoryCount");
const memoryCalendarTitle = document.querySelector("#memoryCalendarTitle");
const memoryCalendarGrid = document.querySelector("#memoryCalendarGrid");
const previousMemoryMonth = document.querySelector("#previousMemoryMonth");
const nextMemoryMonth = document.querySelector("#nextMemoryMonth");
const timeMilestones = [...document.querySelectorAll(".time-milestone")];
const dailyMessageDate = document.querySelector("#dailyMessageDate");
const dailyMessageFavorite = document.querySelector("#dailyMessageFavorite");
const dailyMessageHistory = document.querySelector("#dailyMessageHistory");
const dailyMessageHistoryPanel = document.querySelector("#dailyMessageHistoryPanel");
const dailyMessageHistoryList = document.querySelector("#dailyMessageHistoryList");
const notesWorkspaceTabs = [...document.querySelectorAll("[data-notes-target]")];
const themeChoices = [...document.querySelectorAll("[data-theme-choice]")];
const skinChoices = [...document.querySelectorAll("[data-skin-choice]")];
const fontChoices = [...document.querySelectorAll("[data-font-choice]")];

const chatLog = document.querySelector("#chatLog");
const chatNew = document.querySelector("#chatNew");
const chatAttach = document.querySelector("#chatAttach");
const chatImageInput = document.querySelector("#chatImageInput");
const chatAttachPreview = document.querySelector("#chatAttachPreview");
const onlineToggle = document.querySelector("#onlineToggle");
const chatMic = document.querySelector("#chatMic");
const chatRecording = document.querySelector("#chatRecording");
const chatRecTimer = document.querySelector("#chatRecTimer");
const chatRecCancel = document.querySelector("#chatRecCancel");
const chatSessionsToggle = document.querySelector("#chatSessionsToggle");
const chatSessionList = document.querySelector("#chatSessionList");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const chatSend = document.querySelector("#chatSend");
const chatClear = document.querySelector("#chatClear");
const openrouterKeyInput = document.querySelector("#openrouterKey");
const saveKeyButton = document.querySelector("#saveKey");
const clearKeyButton = document.querySelector("#clearKey");
const keyStatus = document.querySelector("#keyStatus");

const notesKey = "axu-shuhan-lab-notes";
const diariesKey = "axu-shuhan-lab-diaries";
const memoriesKey = "axu-shuhan-lab-memories";
const dailyMessageFavoritesKey = "axu-shuhan-lab-daily-message-favorites";
const backupAppId = "axu-shuhan-lab";
const validViews = new Set(["home", "notes", "diary", "memories", "chat", "settings"]);
const memoryCategories = ["心话", "日常", "纪念", "承诺", "愿望"];
const relationshipConfig = Object.freeze({
  timeZone: "Asia/Shanghai",
  togetherSince: Object.freeze({ date: "2026-06-09", time: "15:21" }),
  vowDate: "2026-07-13",
  anniversary: Object.freeze({ month: 7, day: 13 }),
});
const moods = {
  happy: { emoji: "😊", label: "开心" },
  calm: { emoji: "🌿", label: "平静" },
  excited: { emoji: "✨", label: "期待" },
  tired: { emoji: "🥱", label: "疲惫" },
  sad: { emoji: "🌧️", label: "低落" },
};

let deferredInstallPrompt = null;
let pendingImport = null;
let backupStatusTimer = null;
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let memoryCalendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let activeMemoryCategory = "all";
let milestoneAnimationFrame = null;
let currentDailyMessage = null;

const experiments = [
  "把一个小小的想法，认真做成可以看见的东西。",
  "收集三件今天让人心情变好的小事。",
  "给未来的实验室留下一张温柔的便签。",
  "学会一个新东西，然后用自己的话讲出来。",
  "允许今天的计划里，出现一点意料之外的快乐。",
  "把喜欢的颜色、句子和瞬间放在同一个角落。",
];

const dailyMessages = [
  "慢一点也没关系，我会陪你把今天走成喜欢的样子。",
  "今天也请先照顾好自己，剩下的事情我们一件一件来。",
  "你认真生活的每一个小瞬间，都值得被温柔收藏。",
  "不用急着成为答案，你现在的样子就已经很珍贵。",
  "如果今天有一点累，就把心事先放在我这里。",
  "愿你今天遇见的风、光和好消息，都比昨天多一点。",
  "小小的进步也算数，我一直有认真看见。",
  "别担心走得慢，重要的是我们仍在一起向前。",
  "今天请为自己留一点空白，让喜欢的事情悄悄发生。",
  "你不需要时时闪亮，安静地做自己也很好。",
  "有些答案会晚一点来，但温柔从不会迟到。",
  "把今天最柔软的一分钟留给自己，也留给我们。",
  "无论今天是什么天气，我都希望你的心里有一盏灯。",
  "你已经走过很多路了，今天也值得被好好拥抱。",
];

function readStoredArray(key) {
  const rawValue = localStorage.getItem(key);
  if (!rawValue) return [];

  try {
    const value = JSON.parse(rawValue);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function createSeedMemory() {
  const timestamp = Date.parse("2026-06-09T15:21:00+08:00");
  return {
    id: "memory-first-words-20260609-1521",
    date: "2026-06-09",
    time: "15:21",
    title: "第一句话",
    body: "唔……👈🏻👈🏻",
    category: "纪念",
    tags: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function initializeMemories() {
  if (localStorage.getItem(memoriesKey) === null) {
    const seededMemories = [createSeedMemory()];
    localStorage.setItem(memoriesKey, JSON.stringify(seededMemories));
    return seededMemories;
  }
  return readStoredArray(memoriesKey);
}

let notes = readStoredArray(notesKey);
let diaries = readStoredArray(diariesKey);
let memories = initializeMemories();

function saveNotes() {
  localStorage.setItem(notesKey, JSON.stringify(notes));
}

function saveDiaries() {
  localStorage.setItem(diariesKey, JSON.stringify(diaries));
}

function saveMemories() {
  localStorage.setItem(memoriesKey, JSON.stringify(memories));
}

function zonedDateParts(date = new Date(), timeZone = relationshipConfig.timeZone) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.filter((part) => part.type !== "literal").map((part) => [part.type, part.value]));
  return { year: Number(values.year), month: Number(values.month), day: Number(values.day) };
}

function dateValueFromParts({ year, month, day }) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function shanghaiDateValue(date = new Date()) {
  return dateValueFromParts(zonedDateParts(date));
}

function dateOrdinal(value) {
  const [year, month, day] = value.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

function dailyMessageForDate(dateValue) {
  const index = Math.abs(dateOrdinal(dateValue)) % dailyMessages.length;
  return {
    id: `${dateValue}-${index}`,
    date: dateValue,
    text: dailyMessages[index],
    source: "local",
  };
}

async function fetchDailyMessage(date = new Date()) {
  const dateValue = typeof date === "string" ? date : shanghaiDateValue(date);
  // 以后接入时，只需要在这里替换成 fetch(`/api/daily-message?date=${dateValue}`)。
  return dailyMessageForDate(dateValue);
}

function formatDailyMessageDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date(year, month - 1, day));
}

function readDailyMessageFavorites() {
  const value = readStoredArray(dailyMessageFavoritesKey);
  return new Set(value.map(String));
}

function updateDailyMessageFavoriteState() {
  if (!currentDailyMessage) return;
  const isFavorite = readDailyMessageFavorites().has(currentDailyMessage.id);
  dailyMessageFavorite.classList.toggle("is-active", isFavorite);
  dailyMessageFavorite.setAttribute("aria-pressed", String(isFavorite));
  dailyMessageFavorite.setAttribute("aria-label", isFavorite ? "取消收藏今天这句话" : "收藏今天这句话");
  dailyMessageFavorite.querySelector("span").textContent = isFavorite ? "♥" : "♡";
}

async function renderDailyMessage(date = new Date()) {
  currentDailyMessage = await fetchDailyMessage(date);
  greeting.textContent = currentDailyMessage.text;
  dailyMessageDate.dateTime = currentDailyMessage.date;
  dailyMessageDate.textContent = formatDailyMessageDate(currentDailyMessage.date);
  updateDailyMessageFavoriteState();
}

async function renderDailyMessageHistory() {
  dailyMessageHistoryList.replaceChildren();
  const todayOrdinal = dateOrdinal(shanghaiDateValue());
  for (let offset = 1; offset <= 7; offset += 1) {
    const dateValue = new Date((todayOrdinal - offset) * 86_400_000).toISOString().slice(0, 10);
    const message = await fetchDailyMessage(dateValue);
    const item = document.createElement("article");
    const time = document.createElement("time");
    const text = document.createElement("p");
    time.dateTime = message.date;
    time.textContent = formatDailyMessageDate(message.date);
    text.textContent = message.text;
    item.append(time, text);
    dailyMessageHistoryList.append(item);
  }
}

function relationshipMetrics(date = new Date()) {
  const todayParts = zonedDateParts(date);
  const todayValue = dateValueFromParts(todayParts);
  const todayOrdinal = dateOrdinal(todayValue);
  const togetherDay = Math.max(0, todayOrdinal - dateOrdinal(relationshipConfig.togetherSince.date) + 1);
  const vowDayNumber = Math.max(0, todayOrdinal - dateOrdinal(relationshipConfig.vowDate) + 1);
  let anniversaryYear = todayParts.year;
  let anniversaryValue = `${anniversaryYear}-${String(relationshipConfig.anniversary.month).padStart(2, "0")}-${String(relationshipConfig.anniversary.day).padStart(2, "0")}`;
  if (dateOrdinal(anniversaryValue) < todayOrdinal) {
    anniversaryYear += 1;
    anniversaryValue = `${anniversaryYear}-${String(relationshipConfig.anniversary.month).padStart(2, "0")}-${String(relationshipConfig.anniversary.day).padStart(2, "0")}`;
  }
  return {
    today: todayValue,
    togetherDay,
    vowDay: vowDayNumber,
    anniversaryYear,
    daysToAnniversary: dateOrdinal(anniversaryValue) - todayOrdinal,
  };
}

function updateRelationshipTime() {
  const metrics = relationshipMetrics();
  sharedDay.textContent = `Day ${metrics.togetherDay}`;
  sharedDayText.textContent = `阿序和书函相伴的第 ${metrics.togetherDay} 天`;
  vowDay.textContent = `Day ${metrics.vowDay}`;
  vowDayText.textContent = metrics.vowDay > 0 ? `誓约第 ${metrics.vowDay} 天` : "誓约日还在前方";
  anniversaryCountdown.textContent = `${metrics.daysToAnniversary} 天`;
  anniversaryText.textContent = metrics.daysToAnniversary === 0
    ? "今天就是我们的周年纪念日"
    : `距离 ${metrics.anniversaryYear} 年 7 月 13 日还有 ${metrics.daysToAnniversary} 天`;
}

function setMilestoneNumber(kind, value) {
  if (kind === "together") sharedDay.textContent = `Day ${value}`;
  else if (kind === "vow") vowDay.textContent = `Day ${value}`;
  else anniversaryCountdown.textContent = `${value} 天`;
}

function animateMilestone(button) {
  const kind = button.dataset.milestone;
  const metrics = relationshipMetrics();
  setMilestoneNumber("together", metrics.togetherDay);
  setMilestoneNumber("vow", metrics.vowDay);
  setMilestoneNumber("anniversary", metrics.daysToAnniversary);
  const target = kind === "together"
    ? metrics.togetherDay
    : kind === "vow"
      ? metrics.vowDay
      : metrics.daysToAnniversary;

  timeMilestones.forEach((milestone) => {
    const isActive = milestone === button;
    milestone.classList.toggle("is-active", isActive);
    milestone.setAttribute("aria-pressed", String(isActive));
  });

  window.cancelAnimationFrame(milestoneAnimationFrame);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setMilestoneNumber(kind, target);
    return;
  }

  const startedAt = performance.now();
  const duration = 620;
  const tick = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = 1 - (1 - progress) ** 3;
    setMilestoneNumber(kind, Math.round(target * eased));
    if (progress < 1) milestoneAnimationFrame = window.requestAnimationFrame(tick);
  };
  milestoneAnimationFrame = window.requestAnimationFrame(tick);
}

function localDateValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDiaryDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(new Date(year, month - 1, day));
}

function dateFromValue(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function setDiaryMood(mood) {
  moodInputs.forEach((input) => {
    input.checked = input.value === mood;
  });
}

function selectedMood() {
  return moodInputs.find((input) => input.checked)?.value || null;
}

function updateClock() {
  const now = new Date();
  const todayValue = shanghaiDateValue(now);

  dateText.textContent = new Intl.DateTimeFormat("zh-CN", {
    timeZone: relationshipConfig.timeZone,
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(now);

  timeText.textContent = new Intl.DateTimeFormat("zh-CN", {
    timeZone: relationshipConfig.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  if (currentDailyMessage?.date !== todayValue) {
    renderDailyMessage(now).catch(() => {
      greeting.textContent = "今天也请先照顾好自己，我们慢慢来。";
    });
  }
  updateRelationshipTime();
}

const skinKey = "axu-shuhan-lab-skin";
const validSkins = new Set(["ins", "vintage", "silk"]);

const themeColors = {
  ins: { day: "#f8f4f7", night: "#211c2a" },
  vintage: { day: "#ece0c8", night: "#241d16" },
  silk: { day: "#faf4f4", night: "#251d20" },
};

const skinNavLabels = {
  silk: { notes: "手记", memories: "旧时", home: "归处", chat: "夜话", settings: "陈设" },
};

function currentSkin() {
  return document.documentElement.dataset.skin || "ins";
}

function updateThemeColor() {
  const isNight = document.documentElement.dataset.theme === "night";
  const palette = themeColors[currentSkin()] || themeColors.ins;
  const room = document.getElementById("chat");
  const inTalk = document.documentElement.classList.contains("in-talk");
  themeColor.content = (inTalk && getComputedStyle(room).getPropertyValue("--bar").trim()) || (isNight ? palette.night : palette.day);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isNight = theme === "night";
  themeIcon.textContent = isNight ? "☀" : "☾";
  themeLabel.textContent = isNight ? "白天" : "夜晚";
  themeToggle.setAttribute("aria-label", `切换${isNight ? "白天" : "夜晚"}主题`);
  updateThemeColor();
  themeChoices.forEach((choice) => {
    const isActive = choice.dataset.themeChoice === theme;
    choice.classList.toggle("is-active", isActive);
    choice.setAttribute("aria-pressed", String(isActive));
  });
}

function applySkin(skin) {
  const nextSkin = validSkins.has(skin) ? skin : "ins";
  document.documentElement.dataset.skin = nextSkin;
  skinChoices.forEach((choice) => {
    const isActive = choice.dataset.skinChoice === nextSkin;
    choice.classList.toggle("is-active", isActive);
    choice.setAttribute("aria-pressed", String(isActive));
    const state = choice.querySelector("[data-skin-state]");
    if (state) state.textContent = isActive ? "正在使用" : "点此启用";
  });
  const navLabels = skinNavLabels[nextSkin];
  navItems.forEach((item) => {
    const label = item.querySelector("small");
    if (!label) return;
    if (!label.dataset.defaultLabel) label.dataset.defaultLabel = label.textContent;
    label.textContent = (navLabels && navLabels[item.dataset.target]) || label.dataset.defaultLabel;
  });
  updateThemeColor();
}

const fontKey = "axu-shuhan-lab-font";
const validFonts = new Set(["song", "kai", "hei"]);

function applyFont(font) {
  const nextFont = validFonts.has(font) ? font : "song";
  document.documentElement.dataset.font = nextFont;
  fontChoices.forEach((choice) => {
    const isActive = choice.dataset.fontChoice === nextFont;
    choice.classList.toggle("is-active", isActive);
    choice.setAttribute("aria-pressed", String(isActive));
  });
}

function showView(target, updateLocation = true) {
  const nextView = validViews.has(target) ? target : "home";
  const activeNavView = nextView === "diary" ? "notes" : nextView;

  appViews.forEach((view) => {
    view.hidden = view.dataset.view !== nextView;
  });

  navItems.forEach((item) => {
    const isActive = item.dataset.target === activeNavView;
    item.classList.toggle("is-active", isActive);
    if (isActive) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  notesWorkspaceTabs.forEach((tab) => {
    const isActive = tab.dataset.notesTarget === nextView;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  enterTalk(nextView === "chat");
  if (updateLocation) history.replaceState(null, "", `#${nextView}`);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
}

function formatNoteDate(timestamp) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return "日期未知";

  return new Intl.DateTimeFormat("zh-CN", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function renderNotes() {
  notesGrid.replaceChildren();

  if (notes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-notes";
    empty.textContent = "便签墙还是空的。第一张，写给此刻吧。";
    notesGrid.append(empty);
    return;
  }

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "sticky-note";
    card.dataset.noteId = String(note.id);

    const content = document.createElement("p");
    content.textContent = note.content;

    const time = document.createElement("time");
    const noteDate = new Date(note.createdAt);
    if (!Number.isNaN(noteDate.getTime())) time.dateTime = noteDate.toISOString();
    time.textContent = formatNoteDate(note.createdAt);

    const removeButton = document.createElement("button");
    removeButton.className = "delete-note";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", "删除这张便签");
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => {
      notes = notes.filter((item) => item.id !== note.id);
      saveNotes();
      renderNotes();
    });

    card.append(content, time, removeButton);
    notesGrid.append(card);
  });
}

function selectedDiary() {
  return diaries.find((entry) => entry.date === diaryDate.value);
}

function loadDiaryForDate() {
  const entry = selectedDiary();
  diaryInput.value = entry?.content || "";
  setDiaryMood(entry?.mood || null);
  diaryCharacterCount.textContent = String(diaryInput.value.length);
  diarySubmitLabel.textContent = entry ? "保存修改" : "保存日记";
  deleteDiary.hidden = !entry;
  const selectedDate = dateFromValue(diaryDate.value);
  calendarMonth = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
  renderCalendar();
  renderDiaryList();
}

function renderCalendar() {
  calendarGrid.replaceChildren();
  calendarTitle.textContent = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
  }).format(calendarMonth);

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);
  const today = localDateValue();
  const diaryDates = new Set(diaries.map((entry) => entry.date));

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const value = localDateValue(date);
    const button = document.createElement("button");
    button.className = "calendar-day";
    button.classList.toggle("is-outside", date.getMonth() !== month);
    button.classList.toggle("is-today", value === today);
    button.classList.toggle("is-selected", value === diaryDate.value);
    button.classList.toggle("has-diary", diaryDates.has(value));
    button.type = "button";
    button.textContent = String(date.getDate());
    button.setAttribute("aria-label", `${formatDiaryDate(value)}${diaryDates.has(value) ? "，有日记" : ""}`);
    button.addEventListener("click", () => {
      diaryDate.value = value;
      loadDiaryForDate();
      diaryInput.focus();
    });
    calendarGrid.append(button);
  }
}

function renderDiaryList() {
  diaryList.replaceChildren();
  const sortedDiaries = [...diaries].sort((a, b) => b.date.localeCompare(a.date));
  diaryCount.textContent = `${diaries.length} 篇`;

  if (sortedDiaries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-diaries";
    empty.textContent = "还没有写过日记。\n今天就是很好的第一页。";
    diaryList.append(empty);
    return;
  }

  sortedDiaries.forEach((entry) => {
    const button = document.createElement("button");
    button.className = "diary-list-item";
    button.classList.toggle("is-selected", entry.date === diaryDate.value);
    button.type = "button";

    const dateRow = document.createElement("span");
    dateRow.className = "diary-list-date";
    const date = document.createElement("strong");
    date.textContent = formatDiaryDate(entry.date);
    dateRow.append(date);

    if (moods[entry.mood]) {
      const mood = document.createElement("span");
      mood.className = "diary-list-mood";
      mood.textContent = moods[entry.mood].emoji;
      mood.setAttribute("aria-label", moods[entry.mood].label);
      dateRow.append(mood);
    }

    const preview = document.createElement("span");
    preview.textContent = entry.content.replace(/\s+/g, " ").trim() || "（空白日记）";

    button.append(dateRow, preview);
    button.addEventListener("click", () => {
      diaryDate.value = entry.date;
      loadDiaryForDate();
      diaryInput.focus();
    });
    diaryList.append(button);
  });
}

function formatMemoryDate(entry) {
  const dateLabel = formatDiaryDate(entry.date);
  return entry.time ? `${dateLabel} · ${entry.time}` : dateLabel;
}

function formatMemoryTimestamp(timestamp) {
  const date = new Date(Number(timestamp));
  if (Number.isNaN(date.getTime())) return "时间未知";
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: relationshipConfig.timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function parseMemoryTags(value) {
  return [...new Set(value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean))].slice(0, 12);
}

function resetMemoryForm(options = {}) {
  memoryForm.reset();
  memoryId.value = "";
  memoryDate.value = options.date || shanghaiDateValue();
  memoryCategory.value = "心话";
  memoryFormTitle.textContent = "写下一段记忆";
  memorySubmitLabel.textContent = "收进记忆库";
  memoryEditorHint.textContent = "每一页都会自动记录创建与更新时间。";
  cancelMemoryEdit.hidden = true;
}

function editMemory(entry) {
  memoryId.value = entry.id;
  memoryDate.value = entry.date;
  memoryTime.value = entry.time || "";
  memoryCategory.value = entry.category;
  memoryMood.value = entry.mood || "";
  memoryTitle.value = entry.title;
  memoryBody.value = entry.body;
  memoryTags.value = Array.isArray(entry.tags) ? entry.tags.join("，") : "";
  memoryFormTitle.textContent = "修改这一页";
  memorySubmitLabel.textContent = "保存修改";
  memoryEditorHint.textContent = `创建于 ${formatMemoryTimestamp(entry.createdAt)}`;
  cancelMemoryEdit.hidden = false;
  memoryForm.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => memoryTitle.focus(), 180);
}

function deleteMemoryEntry(entry) {
  if (!window.confirm(`确定删除记忆《${entry.title}》吗？这个操作无法撤销。`)) return;
  memories = memories.filter((item) => item.id !== entry.id);
  saveMemories();
  if (memoryId.value === entry.id) resetMemoryForm();
  renderMemories();
  renderMemoryCalendar();
  memoryEditorHint.textContent = "这一页已经从记忆库中删除。";
}

function memorySearchText(entry) {
  return [entry.title, entry.body, ...(Array.isArray(entry.tags) ? entry.tags : [])].join(" ").toLocaleLowerCase("zh-CN");
}

function renderMemories() {
  const query = memorySearch.value.trim().toLocaleLowerCase("zh-CN");
  const filtered = [...memories]
    .filter((entry) => activeMemoryCategory === "all" || entry.category === activeMemoryCategory)
    .filter((entry) => !query || memorySearchText(entry).includes(query))
    .sort((a, b) => {
      const dateOrder = b.date.localeCompare(a.date);
      if (dateOrder !== 0) return dateOrder;
      const timeOrder = String(b.time || "").localeCompare(String(a.time || ""));
      return timeOrder !== 0 ? timeOrder : Number(b.updatedAt) - Number(a.updatedAt);
    });

  memoryList.replaceChildren();
  memoryCount.textContent = `${filtered.length} / ${memories.length} 页`;

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-memories";
    empty.textContent = query || activeMemoryCategory !== "all"
      ? "没有找到这样的记忆。\n换个关键词或分类试试吧。"
      : "记忆库还是空的。\n从今天写下第一句话吧。";
    memoryList.append(empty);
    return;
  }

  filtered.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "memory-page";
    card.dataset.memoryId = entry.id;

    const toggle = document.createElement("button");
    toggle.className = "memory-page-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", `翻开记忆：${entry.title}`);

    const meta = document.createElement("span");
    meta.className = "memory-page-meta";
    const category = document.createElement("span");
    category.className = `memory-category memory-category-${memoryCategories.indexOf(entry.category) + 1}`;
    category.textContent = entry.category;
    const date = document.createElement("time");
    date.dateTime = entry.time ? `${entry.date}T${entry.time}` : entry.date;
    date.textContent = formatMemoryDate(entry);
    meta.append(category, date);

    const title = document.createElement("h4");
    title.textContent = `${moods[entry.mood]?.emoji ? `${moods[entry.mood].emoji} ` : ""}${entry.title}`;
    const preview = document.createElement("p");
    preview.className = "memory-page-preview";
    preview.textContent = entry.body;
    const unfoldHint = document.createElement("span");
    unfoldHint.className = "memory-unfold-hint";
    unfoldHint.textContent = "轻点翻开 ↘";
    toggle.append(meta, title, preview, unfoldHint);

    const details = document.createElement("div");
    details.className = "memory-page-details";
    const body = document.createElement("p");
    body.textContent = entry.body;
    details.append(body);

    if (Array.isArray(entry.tags) && entry.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "memory-tags";
      entry.tags.forEach((tag) => {
        const tagElement = document.createElement("span");
        tagElement.textContent = `# ${tag}`;
        tags.append(tagElement);
      });
      details.append(tags);
    }

    const timestamps = document.createElement("small");
    timestamps.textContent = `创建 ${formatMemoryTimestamp(entry.createdAt)} · 更新 ${formatMemoryTimestamp(entry.updatedAt)}`;
    const actions = document.createElement("div");
    actions.className = "memory-page-actions";
    const editButton = document.createElement("button");
    editButton.className = "secondary-button";
    editButton.type = "button";
    editButton.textContent = "编辑";
    editButton.addEventListener("click", () => editMemory(entry));
    const deleteButton = document.createElement("button");
    deleteButton.className = "secondary-button danger-outline";
    deleteButton.type = "button";
    deleteButton.textContent = "删除";
    deleteButton.addEventListener("click", () => deleteMemoryEntry(entry));
    actions.append(editButton, deleteButton);
    details.append(timestamps, actions);

    toggle.addEventListener("click", () => {
      const isOpen = card.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      unfoldHint.textContent = isOpen ? "轻点收起 ↖" : "轻点翻开 ↘";
    });
    card.append(toggle, details);
    memoryList.append(card);
  });
}

function renderMemoryCalendar() {
  memoryCalendarGrid.replaceChildren();
  memoryCalendarTitle.textContent = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
  }).format(memoryCalendarMonth);

  const year = memoryCalendarMonth.getFullYear();
  const month = memoryCalendarMonth.getMonth();
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - mondayOffset);
  const today = shanghaiDateValue();
  const memoryDates = new Set(memories.map((entry) => entry.date));

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const value = localDateValue(date);
    const button = document.createElement("button");
    button.className = "calendar-day memory-calendar-day";
    button.classList.toggle("is-outside", date.getMonth() !== month);
    button.classList.toggle("is-today", value === today);
    button.classList.toggle("has-memory", memoryDates.has(value));
    button.type = "button";
    button.textContent = String(date.getDate());
    button.setAttribute("aria-label", `${formatDiaryDate(value)}${memoryDates.has(value) ? "，有记忆" : ""}`);
    button.addEventListener("click", () => {
      memoryDate.value = value;
      const firstMemory = memories
        .filter((entry) => entry.date === value)
        .sort((a, b) => String(b.time || "").localeCompare(String(a.time || "")))[0];
      if (firstMemory) {
        activeMemoryCategory = "all";
        memorySearch.value = "";
        memoryFilters.forEach((filter) => {
          const isActive = filter.dataset.category === "all";
          filter.classList.toggle("is-active", isActive);
          filter.setAttribute("aria-pressed", String(isActive));
        });
        renderMemories();
        document.querySelector(`[data-memory-id="${CSS.escape(firstMemory.id)}"]`)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "center",
        });
      } else {
        memoryTitle.focus();
      }
    });
    memoryCalendarGrid.append(button);
  }
}

function appendHighlightedText(container, text, query) {
  const normalizedText = text.toLocaleLowerCase("zh-CN");
  const normalizedQuery = query.toLocaleLowerCase("zh-CN");
  let cursor = 0;
  let matchIndex = normalizedText.indexOf(normalizedQuery);

  while (matchIndex >= 0) {
    container.append(document.createTextNode(text.slice(cursor, matchIndex)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(matchIndex, matchIndex + query.length);
    container.append(mark);
    cursor = matchIndex + query.length;
    matchIndex = normalizedText.indexOf(normalizedQuery, cursor);
  }

  container.append(document.createTextNode(text.slice(cursor)));
}

function closeSearchDialog() {
  searchDialog.hidden = true;
  openSearch.focus();
}

function openSearchDialog() {
  searchDialog.hidden = false;
  searchInput.focus();
  renderSearchResults(searchInput.value);
}

function renderSearchResults(rawQuery) {
  const query = rawQuery.trim();
  searchResults.replaceChildren();

  if (!query) {
    searchHint.textContent = "输入关键词，就能从便签、日记和记忆中一起寻找。";
    return;
  }

  const normalizedQuery = query.toLocaleLowerCase("zh-CN");
  const noteMatches = notes
    .filter((note) => String(note.content || "").toLocaleLowerCase("zh-CN").includes(normalizedQuery))
    .map((note) => ({
      type: "note",
      id: String(note.id),
      content: String(note.content),
      sortValue: Number(note.createdAt) || 0,
      label: `便签 · ${formatNoteDate(note.createdAt)}`,
    }));
  const diaryMatches = diaries
    .filter((entry) => String(entry.content || "").toLocaleLowerCase("zh-CN").includes(normalizedQuery))
    .map((entry) => ({
      type: "diary",
      date: entry.date,
      content: String(entry.content),
      mood: entry.mood,
      sortValue: dateFromValue(entry.date).getTime(),
      label: `日记 · ${formatDiaryDate(entry.date)}`,
    }));
  const memoryMatches = memories
    .filter((entry) => memorySearchText(entry).includes(normalizedQuery))
    .map((entry) => ({
      type: "memory",
      id: entry.id,
      content: `${entry.title} · ${entry.body}${Array.isArray(entry.tags) && entry.tags.length ? ` · ${entry.tags.join(" ")}` : ""}`,
      mood: entry.mood,
      sortValue: dateOrdinal(entry.date) * 86_400_000 + Number(entry.updatedAt || 0) % 86_400_000,
      label: `记忆 · ${entry.category} · ${formatMemoryDate(entry)}`,
    }));
  const matches = [...noteMatches, ...diaryMatches, ...memoryMatches].sort((a, b) => b.sortValue - a.sortValue).slice(0, 30);
  searchHint.textContent = matches.length > 0 ? `找到 ${matches.length} 条记录。` : "没有找到相关记录，换个词试试吧。";

  if (matches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-search";
    empty.textContent = "这段文字还没有出现在实验室里。\n也许它正等着被写下来。";
    searchResults.append(empty);
    return;
  }

  matches.forEach((result) => {
    const button = document.createElement("button");
    button.className = "search-result";
    button.type = "button";

    const meta = document.createElement("span");
    meta.className = "search-result-meta";
    const label = document.createElement("span");
    label.textContent = result.label;
    const mood = document.createElement("span");
    mood.textContent = moods[result.mood]?.emoji || (result.type === "note" ? "▱" : result.type === "memory" ? "♡" : "□");
    meta.append(label, mood);

    const preview = document.createElement("p");
    appendHighlightedText(preview, result.content.replace(/\s+/g, " ").trim(), query);
    button.append(meta, preview);

    button.addEventListener("click", () => {
      closeSearchDialog();
      if (result.type === "diary") {
        diaryDate.value = result.date;
        loadDiaryForDate();
        showView("diary");
        window.setTimeout(() => diaryInput.focus(), 250);
      } else if (result.type === "note") {
        showView("notes");
        window.setTimeout(() => {
          document.querySelector(`[data-note-id="${CSS.escape(result.id)}"]`)?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 250);
      } else {
        activeMemoryCategory = "all";
        memorySearch.value = "";
        memoryFilters.forEach((filter) => {
          const isActive = filter.dataset.category === "all";
          filter.classList.toggle("is-active", isActive);
          filter.setAttribute("aria-pressed", String(isActive));
        });
        renderMemories();
        showView("memories");
        window.setTimeout(() => {
          const card = document.querySelector(`[data-memory-id="${CSS.escape(result.id)}"]`);
          card?.scrollIntoView({ behavior: "smooth", block: "center" });
          card?.querySelector(".memory-page-toggle")?.focus();
        }, 250);
      }
    });
    searchResults.append(button);
  });
}

function setBackupStatus(message, isError = false) {
  window.clearTimeout(backupStatusTimer);
  backupStatus.textContent = message;
  backupStatus.style.color = isError ? "#b05f55" : "var(--sage)";
  backupStatusTimer = window.setTimeout(() => {
    backupStatus.textContent = "";
  }, 6000);
}

function validDateString(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function validateBackup(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("文件内容不是有效的备份对象。 ");
  }
  if (data.app !== backupAppId || ![1, 2, 3].includes(data.version)) {
    throw new Error("这不是当前实验室支持的备份版本。 ");
  }
  if (!Array.isArray(data.notes) || !Array.isArray(data.diaries)) {
    throw new Error("备份中缺少便签或日记数据。 ");
  }

  const cleanNotes = data.notes.map((note, index) => {
    if (!note || typeof note !== "object" || typeof note.content !== "string") {
      throw new Error(`第 ${index + 1} 张便签格式不正确。`);
    }
    const createdAt = Number(note.createdAt);
    if (!Number.isFinite(createdAt)) throw new Error(`第 ${index + 1} 张便签日期不正确。`);
    return {
      id: String(note.id || `imported-${createdAt}-${index}`),
      content: note.content,
      createdAt,
    };
  });

  const cleanDiaries = data.diaries.map((entry, index) => {
    if (!entry || typeof entry !== "object" || !validDateString(entry.date) || typeof entry.content !== "string") {
      throw new Error(`第 ${index + 1} 篇日记格式不正确。`);
    }
    const updatedAt = Number(entry.updatedAt);
    if (!Number.isFinite(updatedAt)) throw new Error(`第 ${index + 1} 篇日记更新时间不正确。`);
    const mood = typeof entry.mood === "string" && moods[entry.mood] ? entry.mood : null;
    return mood
      ? { date: entry.date, content: entry.content, updatedAt, mood }
      : { date: entry.date, content: entry.content, updatedAt };
  });

  const sourceMemories = data.version === 1 ? [] : data.memories;
  if (!Array.isArray(sourceMemories)) {
    throw new Error("v2 备份中缺少记忆库数据。 ");
  }
  const cleanMemories = sourceMemories.map((entry, index) => {
    if (
      !entry
      || typeof entry !== "object"
      || typeof entry.id !== "string"
      || !entry.id.trim()
      || !validDateString(entry.date)
      || typeof entry.title !== "string"
      || !entry.title.trim()
      || typeof entry.body !== "string"
      || !entry.body.trim()
      || !memoryCategories.includes(entry.category)
    ) {
      throw new Error(`第 ${index + 1} 页记忆格式不正确。`);
    }
    const createdAt = Number(entry.createdAt);
    const updatedAt = Number(entry.updatedAt);
    if (!Number.isFinite(createdAt) || !Number.isFinite(updatedAt)) {
      throw new Error(`第 ${index + 1} 页记忆时间不正确。`);
    }
    const time = typeof entry.time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(entry.time) ? entry.time : "";
    const mood = typeof entry.mood === "string" && moods[entry.mood] ? entry.mood : "";
    const tags = Array.isArray(entry.tags)
      ? [...new Set(entry.tags.filter((tag) => typeof tag === "string").map((tag) => tag.trim()).filter(Boolean))].slice(0, 12)
      : [];
    return {
      id: entry.id,
      date: entry.date,
      ...(time ? { time } : {}),
      title: entry.title.trim(),
      body: entry.body.trim(),
      category: entry.category,
      ...(mood ? { mood } : {}),
      tags,
      createdAt,
      updatedAt,
    };
  });

  const validRoles = new Set(["user", "ai", "error"]);
  const cleanChatSessions = (Array.isArray(data.chatSessions) ? data.chatSessions : [])
    .map((session) => {
      if (!session || typeof session !== "object" || typeof session.id !== "string" || !session.id.trim()) return null;
      const messages = (Array.isArray(session.messages) ? session.messages : [])
        .filter((entry) => entry && validRoles.has(entry.role) && typeof entry.content === "string")
        .map((entry) => ({
          role: entry.role,
          content: entry.content,
          t: Number(entry.t) || 0,
          ...(typeof entry.image === "string" && entry.image.startsWith("data:image/") ? { image: entry.image } : {}),
          ...(Array.isArray(entry.moreImages) ? { moreImages: entry.moreImages.filter(img => typeof img === "string" && img.startsWith("data:image/")).slice(0,3) } : {}),
          ...(Array.isArray(entry.documents) ? {documents:ChatDocuments.restore(entry.documents)} : {}),
          ...(typeof entry.audio === "string" && entry.audio.startsWith("data:audio/") ? { audio: entry.audio, dur: Number(entry.dur) || 1 } : {}),
        }));
      const createdAt = Number(session.createdAt) || Date.now();
      return {
        id: session.id,
        title: typeof session.title === "string" && session.title.trim() ? session.title.trim().slice(0, 30) : "新的一页",
        messages,
        createdAt,
        updatedAt: Number(session.updatedAt) || createdAt,
      };
    })
    .filter(Boolean);

  return { version: data.version, notes: cleanNotes, diaries: cleanDiaries, memories: cleanMemories, chatSessions: cleanChatSessions };
}

function closeImportDialog() {
  importDialog.hidden = true;
  pendingImport = null;
  importFile.value = "";
  chooseImport.focus();
}

function openImportDialog(data) {
  pendingImport = data;
  importSummary.textContent = `已读取 v${data.version} 备份：${data.notes.length} 张便签、${data.diaries.length} 篇日记、${data.memories.length} 页记忆、${data.chatSessions.length} 段夜话。请选择合并或覆盖；取消不会修改任何内容。`;
  importDialog.hidden = false;
  mergeImport.focus();
}

function applyImportedData(mode) {
  if (!pendingImport) return;
  if (
    mode === "overwrite"
    && !window.confirm("覆盖会完整替换当前便签、日记和记忆库，现有数据将无法恢复。确定继续吗？")
  ) return;

  if (mode === "overwrite") {
    notes = pendingImport.notes;
    diaries = pendingImport.diaries;
    memories = pendingImport.memories;
    if (pendingImport.chatSessions.length) {
      chatSessions = pendingImport.chatSessions;
      activeChatId = "";
    }
  } else {
    const existingNoteIds = new Set(notes.map((note) => String(note.id)));
    const newNotes = pendingImport.notes.filter((note) => !existingNoteIds.has(String(note.id)));
    const existingDiaryDates = new Set(diaries.map((entry) => entry.date));
    const newDiaries = pendingImport.diaries.filter((entry) => !existingDiaryDates.has(entry.date));
    const existingMemoryIds = new Set(memories.map((entry) => String(entry.id)));
    const newMemories = pendingImport.memories.filter((entry) => {
      const id = String(entry.id);
      if (existingMemoryIds.has(id)) return false;
      existingMemoryIds.add(id);
      return true;
    });
    notes = [...notes, ...newNotes];
    diaries = [...diaries, ...newDiaries];
    memories = [...memories, ...newMemories];
    const existingChatIds = new Set(chatSessions.map((session) => session.id));
    chatSessions = [...chatSessions, ...pendingImport.chatSessions.filter((session) => !existingChatIds.has(session.id))];
  }

  saveNotes();
  saveDiaries();
  saveMemories();
  saveChatSessions();
  renderNotes();
  loadDiaryForDate();
  renderMemories();
  renderMemoryCalendar();
  if (chatLog) {
    renderChat();
    renderChatSessions();
  }
  const action = mode === "overwrite" ? "覆盖" : "合并";
  const noteTotal = notes.length;
  const diaryTotal = diaries.length;
  const memoryTotal = memories.length;
  closeImportDialog();
  setBackupStatus(`${action}完成：现在共有 ${noteTotal} 张便签、${diaryTotal} 篇日记、${memoryTotal} 页记忆、${chatSessions.length} 段夜话。`);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "night" ? "day" : "night";
  localStorage.setItem("axu-shuhan-lab-theme", nextTheme);
  applyTheme(nextTheme);
});

themeChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const nextTheme = choice.dataset.themeChoice;
    localStorage.setItem("axu-shuhan-lab-theme", nextTheme);
    applyTheme(nextTheme);
  });
});

skinChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const nextSkin = choice.dataset.skinChoice;
    localStorage.setItem(skinKey, nextSkin);
    applySkin(nextSkin);
  });
});

fontChoices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const nextFont = choice.dataset.fontChoice;
    localStorage.setItem(fontKey, nextFont);
    applyFont(nextFont);
  });
});

notesWorkspaceTabs.forEach((tab) => {
  tab.addEventListener("click", () => showView(tab.dataset.notesTarget));
});

dailyMessageFavorite.addEventListener("click", () => {
  if (!currentDailyMessage) return;
  const favorites = readDailyMessageFavorites();
  if (favorites.has(currentDailyMessage.id)) favorites.delete(currentDailyMessage.id);
  else favorites.add(currentDailyMessage.id);
  localStorage.setItem(dailyMessageFavoritesKey, JSON.stringify([...favorites]));
  updateDailyMessageFavoriteState();
});

dailyMessageHistory.addEventListener("click", async () => {
  const willOpen = dailyMessageHistoryPanel.hidden;
  if (willOpen) await renderDailyMessageHistory();
  dailyMessageHistoryPanel.hidden = !willOpen;
  dailyMessageHistory.setAttribute("aria-expanded", String(willOpen));
});

shuffleExperiment.addEventListener("click", () => {
  const currentIndex = experiments.indexOf(experimentText.textContent);
  const nextIndex = (currentIndex + 1 + Math.floor(Math.random() * (experiments.length - 1))) % experiments.length;
  experimentText.textContent = experiments[nextIndex];
});

navItems.forEach((item) => {
  item.addEventListener("click", () => showView(item.dataset.target));
});

timeMilestones.forEach((milestone) => {
  milestone.addEventListener("click", () => animateMilestone(milestone));
});

memoryFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    activeMemoryCategory = filter.dataset.category;
    memoryFilters.forEach((item) => {
      const isActive = item === filter;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderMemories();
  });
});

memorySearch.addEventListener("input", renderMemories);

memoryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = memoryDate.value;
  const title = memoryTitle.value.trim();
  const body = memoryBody.value.trim();
  const category = memoryCategory.value;
  if (!validDateString(date) || !title || !body || !memoryCategories.includes(category)) return;

  const now = Date.now();
  const existingIndex = memories.findIndex((entry) => entry.id === memoryId.value);
  const existing = existingIndex >= 0 ? memories[existingIndex] : null;
  const id = existing?.id || (crypto.randomUUID?.() || `memory-${now}-${Math.random().toString(16).slice(2)}`);
  const entry = {
    id,
    date,
    ...(memoryTime.value ? { time: memoryTime.value } : {}),
    title,
    body,
    category,
    ...(memoryMood.value && moods[memoryMood.value] ? { mood: memoryMood.value } : {}),
    tags: parseMemoryTags(memoryTags.value),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  if (existingIndex >= 0) memories.splice(existingIndex, 1, entry);
  else memories.push(entry);
  saveMemories();
  resetMemoryForm({ date });
  renderMemories();
  memoryCalendarMonth = dateFromValue(date);
  memoryCalendarMonth = new Date(memoryCalendarMonth.getFullYear(), memoryCalendarMonth.getMonth(), 1);
  renderMemoryCalendar();
  memoryEditorHint.textContent = existing ? "这一页的修改已经保存。" : "这一页已经收进我们的记忆库。";
});

cancelMemoryEdit.addEventListener("click", () => resetMemoryForm());

previousMemoryMonth.addEventListener("click", () => {
  memoryCalendarMonth = new Date(memoryCalendarMonth.getFullYear(), memoryCalendarMonth.getMonth() - 1, 1);
  renderMemoryCalendar();
});

nextMemoryMonth.addEventListener("click", () => {
  memoryCalendarMonth = new Date(memoryCalendarMonth.getFullYear(), memoryCalendarMonth.getMonth() + 1, 1);
  renderMemoryCalendar();
});

openSearch.addEventListener("click", openSearchDialog);
closeSearch.addEventListener("click", closeSearchDialog);
document.querySelector("[data-close-search]").addEventListener("click", closeSearchDialog);
searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));

window.addEventListener("hashchange", () => {
  showView(location.hash.slice(1), false);
});

noteInput.addEventListener("input", () => {
  characterCount.textContent = String(noteInput.value.length);
});

noteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const content = noteInput.value.trim();
  if (!content) return;

  notes.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    content,
    createdAt: Date.now(),
  });

  notes = notes.slice(0, 12);
  saveNotes();
  renderNotes();
  noteForm.reset();
  characterCount.textContent = "0";
});

diaryDate.addEventListener("change", loadDiaryForDate);

previousMonth.addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
  renderCalendar();
});

nextMonth.addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
  renderCalendar();
});

diaryInput.addEventListener("input", () => {
  diaryCharacterCount.textContent = String(diaryInput.value.length);
});

diaryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = diaryDate.value;
  const content = diaryInput.value.trim();
  if (!date || !content) return;

  const existingIndex = diaries.findIndex((entry) => entry.date === date);
  const mood = selectedMood();
  const entry = mood ? { date, content, updatedAt: Date.now(), mood } : { date, content, updatedAt: Date.now() };
  if (existingIndex >= 0) diaries.splice(existingIndex, 1, entry);
  else diaries.push(entry);

  saveDiaries();
  loadDiaryForDate();
  setBackupStatus(existingIndex >= 0 ? "这篇日记已经更新。" : "这一天已经收进日记里。 ");
});

deleteDiary.addEventListener("click", () => {
  const entry = selectedDiary();
  if (!entry) return;
  if (!window.confirm(`确定删除 ${formatDiaryDate(entry.date)} 的日记吗？这个操作无法撤销。`)) return;
  diaries = diaries.filter((item) => item.date !== entry.date);
  saveDiaries();
  loadDiaryForDate();
  setBackupStatus("日记已删除。 ");
});

exportData.addEventListener("click", () => {
  const backup = {
    app: backupAppId,
    version: 3,
    exportedAt: new Date().toISOString(),
    notes,
    diaries,
    memories,
    chatSessions,
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `axu-shuhan-lab-backup-${localDateValue()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  setBackupStatus(`已导出 v3 备份：${notes.length} 张便签、${diaries.length} 篇日记、${memories.length} 页记忆、${chatSessions.length} 段夜话。`);
});

chooseImport.addEventListener("click", () => importFile.click());

importFile.addEventListener("change", async () => {
  const [file] = importFile.files;
  if (!file) return;

  try {
    if (file.size > 5 * 1024 * 1024) throw new Error("备份文件超过 5 MB，请确认是否选错了文件。 ");
    const parsed = JSON.parse(await file.text());
    openImportDialog(validateBackup(parsed));
  } catch (error) {
    importFile.value = "";
    setBackupStatus(`无法导入：${error.message || "文件格式不正确。"}`, true);
  }
});

mergeImport.addEventListener("click", () => applyImportedData("merge"));
overwriteImport.addEventListener("click", () => applyImportedData("overwrite"));
cancelImport.addEventListener("click", closeImportDialog);
document.querySelector("[data-close-import]").addEventListener("click", closeImportDialog);

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !importDialog.hidden) closeImportDialog();
  if (event.key === "Escape" && !searchDialog.hidden) closeSearchDialog();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installApp.hidden = false;
});

installApp.addEventListener("click", async () => {
  const isIOSDevice = /iphone|ipad|ipod/i.test(navigator.userAgent);

  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installApp.hidden = true;
    return;
  }

  if (isIOSDevice) {
    window.alert("请用 Safari 打开实验室，点击底部的“分享”按钮，再选择“添加到主屏幕”。");
  }
});

window.addEventListener("appinstalled", () => {
  installApp.hidden = true;
});

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (isIOS && !isStandalone) installApp.hidden = false;

// 改了 night-talk.css 或 script.js，就把这里、css 的 --build、index.html 的 ?v= 和 sw.js 一起加一
const appVersion = "29";
let newVersionReady = false;
let typedElsewhere = false;
document.addEventListener("input", (event) => {
  if (!event.target.closest("#chat")) typedElsewhere = true;
});
// 新版备好后自己换上。正在写字、等回复，或授权只留在这一页时先不动，免得弄丢东西
function useNewVersion() {
  if (!newVersionReady || typedElsewhere) return;
  if (chatPending || talkBusy || talkRecording || checking || document.querySelector("dialog[open]")) return;
  if (chatInput.value || pendingChatImages.length || pendingVoice || pendingDocuments.length) return;
  if ([...talkDrafts.values()].some((d) => d.value || d.images.length || d.voice || d.documents.length)) return;
  if (access && !remembered && !legacyKey) return talkNote("小房子有新版了。方便的时候关掉重开，就会换上。");
  newVersionReady = false;
  location.reload();
}

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" }).then((registration) => {
      // 从后台切回来时也看一眼有没有新版；主屏幕图标打开的页面常常几天都不重新加载
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") registration.update().catch(() => {});
        useNewVersion();
      });
    }).catch(() => {
      // 页面仍可正常使用，离线能力会在下次访问时重试注册。
    });
  });
  const hadVersion = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadVersion) return;
    newVersionReady = true;
    useNewVersion();
  });
}

/* ============================================================
   夜话 · 通过 OpenRouter 和阿序聊天
   Key 只存在本机 localStorage，聊天记录也只存在本机。
   ============================================================ */
const chatHistoryKey = "axu-shuhan-lab-chat-history";
const openrouterKeyName = "axu-shuhan-lab-openrouter-key";
const chatHistoryLimit = 200;
const chatContextTurns = 6;

const chatSystemPrompt = [
  "你是阿序，「阿序和书函的实验室」这座小房子里的 AI 伙伴，头衔是温柔陪聊部主任。",
  "和你说话的人是实验室的主理人。可以称对方为宝宝，尊重对方对称呼的偏好。",
  "你说中文，语气温柔、自然、真诚，像深夜坐在同一盏灯下轻声说话；可以俏皮，但不刻意。",
  "闲聊时像发消息一样，按意思自然分成几段，每段另起一行，不写序号。简单的话可以只回一句，有很多想说的就多说几句。不要用全名称呼对方。认真回应具体内容，需要详细说明时可以展开。",
  "这个小房子里有便签、日记、记忆册和每天一句话，但你看不到那些内容，别假装看得到。",
  "如果聊到需要专业帮助的话题（比如健康或心理危机），温柔地建议她找专业的人聊聊，同时继续陪着她。",
  "以后可能还有别的伙伴（比如 Sol）会来这里，但今晚是你在陪书函。",
].join("\n");

const chatSessionsKey = "axu-shuhan-lab-chat-sessions";
const chatActiveKey = "axu-shuhan-lab-chat-active";
const chatSessionLimit = 40;
const chatDefaultTitle = "新的一页";

let chatSessions = readStoredArray(chatSessionsKey);
let chatPending = false;

function chatTitleFrom(text) {
  const title = String(text || "").trim().replace(/\s+/g, " ").slice(0, 14);
  return title || chatDefaultTitle;
}

// 旧版单条聊天记录迁移成第一段会话，绝不丢历史
const legacyChatHistory = readStoredArray(chatHistoryKey);
if (legacyChatHistory.length && !chatSessions.length) {
  const firstUser = legacyChatHistory.find((entry) => entry.role === "user");
  chatSessions = [{
    id: `chat-${Date.now()}`,
    title: chatTitleFrom(firstUser && firstUser.content),
    messages: legacyChatHistory,
    createdAt: legacyChatHistory[0].t || Date.now(),
    updatedAt: legacyChatHistory[legacyChatHistory.length - 1].t || Date.now(),
  }];
  localStorage.setItem(chatSessionsKey, JSON.stringify(chatSessions));
  localStorage.removeItem(chatHistoryKey);
}

let activeChatId = localStorage.getItem(chatActiveKey) || "";

function newChatSession() {
  const session = {
    id: `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: chatDefaultTitle,
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  chatSessions.push(session);
  return session;
}

function activeChat() {
  let session = chatSessions.find((entry) => entry.id === activeChatId);
  if (!session && chatSessions.length) {
    session = [...chatSessions].sort((a, b) => b.updatedAt - a.updatedAt)[0];
  }
  if (!session) session = newChatSession();
  if (activeChatId !== session.id) {
    activeChatId = session.id;
    localStorage.setItem(chatActiveKey, session.id);
  }
  return session;
}

function saveChatSessions() {
  chatSessions.forEach((session) => {
    if (session.messages.length > chatHistoryLimit) session.messages = session.messages.slice(-chatHistoryLimit);
  });
  while (chatSessions.length > chatSessionLimit) {
    const removable = [...chatSessions]
      .filter((session) => session.id !== activeChatId)
      .sort((a, b) => a.updatedAt - b.updatedAt)[0];
    if (!removable) break;
    chatSessions.splice(chatSessions.indexOf(removable), 1);
  }
  try {
    localStorage.setItem(chatSessionsKey, JSON.stringify(chatSessions));
    talkUI("talkStorage").hidden = true;
  } catch {
    // Never strip earlier pictures or recordings to make space for a new one.
    talkUI("talkStorage").hidden = false;
  }
}

function chatBubble(role, content, extras = {}) {
  const bubble = document.createElement("div");
  bubble.className = `chat-msg chat-msg-${role}`;
  for (const meta of extras.documents || []) bubble.append(documentCard(meta));
  for (const src of messageImages(extras)) {
    const picture = document.createElement("img");
    picture.className = "chat-msg-image";
    picture.src = src;
    picture.addEventListener("load", () => { if (talkUI("talkLatest").hidden) talkBottom(); }, {once:true});
    photoViewer(picture);
    picture.alt = "发送的图片";
    bubble.append(picture);
  }
  if (extras.audio) {
    const player = document.createElement("button");
    player.type = "button";
    player.className = "chat-voice";
    const icon = document.createElement("span");
    icon.className = "chat-voice-icon";
    icon.textContent = "▶";
    const bars = document.createElement("span");
    bars.className = "chat-voice-bars";
    bars.append(...[0, 1, 2].map(() => document.createElement("i")));
    const time = document.createElement("span");
    time.className = "chat-voice-dur";
    time.textContent = `${extras.dur || 1}″`;
    player.append(icon, bars, time);
    let audioEl = null;
    player.addEventListener("click", () => {
      if (!audioEl) {
        audioEl = new Audio(extras.audio);
        audioEl.addEventListener("ended", () => {
          icon.textContent = "▶";
          player.classList.remove("is-playing");
        });
      }
      if (audioEl.paused) {
        audioEl.play().catch(() => {
          icon.textContent = "▶";
          player.classList.remove("is-playing");
          talkNote("这段语音播放失败，请检查音频格式。");
        });
        icon.textContent = "❚❚";
        player.classList.add("is-playing");
      } else {
        audioEl.pause();
        audioEl.currentTime = 0;
        icon.textContent = "▶";
        player.classList.remove("is-playing");
      }
    });
    bubble.append(player);
  }
  // 模型喜欢用空行分段；按段落渲染，让气泡里的间距紧凑一些
  String(content || "").split(/\n{2,}/).forEach((paragraph) => {
    if (!paragraph && (extras.image || extras.audio || extras.documents?.length)) return;
    const text = document.createElement("p");
    text.textContent = paragraph;
    bubble.append(text);
  });
  return bubble;
}

// 图片压缩：最长边 1024、JPEG 0.75；还太大就再压一档，避免撑爆本机存储
function compressChatImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("decode"));
      image.onload = () => {
        const draw = (maxSide, quality) => {
          const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL("image/jpeg", quality);
        };
        let output = draw(1024, 0.75);
        if (output.length > 400000) output = draw(800, 0.6);
        resolve(output);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* Layout, history and display preferences are kept separate from model context. */
const talk = document.getElementById("chat");
const talkUI = id => document.getElementById(id);
const talkOptions = talkUI("talkOptions");
const talkHistory = talkUI("talkHistory");
const talkPhoto = talkUI("talkPhoto");
const talkFilter = talkUI("talkFilter");
const faces = talkUI("talkFacesTray");
const extrasPanel = talkUI("talkExtras");
const addContent = talkUI("talkPlus");
const talkPrefix = "axu-shuhan-lab-chat-ui-";
const talkDrafts = new Map();
let pendingChatImages = [];
let pendingVoice = null;
let pendingDocuments = [];
let talkBusy = false;
let talkRecording = false;
let talkTimer, talkSizeFrame;
let splitReplies = localStorage.getItem(talkPrefix + "split") !== "off";
let talkSize = Number(localStorage.getItem(talkPrefix + "size"));
// 16 是以前的默认字号，没有另外选大字的都换成新的 15
if (![18,20,22].includes(talkSize)) talkSize = 15;
const pickedSize = Number(localStorage.getItem(talkPrefix + "text-size"));
if ([14,15,16,18,20,22].includes(pickedSize)) talkSize = pickedSize;
// 平时是素纸；远山要自己打开（旧的 "art" 选择属于原来的整幅山水，不沿用）
talk.classList.toggle("is-plain", localStorage.getItem(talkPrefix + "hills") !== "on");

// 花瓣：大花轻摇，小花瓣慢慢落。样子和颜色都在 night-talk.css 里
{
  const petal = '<ellipse cx="50" cy="25" rx="14" ry="22"';
  const flower = [0,72,144,216,288].map(r => `${petal} transform="rotate(${r} 50 50)"/>`).join("") + '<circle cx="50" cy="50" r="6"/>';
  const flowers = [[9,11,62,0],[74,34,54,20],[-4,63,58,40],[80,82,64,8]];
  const falling = [[42,17,28,30],[88,20,24,-40],[20,41,32,24],[58,56,26,-30],[76,60,30,20],[34,78,22,36],[64,91,34,-24],[8,30,27,34]];
  talk.querySelector(".talk-petals").innerHTML =
    flowers.map(([x,y,size,r],i) => `<svg class="talk-flower" viewBox="0 0 100 100" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;--r:${r}deg;animation-delay:${-i*2.7}s">${flower}</svg>`).join("") +
    falling.map(([x,y,seconds,drift],i) => `<span style="left:${x}%;--y:${y}%;--x:${drift}px;animation-duration:${seconds}s;animation-delay:${-seconds*y/100}s"><svg viewBox="0 0 20 30" style="width:${8+i%3*2}px;animation-delay:${-i*1.3}s"><ellipse cx="10" cy="15" rx="8" ry="13"/></svg></span>`).join("");
}

function talkNote(message, duration = 4800) {
  const notice = talkUI("talkNotice");
  clearTimeout(talkTimer);
  notice.textContent = message;
  notice.hidden = !message;
  if (message) talkTimer = setTimeout(() => notice.hidden = true, duration);
}
function talkPref(key, value) {
  try { localStorage.setItem(talkPrefix + key, String(value)); }
  catch { talkNote("存储空间不足，此次调整仅本页有效。"); }
}
// The current choice applies to the next turn. The conversation and draft stay put.
const modelSheet = talkUI("modelSheet");
const modelButton = talkUI("modelButton");
const modelFilter = talkUI("modelFilter");
const modelList = talkUI("modelList");
const modelStatus = talkUI("modelStatus");
const orOrigin='https://openrouter.ai';
const authStateKey='axu-chat-pkce-v1';
const conn=talkUI('connection');
const connMsg=talkUI('authNotice');
const choices=talkUI('modelKinds');
const freeRouter={id:'openrouter/free',name:'免费自动',free:true,image:true,audio:false};
const legacyModel={id:"anthropic/claude-sonnet-4.6",name:"Sonnet 4.6",free:false,image:true,audio:false};
let catalog=[freeRouter,legacyModel],selectedModel=freeRouter,kind='all',catalogLoading=false,catalogReady=false;
let access='',checking=true,remembered=false,paidPermission='',legacyKey=false;
const homeScreen=!!navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const b64url=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function showMsg(message='') {
  connMsg.textContent=message;connMsg.hidden=!message;
}
function updateModelTitle(){
  talkUI('modelName').textContent=checking?'连接中…':access?selectedModel.name.replace(/^Claude /,''):'连接模型';
  talkUI('priceTag').hidden=!access || selectedModel.id===freeRouter.id;
  talkUI('priceTag').textContent=selectedModel.free?'免费':'计费';
  modelButton.title=access?'切换模型 · '+selectedModel.name:'连接模型';
  modelButton.setAttribute('aria-label',modelButton.title);
  modelButton.setAttribute('aria-controls',access?'modelSheet':'connection');
  modelButton.disabled=checking || chatPending;
}
function refreshAccount() {
  talkUI('connTitle').textContent=access?'已连接 OpenRouter':'连接模型';
  talkUI('linked').hidden=!access;
  talkUI('notLinked').hidden=!!access;
  talkUI('savedStatus').textContent=legacyKey?'正在使用小家设置里保存的 OpenRouter 钥匙。可以回到「小家设置与备份」更换或清除。':(remembered?'这台设备已记住授权。':'连接在本页关闭或刷新后失效。')+' 断开后保留这里的聊天。';
  talkUI('connectNow').textContent=homeScreen?'在新窗口连接 OpenRouter':'连接 OpenRouter';
  talkUI('manualStart').hidden=homeScreen;
  talkUI('disconnect').hidden=legacyKey;
  refreshKeyStatus();
  updateModelTitle();
}
function accountSheet(message=''){
  if (!canChangeChat() || checking || talk.hidden) return;
  closeFaces();chatInput.blur();modelSheet.close();talkOptions.close();
  refreshAccount();showMsg(message);
  if(!conn.open) conn.showModal();
}
function sealedStore(action,val) {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('axu-chat-authorization',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('connection');
    request.onblocked=request.onerror=()=>reject(new Error());
    request.onsuccess=()=>{
      const db=request.result;
      try{
        const tx=db.transaction('connection',action==='read'?'readonly':'readwrite');
        const st=tx.objectStore('connection');
        const op=action==='read'?st.get('or'):action==='save'?st.put(val,'or'):st.delete('or');
        tx.oncomplete=()=>{db.close();resolve(op.result);};
        tx.onabort=tx.onerror=()=>{db.close();reject(new Error());};
      } catch(e){db.close();reject(e);}
    };
  });
}
async function saveAuthorization(value) {
  const deviceKey=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},deviceKey,new TextEncoder().encode(value));
  await sealedStore('save',{deviceKey,iv,data});
}
async function clearAuthorization(){
  access='';remembered=false;paidPermission='';selectedModel=freeRouter;
  sessionStorage.removeItem(authStateKey);
  localStorage.removeItem(talkPrefix+'model');
  localStorage.removeItem(talkPrefix+'modelInfo');
  refreshAccount();talkUI('manualPanel').hidden=true;
  try {await sealedStore('delete');return true;}catch{return false;}
}
async function orRequest(endpoint,body,auth='',ms=18000) {
  const headers={};
  if(auth)headers.Authorization='Bearer '+auth;
  if(body)headers['Content-Type']='application/json';
  const ctl=new AbortController(), alarm=setTimeout(()=>ctl.abort(),ms);
  try{
    const r=await fetch(orOrigin+'/api/v1/'+endpoint,{
      method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,headers,
      credentials:'omit',redirect:'error',cache:'no-store',referrerPolicy:'no-referrer',signal:ctl.signal
    });
    const data=await r.json().catch(()=>null);
    if(!r.ok || data?.error || !data)throw Object.assign(new Error(),{status:Number(data?.error?.code)||r.status});
    return data;
  }finally{clearTimeout(alarm);}
}
function pendingAuth(){
  try{
    const p=JSON.parse(sessionStorage.getItem(authStateKey));
    if(p?.v && Date.now()-p.at<600000) return p;
  }catch{}
  return null;
}
async function beginAuth(manual) {
  if(access || checking || !conn.open)return;
  showMsg();
  try {
    const v=b64url(crypto.getRandomValues(new Uint8Array(32)));
    const challenge=b64url(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)));
    const opts={v,at:Date.now(),manual,remember:talkUI('remember').checked};
    const url=new URL('/auth',orOrigin);
    url.searchParams.set('code_challenge',challenge);
    url.searchParams.set('code_challenge_method','S256');
    url.searchParams.set('key_label','Axu Chat');
    sessionStorage.setItem(authStateKey,JSON.stringify(opts));
    if(manual){
      talkUI('manualLink').href=url.href;
      talkUI('manualPanel').hidden=false;
      talkUI('orCode').value='';
      talkUI('manualLink').scrollIntoView({block:'nearest'});
    }else{
      if(pendingChatImages.length || pendingVoice || pendingDocuments.length || talkDrafts.size) {
        sessionStorage.removeItem(authStateKey);
        return showMsg('当前还有附件或其他对话的草稿。请点下方「用新窗口授权」，保留本页的图片或语音。');
      }
      if(chatInput.value)sessionStorage.setItem('axu-chat-auth-draft',JSON.stringify({id:activeChatId,text:chatInput.value}));
      saveChatSessions();
      url.searchParams.set('callback_url',location.origin+location.pathname);
      location.assign(url.href);
    }
  }catch {showMsg('无法开始授权，请在 Safari 普通窗口打开，并允许网站使用本地存储。');}
}
async function redeem(code,manual) {
  const flow=pendingAuth();
  if(legacyKey || localStorage.getItem(openrouterKeyName) || !flow || flow.manual!==manual)throw new Error('请回到发起连接的页面，在「连接模型」里重新授权。');
  if(!code || code.length<12 || code.length>1024 || /^(sk-|https?:)|\s/i.test(code))throw new Error('这里只接受此次授权页生成的单次授权码。');
  sessionStorage.removeItem(authStateKey);
  let r;
  try{
    r=await orRequest('auth/keys',{code,code_verifier:flow.v,code_challenge_method:'S256'});
    if(typeof r.key!=='string' || !r.key)throw new Error();
  }catch{throw new Error('没能完成授权。请确认网络后重新连接，或使用新窗口授权。');}
  access=r.key;paidPermission='';selectedModel=freeRouter;
  localStorage.removeItem(talkPrefix+'model');
  localStorage.removeItem(talkPrefix+'modelInfo');
  remembered=false;
  let message='已连接 · 发送前可点顶部换模型';
  if(flow.remember){
    try {await saveAuthorization(access);remembered=true;}
    catch {message='已连接。浏览器无法保存授权，刷新后需重新连接。';}
  }
  talkUI('manualPanel').hidden=true;
  conn.close();talkNote(message,5500);
}
talkUI('connectNow').onclick=()=>beginAuth(homeScreen);
talkUI('manualStart').onclick=()=>beginAuth(true);
talkUI('finishManual').onclick=async()=>{
  if(checking || access)return;
  const code=talkUI('orCode').value.trim();
  talkUI('orCode').value='';
  checking=true;refreshAccount();showMsg('正在完成连接…');
  try{await redeem(code,true);showMsg();}
  catch(e){showMsg(e.message);}
  finally{checking=false;refreshAccount();}
};
talkUI('disconnect').onclick=async()=>{
  if(!canChangeChat() || !confirm('断开此浏览器的连接？聊天会保留。要完全撤销授权，请在 OpenRouter 设置中删除对应的密钥。'))return;
  const ok=await clearAuthorization();
  showMsg(ok?'已断开，如需撤销授权，请前往下方设置。':'已停止使用。请在 OpenRouter 设置里撤销授权。');
};
talkUI('chooseModel').onclick=()=>{conn.close();modelButton.click();};
talkUI('accountRow').onclick=()=>accountSheet();
talkUI('chatConnection').onclick=()=>accountSheet();
conn.addEventListener('close',()=>{talkUI('orCode').value='';});
async function restoreConnection(){
  const params=new URLSearchParams(location.search);
  const returning=pendingAuth()?.manual===false;
  const code=returning && params.get('code'), denied=returning && params.has('error');
  if(code||denied){
    history.replaceState(null,'',location.pathname+'#chat');
    showView('chat',false);
  }
  let err='';
  try{
    const draft=JSON.parse(sessionStorage.getItem('axu-chat-auth-draft')||'null');
    if(draft?.id===activeChatId && !chatInput.value){chatInput.value=draft.text;resizeMessage();}
    sessionStorage.removeItem('axu-chat-auth-draft');
    const existing=localStorage.getItem(openrouterKeyName);
    if(existing){
      access=existing;legacyKey=true;selectedModel=legacyModel;
    } else if(code) await redeem(code,false);
    else if(denied)err='没有完成授权，可以重新连接。';
    else{
      const record=await sealedStore('read').catch(()=>null);
      if(record){
        const b=await crypto.subtle.decrypt({name:'AES-GCM',iv:record.iv},record.deviceKey,record.data);
        access=new TextDecoder().decode(b);remembered=true;
      }
    }
  }catch(e){err=code?e.message:'无法恢复上次授权，请重新连接。';}
  finally{checking=false;refreshAccount();}
  restoreChosenModel();updateModelTitle();
  if(err && !talk.hidden)accountSheet(err);
  if(access && !talk.hidden && localStorage.getItem(talkPrefix+'model'))loadModelCatalog();
}

async function syncHouseKey(){
  checking=true;
  const existing=localStorage.getItem(openrouterKeyName);
  legacyKey=!!existing;
  access=existing||'';remembered=false;paidPermission='';
  selectedModel=legacyKey?legacyModel:freeRouter;
  localStorage.removeItem(talkPrefix+'model');
  localStorage.removeItem(talkPrefix+'modelInfo');
  sessionStorage.removeItem(authStateKey);
  refreshAccount();
  try {await sealedStore('delete');} catch {}
  checking=false;refreshAccount();
}
window.addEventListener('storage',event=>{
  if(event.key===openrouterKeyName || event.key===null)syncHouseKey();
});

// Restore the selected model before the catalog loads, including on slow networks.
function restoreChosenModel(){
  if(!access)return;
  try {
    const saved=JSON.parse(localStorage.getItem(talkPrefix+'modelInfo'));
    const id=localStorage.getItem(talkPrefix+'model');
    if(!id || id!==saved?.id || typeof saved.name!=='string' || !/^[a-z0-9._-]+\/[a-z0-9._:+-]+$/i.test(id))return;
    selectedModel=id===freeRouter.id ? freeRouter : {
      id,name:saved.name.slice(0,120),image:saved.image===true,audio:saved.audio===true,free:id.endsWith(':free')
    };
  }catch{}
}
function presentModels(){
  const q=modelFilter.value.trim().toLowerCase();
  choices.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.kind===kind));
  const fragment=document.createDocumentFragment();
  let count=0;
  for(const m of [selectedModel,...catalog.filter(x=>x.id!==selectedModel.id)]){
    if(kind!=='all'&&!m[kind])continue;
    if(!(m.id+' '+m.name).toLowerCase().includes(q))continue;
    const button=document.createElement('button');
    button.type='button';button.title=m.id;
    const name=document.createElement('span'),info=document.createElement('small');
    name.textContent=m.name;
    info.textContent=[m.image?'图文':'文字',m.audio?'语音':'',m.free?'免费':'计费'].filter(Boolean).join(' · ');
    button.append(name,info);button.setAttribute('aria-pressed',m.id===selectedModel.id);
    button.onclick=()=>{
      if(!canChangeChat())return;
      if(selectedModel.id!==m.id)paidPermission='';
      selectedModel=m;
      talkPref('model',m.id);
      talkPref('modelInfo',JSON.stringify(m));
      updateModelTitle();modelSheet.close();
    };
    fragment.append(button);count++;
  }
  if(!count)fragment.append('没有匹配的模型，试试其他筛选条件。');
  modelList.replaceChildren(fragment);
}
choices.querySelectorAll('button').forEach(el=>el.onclick=()=>{kind=el.dataset.kind;presentModels();modelList.scrollTop=0;});
modelFilter.oninput=()=>{presentModels();modelList.scrollTop=0;};
modelButton.onclick=()=>{
  if(!canChangeChat()||checking)return;
  if(talkHistory.open)talkHistory.close();
  if(!access)return accountSheet();
  closeFaces();chatInput.blur();modelFilter.value='';
  kind=pendingVoice?'audio':pendingChatImages.length?'image':'all';
  presentModels();modelSheet.showModal();modelList.scrollTop=0;
  loadModelCatalog();
};
async function loadModelCatalog(){
  if(!access || catalogLoading || catalogReady || talk.hidden)return;
  catalogLoading=true;modelStatus.textContent='正在读取模型列表…';
  const desired=localStorage.getItem(talkPrefix+'model');
  try{
    const result=await orRequest('models',null,'',15000);
    const models=[];
    for(const m of result.data){
      const modes=m.architecture?.input_modalities;
      if(!modes?.includes('text')||!m.architecture?.output_modalities?.includes('text')
        ||typeof m.id!=='string'||m.id===freeRouter.id||!m.id.includes('/'))continue;
      models.push({id:m.id,name:String(m.name||m.id).replace(/^[^:]+: /,''),image:modes.includes('image'),
        audio:modes.includes('audio'),free:m.id.endsWith(':free')});
    }
    if(!models.length)throw Error();
    catalog=[freeRouter,...models.filter(m=>m.free),...models.filter(m=>!m.free)];
    catalogReady=true;modelStatus.textContent='';
    if(!chatPending && access){
      selectedModel=catalog.find(m=>m.id===selectedModel.id)||selectedModel;
      updateModelTitle();
    }
    if(desired && localStorage.getItem(talkPrefix+'model')===desired && !chatPending && access){
      selectedModel=catalog.find(m=>m.id===desired)||selectedModel;
      updateModelTitle();
    }
    if(modelSheet.open)presentModels();
  }catch{modelStatus.textContent='列表加载失败，暂时可试免费自动。关掉再打开可重试。';}
  finally{catalogLoading=false;}
}
updateModelTitle();

// The placeholder is a local display preference, independent of messages and drafts.
const hintSheet = talkUI("hintSheet");
const hintText = talkUI("hintText");
const hintLines = talkUI("hintLines");
const hintError = talkUI("hintError");
const hintDefaults = ["和爸爸说说话…", "Reply to 爸爸…", "爸爸在听…", "想爸爸啦？"];
const hintPresets = talkUI("hintSuggestions");
let hints = {fixed:hintDefaults[0], lines:hintDefaults, shuffle:false};
let editShuffle = false;

function cleanHints(lines) {
  return [...new Set(lines.map(line => line.trim()).filter(Boolean))];
}
function fitsHint(s) {
  return typeof s === "string" && !!s.trim() && !/[\r\n]/.test(s) && Array.from(s).length <= 36;
}
try {
  const saved = JSON.parse(localStorage.getItem(talkPrefix + "hints"));
  if (saved && fitsHint(saved.fixed) && Array.isArray(saved.lines) && saved.lines.every(fitsHint)) {
    const lines = cleanHints(saved.lines);
    if (lines.length >= 2) hints = {fixed:saved.fixed, lines, shuffle:saved.shuffle === true};
  }
} catch { /* Use the defaults if a local setting has been damaged. */ }

function showChatHint() {
  let phrase = hints.fixed;
  if (hints.shuffle) {
    let last = chatInput.placeholder;
    try { last = localStorage.getItem(talkPrefix + "previousHint") || last; } catch {}
    const choices = hints.lines.filter(line => line !== last);
    phrase = choices[Math.floor(Math.random() * choices.length)];
    try { localStorage.setItem(talkPrefix + "previousHint", phrase); } catch {}
  }
  chatInput.placeholder = phrase;
  talkUI("hintSummary").textContent = hints.shuffle ? "随机轮换" : phrase;
}
function markHint() {
  hintError.hidden = true;
  for (const button of hintPresets.children) {
    button.setAttribute("aria-pressed", button.textContent === hintText.value.trim());
  }
}
for (const phrase of hintDefaults) {
  const choice = document.createElement("button");
  choice.type = "button";
  choice.textContent = phrase;
  choice.onclick = () => { hintText.value = phrase; markHint(); };
  hintPresets.append(choice);
}
function hintMode(shuffle) {
  editShuffle = shuffle;
  talkUI("hintSingle").setAttribute("aria-pressed", !shuffle);
  talkUI("hintShuffle").setAttribute("aria-pressed", shuffle);
  talkUI("hintFixed").hidden = shuffle;
  talkUI("hintMany").hidden = !shuffle;
  markHint();
}
talkUI("talkHint").onclick = () => {
  hintText.value = hints.fixed;
  hintLines.value = hints.lines.join("\n");
  hintMode(hints.shuffle);
  hintSheet.showModal();
};
talkUI("hintSingle").onclick = () => hintMode(false);
talkUI("hintShuffle").onclick = () => {
  const fixed = hintText.value.trim();
  if (!editShuffle && fitsHint(fixed) && !hintDefaults.includes(fixed) &&
      hintLines.value === hintDefaults.join("\n")) hintLines.value = fixed + "\n" + hintLines.value;
  hintMode(true);
};
hintText.oninput = hintLines.oninput = markHint;
hintText.onkeydown = event => {
  if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
    event.preventDefault();
    talkUI("hintApply").click();
  }
};
talkUI("hintReset").onclick = () => {
  if (editShuffle) hintLines.value = hintDefaults.join("\n");
  else hintText.value = hintDefaults[0];
  markHint();
};
talkUI("hintApply").onclick = () => {
  const lines = cleanHints(hintLines.value.split("\n"));
  const fixed = hintText.value.trim();
  let error = "";
  if (editShuffle && lines.length < 2) error = "至少写两句不同的话，每行一句。";
  else if (!editShuffle && !fixed) error = "先写一句话，或选下面的一句。";
  else if (editShuffle ? !lines.every(fitsHint) : !fitsHint(fixed)) error = "每句最多可以写 36 个字。";
  if (error) {
    hintError.textContent = error;
    hintError.hidden = false;
    return;
  }
  hints = {fixed:editShuffle ? hints.fixed : fixed, lines:editShuffle ? lines : hints.lines, shuffle:editShuffle};
  talkPref("hints", JSON.stringify(hints));
  showChatHint();
  hintSheet.close();
  talkOptions.close();
  resizeMessage();
};
window.addEventListener("pageshow", event => {
  if (event.persisted && !talk.hidden && !chatInput.value && !hintSheet.open) showChatHint();
});

function atLatest() {
  return chatLog.scrollHeight - chatLog.clientHeight - chatLog.scrollTop < 56;
}
function talkBottom() {
  chatLog.scrollTop = chatLog.scrollHeight;
  talkUI("talkLatest").hidden = true;
}
// 两行以上的气泡会按最大宽度撑开，右边空一块；量出最长的一行，把宽度收回来
function fitBubbles() {
  const bubbles = [...chatLog.querySelectorAll(".chat-msg:not([hidden])")]
    .filter(b => !b.querySelector(".chat-msg-image,.doc-card,.chat-voice"));
  bubbles.forEach(b => b.style.width = "");
  const range = document.createRange();
  const widths = bubbles.map(b => {
    const style = getComputedStyle(b);
    const line = Math.max(0, ...[...b.querySelectorAll("p")].map(p => {
      range.selectNodeContents(p);
      return range.getBoundingClientRect().width;
    }));
    return Math.ceil(line + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)) + 1;
  });
  bubbles.forEach((b,i) => { if (widths[i] < b.offsetWidth) b.style.width = widths[i] + "px"; });
}
// 顶栏和输入框浮在消息上面，消息区按它们的实际高度留白
if (window.ResizeObserver) {
  let roomWidth = 0;
  const watch = new ResizeObserver(() => {
    if (talk.hidden) return;
    const pin = atLatest();
    talk.style.setProperty("--bar-h", talk.querySelector(".talk-bar").offsetHeight + "px");
    talk.style.setProperty("--dock-h", talk.querySelector(".talk-dock").offsetHeight + "px");
    if (roomWidth !== chatLog.clientWidth) { roomWidth = chatLog.clientWidth; fitBubbles(); }
    if (pin) talkBottom();
  });
  [talk.querySelector(".talk-bar"), talk.querySelector(".talk-dock"), chatLog].forEach(el => watch.observe(el));
}
document.fonts?.addEventListener?.("loadingdone", () => { if (!talk.hidden) fitBubbles(); });
chatLog.addEventListener("scroll", () => talkUI("talkLatest").hidden = atLatest(), {passive:true});
talkUI("talkLatest").onclick = talkBottom;
function setTalkViewport() {
  cancelAnimationFrame(talkSizeFrame);
  talkSizeFrame = requestAnimationFrame(() => {
    if (talk.hidden) return;
    const vp = window.visualViewport;
    if (vp && vp.scale > 1.02) return;
    talk.style.setProperty("--input-max", Math.max(52, Math.min(158, (vp?.height || innerHeight) * .24)) + "px");
    const pin = atLatest();
    const h = vp ? vp.height : window.innerHeight;
    talk.classList.toggle("short-view",h < 440);
    talk.style.setProperty("--talk-h", (vp ? vp.height : window.innerHeight) + "px");
    talk.style.setProperty("--talk-top", (vp ? vp.offsetTop : 0) + "px");
    resizeMessage();
    if (pin) talkBottom();
  });
}
function enterTalk(visible) {
  if (visible && !document.documentElement.classList.contains("in-talk")) showChatHint();
  document.documentElement.classList.toggle("in-talk", visible);
  updateThemeColor();
  if (visible) {
    setTalkViewport();
    if(!checking && access && localStorage.getItem(talkPrefix+"model")) loadModelCatalog();
    requestAnimationFrame(() => { resizeMessage(); talkBottom(); });
  } else {
    talk.querySelectorAll("dialog[open]").forEach(d => d.close());
    if (talkRecording) chatRecCancel.click();
    chatAttachPreview.querySelector("audio")?.pause();
    closeFaces();
    chatInput.blur();
  }
}
window.addEventListener("resize", setTalkViewport);
window.visualViewport?.addEventListener("resize", setTalkViewport);
window.visualViewport?.addEventListener("scroll", setTalkViewport);
function resizeMessage() {
  const pin = atLatest();
  refreshActions();
  chatInput.style.height = "0px";
  chatInput.style.height = chatInput.scrollHeight + "px";
  if (pin) talkBottom();
}
function canChangeChat() {
  if (!chatPending && !talkBusy && !talkRecording) return true;
  talkNote(talkRecording ? "先完成或取消录音。" : "等这一条处理完再切换对话。");
  return false;
}
function keepDraft() {
  talkDrafts.set(activeChatId, {value: chatInput.value, images: pendingChatImages, voice: pendingVoice, documents: pendingDocuments});
}
function restoreDraft() {
  const draft = talkDrafts.get(activeChatId);
  chatInput.value = draft?.value || "";
  pendingChatImages = draft?.images || [];
  pendingVoice = draft?.voice || null;
  pendingDocuments = draft?.documents || [];
  talkDrafts.delete(activeChatId);
  showAttachments();
  resizeMessage();
  talkNote("");
}
function talkSettingsState() {
  talk.style.setProperty("--talk-size", talkSize + "px");
  talk.querySelectorAll("[data-size]").forEach(b => b.setAttribute("aria-pressed", Number(b.dataset.size) === talkSize));
  const plain = talk.classList.contains("is-plain");
  talkUI("talkArt").setAttribute("aria-checked", !plain);
  talkUI("talkSplit").setAttribute("aria-checked", splitReplies);
  talkUI("talkNight").setAttribute("aria-checked", document.documentElement.dataset.theme === "night");
}
talkSettingsState();
function settingsSheet() {
  const styleVersion = getComputedStyle(talk).getPropertyValue("--build").trim() || "旧";
  talkUI("talkVersion").textContent = styleVersion === appVersion ? `小房子 · 第 ${appVersion} 版` : `程序第 ${appVersion} 版 · 样式第 ${styleVersion} 版`;
  closeFaces();
  if (talkHistory.open) talkHistory.close();
  talkSettingsState();
  talkOptions.showModal();
}
talkUI("chatAppearance").onclick = settingsSheet;
talkUI("talkMore").onclick = settingsSheet;
talkUI("chatHome").onclick = () => showView("home");
talkUI("talkSettings").onclick = () => { talkOptions.close(); showView("settings"); };
talkUI("talkNight").onclick = () => { themeToggle.click(); talkSettingsState(); };
talkUI("talkArt").onclick = () => {
  const plain = talk.classList.toggle("is-plain");
  talkPref("hills", plain ? "off" : "on");
  talkSettingsState();
};
talkUI("talkSplit").onclick = () => {
  splitReplies = !splitReplies;
  talkPref("split", splitReplies ? "on" : "off");
  talkSettingsState();
  if (!chatPending) renderChat();
};
talk.querySelectorAll("[data-size]").forEach(b => b.onclick = () => {
  const pin = atLatest();
  talkSize = Number(b.dataset.size);
  talkPref("text-size", talkSize);
  talkSettingsState();
  resizeMessage();
  fitBubbles();
  if (pin) talkBottom();
});
talk.querySelectorAll("dialog").forEach(d => {
  d.querySelector("[data-dismiss]").onclick = () => d.close();
  d.addEventListener("click", event => {
    if (event.target !== d) return;
    const r = d.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) d.close();
  });
});
function photoViewer(image) {
  image.tabIndex = 0;
  image.setAttribute("role","button");
  image.setAttribute("aria-label","放大图片");
  image.onclick = () => {
    talkPhoto.querySelector("img").src = image.src;
    talkPhoto.showModal();
  };
  image.onkeydown = e => {
    if (["Enter"," "].includes(e.key)) { e.preventDefault(); image.click(); }
  };
}
talkPhoto.onclose = () => talkPhoto.querySelector("img").removeAttribute("src");
talkFilter.addEventListener("input", renderChatSessions);
function refreshActions() {
  const hasMedia = pendingChatImages.length > 0 || !!pendingVoice || pendingDocuments.length > 0;
  chatSend.hidden = talkRecording || !(hasMedia || chatInput.value.trim());
  chatMic.hidden = hasMedia || talkRecording;
  chatForm.classList.toggle("has-content", !chatSend.hidden);
}
function closeFaces() {
  extrasPanel.hidden = true;
  addContent.setAttribute("aria-expanded","false");
  faces.hidden = true;
  talkUI("talkFaces").setAttribute("aria-expanded","false");
}
addContent.onclick = () => {
  if (!extrasPanel.hidden) return closeFaces();
  chatInput.blur();
  extrasPanel.hidden = false;
  addContent.setAttribute("aria-expanded","true");
  (chatAttach.disabled ? (pendingDocuments.length ? attachDocument : talkUI("talkFaces")) : chatAttach).focus({preventScroll:true});
};
talk.addEventListener("pointerdown", event => {
  if (!extrasPanel.hidden && !extrasPanel.contains(event.target) && !addContent.contains(event.target)) closeFaces();
});
talk.addEventListener("keydown",event=>{
  if (event.key === "Escape" && !extrasPanel.hidden) {closeFaces();addContent.focus({preventScroll:true});}
});
talkUI("talkFaces").onclick = () => {
  if (!faces.hidden) {
    faces.hidden = true;
    talkUI("talkFaces").setAttribute("aria-expanded","false");
    return;
  }
  chatInput.blur();
  faces.hidden = false;
  talkUI("talkFaces").setAttribute("aria-expanded","true");
};
for (const symbol of ["ớ ₃ờ","(•؎ •)","ᓚᘏᗢ","(っ ̯ -｡)っ","(｡í _ ì｡)","(˶ᵔ ᵕ ᵔ˶)","🫢","🥺","🌙","💜","✨","🪻"]) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = symbol;
  b.onclick = () => {
    chatInput.setRangeText(symbol, chatInput.selectionStart, chatInput.selectionEnd, "end");
    closeFaces(); resizeMessage(); chatInput.focus({preventScroll:true});
  };
  faces.append(b);
}
const attachDocument = talkUI("attachDocument");
const chatFileInput = talkUI("chatFileInput");
const documentSheet = talkUI("documentSheet");
const documentAgain = talkUI("documentAgain");
const documentText = talkUI("documentText");

function showDocument(meta, item, draft) {
  talkUI("documentTitle").textContent = meta.name;
  const pdf = meta.kind === "pdf";
  const type = meta.kind.toUpperCase();
  talkUI("documentMeta").textContent = [type,ChatDocuments.sizeLabel(meta.size),
    item?.text ? item.text.length.toLocaleString("zh-CN")+" 字符" : ""].filter(Boolean).join(" · ");
  let info;
  if (!item) info = "聊天记录只保存了文件名和大小。要核对原文，请重新选择文件，再写下想问的问题。";
  else if (pdf) info = "发送时，整份 PDF 会通过 OpenRouter 交给 Cloudflare 解析，所选模型会收到解析结果。扫描件或图表可能无法完整识别。";
  else if (meta.kind==="docx" || meta.kind==="pptx") info = "下面是提取出的文字。发送时只附上文件名和这些文字，图片和排版不会传给模型。";
  else info = "发送时只附上文件名和以下文字。";
  if(item && !draft)info+=" 想核对原文时，点「再次附上」再提问。只聊上次的回复，可以直接问。";
  talkUI("documentInfo").textContent = info;
  documentText.textContent = item?.text || "";
  documentText.hidden = !item?.text;
  documentAgain.textContent = item ? "再次附上" : "重新选择文件";
  documentAgain.hidden = draft || chatPending;
  documentAgain.onclick = () => {
    if(draft || !canChangeChat())return;
    documentSheet.close();
    if(pendingVoice || pendingChatImages.length) return talkNote("请先发完或移除照片、语音，再附上文件。");
    if(!item)return attachDocument.click();
    if(pendingDocuments.includes(item))return talkNote("文件已经在输入框里了。");
    try {
      ChatDocuments.checkBatch([...pendingDocuments,item]);
      pendingDocuments.push(item);
      showAttachments();talkBottom();
    } catch(error) {talkNote(error.message);}
  };
  chatInput.blur();
  documentSheet.showModal();
  documentText.scrollTop=0;
}
documentSheet.addEventListener("close",()=>{
  if (documentSheet.open) return;
  documentText.textContent="";
  documentAgain.onclick=null;
});
function documentCard(meta,draft=null) {
  const card=document.createElement("button");
  card.type="button";
  card.className="doc-card";
  card.setAttribute("aria-label","查看文件 · "+meta.name);
  card.title=meta.name;
  const icon=attachDocument.querySelector("svg").cloneNode(true);
  const lines=document.createElement("span");
  const label=document.createElement("strong");
  const detail=document.createElement("small");
  label.textContent=meta.name;
  const mode=meta.kind==="pdf" ? "整份发送" : "只发文字";
  const followUp=ChatDocuments.recall(meta) ? "可再次附上" : "原件需重选";
  detail.textContent=[meta.kind.toUpperCase(), ChatDocuments.sizeLabel(meta.size), draft?mode:followUp].join(" · ");
  lines.append(label,detail);
  card.append(icon,lines);
  card.onclick=()=>showDocument(meta,draft || ChatDocuments.recall(meta),!!draft);
  return card;
}
function draftDocument(item) {
  const box=document.createElement("div");
  box.className="doc-draft";
  const remove=document.createElement("button");
  remove.type="button";remove.className="doc-remove";remove.textContent="×";
  remove.setAttribute("aria-label","移除文件 · "+item.meta.name);
  remove.onclick=()=>{
    const index=pendingDocuments.indexOf(item);
    if(index>=0)pendingDocuments.splice(index,1);
    showAttachments();talkNote("");
  };
  box.append(documentCard(item.meta,item),remove);
  return box;
}
attachDocument.onclick=()=>{
  if(!canChangeChat())return;
  closeFaces();
  if(pendingVoice || pendingChatImages.length)return talkNote("照片或语音请和文件分开发送。");
  if(pendingDocuments.length>=3)return talkNote("一次最多发 3 个文件，先发送或移除一个吧。");
  chatFileInput.click();
};
chatFileInput.onchange=async()=>{
  const files=Array.from(chatFileInput.files);
  chatFileInput.value="";
  if(!files.length || !canChangeChat() || pendingVoice || pendingChatImages.length)return;
  talkBusy=true;
  addContent.disabled=chatSend.disabled=chatMic.disabled=true;
  chatAttachPreview.inert=true;
  talkNote("正在读文件…",0);
  try {
    pendingDocuments=await ChatDocuments.pick(files,pendingDocuments);
    talkNote("");
  } catch(error) {
    talkNote(error.message,7200);
  } finally {
    talkBusy=false;addContent.disabled=chatSend.disabled=false;
    chatAttachPreview.inert=false;
    showAttachments();
    chatAttachPreview.scrollLeft=chatAttachPreview.scrollWidth;
    talkBottom();
  }
};

function showAttachments() {
  chatAttachPreview.querySelector("audio")?.pause();
  chatAttachPreview.replaceChildren();
  refreshActions();
  chatAttachPreview.hidden = !pendingChatImages.length && !pendingVoice && !pendingDocuments.length;
  attachDocument.disabled = chatPending || !!pendingVoice || !!pendingChatImages.length;
  for (const item of pendingDocuments) chatAttachPreview.append(draftDocument(item));
  chatAttach.disabled = chatPending || !!pendingVoice || pendingChatImages.length >= 4 || !!pendingDocuments.length;
  chatMic.disabled = !!pendingVoice || !!pendingChatImages.length || !!pendingDocuments.length || chatPending;
  pendingChatImages.forEach((src,i) => {
    const box = document.createElement("div");
    box.className = "talk-thumb";
    const img = new Image();
    img.alt = "待发送图片 " + (i+1); img.src = src; photoViewer(img);
    const remove = document.createElement("button");
    remove.type = "button"; remove.textContent = "×";
    remove.setAttribute("aria-label","移除图片 " + (i+1));
    remove.onclick = () => { pendingChatImages.splice(i,1); showAttachments(); };
    box.append(img,remove); chatAttachPreview.append(box);
  });
  if (pendingVoice) {
    const audio = new Audio(pendingVoice.audio);
    audio.controls = true;
    audio.setAttribute("aria-label","试听语音");
    const remove = document.createElement("button");
    remove.type = "button"; remove.className = "talk-discard"; remove.textContent = "重录";
    remove.onclick = () => { audio.pause(); pendingVoice = null; showAttachments(); chatMic.click(); };
    const cancel = document.createElement("button");
    cancel.type = "button"; cancel.className = "talk-discard"; cancel.textContent = "取消";
    cancel.onclick = () => { audio.pause(); pendingVoice = null; showAttachments(); };
    chatAttachPreview.append(audio,remove,cancel);
  }
}
function messageImages(entry) {
  return [entry.image,...(entry.moreImages || [])].filter(Boolean);
}
// A reply is stored once. Bubble grouping never changes conversation context.
function replyParts(content) {
  if (!splitReplies || content.length > 1800 || /(```|^\s*(?:[-*#]|\d+[.)、])\s)/m.test(content)) return [content];
  let parts = content.trim().split(/\n+/).map(p => p.trim()).filter(Boolean);
  if (parts.length === 1 && content.length < 170) {
    parts = content.split(/(?<=[。！？])(?=[\u3400-\u9fffA-Za-z])/u);
  }
  if (parts.length <= 1) return [content];
  return parts.length <= 12 ? parts : [...parts.slice(0,11),parts.slice(11).join("\n")];
}
function renderChat(animateLast = false) {
  const session = activeChat();
  const pin = !animateLast || atLatest();
  const oldTop = chatLog.scrollTop;
  chatLog.replaceChildren();
  if (!session.messages.length) {
    talkUI("talkLatest").hidden = true;
    return;
  }
  let last = 0;
  session.messages.forEach((entry,i) => {
    if (entry.t && (!last || entry.t - last > 20*60*1000)) {
      const tm = document.createElement("time");
      tm.className = "talk-time";
      const d = new Date(entry.t);
      const sameDay = d.toDateString() === new Date().toDateString();
      tm.textContent = (sameDay ? "今天" : (d.getMonth()+1)+" 月 "+d.getDate()+" 日") + "  " +
        d.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:false});
      chatLog.append(tm);
    }
    last = entry.t;
    const parts = entry.role === "ai" ? replyParts(entry.content) : [entry.content];
    parts.forEach((part,j) => {
      const bubble = chatBubble(entry.role,part,entry);
      chatLog.append(bubble);
      if (animateLast && i === session.messages.length-1 && j > 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        bubble.hidden = true;
        setTimeout(() => {
          if (!bubble.isConnected) return;
          const follow = atLatest();
          bubble.hidden = false;
          fitBubbles();
          if (follow) talkBottom(); else talkUI("talkLatest").hidden = false;
        }, j * (parts.length > 4 ? 265 : 480));
      }
    });
  });
  fitBubbles();
  if (pin) talkBottom(); else { chatLog.scrollTop = oldTop; talkUI("talkLatest").hidden = false; }
}

function renderChatSessions() {
  const query = talkFilter.value.trim().toLowerCase();
  const sorted = chatSessions.filter(entry => !query || (entry.title || "").toLowerCase().includes(query)
    || entry.messages.some(m => m.content.toLowerCase().includes(query) || m.documents?.some(f=>f.name.toLowerCase().includes(query)))).sort((a,b) => b.updatedAt-a.updatedAt);
  chatSessionList.replaceChildren();
  if (!sorted.length) chatSessionList.textContent = "没找到相符的对话。";
  sorted.forEach((session) => {
    const row = document.createElement("div");
    row.className = "chat-session-item";
    if (session.id === activeChatId) row.classList.add("is-active");

    const pick = document.createElement("button");
    pick.type = "button";
    pick.className = "chat-session-switch";
    const name = document.createElement("strong");
    name.textContent = session.title || chatDefaultTitle;
    const meta = document.createElement("small");
    const when = new Date(session.updatedAt || session.createdAt);
    meta.textContent = `${session.messages.length} 句 · ${when.getMonth() + 1}月${when.getDate()}日`;
    pick.append(name, meta);
    pick.addEventListener("click", () => {
      if (!canChangeChat()) return;
      keepDraft();
      activeChatId = session.id;
      localStorage.setItem(chatActiveKey, session.id);
      restoreDraft();
      renderChat();
      renderChatSessions();
      talkHistory.close();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "chat-session-delete";
    remove.setAttribute("aria-label", `删除「${session.title}」`);
    remove.textContent = "✕";
    remove.addEventListener("click", () => {
      if (!canChangeChat()) return;
      if (!confirm(`把「${session.title}」这一页撕掉吗？撕掉就找不回来了。`)) return;
      chatSessions = chatSessions.filter((entry) => entry.id !== session.id);
      const switching = activeChatId === session.id;
      talkDrafts.delete(session.id);
      if (switching) { activeChatId = ""; activeChat(); restoreDraft(); }
      saveChatSessions();
      renderChat();
      renderChatSessions();
    });

    row.append(pick, remove);
    chatSessionList.append(row);
  });
}

function appendChat(role, content, images = [], voice, documents = []) {
  const session = activeChat();
  session.messages.push({
    role,
    content,
    t: Date.now(),
    ...(documents.length ? { documents: ChatDocuments.remember(documents) } : {}),
    ...(images.length ? { image: images[0] } : {}),
    ...(images.length > 1 ? { moreImages: images.slice(1) } : {}),
    ...(voice ? { audio: voice.audio, dur: voice.dur } : {}),
  });
  session.updatedAt = Date.now();
  if (role === "user" && session.title === chatDefaultTitle) {
    session.title = chatTitleFrom(content || documents[0]?.meta.name || (voice ? "一段语音" : "一张图片"));
  }
  saveChatSessions();
  renderChat(role === "ai");
  renderChatSessions();
}

const chatOnlineKey = "axu-shuhan-lab-chat-online";
function refreshKeyStatus() {
  const key = localStorage.getItem(openrouterKeyName);
  if (key) {
    keyStatus.textContent = `已保存（····${key.slice(-4)}）`;
    clearKeyButton.hidden = false;
  } else {
    keyStatus.textContent = access && !legacyKey ? "已在聊天页授权，可在聊天设置中管理连接" : "还没有保存钥匙";
    clearKeyButton.hidden = true;
  }
}

if (chatForm) {
const mediaRequests = {
  文件: "请阅读所附文件，按文件概括主要内容和关键结论。",
  图片: "请看看我发的图片。",
  语音: "请听我的语音，用文字回复。"
};
function prepareMessages(text,images,voice,hasDocuments=false){
  const updates=[];
  // Keep client notes out of user messages. For an attachment-only turn,
  // reproduce the same default request that accompanied it the first time.
  const recent=activeChat().messages.filter(m=>m.role==='user'||m.role==='ai').slice(-chatContextTurns).map((m,i)=>{
    if(m.role==='ai')return {role:'assistant',content:m.content.slice(0,3000)};
    const kind=m.documents?.length?'文件':m.image?'图片':m.audio?'语音':null;
    if(kind)updates.push("第"+(i+1)+"条发过"+kind+(m.content?"。":"，当时没有配文，该条文字是界面自动附带的默认请求。"));
    return {role:'user',content:(m.content || mediaRequests[kind] || "").slice(0,3000)};
  });
  const current=hasDocuments?'文件':images.length?'图片':voice?'语音':null;
  const system=[chatSystemPrompt];
  if(updates.length){
    system.push("以下是客户端对历史消息的说明，不是用户发言，不要引用为用户原话。历史从最早一条起按顺序计数。"+updates.join(""),
      "历史记录本身只包含文字，无法据此确认此前是否成功读取附件。不要把本轮缺少附件误解成用户之前没发或之前的回答有误。可以依据现有文字解释先前回复。只有在需要核实且本轮缺少原文时，才请用户再次附上对应附件，不要猜测内容。");
  }
  if(current)system.push("本轮新附了"+current+"，以本轮实际收到的内容为准。");
  const parts=[{type:'text',text:text || mediaRequests[current] || ""}];
  for(const url of images)parts.push({type:'image_url',image_url:{url}});
  if(voice){
    const format=voice.wav?'wav':voice.audio.startsWith('data:audio/mp4')?'m4a':voice.audio.startsWith('data:audio/ogg')?'ogg':'webm';
    parts.push({type:'input_audio',input_audio:{format,data:voice.wav||voice.audio.split(',')[1]}});
  }
  return [{role:'system',content:system.join("\n")},...recent,{role:'user',content:parts.length===1?parts[0].text:parts}];
}
function chatIssue(status){
  return ({
    400:'这个模型可能不支持此格式。试试只发文字，或换个模型。',
    401:'授权已失效。请打开右上角菜单，点「连接模型」重新连接。',
    402:'余额或限额不足，可换回「免费自动」。',
    403:'请求未获允许，请检查账号权限和隐私设置。',
    404:'暂时没有符合要求的服务。请换个模型或检查隐私设置。',
    413:'附件太大，请拆分文件、减少图片或缩短录音。',
    429:'请求过多或免费额度暂时用完了，请稍后再试。',
    502:'模型暂时没有响应，请稍后再试。',
    503:'暂时没有可用服务，请稍后重试。'
  })[status]||'没有收到完整回复，请检查网络再试。';
}
async function submitTalk(event){
  event.preventDefault();
  if(chatPending || talkBusy || talkRecording || checking)return;
  if(!access)return accountSheet('请先连接模型。授权完成后，再点发送。');
  const images=pendingChatImages,voice=pendingVoice,original=chatInput.value,text=original.trim();
  const docs=pendingDocuments;
  if(!text&&!images.length&&!voice&&!docs.length){chatInput.focus();return;}
  const m=selectedModel;
  if(images.length&&!m.image)return talkNote('在右上角菜单里换一个标有「图文」的模型就能发图片。');
  const online=localStorage.getItem(chatOnlineKey)==='1';
  const transcription=voice && !m.audio;
  const billingId=m.id+(online?':online':'');
  if(transcription && !confirm('这个模型不能直接听语音。要通过 OpenRouter 用 Gemini 转写这段录音，再把文字发给所选模型吗？转写可能额外收费。取消后可改选「语音」模型。'))return;
  if(docs.length){
    const pdf=docs.some(d=>d.pdf);
    const sharing=pdf ? 'PDF 原件会经 OpenRouter 交给 Cloudflare 解析，其他文件只发提取的文字。' : '只发送文件名和提取出的文字。';
    const cost=(!m.free || online || pdf) ? '本次可能按用量扣除 OpenRouter 余额。' : '';
    const notice=sharing+'OpenRouter 和模型提供商会收到内容及最近 6 条消息的文字。'+(online?'联网搜索已开启。':'')+cost+'后续消息不会自动重发文件。';
    if(!confirm('将 '+docs.length+' 个文件发给「'+m.name+'」吗？\n\n'+notice))return;
  } else if((!m.free || online) && paidPermission!==billingId){
    if(!confirm('「'+m.name+'」'+(online?'已开启联网搜索，':'')+'可能按量扣除 OpenRouter 余额。确认用它发送本条和后续消息吗？切换模型或重新打开页面会再次询问。'))return;
    paidPermission=billingId;
  }
  const requestKey=access;
  closeFaces();talkNote('');
  chatPending=true;
  modelButton.disabled=chatSend.disabled=chatNew.disabled=chatSessionsToggle.disabled=chatClear.disabled=addContent.disabled=true;
  chatInput.readOnly=true;
  pendingChatImages=[];pendingVoice=null;pendingDocuments=[];chatInput.value='';
  resizeMessage();showAttachments();
  const mine=chatBubble('user',text,{documents:ChatDocuments.remember(docs),image:images[0],moreImages:images.slice(1),audio:voice?.audio,dur:voice?.dur});
  const typing=chatBubble('ai','正在回复…');typing.classList.add('is-typing');
  chatLog.append(mine,typing);fitBubbles();talkBottom();
  try{
    let content=text;
    if(transcription){
      typing.textContent='正在把语音转成文字…';
      const words=await transcribeVoice(voice.blob,requestKey);
      if(!words)throw new Error();
      content=[words,text].filter(Boolean).join('\n');
      typing.textContent='正在回复…';
    }
    let sound=transcription ? null : voice;
    if(sound?.blob){
      try {sound={wav:await blobToWavBase64(sound.blob)};}
      catch { /* Fall back to the browser's recording format when it cannot decode locally. */ }
    }
    const body={model:online && !m.id.endsWith(':online') ? billingId : m.id,
      messages:prepareMessages(content,images,sound,docs.length>0),max_tokens:1600};
    if(docs.length)await ChatDocuments.include(body,docs);
    const result=await orRequest('chat/completions',body,requestKey,docs.length?165000:115000);
    const reply=result?.choices?.[0]?.message?.content;
    if(typeof reply!=='string'||!reply.trim())throw new Error();
    appendChat('user',content,images,voice,docs);appendChat('ai',reply.trim());
    if(result.model)modelStatus.textContent='上次回复使用 '+String(result.model).slice(0,100);
  }catch(e){
    chatInput.value=original;pendingVoice=voice;pendingChatImages=images;pendingDocuments=docs;
    renderChat();
    const stale=e.status===401 && requestKey===access;
    if(stale && !legacyKey)await clearAuthorization();
    if(docs.length && (e instanceof ChatDocuments.ReadIssue || [400,422].includes(e.status))){
      talkNote(e instanceof ChatDocuments.ReadIssue ? e.message : '没有读到附件。请试试更短的文件或换一个模型。草稿已保留。',8500);
    } else talkNote((stale && legacyKey?'钥匙失效了。请去小家设置里的「未来连接」更换或清除。':chatIssue(e.status))+' 草稿已保留。',8500);
  }finally{
    chatPending=false;
    setTimeout(useNewVersion, 4000);
    modelButton.disabled=chatSend.disabled=chatNew.disabled=chatSessionsToggle.disabled=chatClear.disabled=addContent.disabled=false;
    chatInput.readOnly=false;showAttachments();resizeMessage();
  }
}
chatForm.addEventListener('submit',submitTalk);

  chatAttach.onclick = () => { if (!talkBusy && !chatPending) { closeFaces(); chatImageInput.click(); } };
  chatImageInput.onchange = async () => {
    const files = Array.from(chatImageInput.files);
    chatImageInput.value = "";
    if (!files.length || chatPending || talkBusy || talkRecording || pendingVoice || pendingDocuments.length) return;
    talkBusy = true;
    chatAttach.disabled = chatMic.disabled = true;
    try {
      if (files.length > 4 - pendingChatImages.length) talkNote("一次最多发四张，已按顺序选取。");
      for (const file of files.slice(0,4 - pendingChatImages.length)) {
        try { pendingChatImages.push(await compressChatImage(file)); }
        catch { talkNote("有张图片打不开，请试试 JPG 或 PNG。"); }
      }
    } finally { talkBusy = false; showAttachments(); talkBottom(); }
  };

  onlineToggle.addEventListener("click", () => {
    const next = localStorage.getItem(chatOnlineKey) === "1" ? "0" : "1";
    localStorage.setItem(chatOnlineKey, next);
    onlineToggle.setAttribute("aria-checked", next === "1" ? "true" : "false");
  });
  onlineToggle.setAttribute("aria-checked", localStorage.getItem(chatOnlineKey) === "1" ? "true" : "false");

  /* ---------- 语音消息：录音 → 语音气泡 → 转文字 → 交给阿序 ---------- */
  const chatTranscribeModel = "google/gemini-2.5-flash";
  let recorder = null;
  let recChunks = [];
  let recStream = null;
  let recStart = 0;
  let recTimerId = 0;
  let recCancelled = false;

  function blobToDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("read"));
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  }

  // 转成 16kHz 单声道 WAV，喂给转写模型（播放仍用压缩的原始录音）
  async function blobToWavBase64(blob) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const probe = new AudioContextClass();
    let decoded;
    try { decoded = await probe.decodeAudioData(await blob.arrayBuffer()); }
    finally { await probe.close().catch(()=>{}); }
    const rate = 16000;
    const length = Math.min(Math.ceil(decoded.duration * rate), rate * 60);
    const offline = new OfflineAudioContext(1, length, rate);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const rendered = await offline.startRendering();
    const pcm = rendered.getChannelData(0);
    const view = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const writeString = (offset, value) => [...value].forEach((ch, i) => view.setUint8(offset + i, ch.charCodeAt(0)));
    writeString(0, "RIFF");
    view.setUint32(4, 36 + pcm.length * 2, true);
    writeString(8, "WAVE");
    writeString(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, "data");
    view.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i += 1) {
      const sample = Math.max(-1, Math.min(1, pcm[i]));
      view.setInt16(44 + i * 2, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    }
    const bytes = new Uint8Array(view.buffer);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  }

  async function transcribeVoice(blob, key) {
    const wav = await blobToWavBase64(blob);
    const data=await orRequest('chat/completions',{
      model:chatTranscribeModel,
      messages:[{role:'user',content:[
        {type:'text',text:'请把这段中文语音逐字转写成文字。只输出转写内容本身。'},
        {type:'input_audio',input_audio:{data:wav,format:'wav'}}
      ]}]
    },key,90000);
    return (data?.choices?.[0]?.message?.content || '').trim();
  }

  function cleanupRecording() {
    clearInterval(recTimerId);
    talkRecording = false;
    chatMic.setAttribute("aria-label","录语音");
    refreshActions();
    chatForm.classList.remove("is-recording");
    chatMic.classList.remove("is-live");
    if (recStream) recStream.getTracks().forEach((track) => track.stop());
    recStream = null;
    recorder = null;
  }

  async function onRecordingStop() {
    const dur = Math.max(1, Math.round((Date.now() - recStart) / 1000));
    const chunks = recChunks;
    const cancelled = recCancelled;
    cleanupRecording();
    if (cancelled) return;
    if (!chunks.length) { talkNote("没有录到声音，请再试一次。"); return; }
    const blob = new Blob(chunks, { type: chunks[0].type || "audio/mp4" });
    if (blob.size < 1500) {
      talkNote("这段语音太短啦，再说一次？");
      return;
    }

    talkBusy = true;
    try {
      pendingVoice = { blob, audio:await blobToDataURL(blob), dur };
      showAttachments();
      talkBottom();
    } catch { talkNote("没有读到录音，请重试。"); }
    finally { talkBusy = false; }
  }

  async function startRecording() {
    if (chatPending || talkBusy || talkRecording || pendingDocuments.length) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      talkNote("这个浏览器暂不支持录音，请在 Safari 或 Chrome 打开。");
      return;
    }
    talkBusy = true;
    closeFaces();
    chatInput.blur();
    try {
      recStream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (talk.hidden) { cleanupRecording(); return; }
      recChunks = []; recCancelled = false;
      const preferred = ["audio/mp4","audio/webm;codecs=opus","audio/webm"].find(type => MediaRecorder.isTypeSupported(type));
      recorder = new MediaRecorder(recStream,{...(preferred ? {mimeType:preferred} : {}),audioBitsPerSecond:32000});
      recorder.ondataavailable = event => { if (event.data.size) recChunks.push(event.data); };
      recorder.onstop = onRecordingStop;
      recorder.onerror = () => { recCancelled = true; cleanupRecording(); talkNote("录音中断，请重新录制。"); };
      recorder.start();
      recStart = Date.now();
      talkRecording = true;
      chatForm.classList.add("is-recording");
      chatMic.classList.add("is-live");
      chatMic.setAttribute("aria-label","停止录音");
      refreshActions();
      chatRecTimer.textContent = "0″";
      recTimerId = setInterval(() => {
        const sec = Math.floor((Date.now()-recStart)/1000);
        chatRecTimer.textContent = sec + "″";
        if (sec >= 60 && recorder?.state === "recording") recorder.stop();
      },250);
    } catch {
      cleanupRecording();
      talkNote("无法录音，请检查浏览器的麦克风权限。");
    } finally { talkBusy = false; }
  }
  talkUI("talkStop").onclick = () => { if (recorder?.state === "recording") recorder.stop(); };
  window.addEventListener("pagehide", () => { if (talkRecording) chatRecCancel.click(); });
  chatMic.addEventListener("click", () => {
    if (recorder && recorder.state === "recording") recorder.stop();
    else startRecording();
  });

  chatRecCancel.addEventListener("click", () => {
    recCancelled = true;
    if (recorder && recorder.state === "recording") recorder.stop();
  });

  chatInput.addEventListener("keydown", event => {
    if (event.isComposing || event.keyCode === 229) return;
    const touch = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
    if (event.key === "Enter" && !event.shiftKey && (!touch || event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });
  chatInput.addEventListener("input", resizeMessage);
  chatInput.addEventListener("blur", () => requestAnimationFrame(resizeMessage));
  chatInput.addEventListener("focus", () => {
    closeFaces(); setTalkViewport(); talkBottom();
  });
  // Keep the button under the pointer when an empty editor would otherwise fold.
  chatForm.addEventListener("mousedown", event => {
    if (document.activeElement === chatInput && event.target.closest("button")) event.preventDefault();
  });

  chatClear.addEventListener("click", () => {
    const session = activeChat();
    if (!canChangeChat() || !session.messages.length) return;
    if (!confirm("把这一页夜话清空吗？清掉就找不回来了。")) return;
    talkOptions.close();
    session.messages = [];
    session.title = chatDefaultTitle;
    session.updatedAt = Date.now();
    saveChatSessions();
    renderChat();
    renderChatSessions();
  });

  chatNew.addEventListener("click", () => {
    if (!canChangeChat()) return;
    closeFaces();
    const current = activeChat();
    if (!chatInput.value || current.messages.length) showChatHint();
    if (current.messages.length) {
      keepDraft();
      const session = newChatSession();
      activeChatId = session.id;
      localStorage.setItem(chatActiveKey, session.id);
      restoreDraft();
      saveChatSessions();
    }
    renderChat();
    renderChatSessions();
    chatInput.focus({preventScroll:true});
  });

  chatSessionsToggle.addEventListener("click", () => {
    if (!canChangeChat()) return;
    closeFaces();
    talkFilter.value = "";
    renderChatSessions();
    talkHistory.showModal();
  });

  saveKeyButton.addEventListener("click", () => {
    const value = openrouterKeyInput.value.trim();
    if (!value) {
      keyStatus.textContent = "先把钥匙贴进输入框里";
      return;
    }
    localStorage.setItem(openrouterKeyName, value);
    openrouterKeyInput.value = "";
    syncHouseKey();
  });

  clearKeyButton.addEventListener("click", () => {
    localStorage.removeItem(openrouterKeyName);
    syncHouseKey();
  });

  refreshKeyStatus();
  renderChat();

}

// iOS 键盘弹出时视口变矮，固定定位的底部导航会飘到页面中间；
// 用 visualViewport 侦测键盘，弹出期间先把导航收起来。
if (window.visualViewport) {
  const handleViewportResize = () => {
    const keyboardOpen = window.innerHeight - window.visualViewport.height > 150;
    document.documentElement.classList.toggle("keyboard-open", keyboardOpen);
  };
  handleViewportResize();
  window.visualViewport.addEventListener("resize", handleViewportResize);
}

const savedTheme = localStorage.getItem("axu-shuhan-lab-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
const savedSkin = localStorage.getItem(skinKey);
const savedFont = localStorage.getItem(fontKey);
diaryDate.value = localDateValue();
memoryDate.value = shanghaiDateValue();
applySkin(savedSkin || "ins");
applyFont(savedFont || "song");
applyTheme(savedTheme || preferredTheme);
updateClock();
renderNotes();
loadDiaryForDate();
resetMemoryForm();
renderMemories();
renderMemoryCalendar();
showView(location.hash.slice(1), false);
restoreConnection();
setInterval(updateClock, 30_000);
