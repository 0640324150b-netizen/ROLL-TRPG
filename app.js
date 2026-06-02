const translations = {
  th: {
    appBadge: "เครื่องมือทอยเต๋า TRPG",
    appTitle: "ROLL TRPG",
    appSubtitle: "เว็บทอยเต๋าแบบรวดเร็วสำหรับ DnD และ FATE Core ในที่เดียว",
    navDnd: "เต๋า DnD",
    navFate: "FATE Core",
    commonDiceCount: "จำนวนลูกเต๋า",
    commonResultTitle: "ผลลัพธ์",
    commonDiceList: "ผลแต่ละลูก",
    commonTotal: "ผลรวมสุดท้าย",
    commonRawTotal: "ผลรวมก่อนปรับ",
    commonMode: "โหมด",
    commonSelected: "ค่าที่เลือก",
    dndTag: "Dice And Checks",
    dndTitle: "ตัวทอยเต๋า DnD",
    dndDescription: "ทอยเต๋ามาตรฐานหรือกำหนดจำนวนหน้าเอง ใช้ ADV หรือ DIS สำหรับการเช็ก และเลือกได้ว่าจะแยกผลแต่ละลูกหรือไม่",
    dndDieType: "ชนิดเต๋า",
    dndCustomOption: "กำหนดเอง",
    dndCustomSidesLabel: "จำนวนหน้าเต๋า",
    dndModeLabel: "โหมดการทอย",
    dndModeNormal: "ปกติ",
    dndModeAdv: "ADV",
    dndModeDis: "DIS",
    dndModifier: "Modifier",
    dndSplitToggleLabel: "แยกผลแต่ละลูก",
    dndSplitToggleHint: "เปิดได้เมื่อจำนวนลูกเต๋ามากกว่า 1",
    dndRollButton: "ทอยเต๋า DnD",
    dndResultHint: "ใช้โหมดปกติสำหรับหลายลูก หรือใช้ ADV และ DIS สำหรับการเช็กแบบ 2 ลูกต่อชุด",
    dndBaseTotal: "ผลรวมก่อน Modifier",
    dndModifierApplied: "Modifier ที่ใช้",
    dndRollSummary: "ทอย {count} ชุดด้วย d{sides}",
    dndCustomValidation: "จำนวนหน้าเต๋าต้องมากกว่าหรือเท่ากับ 2",
    dndAdvDisHint: "ADV และ DIS จะทอย 2 ลูกต่อชุด แล้วเลือกค่ามากสุดหรือน้อยสุด",
    dndPairLabel: "ชุดที่ {index}",
    dndPairRolls: "ทอยได้ {first} และ {second}",
    placeholderDnd: "พร้อมทอย d20, เต๋ากำหนดเอง, หรือการเช็กแบบ ADV/DIS",
    fateTag: "Fudge Dice",
    fateTitle: "ตัวทอย FATE Core",
    fateDescription: "ทอยเต๋า FATE ที่มีหน้าเป็นบวก ว่าง และลบ พร้อมแสดงสัญลักษณ์ ผลรวม และค่า ladder",
    fateHint: "มาตรฐานของ FATE ใช้ 4 ลูก แต่คุณสามารถเปลี่ยนจำนวนและใส่ modifier เพิ่มได้",
    fateRollButton: "ทอยเต๋า FATE",
    fateResultHint: "แสดงสัญลักษณ์ ผลรวมดิบ modifier และผลรวมสุดท้ายแยกกัน",
    fateLadder: "Ladder",
    fateRollSummary: "ทอย FATE {count} ลูก",
    fateModifierApplied: "Modifier ที่ใช้",
    fatePlus: "บวก",
    fateMinus: "ลบ",
    fateBlank: "ว่าง",
    placeholderFate: "พร้อมทอย FATE Core พร้อม modifier",
    languageToggleLabel: "TH"
  },
  en: {
    appBadge: "TRPG Dice Utility",
    appTitle: "ROLL TRPG",
    appSubtitle: "Fast dice rolling for DnD and FATE Core in one web app.",
    navDnd: "DnD Dice",
    navFate: "FATE Core",
    commonDiceCount: "Number of Dice",
    commonResultTitle: "Results",
    commonDiceList: "Individual Results",
    commonTotal: "Final Total",
    commonRawTotal: "Raw Total",
    commonMode: "Mode",
    commonSelected: "Selected Value",
    dndTag: "Dice And Checks",
    dndTitle: "DnD Dice Roller",
    dndDescription: "Roll standard dice or custom-sided dice, use ADV or DIS for checks, and optionally split each result.",
    dndDieType: "Die Type",
    dndCustomOption: "Custom",
    dndCustomSidesLabel: "Custom Sides",
    dndModeLabel: "Roll Mode",
    dndModeNormal: "Normal",
    dndModeAdv: "ADV",
    dndModeDis: "DIS",
    dndModifier: "Modifier",
    dndSplitToggleLabel: "Split Individual Results",
    dndSplitToggleHint: "Available only when the dice count is greater than 1",
    dndRollButton: "Roll DnD Dice",
    dndResultHint: "Use normal mode for pools, or ADV and DIS for two-die checks.",
    dndBaseTotal: "Base Total",
    dndModifierApplied: "Applied Modifier",
    dndRollSummary: "Rolled {count} set(s) with d{sides}",
    dndCustomValidation: "Custom die sides must be at least 2.",
    dndAdvDisHint: "ADV and DIS roll 2 dice per set and keep the higher or lower value.",
    dndPairLabel: "Set {index}",
    dndPairRolls: "Rolled {first} and {second}",
    placeholderDnd: "Ready for d20, custom-sided dice, or ADV/DIS checks.",
    fateTag: "Fudge Dice",
    fateTitle: "FATE Core Roller",
    fateDescription: "Roll FATE dice with plus, blank, and minus faces, then see the symbols, total, and ladder value.",
    fateHint: "Standard FATE uses 4 dice, but you can change the count and add a modifier.",
    fateRollButton: "Roll FATE Dice",
    fateResultHint: "Symbols, raw total, modifier, and final total are shown separately.",
    fateLadder: "Ladder",
    fateRollSummary: "Rolled {count} FATE dice",
    fateModifierApplied: "Applied Modifier",
    fatePlus: "Plus",
    fateMinus: "Minus",
    fateBlank: "Blank",
    placeholderFate: "Ready to roll FATE Core with a modifier.",
    languageToggleLabel: "EN"
  }
};

const fateLadder = {
  "-4": "Catastrophic",
  "-3": "Horrible",
  "-2": "Terrible",
  "-1": "Poor",
  "0": "Mediocre",
  "1": "Average",
  "2": "Fair",
  "3": "Good",
  "4": "Great",
  "5": "Superb",
  "6": "Epic"
};

const page = document.body.dataset.page;
const languageToggle = document.getElementById("language-toggle");
const storedLanguage = localStorage.getItem("diceLanguage");
const state = {
  language: storedLanguage === "en" ? "en" : "th",
  dndResult: null,
  fateResult: null
};

function t(key, values = {}) {
  const message = translations[state.language][key] || key;
  return Object.entries(values).reduce((text, [name, value]) => {
    return text.replaceAll(`{${name}}`, String(value));
  }, message);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function normalizeInteger(value, fallback, min, max) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isFinite(parsed)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, parsed));
}

function createEmptyState(message) {
  return `<p class="muted-text">${escapeHtml(message)}</p>`;
}

function formatSigned(value) {
  if (value > 0) {
    return `+${value}`;
  }
  return String(value);
}

function renderChipList(items, formatter) {
  return `
    <div class="dice-list">
      ${items
        .map((item, index) => `
          <article class="die-chip">
            <span>${escapeHtml(t("dndPairLabel", { index: index + 1 }))}</span>
            <strong>${formatter(item, index)}</strong>
          </article>
        `)
        .join("")}
    </div>
  `;
}

function setLanguage(nextLanguage) {
  state.language = nextLanguage;
  localStorage.setItem("diceLanguage", nextLanguage);
  document.documentElement.lang = nextLanguage;
  applyTranslations();
  rerenderPage();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.title = page === "dnd" ? `ROLL TRPG | ${t("navDnd")}` : `ROLL TRPG | ${t("navFate")}`;
  languageToggle.querySelector(".language-toggle__label").textContent = state.language === "th" ? "EN" : "TH";
  languageToggle.setAttribute("aria-label", state.language === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย");
}

function renderPlaceholder(outputId, key) {
  const output = document.getElementById(outputId);
  output.classList.add("empty");
  output.innerHTML = createEmptyState(t(key));
}

function updateDndCustomSidesState() {
  const select = document.getElementById("dnd-sides");
  const row = document.getElementById("dnd-custom-sides-row");
  const customInput = document.getElementById("dnd-custom-sides");
  const isCustom = select.value === "custom";
  row.classList.toggle("hidden", !isCustom);
  customInput.disabled = !isCustom;
}

function updateDndSplitToggleState() {
  const countInput = document.getElementById("dnd-count");
  const splitCheckbox = document.getElementById("dnd-split-results");
  const splitRow = document.getElementById("split-toggle-row");
  const count = normalizeInteger(countInput.value, 1, 1, 50);
  countInput.value = count;

  const enabled = count > 1;
  splitCheckbox.disabled = !enabled;
  if (!enabled) {
    splitCheckbox.checked = false;
  }
  splitRow.classList.toggle("disabled", !enabled);
}

function getDndSides() {
  const select = document.getElementById("dnd-sides").value;
  if (select === "custom") {
    const customInput = document.getElementById("dnd-custom-sides");
    const customSides = normalizeInteger(customInput.value, 20, 2, 1000);
    customInput.value = customSides;
    return customSides;
  }
  return normalizeInteger(select, 20, 2, 1000);
}

function renderDndError(message) {
  const output = document.getElementById("dnd-output");
  output.classList.remove("empty");
  output.innerHTML = `<p class="status-text error">${escapeHtml(message)}</p>`;
}

function rollDndDice() {
  const sides = getDndSides();
  const countInput = document.getElementById("dnd-count");
  const modeInput = document.getElementById("dnd-mode");
  const modifierInput = document.getElementById("dnd-modifier");
  const splitCheckbox = document.getElementById("dnd-split-results");
  const count = normalizeInteger(countInput.value, 1, 1, 50);
  const modifier = normalizeInteger(modifierInput.value, 0, -999, 999);
  const mode = modeInput.value;

  countInput.value = count;
  modifierInput.value = modifier;

  if (sides < 2) {
    state.dndResult = null;
    renderDndError(t("dndCustomValidation"));
    return;
  }

  if (mode === "normal") {
    const results = Array.from({ length: count }, () => randomInt(1, sides));
    const baseTotal = results.reduce((sum, value) => sum + value, 0);

    state.dndResult = {
      type: "normal",
      sides,
      count,
      modifier,
      splitResults: splitCheckbox.checked,
      baseTotal,
      total: baseTotal + modifier,
      results
    };
  } else {
    const pairs = Array.from({ length: count }, () => {
      const first = randomInt(1, sides);
      const second = randomInt(1, sides);
      const selected = mode === "adv" ? Math.max(first, second) : Math.min(first, second);
      return { first, second, selected };
    });
    const baseTotal = pairs.reduce((sum, pair) => sum + pair.selected, 0);

    state.dndResult = {
      type: mode,
      sides,
      count,
      modifier,
      baseTotal,
      total: baseTotal + modifier,
      pairs
    };
  }

  renderDndResult();
}

function renderDndResult() {
  const output = document.getElementById("dnd-output");
  if (!state.dndResult) {
    renderPlaceholder("dnd-output", "placeholderDnd");
    return;
  }

  const result = state.dndResult;
  output.classList.remove("empty");

  if (result.type === "normal") {
    const listMarkup = result.splitResults
      ? `
        <div>
          <p class="stat-label">${escapeHtml(t("commonDiceList"))}</p>
          <div class="dice-list">
            ${result.results
              .map((value, index) => `
                <article class="die-chip">
                  <span>${escapeHtml(t("dndPairLabel", { index: index + 1 }))}</span>
                  <strong>${escapeHtml(value)}</strong>
                </article>
              `)
              .join("")}
          </div>
        </div>
      `
      : "";

    output.innerHTML = `
      <div class="roll-summary">
        <p class="status-text success">${escapeHtml(t("dndRollSummary", { count: result.count, sides: result.sides }))}</p>
        <div class="stat-grid">
          <div class="stat-box">
            <span class="stat-label">${escapeHtml(t("commonTotal"))}</span>
            <strong class="stat-value">${escapeHtml(result.total)}</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">${escapeHtml(t("dndBaseTotal"))}</span>
            <strong class="stat-value">${escapeHtml(result.baseTotal)}</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">${escapeHtml(t("dndModifierApplied"))}</span>
            <strong class="stat-value">${escapeHtml(formatSigned(result.modifier))}</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">${escapeHtml(t("commonMode"))}</span>
            <strong class="stat-value">${escapeHtml(t("dndModeNormal"))}</strong>
          </div>
        </div>
        ${listMarkup}
      </div>
    `;
    return;
  }

  output.innerHTML = `
    <div class="roll-summary">
      <p class="status-text success">${escapeHtml(t("dndRollSummary", { count: result.count, sides: result.sides }))}</p>
      <p class="muted-text">${escapeHtml(t("dndAdvDisHint"))}</p>
      <div class="stat-grid">
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("commonTotal"))}</span>
          <strong class="stat-value">${escapeHtml(result.total)}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("dndBaseTotal"))}</span>
          <strong class="stat-value">${escapeHtml(result.baseTotal)}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("dndModifierApplied"))}</span>
          <strong class="stat-value">${escapeHtml(formatSigned(result.modifier))}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("commonMode"))}</span>
          <strong class="stat-value">${escapeHtml(result.type === "adv" ? t("dndModeAdv") : t("dndModeDis"))}</strong>
        </div>
      </div>
      <div class="dice-list">
        ${result.pairs
          .map((pair, index) => `
            <article class="die-chip">
              <span>${escapeHtml(t("dndPairLabel", { index: index + 1 }))}</span>
              <strong>${escapeHtml(pair.selected)}</strong>
              <small>${escapeHtml(t("dndPairRolls", { first: pair.first, second: pair.second }))}</small>
            </article>
          `)
          .join("")}
      </div>
    </div>
  `;
}

function getFateFace(value) {
  if (value === 1) {
    return { symbol: "+", label: t("fatePlus") };
  }
  if (value === -1) {
    return { symbol: "-", label: t("fateMinus") };
  }
  return { symbol: "0", label: t("fateBlank") };
}

function getFateLadder(total) {
  const clamped = Math.max(-4, Math.min(6, total));
  return fateLadder[String(clamped)];
}

function rollFateDice() {
  const countInput = document.getElementById("fate-count");
  const modifierInput = document.getElementById("fate-modifier");
  const count = normalizeInteger(countInput.value, 4, 1, 20);
  const modifier = normalizeInteger(modifierInput.value, 0, -999, 999);
  const results = Array.from({ length: count }, () => randomInt(-1, 1));
  const rawTotal = results.reduce((sum, value) => sum + value, 0);

  countInput.value = count;
  modifierInput.value = modifier;

  state.fateResult = {
    count,
    modifier,
    rawTotal,
    total: rawTotal + modifier,
    ladder: getFateLadder(rawTotal + modifier),
    results
  };

  renderFateResult();
}

function renderFateResult() {
  const output = document.getElementById("fate-output");
  if (!state.fateResult) {
    renderPlaceholder("fate-output", "placeholderFate");
    return;
  }

  const result = state.fateResult;
  output.classList.remove("empty");
  output.innerHTML = `
    <div class="roll-summary">
      <p class="status-text success">${escapeHtml(t("fateRollSummary", { count: result.count }))}</p>
      <div class="stat-grid">
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("commonTotal"))}</span>
          <strong class="stat-value">${escapeHtml(formatSigned(result.total))}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("commonRawTotal"))}</span>
          <strong class="stat-value">${escapeHtml(formatSigned(result.rawTotal))}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("fateModifierApplied"))}</span>
          <strong class="stat-value">${escapeHtml(formatSigned(result.modifier))}</strong>
        </div>
        <div class="stat-box">
          <span class="stat-label">${escapeHtml(t("fateLadder"))}</span>
          <strong class="stat-value">${escapeHtml(result.ladder)}</strong>
        </div>
      </div>
      <div class="dice-list">
        ${result.results
          .map((value, index) => {
            const face = getFateFace(value);
            return `
              <article class="die-chip">
                <span>${escapeHtml(t("dndPairLabel", { index: index + 1 }))}</span>
                <strong>${escapeHtml(face.symbol)}</strong>
                <small>${escapeHtml(face.label)}</small>
              </article>
            `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function rerenderPage() {
  if (page === "dnd") {
    updateDndCustomSidesState();
    updateDndSplitToggleState();
    renderDndResult();
  } else {
    renderFateResult();
  }
}

function initPage() {
  applyTranslations();
  setLanguage(state.language);

  languageToggle.addEventListener("click", () => {
    setLanguage(state.language === "th" ? "en" : "th");
  });

  if (page === "dnd") {
    const dndSides = document.getElementById("dnd-sides");
    const dndCount = document.getElementById("dnd-count");
    dndSides.addEventListener("change", updateDndCustomSidesState);
    dndCount.addEventListener("input", updateDndSplitToggleState);
    document.getElementById("dnd-roll").addEventListener("click", rollDndDice);
    updateDndCustomSidesState();
    updateDndSplitToggleState();
    renderPlaceholder("dnd-output", "placeholderDnd");
  } else {
    document.getElementById("fate-roll").addEventListener("click", rollFateDice);
    renderPlaceholder("fate-output", "placeholderFate");
  }
}

initPage();
