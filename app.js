(() => {
  "use strict";

  let activeTemplate = "weekly";
  let activeTheme = "emerald";
  let activePosition = "classic";
  let weeklyData = null;
  let dailyData = null;

  const VALID_POSITIONS = new Set(["classic", "p1", "p2", "p3", "p4"]);

  const THEMES = {
    emerald: {
      bgStops: ["#042813", "#0a4c25", "#032211"],
      dailyBgStops: ["#032211", "#074020", "#032211"],
      topGlow: "rgba(245, 206, 91, 0.22)",
      bottomGlowInner: "rgba(255, 214, 92, 0.45)",
      bottomGlowMid: "rgba(245, 206, 91, 0.14)",
      patternDot: "rgba(245, 206, 91, 0.14)",
      archShade: "rgba(2, 24, 11, 0.48)",
      archStops: ["#b7841e", "#fff0a8", "#b7841e"],
      emblemStops: ["#14723d", "#06381c"],
      accentMain: "#f5ce5b",
      diamondColor: "#fff0a8",
      titleStops: ["#fff6c2", "#f5ce5b", "#c58d1c"],
      pillStops: ["#fff0a8", "#ecc24c", "#c9921f"],
      pillBorder: "#fff4bd",
      pillText: "#163014",
      cardTop: "rgba(10, 66, 33, 0.94)",
      cardBot: "rgba(4, 34, 17, 0.98)",
      cardBorder: "rgba(245, 206, 91, 0.72)",
      rowBg: "rgba(6, 52, 26, 0.92)",
      divider: "rgba(245, 206, 91, 0.28)",
      frameBg: "rgba(4, 38, 19, 0.94)",
      textPrimary: "#ffffff",
      valueColor: "#fff0a8",
      bannerText: "#fff0a8",
      iconLight: "#fff0a8",
      iconMain: "#f5ce5b",
      iconDark: "#b58016",
      mosqueFill: "#031a0d",
      podium: {
        1: { topBg: "rgba(102, 74, 16, 0.94)", botBg: "rgba(44, 52, 16, 0.98)", border: "#f5ce5b", scoreColor: "#fff0a8" },
        2: { topBg: "rgba(64, 86, 74, 0.94)", botBg: "rgba(22, 46, 33, 0.98)", border: "#d7e0e5", scoreColor: "#eef4f7" },
        3: { topBg: "rgba(114, 70, 38, 0.94)", botBg: "rgba(48, 34, 18, 0.98)", border: "#d89660", scoreColor: "#ffd5b0" },
      },
    },
    midnight: {
      bgStops: ["#071633", "#0f2b5c", "#051024"],
      dailyBgStops: ["#051024", "#0c234a", "#051024"],
      topGlow: "rgba(243, 204, 98, 0.22)",
      bottomGlowInner: "rgba(245, 204, 92, 0.42)",
      bottomGlowMid: "rgba(243, 204, 98, 0.13)",
      patternDot: "rgba(243, 204, 98, 0.14)",
      archShade: "rgba(3, 10, 26, 0.52)",
      archStops: ["#bf8a1f", "#fff2b2", "#bf8a1f"],
      emblemStops: ["#163c78", "#071836"],
      accentMain: "#f3cc62",
      diamondColor: "#fff2b2",
      titleStops: ["#fff6c7", "#f3cc62", "#c2891d"],
      pillStops: ["#fff2b2", "#ebc04b", "#c48c1d"],
      pillBorder: "#fff5c4",
      pillText: "#0b1933",
      cardTop: "rgba(12, 34, 74, 0.94)",
      cardBot: "rgba(6, 19, 44, 0.98)",
      cardBorder: "rgba(243, 204, 98, 0.7)",
      rowBg: "rgba(9, 27, 60, 0.93)",
      divider: "rgba(243, 204, 98, 0.26)",
      frameBg: "rgba(7, 22, 50, 0.95)",
      textPrimary: "#f8fbff",
      valueColor: "#fff2b2",
      bannerText: "#fff2b2",
      iconLight: "#fff2b2",
      iconMain: "#f3cc62",
      iconDark: "#9c6d14",
      mosqueFill: "#030a18",
      podium: {
        1: { topBg: "rgba(98, 72, 18, 0.94)", botBg: "rgba(24, 34, 62, 0.98)", border: "#f3cc62", scoreColor: "#fff2b2" },
        2: { topBg: "rgba(52, 72, 104, 0.94)", botBg: "rgba(18, 31, 56, 0.98)", border: "#d7e2ee", scoreColor: "#eef5fc" },
        3: { topBg: "rgba(108, 66, 42, 0.94)", botBg: "rgba(36, 26, 44, 0.98)", border: "#d89660", scoreColor: "#ffd7b5" },
      },
    },
    ivory: {
      bgStops: ["#fbf6ea", "#f3e7cb", "#ead8b1"],
      dailyBgStops: ["#faf4e6", "#f2e4c4", "#e8d4a8"],
      topGlow: "rgba(219, 173, 68, 0.24)",
      bottomGlowInner: "rgba(214, 162, 48, 0.34)",
      bottomGlowMid: "rgba(214, 162, 48, 0.1)",
      patternDot: "rgba(185, 133, 30, 0.16)",
      archShade: "rgba(209, 180, 118, 0.28)",
      archStops: ["#a67312", "#e5b53a", "#a67312"],
      emblemStops: ["#16753f", "#094222"],
      accentMain: "#c79220",
      diamondColor: "#b88014",
      titleStops: ["#b88014", "#8f5e08", "#5e3c03"],
      pillStops: ["#f7d87c", "#e5b53a", "#c48c19"],
      pillBorder: "#c99626",
      pillText: "#1c2414",
      cardTop: "rgba(255, 252, 245, 0.96)",
      cardBot: "rgba(250, 242, 224, 0.98)",
      cardBorder: "rgba(184, 134, 28, 0.58)",
      rowBg: "rgba(255, 252, 245, 0.95)",
      divider: "rgba(184, 134, 28, 0.28)",
      frameBg: "rgba(255, 250, 238, 0.96)",
      textPrimary: "#1e2b20",
      valueColor: "#8c5b08",
      bannerText: "#6e4706",
      iconLight: "#fff3cf",
      iconMain: "#c79220",
      iconDark: "#7c5207",
      mosqueFill: "#cfb682",
      podium: {
        1: { topBg: "rgba(255, 246, 214, 0.98)", botBg: "rgba(246, 226, 170, 0.98)", border: "#cfa028", scoreColor: "#7c5005" },
        2: { topBg: "rgba(246, 249, 251, 0.98)", botBg: "rgba(226, 233, 239, 0.98)", border: "#9aaab5", scoreColor: "#2c3e4c" },
        3: { topBg: "rgba(252, 240, 228, 0.98)", botBg: "rgba(239, 214, 192, 0.98)", border: "#c27d48", scoreColor: "#6e3912" },
      },
    },
    burgundy: {
      bgStops: ["#2c0712", "#541225", "#22050d"],
      dailyBgStops: ["#24050e", "#490f20", "#20040c"],
      topGlow: "rgba(245, 204, 92, 0.22)",
      bottomGlowInner: "rgba(245, 200, 78, 0.42)",
      bottomGlowMid: "rgba(245, 204, 92, 0.14)",
      patternDot: "rgba(245, 204, 92, 0.14)",
      archShade: "rgba(24, 3, 9, 0.52)",
      archStops: ["#c48a1b", "#fff0a8", "#c48a1b"],
      emblemStops: ["#6e1831", "#2e0713"],
      accentMain: "#f5cc5c",
      diamondColor: "#fff0a8",
      titleStops: ["#fff5c0", "#f5cc5c", "#c48a1b"],
      pillStops: ["#fff0a8", "#ecc149", "#c58c1c"],
      pillBorder: "#fff4c2",
      pillText: "#2b0913",
      cardTop: "rgba(66, 12, 28, 0.94)",
      cardBot: "rgba(40, 7, 17, 0.98)",
      cardBorder: "rgba(245, 204, 92, 0.7)",
      rowBg: "rgba(56, 10, 24, 0.93)",
      divider: "rgba(245, 204, 92, 0.28)",
      frameBg: "rgba(50, 9, 21, 0.95)",
      textPrimary: "#fff8f6",
      valueColor: "#fff0a8",
      bannerText: "#fff0a8",
      iconLight: "#fff0a8",
      iconMain: "#f5cc5c",
      iconDark: "#9c6811",
      mosqueFill: "#180309",
      podium: {
        1: { topBg: "rgba(110, 74, 18, 0.94)", botBg: "rgba(58, 22, 24, 0.98)", border: "#f5cc5c", scoreColor: "#fff0a8" },
        2: { topBg: "rgba(82, 68, 78, 0.94)", botBg: "rgba(42, 24, 34, 0.98)", border: "#d9dfe3", scoreColor: "#f2f5f7" },
        3: { topBg: "rgba(118, 66, 38, 0.94)", botBg: "rgba(56, 22, 20, 0.98)", border: "#d89660", scoreColor: "#ffd6b0" },
      },
    },
  };

  const DEFAULT_STORE = {
    name: "صلّوا عليه",
    tagline: "الجولة الأسبوعية",
    logo: "assets/app-icon.png",
    currency: "صلاة على النبي ﷺ",
    loversLabel: "محب",
    sectionTitle: "العشرة الأوائل",
    footerTitle: "مبارك لجميع محبي صلّوا عليه",
    footerSubtitle: "ومزيداً من الصلاة على النبي ﷺ",
  };

  const DEFAULT_DAILY_DATA = {
    template: "daily",
    date: "2026-11-27",
    dateTitle: "إحصائيات يوم ٢٧ نوفمبر ٢٠٢٦",
    dayTotal: 15076,
    heroLabel: "صلاة على النبي ﷺ",
    weekTotal: 15076,
    weekLabel: "الأسبوع",
    allTimeTotal: 13204870,
    allTimeLabel: "الإجمالي",
    playerCount: 51,
    countryCount: 6,
    loversLabel: "محب من ٦ دول",
    podiumTitle: "متصدرو الجولة",
    streaksTitle: "أهل الصلاة على النبي • المتنافسون في حب النبي ﷺ",
    streaksSubtitle: "بحسب الأيام المتصلة للصلاة على النبي ﷺ",
    logo: "assets/app-icon.png",
    top3: [
      { rank: 1, name: "أسماء", total: 6018 },
      { rank: 2, name: "سهير", total: 2057 },
      { rank: 3, name: "أمة الله", total: 1472 },
    ],
    streaks: [
      { name: "ياسمين", days: 4 },
      { name: "علاء", days: 3 },
      { name: "زهراء", days: 2 },
      { name: "998499", days: 1 },
      { name: "عبدالرحمن", days: 1 },
    ],
  };

  function formatRoundTitle(roundStr) {
    if (!roundStr) return "";
    const d = new Date(`${roundStr}T12:00:00`);
    if (Number.isNaN(d.getTime())) return roundStr;
    const parts = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).formatToParts(d);
    const weekday = parts.find((p) => p.type === "weekday")?.value || "";
    const day = parts.find((p) => p.type === "day")?.value || "";
    const month = parts.find((p) => p.type === "month")?.value || "";
    return `جولة ${weekday} ${day} ${month}`.trim();
  }

  function formatArabicNumber(num) {
    return Number(num || 0).toLocaleString("ar-EG");
  }

  function formatDailyDateTitle(dateStr) {
    if (!dateStr) return "";
    const d = new Date(`${dateStr}T12:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;
    const formatted = new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(d);
    return `إحصائيات يوم ${formatted}`;
  }

  function formatCountriesLabel(countryCount) {
    if (!countryCount || countryCount <= 0) return "محب";
    if (countryCount === 1) return "محب من دولة واحدة";
    if (countryCount === 2) return "محب من دولتين";
    if (countryCount <= 10) return `محب من ${formatArabicNumber(countryCount)} دول`;
    return `محب من ${formatArabicNumber(countryCount)} دولة`;
  }

  function formatStreakDays(days) {
    const n = Number(days || 0);
    if (n === 1) return "يوم";
    if (n === 2) return "يومان";
    if (n >= 3 && n <= 10) return `${formatArabicNumber(n)} أيام`;
    return `${formatArabicNumber(n)} يوماً`;
  }

  function countryCodeToEmoji(code) {
    if (!code || typeof code !== "string" || code.length !== 2) return "";
    return code
      .toUpperCase()
      .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));
  }

  function isDailyPayload(raw) {
    if (!raw || typeof raw !== "object") return false;
    if (raw.template === "daily") return true;
    return (
      raw.dayTotal !== undefined ||
      raw.todayTotal !== undefined ||
      raw.dailyTotal !== undefined ||
      raw.todaySalawat !== undefined ||
      raw.weekSalawat !== undefined ||
      raw.allTimeSalawat !== undefined ||
      Array.isArray(raw.top3) ||
      Array.isArray(raw.podium) ||
      Array.isArray(raw.streaks) ||
      Array.isArray(raw.consecutiveDays) ||
      Array.isArray(raw.topStreaks) ||
      Array.isArray(raw.leaderboard)
    );
  }

  function normalizeWeeklyData(raw) {
    if (!raw || typeof raw !== "object") return null;

    if (Array.isArray(raw.top10)) {
      return {
        store: {
          ...DEFAULT_STORE,
          roundTitle: raw.roundTitle || formatRoundTitle(raw.round),
          totalPrayers: raw.roundTotal ?? 0,
          totalLovers: raw.playerCount ?? 0,
        },
        dailyOffers: [],
        items: raw.top10.map((entry, idx) => ({
          id: `rank-${entry.rank ?? idx + 1}`,
          rank: entry.rank ?? idx + 1,
          country: (entry.countryCode || "").toUpperCase(),
          icon: countryCodeToEmoji(entry.countryCode),
          title: entry.name || "",
          price: entry.total ?? 0,
          availability: entry.availability ?? true,
        })),
      };
    }

    if (Array.isArray(raw.items)) {
      return {
        store: { ...DEFAULT_STORE, ...(raw.store || {}) },
        dailyOffers: Array.isArray(raw.dailyOffers) ? raw.dailyOffers : [],
        items: raw.items,
      };
    }

    return null;
  }

  function normalizeDailyData(raw) {
    if (!isDailyPayload(raw)) return null;

    const updatedDate =
      typeof raw.updatedAt === "string" && raw.updatedAt.length >= 10
        ? raw.updatedAt.slice(0, 10)
        : "";
    const date = raw.date || raw.day || updatedDate || raw.roundKey || raw.round || DEFAULT_DAILY_DATA.date;
    const rawTop3 = Array.isArray(raw.top3)
      ? raw.top3
      : Array.isArray(raw.podium)
        ? raw.podium
        : Array.isArray(raw.leaders)
          ? raw.leaders
          : Array.isArray(raw.leaderboard)
            ? raw.leaderboard
            : [];
    const rawStreaks = Array.isArray(raw.streaks)
      ? raw.streaks
      : Array.isArray(raw.consecutiveDays)
        ? raw.consecutiveDays
        : Array.isArray(raw.topStreaks)
          ? raw.topStreaks
          : [];
    const countryCount =
      raw.countryCount ??
      raw.countriesCount ??
      (Array.isArray(raw.countries) ? raw.countries.length : null);

    return {
      template: "daily",
      date,
      dateTitle: raw.dateTitle || formatDailyDateTitle(date),
      dayTotal: raw.dayTotal ?? raw.todayTotal ?? raw.dailyTotal ?? raw.todaySalawat ?? 0,
      heroLabel: raw.heroLabel || DEFAULT_DAILY_DATA.heroLabel,
      weekTotal: raw.weekTotal ?? raw.roundTotal ?? raw.weekSalawat ?? 0,
      weekLabel: raw.weekLabel || DEFAULT_DAILY_DATA.weekLabel,
      allTimeTotal: raw.allTimeTotal ?? raw.grandTotal ?? raw.allTimeSalawat ?? 0,
      allTimeLabel: raw.allTimeLabel || DEFAULT_DAILY_DATA.allTimeLabel,
      playerCount: raw.playerCount ?? raw.loversCount ?? raw.activePlayers ?? 0,
      countryCount,
      loversLabel: raw.loversLabel || formatCountriesLabel(countryCount),
      podiumTitle: raw.podiumTitle || DEFAULT_DAILY_DATA.podiumTitle,
      streaksTitle: raw.streaksTitle || DEFAULT_DAILY_DATA.streaksTitle,
      streaksSubtitle: raw.streaksSubtitle || DEFAULT_DAILY_DATA.streaksSubtitle,
      logo: raw.logo || DEFAULT_DAILY_DATA.logo,
      top3: rawTop3.slice(0, 3).map((entry, idx) => ({
        rank: Number(entry.rank ?? idx + 1),
        name: entry.name || entry.nickname || entry.title || "",
        total: entry.total ?? entry.score ?? entry.price ?? 0,
      })),
      streaks: rawStreaks.map((entry) => ({
        name: entry.name || entry.nickname || entry.title || "",
        days: Number(entry.days ?? entry.roundStreak ?? entry.streak ?? entry.count ?? 0),
        daysText: entry.daysText || "",
      })),
    };
  }

  const els = {
    posterShell: document.getElementById("poster-shell"),
    positionSwitcher: document.getElementById("position-switcher"),
    themeSwitcher: document.getElementById("theme-switcher"),
    tabWeekly: document.getElementById("tab-weekly"),
    tabDaily: document.getElementById("tab-daily"),
    templateWeekly: document.getElementById("template-weekly"),
    templateDaily: document.getElementById("template-daily"),
    storeLogo: document.getElementById("store-logo"),
    storeTagline: document.getElementById("store-tagline"),
    roundTitle: document.getElementById("round-title"),
    totalPrayers: document.getElementById("total-prayers"),
    prayersLabel: document.getElementById("prayers-label"),
    totalLovers: document.getElementById("total-lovers"),
    loversLabel: document.getElementById("lovers-label"),
    sectionTitle: document.getElementById("section-title"),
    footerTitle: document.getElementById("footer-title"),
    footerSubtitle: document.getElementById("footer-subtitle"),
    grid: document.getElementById("leaderboard-grid"),
    emptyState: document.getElementById("empty-state"),
    dailyLogo: document.getElementById("daily-logo"),
    dailyDateTitle: document.getElementById("daily-date-title"),
    dailyHeroTotal: document.getElementById("daily-hero-total"),
    dailyHeroLabel: document.getElementById("daily-hero-label"),
    dailyWeekTotal: document.getElementById("daily-week-total"),
    dailyWeekLabel: document.getElementById("daily-week-label"),
    dailyAlltimeTotal: document.getElementById("daily-alltime-total"),
    dailyAlltimeLabel: document.getElementById("daily-alltime-label"),
    dailyLoversTotal: document.getElementById("daily-lovers-total"),
    dailyLoversLabel: document.getElementById("daily-lovers-label"),
    dailyPodiumTitle: document.getElementById("daily-podium-title"),
    dailyPodiumGrid: document.getElementById("daily-podium-grid"),
    dailyStreaksTitle: document.getElementById("daily-streaks-title"),
    dailyStreaksSubtitle: document.getElementById("daily-streaks-subtitle"),
    dailyStreaksList: document.getElementById("daily-streaks-list"),
    importJsonBtn: document.getElementById("import-json-btn"),
    importJsonInput: document.getElementById("import-json-input"),
    pasteJsonBtn: document.getElementById("paste-json-btn"),
    pastePanel: document.getElementById("paste-panel"),
    pasteJsonInput: document.getElementById("paste-json-input"),
    applyPasteBtn: document.getElementById("apply-paste-btn"),
    cancelPasteBtn: document.getElementById("cancel-paste-btn"),
    exportPngBtn: document.getElementById("export-png-btn"),
    statusBanner: document.getElementById("status-banner"),
  };

  function normalizeAvailability(value) {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value !== 0;
    if (typeof value === "string") {
      const normalized = value.trim().toLowerCase();
      if (
        normalized === "false" ||
        normalized === "0" ||
        normalized === "unavailable" ||
        normalized.includes("غير متوفر")
      ) {
        return false;
      }
    }
    return true;
  }

  function formatNumber(num) {
    return Number(num || 0).toLocaleString("en-US");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------- I3 Royal Ribbon Medals & Rosettes (SVG) ---------------- */

  function createRibbonMedalSvg(rank, arabicDigits = true, cls = "podium-crown") {
    const cfg = {
      1: { ribbonL: "#dc2626", ribbonR: "#991b1b", light: "#fff6c2", mid: "#f5ce5b", dark: "#b58016", stroke: "#fff8d6" },
      2: { ribbonL: "#3b82f6", ribbonR: "#1d4ed8", light: "#ffffff", mid: "#d4dde2", dark: "#8c99a1", stroke: "#ffffff" },
      3: { ribbonL: "#f59e0b", ribbonR: "#b45309", light: "#ffd9b5", mid: "#d89660", dark: "#8f4e21", stroke: "#ffe2c6" },
    }[rank] || { ribbonL: "#dc2626", ribbonR: "#991b1b", light: "#fff6c2", mid: "#f5ce5b", dark: "#b58016", stroke: "#fff8d6" };
    const uid = `medal-${cls}-${rank}-${arabicDigits ? "ar" : "en"}`;
    const label = arabicDigits ? formatArabicNumber(rank) : String(rank);
    return `
      <svg class="${cls}" viewBox="0 0 48 52" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${cfg.light}" />
            <stop offset="55%" stop-color="${cfg.mid}" />
            <stop offset="100%" stop-color="${cfg.dark}" />
          </linearGradient>
        </defs>
        <path d="M12,3 L21,3 L25,18 L17,18 Z" fill="${cfg.ribbonL}" />
        <path d="M36,3 L27,3 L23,18 L31,18 Z" fill="${cfg.ribbonR}" />
        <circle cx="24" cy="31" r="15.5" fill="url(#${uid})" stroke="${cfg.stroke}" stroke-width="2" />
        <circle cx="24" cy="31" r="11.5" fill="none" stroke="${cfg.light}" stroke-width="1" opacity="0.7" />
        <text x="24" y="36.5" text-anchor="middle" font-size="15" font-weight="900" fill="#163014">${escapeHtml(label)}</text>
      </svg>
    `;
  }

  function createRosetteSvg(cls = "streak-rosette") {
    return `
      <svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">
        <polygon class="svg-icon-main" points="12,1.8 14.9,5.1 19.2,4.7 19.8,9 23,11.9 20.3,15.3 21.1,19.6 16.8,20.4 14.2,23.2 12,20 9.8,23.2 7.2,20.4 2.9,19.6 3.7,15.3 1,11.9 4.2,9 4.8,4.7 9.1,5.1" />
        <circle class="svg-icon-dark" cx="12" cy="12.4" r="5" />
        <circle class="svg-icon-light" cx="12" cy="12.4" r="2.2" />
      </svg>
    `;
  }

  function createFlagSvg(countryCode) {
    if (countryCode === "EG") {
      return `<svg viewBox="0 0 30 20" width="28" height="19" aria-hidden="true">
        <rect width="30" height="6.67" y="0" fill="#ce1126"/>
        <rect width="30" height="6.67" y="6.67" fill="#ffffff"/>
        <rect width="30" height="6.67" y="13.33" fill="#000000"/>
        <circle cx="15" cy="10" r="1.8" fill="#c09300"/>
      </svg>`;
    }
    if (countryCode === "MA") {
      return `<svg viewBox="0 0 30 20" width="28" height="19" aria-hidden="true">
        <rect width="30" height="20" fill="#c1272d"/>
        <polygon points="15,5 16.4,9.2 20.8,9.2 17.2,11.8 18.6,16 15,13.4 11.4,16 12.8,11.8 9.2,9.2 13.6,9.2" fill="none" stroke="#006233" stroke-width="1.3"/>
      </svg>`;
    }
    if (countryCode === "TN") {
      return `<svg viewBox="0 0 30 20" width="28" height="19" aria-hidden="true">
        <rect width="30" height="20" fill="#e70013"/>
        <circle cx="15" cy="10" r="5" fill="#ffffff"/>
        <circle cx="15.8" cy="10" r="3.4" fill="#e70013"/>
        <circle cx="16.8" cy="10" r="2.7" fill="#ffffff"/>
        <polygon points="16.8,8.2 17.3,9.5 18.6,9.5 17.5,10.3 17.9,11.6 16.8,10.8 15.7,11.6 16.1,10.3 15,9.5 16.3,9.5" fill="#e70013"/>
      </svg>`;
    }
    return "";
  }

  function renderFlagOrIcon(item) {
    const icon = item.icon || "";
    if (icon.startsWith("assets/") || icon.startsWith("http")) {
      return `<img src="${escapeHtml(icon)}" alt="" loading="lazy" />`;
    }
    const svg = createFlagSvg(item.country);
    if (svg) return svg;
    return `<span>${escapeHtml(icon)}</span>`;
  }

  /* ---------------- Template 1: Weekly Rendering ---------------- */

  function renderHeader(store) {
    if (!store) return;
    const name = store.name || "صلّوا عليه";
    const tagline = store.tagline || "الجولة الأسبوعية";
    if (els.storeLogo) {
      els.storeLogo.src = store.logo || "assets/app-icon.png";
      els.storeLogo.alt = name;
    }
    els.storeTagline.textContent = tagline;
    els.roundTitle.textContent = store.roundTitle || "";
    els.totalPrayers.textContent = formatNumber(store.totalPrayers);
    els.prayersLabel.textContent = store.currency || "صلاة على النبي ﷺ";
    els.totalLovers.textContent = formatNumber(store.totalLovers);
    els.loversLabel.textContent = store.loversLabel || "محب";
    els.sectionTitle.textContent = store.sectionTitle || "العشرة الأوائل";
    els.footerTitle.textContent = store.footerTitle || "";
    els.footerSubtitle.textContent = store.footerSubtitle || "";
  }

  function renderItems(items) {
    if (!items.length) {
      els.grid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.grid.innerHTML = items
      .map((item, idx) => {
        const available = normalizeAvailability(item.availability);
        const rank = Number(item.rank ?? idx + 1);
        const rankBadgeHtml =
          rank >= 1 && rank <= 3
            ? `<span class="leader-medal-wrap">${createRibbonMedalSvg(rank, false, "leader-medal-svg")}</span>`
            : `<span class="rank-badge">${escapeHtml(rank)}</span>`;
        const unavailableBadge = !available
          ? `<span class="unavailable-pill">${escapeHtml(item.unavailableText || "غير متوفر حالياً")}</span>`
          : "";

        return `
          <article class="leader-card ${available ? "" : "is-unavailable"}">
            <div class="leader-right">
              ${rankBadgeHtml}
              <span class="flag-badge">${renderFlagOrIcon(item)}</span>
              <span class="leader-name">${escapeHtml(item.title)}</span>
              ${unavailableBadge}
            </div>
            <div class="leader-score">${formatNumber(item.price)}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderWeekly(data) {
    if (!data) return;
    renderHeader(data.store);
    renderItems(data.items || []);
  }

  /* ---------------- Template 2: Daily Rendering ---------------- */

  function createMiniLaurelSvg(side) {
    const isRight = side === "right";
    const path = isRight
      ? "M20,44 C10,34 8,19 14,5"
      : "M6,44 C16,34 18,19 12,5";
    const leaves = isRight
      ? `<ellipse cx="11" cy="10" rx="4.5" ry="2.2" transform="rotate(-30 11 10)" fill="#f5ce5b"/>
         <ellipse cx="9" cy="21" rx="4.8" ry="2.3" transform="rotate(-20 9 21)" fill="#e4b441"/>
         <ellipse cx="12" cy="33" rx="4.8" ry="2.3" transform="rotate(-8 12 33)" fill="#f5ce5b"/>`
      : `<ellipse cx="15" cy="10" rx="4.5" ry="2.2" transform="rotate(30 15 10)" fill="#f5ce5b"/>
         <ellipse cx="17" cy="21" rx="4.8" ry="2.3" transform="rotate(20 17 21)" fill="#e4b441"/>
         <ellipse cx="14" cy="33" rx="4.8" ry="2.3" transform="rotate(8 14 33)" fill="#f5ce5b"/>`;
    return `<svg class="podium-laurel" viewBox="0 0 26 48" aria-hidden="true"><path d="${path}" fill="none" stroke="#d9a42f" stroke-width="1.8" stroke-linecap="round"/>${leaves}</svg>`;
  }

  function getSortedTop3(top3) {
    const byRank = new Map();
    (top3 || []).forEach((item, idx) => {
      const r = Number(item.rank ?? idx + 1);
      byRank.set(r, { ...item, rank: r });
    });
    return [1, 2, 3].map((rank) => byRank.get(rank)).filter(Boolean);
  }

  function renderDaily(data) {
    if (!data) return;
    if (els.dailyLogo) {
      els.dailyLogo.src = data.logo || "assets/app-icon.png";
    }
    els.dailyDateTitle.textContent = data.dateTitle || "";
    els.dailyHeroTotal.textContent = formatArabicNumber(data.dayTotal);
    els.dailyHeroLabel.textContent = data.heroLabel || "صلاة على النبي ﷺ";
    els.dailyWeekTotal.textContent = formatArabicNumber(data.weekTotal);
    els.dailyWeekLabel.textContent = data.weekLabel || "الأسبوع";
    els.dailyAlltimeTotal.textContent = formatArabicNumber(data.allTimeTotal);
    els.dailyAlltimeLabel.textContent = data.allTimeLabel || "الإجمالي";
    els.dailyLoversTotal.textContent = formatArabicNumber(data.playerCount);
    els.dailyLoversLabel.textContent = data.loversLabel || "محب";
    els.dailyPodiumTitle.textContent = data.podiumTitle || "متصدرو الجولة";
    els.dailyStreaksTitle.textContent = data.streaksTitle || DEFAULT_DAILY_DATA.streaksTitle;
    els.dailyStreaksSubtitle.textContent = data.streaksSubtitle || DEFAULT_DAILY_DATA.streaksSubtitle;

    const podium = getSortedTop3(data.top3);
    els.dailyPodiumGrid.innerHTML = podium
      .map((entry) => {
        const isFirst = entry.rank === 1;
        return `
          <article class="podium-card podium-rank-${entry.rank}">
            ${createRibbonMedalSvg(entry.rank, true, "podium-crown")}
            <div class="podium-inner">
              ${isFirst ? createMiniLaurelSvg("right") : ""}
              <div class="podium-text">
                <div class="podium-name">${escapeHtml(entry.name)}</div>
                <div class="podium-score">${formatArabicNumber(entry.total)}</div>
              </div>
              ${isFirst ? createMiniLaurelSvg("left") : ""}
            </div>
            <span class="podium-badge">${formatArabicNumber(entry.rank)}</span>
          </article>
        `;
      })
      .join("");

    const streaks = data.streaks || [];
    els.dailyStreaksList.innerHTML = streaks.length
      ? streaks
          .map((row) => {
            const label = row.daysText || formatStreakDays(row.days);
            return `
              <div class="streak-row">
                <span class="streak-name">${createRosetteSvg()}${escapeHtml(row.name)}</span>
                <span class="streak-days-pill">${escapeHtml(label)}</span>
              </div>
            `;
          })
          .join("")
      : `<div class="streak-row"><span class="streak-name">لا توجد بيانات متصلة</span></div>`;
  }

  /* ---------------- Template, Position & Theme Switching ---------------- */

  function setActivePosition(posName, persist = true) {
    const next = VALID_POSITIONS.has(posName) ? posName : "classic";
    activePosition = next;
    document.body.dataset.position = next;

    if (els.positionSwitcher) {
      els.positionSwitcher.querySelectorAll(".pos-chip").forEach((btn) => {
        const match = btn.dataset.position === next;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-checked", String(match));
      });
    }

    if (persist) {
      try {
        localStorage.setItem("salo-position", next);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  function setActiveTheme(themeName, persist = true) {
    const next = Object.prototype.hasOwnProperty.call(THEMES, themeName) ? themeName : "emerald";
    activeTheme = next;
    document.body.dataset.theme = next;

    if (els.themeSwitcher) {
      els.themeSwitcher.querySelectorAll(".theme-chip").forEach((btn) => {
        const match = btn.dataset.theme === next;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-checked", String(match));
      });
    }

    if (persist) {
      try {
        localStorage.setItem("salo-theme", next);
      } catch (_) {
        // Ignore storage errors
      }
    }
  }

  function setActiveTemplate(templateName) {
    const next = templateName === "daily" ? "daily" : "weekly";
    activeTemplate = next;

    const isDaily = next === "daily";
    if (els.posterShell) {
      els.posterShell.classList.toggle("is-daily", isDaily);
    }
    if (els.templateWeekly) els.templateWeekly.hidden = isDaily;
    if (els.templateDaily) els.templateDaily.hidden = !isDaily;

    if (els.tabWeekly) {
      els.tabWeekly.classList.toggle("is-active", !isDaily);
      els.tabWeekly.setAttribute("aria-selected", String(!isDaily));
    }
    if (els.tabDaily) {
      els.tabDaily.classList.toggle("is-active", isDaily);
      els.tabDaily.setAttribute("aria-selected", String(isDaily));
    }

    document.title = isDaily
      ? "صلّوا عليه — الإحصائيات اليومية"
      : `${weeklyData?.store?.name || "صلّوا عليه"} — ${weeklyData?.store?.tagline || "الجولة الأسبوعية"}`;

    if (els.pasteJsonInput) {
      els.pasteJsonInput.placeholder = isDaily
        ? '{"template": "daily", "date": "2026-11-27", "dayTotal": 15076, "weekTotal": 15076, "allTimeTotal": 13204870, "playerCount": 51, "countryCount": 6, "top3": [...], "streaks": [...]}'
        : '{"round": "2026-11-27", "roundTotal": 537026, "playerCount": 176, "top10": [...]}';
    }
  }

  /* ---------------- Canvas 2D Helpers & I3 Icons ---------------- */

  function removeWhiteBackdrop(img) {
    const off = document.createElement("canvas");
    off.width = img.naturalWidth || img.width;
    off.height = img.naturalHeight || img.height;
    const octx = off.getContext("2d");
    octx.drawImage(img, 0, 0);
    try {
      const imgData = octx.getImageData(0, 0, off.width, off.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] > 226 && d[i + 1] > 226 && d[i + 2] > 226) {
          d[i + 3] = 0;
        }
      }
      octx.putImageData(imgData, 0, 0);
    } catch (_) {
      // Cross-origin image fallback
    }
    return off;
  }

  async function preloadImages(items, logoSrc) {
    const map = new Map();
    const assetPaths = (items || [])
      .map((it) => it.icon)
      .filter((src) => typeof src === "string" && (src.startsWith("assets/") || src.startsWith("http")));

    const loadImg = (src, stripWhite) =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          map.set(src, stripWhite ? removeWhiteBackdrop(img) : img);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = src;
      });

    const tasks = assetPaths.map((src) => loadImg(src, true));
    if (logoSrc) {
      tasks.push(loadImg(logoSrc, false));
    }
    await Promise.all(tasks);
    return map;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.closePath();
  }

  function drawCanvasFlag(ctx, country, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 3);
    ctx.clip();

    if (country === "EG") {
      ctx.fillStyle = "#ce1126";
      ctx.fillRect(x, y, w, h / 3);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, y + h / 3, w, h / 3);
      ctx.fillStyle = "#000000";
      ctx.fillRect(x, y + (2 * h) / 3, w, h / 3);
      ctx.fillStyle = "#c09300";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (country === "MA") {
      ctx.fillStyle = "#c1272d";
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = "#006233";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, 4.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (country === "TN") {
      ctx.fillStyle = "#e70013";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h / 2, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e70013";
      ctx.beginPath();
      ctx.arc(x + w / 2 + 1.5, y + h / 2, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x + w / 2 + 2.8, y + h / 2, 3.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (country) {
      const emoji = countryCodeToEmoji(country);
      if (emoji) {
        ctx.font = "26px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(emoji, x + w / 2, y + h / 2 + 1);
      } else {
        ctx.fillStyle = "#145a32";
        ctx.fillRect(x, y, w, h);
      }
    } else {
      ctx.fillStyle = "#145a32";
      ctx.fillRect(x, y, w, h);
    }

    ctx.restore();
    ctx.strokeStyle = "rgba(180,180,180,0.4)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, x, y, w, h, 3);
    ctx.stroke();
  }

  function drawLantern(ctx, cx, topY) {
    ctx.save();
    ctx.strokeStyle = "#e5b73b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, topY);
    ctx.stroke();

    const g = ctx.createLinearGradient(cx - 28, topY, cx + 28, topY + 110);
    g.addColorStop(0, "#fff0a8");
    g.addColorStop(0.5, "#e5b73b");
    g.addColorStop(1, "#a97716");

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - 18, topY + 8);
    ctx.lineTo(cx + 18, topY + 8);
    ctx.lineTo(cx + 28, topY + 30);
    ctx.lineTo(cx - 28, topY + 30);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(255, 224, 130, 0.85)";
    roundRectPath(ctx, cx - 22, topY + 30, 44, 62, 5);
    ctx.fill();
    ctx.strokeStyle = "#e5b73b";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - 24, topY + 92);
    ctx.lineTo(cx + 24, topY + 92);
    ctx.lineTo(cx + 10, topY + 116);
    ctx.lineTo(cx - 10, topY + 116);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawAppEmblem(ctx, logoImg, cx, y, size = 148, theme = THEMES.emerald) {
    const x = cx - size / 2;
    const r = Math.round(size * 0.22);
    if (logoImg) {
      ctx.save();
      roundRectPath(ctx, x, y, size, size, r);
      ctx.clip();
      ctx.drawImage(logoImg, x, y, size, size);
      ctx.restore();
      ctx.strokeStyle = theme.accentMain;
      ctx.lineWidth = 3;
      roundRectPath(ctx, x, y, size, size, r);
      ctx.stroke();
    } else {
      const embGrad = ctx.createLinearGradient(x, y, x + size, y + size);
      embGrad.addColorStop(0, theme.emblemStops[0]);
      embGrad.addColorStop(1, theme.emblemStops[1]);
      ctx.fillStyle = embGrad;
      roundRectPath(ctx, x, y, size, size, r);
      ctx.fill();
      ctx.strokeStyle = theme.accentMain;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  function drawDiamond(ctx, cx, cy, r, color = "#fff0a8") {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasLaurel(ctx, cx, cy, side, scale = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(side === "right" ? scale : -scale, scale);

    ctx.strokeStyle = "#c8921e";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(14, 52);
    ctx.bezierCurveTo(-14, 28, -20, -14, -4, -54);
    ctx.stroke();

    const leaves = [
      [-10, -48, -0.6],
      [4, -38, 0.5],
      [-16, -26, -0.5],
      [1, -15, 0.45],
      [-18, -2, -0.35],
      [2, 8, 0.35],
      [-13, 21, -0.2],
      [7, 27, 0.25],
      [-1, 41, 0.08],
    ];
    leaves.forEach(([lx, ly, rot], idx) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = idx % 2 === 0 ? "#ecc24c" : "#d49f2a";
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  // I3 Canvas Icons: Ribbon Medal, Rosette Seal, Hilal Calendar, Royal Crown
  function drawCanvasRibbonMedal(ctx, cx, cy, rank, scale = 1, arabicDigits = true) {
    const cfg = {
      1: { ribL: "#dc2626", ribR: "#991b1b", c0: "#fff6c2", c1: "#f5ce5b", c2: "#b58016", stroke: "#fff8d6" },
      2: { ribL: "#3b82f6", ribR: "#1d4ed8", c0: "#ffffff", c1: "#d4dde2", c2: "#8c99a1", stroke: "#ffffff" },
      3: { ribL: "#f59e0b", ribR: "#b45309", c0: "#ffd9b5", c1: "#d89660", c2: "#8f4e21", stroke: "#ffe2c6" },
    }[rank] || { ribL: "#dc2626", ribR: "#991b1b", c0: "#fff6c2", c1: "#f5ce5b", c2: "#b58016", stroke: "#fff8d6" };

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    ctx.fillStyle = cfg.ribL;
    ctx.beginPath();
    ctx.moveTo(-16, -26);
    ctx.lineTo(-4, -26);
    ctx.lineTo(2, -6);
    ctx.lineTo(-9, -6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = cfg.ribR;
    ctx.beginPath();
    ctx.moveTo(16, -26);
    ctx.lineTo(4, -26);
    ctx.lineTo(-2, -6);
    ctx.lineTo(9, -6);
    ctx.closePath();
    ctx.fill();

    const g = ctx.createLinearGradient(0, -12, 0, 28);
    g.addColorStop(0, cfg.c0);
    g.addColorStop(0.55, cfg.c1);
    g.addColorStop(1, cfg.c2);

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 8, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = cfg.stroke;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.strokeStyle = cfg.c0;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 8, 14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#163014";
    ctx.font = "900 19px Cairo, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(arabicDigits ? formatArabicNumber(rank) : String(rank), 0, 9);
    ctx.restore();
  }

  function drawCanvasRosette(ctx, cx, cy, r, theme) {
    ctx.save();
    ctx.translate(cx, cy);
    const points = 18;
    ctx.fillStyle = theme.iconMain;
    ctx.beginPath();
    for (let i = 0; i < points; i++) {
      const ang = (i / points) * Math.PI * 2;
      const rad = i % 2 === 0 ? r : r * 0.76;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = theme.iconDark;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.46, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.iconLight;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawCanvasCrownIcon(ctx, cx, cy, scale, theme) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = theme.iconMain;
    ctx.beginPath();
    ctx.moveTo(-16, 11);
    ctx.lineTo(-19, -6);
    ctx.lineTo(-8, 2);
    ctx.lineTo(0, -12);
    ctx.lineTo(8, 2);
    ctx.lineTo(19, -6);
    ctx.lineTo(16, 11);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = theme.iconLight;
    roundRectPath(ctx, -16, 11, 32, 5, 2.5);
    ctx.fill();
    [
      [-19, -8, 2.6],
      [0, -14, 3],
      [19, -8, 2.6],
    ].forEach(([px, py, rad]) => {
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawCanvasHilalCalendar(ctx, cx, cy, scale, theme) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.strokeStyle = theme.iconMain;
    ctx.lineWidth = 2.6;
    roundRectPath(ctx, -16, -13, 32, 28, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.lineTo(16, -4);
    ctx.moveTo(-8, -17);
    ctx.lineTo(-8, -10);
    ctx.moveTo(8, -17);
    ctx.lineTo(8, -10);
    ctx.stroke();

    // Crescent inside calendar
    ctx.fillStyle = theme.iconMain;
    ctx.beginPath();
    ctx.arc(0, 5, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.cardTop;
    ctx.beginPath();
    ctx.arc(2.6, 3.6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBottomMosqueAndPalms(ctx, width, height, theme = THEMES.emerald) {
    const bottomGlow = ctx.createRadialGradient(width / 2, height, 20, width / 2, height, 520);
    bottomGlow.addColorStop(0, theme.bottomGlowInner);
    bottomGlow.addColorStop(0.55, theme.bottomGlowMid);
    bottomGlow.addColorStop(1, "transparent");
    ctx.fillStyle = bottomGlow;
    ctx.fillRect(0, height - 280, width, 280);

    ctx.fillStyle = theme.mosqueFill;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height - 52);
    ctx.lineTo(65, height - 52);
    ctx.lineTo(75, height - 102);
    ctx.lineTo(85, height - 52);
    ctx.lineTo(145, height - 52);
    ctx.quadraticCurveTo(210, height - 110, 275, height - 52);
    ctx.lineTo(360, height - 52);
    ctx.lineTo(372, height - 135);
    ctx.lineTo(384, height - 52);
    ctx.lineTo(445, height - 52);
    ctx.quadraticCurveTo(540, height - 132, 635, height - 52);
    ctx.lineTo(696, height - 52);
    ctx.lineTo(708, height - 135);
    ctx.lineTo(720, height - 52);
    ctx.lineTo(805, height - 52);
    ctx.quadraticCurveTo(870, height - 110, 935, height - 52);
    ctx.lineTo(995, height - 52);
    ctx.lineTo(1005, height - 102);
    ctx.lineTo(1015, height - 52);
    ctx.lineTo(width, height - 52);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    [130, 285, 795, 950].forEach((px) => {
      ctx.strokeStyle = theme.mosqueFill;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(px, height - 50);
      ctx.lineTo(px, height - 92);
      ctx.stroke();
      for (let a = -2; a <= 2; a++) {
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(px, height - 90);
        ctx.quadraticCurveTo(px + a * 12, height - 104, px + a * 18, height - 86);
        ctx.stroke();
      }
    });
  }

  function makePillGrad(ctx, y, h, theme) {
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, theme.pillStops[0]);
    g.addColorStop(0.5, theme.pillStops[1]);
    g.addColorStop(1, theme.pillStops[2]);
    return g;
  }

  function downloadCanvasPng(canvas, filename) {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, "image/png");
  }

  /* ---------------- Weekly PNG Exporter (All 5 Positions + I3) ---------------- */

  async function exportWeeklyPng() {
    if (!weeklyData) return;
    els.exportPngBtn.disabled = true;

    try {
      await document.fonts.ready;
      const theme = THEMES[activeTheme] || THEMES.emerald;
      const pos = activePosition;
      const items = weeklyData.items || [];
      const store = weeklyData.store || {};
      const logoSrc = store.logo || "assets/app-icon.png";
      const imageMap = await preloadImages(items, logoSrc);
      const logoImg = imageMap.get(logoSrc);

      const width = 1080;
      const singleCol = pos === "p2" || pos === "p3" || items.length <= 5;
      const rowsPerCol = singleCol ? Math.max(1, items.length) : Math.ceil(items.length / 2);
      const rowHeight = 72;
      const rowGap = 14;
      const gridHeight = rowsPerCol * rowHeight + Math.max(0, rowsPerCol - 1) * rowGap;

      let startY = 684;
      if (pos === "p1") startY = 540;
      else if (pos === "p2") startY = 440;
      else if (pos === "p3") startY = 170;
      else if (pos === "p4") startY = 640;

      const bodyBottom = pos === "p3" ? Math.max(startY + gridHeight, 720) : startY + gridHeight;
      const height = bodyBottom + 270;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, theme.bgStops[0]);
      bgGrad.addColorStop(0.5, theme.bgStops[1]);
      bgGrad.addColorStop(1, theme.bgStops[2]);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const topGlow = ctx.createRadialGradient(width / 2, 160, 20, width / 2, 160, 380);
      topGlow.addColorStop(0, theme.topGlow);
      topGlow.addColorStop(1, "transparent");
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, 520);

      drawLantern(ctx, 72, 34);
      drawLantern(ctx, width - 72, 34);

      ctx.textBaseline = "middle";

      if (pos === "p3") {
        // 2-Column Bento: Right panel (summary), Left panel (leaderboard)
        const rPanelX = 680;
        const rPanelW = 340;
        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, rPanelX, 80, rPanelW, 590, 24);
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        drawAppEmblem(ctx, logoImg, rPanelX + rPanelW / 2, 108, 118, theme);

        const tGrad = ctx.createLinearGradient(0, 245, 0, 295);
        tGrad.addColorStop(0, theme.titleStops[0]);
        tGrad.addColorStop(0.55, theme.titleStops[1]);
        tGrad.addColorStop(1, theme.titleStops[2]);
        ctx.fillStyle = tGrad;
        ctx.font = "900 40px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(store.tagline || "الجولة الأسبوعية", rPanelX + rPanelW / 2, 268, rPanelW - 30);

        ctx.fillStyle = makePillGrad(ctx, 304, 48, theme);
        roundRectPath(ctx, rPanelX + 26, 304, rPanelW - 52, 48, 24);
        ctx.fill();
        ctx.fillStyle = theme.pillText;
        ctx.font = "800 22px Cairo, sans-serif";
        ctx.fillText(store.roundTitle || "", rPanelX + rPanelW / 2, 329, rPanelW - 70);

        // Stacked stat cards inside right panel
        [
          { y: 378, val: formatNumber(store.totalPrayers), lbl: store.currency || "صلاة على النبي ﷺ", icon: "crown" },
          { y: 518, val: formatNumber(store.totalLovers), lbl: store.loversLabel || "محب", icon: "rosette" },
        ].forEach((st) => {
          ctx.fillStyle = theme.rowBg;
          roundRectPath(ctx, rPanelX + 22, st.y, rPanelW - 44, 122, 18);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          if (st.icon === "crown") drawCanvasCrownIcon(ctx, rPanelX + 64, st.y + 60, 1.1, theme);
          else drawCanvasRosette(ctx, rPanelX + 64, st.y + 60, 20, theme);
          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 38px Cairo, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(st.val, rPanelX + rPanelW - 42, st.y + 46, rPanelW - 130);
          ctx.fillStyle = theme.textPrimary;
          ctx.font = "700 22px Cairo, sans-serif";
          ctx.fillText(st.lbl, rPanelX + rPanelW - 42, st.y + 88, rPanelW - 130);
        });

        // Left column section pill
        ctx.fillStyle = makePillGrad(ctx, 84, 56, theme);
        roundRectPath(ctx, 180, 84, 340, 56, 28);
        ctx.fill();
        ctx.fillStyle = theme.pillText;
        ctx.textAlign = "center";
        ctx.font = "900 30px Cairo, sans-serif";
        ctx.fillText(store.sectionTitle || "العشرة الأوائل", 350, 113);
      } else {
        // Header for classic, p1, p2, p4
        if (pos === "p1" || pos === "p2") {
          // Split compact header
          drawAppEmblem(ctx, logoImg, width - 190, 56, 112, theme);
          const tGrad = ctx.createLinearGradient(0, 62, 0, 122);
          tGrad.addColorStop(0, theme.titleStops[0]);
          tGrad.addColorStop(0.55, theme.titleStops[1]);
          tGrad.addColorStop(1, theme.titleStops[2]);
          ctx.fillStyle = tGrad;
          ctx.font = "900 54px Cairo, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(store.tagline || "الجولة الأسبوعية", width - 270, 88);

          ctx.fillStyle = makePillGrad(ctx, 126, 48, theme);
          roundRectPath(ctx, width - 620, 126, 350, 48, 24);
          ctx.fill();
          ctx.fillStyle = theme.pillText;
          ctx.textAlign = "center";
          ctx.font = "800 24px Cairo, sans-serif";
          ctx.fillText(store.roundTitle || "", width - 445, 151);
        } else if (pos === "p4") {
          // Floating crest framed hero card
          ctx.fillStyle = theme.frameBg;
          roundRectPath(ctx, 110, 92, width - 220, 190, 26);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          drawAppEmblem(ctx, logoImg, width / 2, 34, 108, theme);

          const tGrad = ctx.createLinearGradient(0, 148, 0, 206);
          tGrad.addColorStop(0, theme.titleStops[0]);
          tGrad.addColorStop(0.55, theme.titleStops[1]);
          tGrad.addColorStop(1, theme.titleStops[2]);
          ctx.fillStyle = tGrad;
          ctx.font = "900 54px Cairo, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(store.tagline || "الجولة الأسبوعية", width / 2, 176);

          ctx.fillStyle = makePillGrad(ctx, 212, 48, theme);
          roundRectPath(ctx, 340, 212, 400, 48, 24);
          ctx.fill();
          ctx.fillStyle = theme.pillText;
          ctx.font = "800 24px Cairo, sans-serif";
          ctx.fillText(store.roundTitle || "", width / 2, 237);
        } else {
          // Classic header
          drawAppEmblem(ctx, logoImg, width / 2, 44, 148, theme);
          const titleGrad = ctx.createLinearGradient(0, 220, 0, 290);
          titleGrad.addColorStop(0, theme.titleStops[0]);
          titleGrad.addColorStop(0.55, theme.titleStops[1]);
          titleGrad.addColorStop(1, theme.titleStops[2]);
          ctx.fillStyle = titleGrad;
          ctx.font = "900 72px Cairo, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(store.tagline || "الجولة الأسبوعية", width / 2, 255);

          ctx.strokeStyle = theme.accentMain;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(90, 344);
          ctx.lineTo(310, 344);
          ctx.moveTo(width - 90, 344);
          ctx.lineTo(width - 310, 344);
          ctx.stroke();

          ctx.fillStyle = makePillGrad(ctx, 314, 60, theme);
          roundRectPath(ctx, 320, 314, 440, 60, 30);
          ctx.fill();
          ctx.strokeStyle = theme.pillBorder;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.fillStyle = theme.pillText;
          ctx.font = "800 30px Cairo, sans-serif";
          ctx.fillText(store.roundTitle || "", width / 2, 345);
        }

        // Stats section for classic, p1, p2, p4
        if (pos === "p2") {
          const stripY = 216;
          ctx.fillStyle = theme.frameBg;
          roundRectPath(ctx, 90, stripY, width - 180, 92, 46);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 2;
          ctx.stroke();

          drawCanvasCrownIcon(ctx, 910, stripY + 46, 1.05, theme);
          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 38px Cairo, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(formatNumber(store.totalPrayers), 875, stripY + 47);
          ctx.fillStyle = theme.textPrimary;
          ctx.font = "700 24px Cairo, sans-serif";
          ctx.fillText(store.currency || "صلاة على النبي ﷺ", 670, stripY + 47);

          ctx.strokeStyle = theme.divider;
          ctx.beginPath();
          ctx.moveTo(430, stripY + 18);
          ctx.lineTo(430, stripY + 74);
          ctx.stroke();

          drawCanvasRosette(ctx, 380, stripY + 46, 18, theme);
          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 38px Cairo, sans-serif";
          ctx.fillText(formatNumber(store.totalLovers), 345, stripY + 47);
          ctx.fillStyle = theme.textPrimary;
          ctx.font = "700 24px Cairo, sans-serif";
          ctx.fillText(store.loversLabel || "محب", 240, stripY + 47);
        } else {
          const cardY = pos === "p1" ? 216 : pos === "p4" ? 326 : 408;
          const cardH = 148;
          const statGrad = ctx.createLinearGradient(0, cardY, 0, cardY + cardH);
          statGrad.addColorStop(0, theme.cardTop);
          statGrad.addColorStop(1, theme.cardBot);

          ctx.fillStyle = statGrad;
          roundRectPath(ctx, 430, cardY, 590, cardH, 24);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 60px Cairo, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(formatNumber(store.totalPrayers), 980, cardY + 58);
          ctx.fillStyle = theme.textPrimary;
          ctx.font = "700 30px Cairo, sans-serif";
          ctx.fillText(store.currency || "صلاة على النبي ﷺ", 980, cardY + 112);

          if (pos === "p4") {
            ctx.fillStyle = theme.frameBg;
            roundRectPath(ctx, 948, cardY - 22, 52, 44, 12);
            ctx.fill();
            ctx.strokeStyle = theme.accentMain;
            ctx.stroke();
            drawCanvasCrownIcon(ctx, 974, cardY, 0.85, theme);
          } else {
            drawCanvasCrownIcon(ctx, 510, cardY + 74, 1.55, theme);
          }

          ctx.fillStyle = statGrad;
          roundRectPath(ctx, 60, cardY, 344, cardH, 24);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 60px Cairo, sans-serif";
          ctx.textAlign = "right";
          ctx.fillText(formatNumber(store.totalLovers), 368, cardY + 58);
          ctx.fillStyle = theme.textPrimary;
          ctx.font = "700 30px Cairo, sans-serif";
          ctx.fillText(store.loversLabel || "محب", 368, cardY + 112);

          if (pos === "p4") {
            ctx.fillStyle = theme.frameBg;
            roundRectPath(ctx, 332, cardY - 22, 52, 44, 12);
            ctx.fill();
            ctx.strokeStyle = theme.accentMain;
            ctx.stroke();
            drawCanvasRosette(ctx, 358, cardY, 14, theme);
          } else {
            drawCanvasRosette(ctx, 138, cardY + 74, 28, theme);
          }
        }

        // Section Header
        const secY = startY - 88;
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(60, secY + 30);
        ctx.lineTo(340, secY + 30);
        ctx.moveTo(width - 60, secY + 30);
        ctx.lineTo(width - 340, secY + 30);
        ctx.stroke();

        ctx.fillStyle = makePillGrad(ctx, secY, 60, theme);
        roundRectPath(ctx, 350, secY, 380, 60, 30);
        ctx.fill();
        ctx.strokeStyle = theme.pillBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = theme.pillText;
        ctx.textAlign = "center";
        ctx.font = "900 34px Cairo, sans-serif";
        ctx.fillText(store.sectionTitle || "العشرة الأوائل", width / 2, secY + 32);
      }

      // Leaderboard Rows (with I3 Ribbon Medals for Ranks 1-3)
      const colW = pos === "p3" ? 590 : pos === "p2" ? 960 : singleCol ? 720 : 468;
      const rightColX = pos === "p3" ? 60 : singleCol ? (width - colW) / 2 : width - 60 - colW;
      const leftColX = 60;

      items.forEach((item, idx) => {
        const available = normalizeAvailability(item.availability);
        const rank = Number(item.rank ?? idx + 1);
        const isFirstCol = idx < rowsPerCol;
        const rowIndex = isFirstCol ? idx : idx - rowsPerCol;
        const x = isFirstCol ? rightColX : leftColX;
        const y = startY + rowIndex * (rowHeight + rowGap);

        ctx.save();
        if (!available) ctx.globalAlpha = 0.55;

        ctx.fillStyle = theme.rowBg;
        roundRectPath(ctx, x, y, colW, rowHeight, 16);
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        const rankX = x + colW - 36;
        const rankY = y + rowHeight / 2;
        if (rank >= 1 && rank <= 3) {
          drawCanvasRibbonMedal(ctx, rankX, rankY - 4, rank, 0.88, false);
        } else {
          ctx.fillStyle = theme.pillStops[1];
          ctx.beginPath();
          ctx.arc(rankX, rankY, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = theme.pillText;
          ctx.font = "900 22px Cairo, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(String(rank), rankX, rankY + 1);
        }

        const flagX = rankX - 68;
        const flagY = rankY - 12;
        const preloaded = imageMap.get(item.icon);
        if (preloaded) {
          ctx.drawImage(preloaded, flagX, flagY - 4, 34, 34);
        } else {
          drawCanvasFlag(ctx, item.country, flagX, flagY, 36, 24);
        }

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "700 24px Cairo, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(item.title || "", flagX - 12, rankY + 1, colW - 255);

        ctx.fillStyle = theme.valueColor;
        ctx.font = "800 26px Cairo, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(formatNumber(item.price), x + 18, rankY + 1);

        ctx.restore();
      });

      const footerY = bodyBottom + 34;
      ctx.fillStyle = makePillGrad(ctx, footerY, 114, theme);
      roundRectPath(ctx, 110, footerY, width - 220, 114, 28);
      ctx.fill();
      ctx.strokeStyle = theme.pillBorder;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = theme.pillText;
      ctx.textAlign = "center";
      ctx.font = "900 34px Cairo, sans-serif";
      ctx.fillText(store.footerTitle || "", width / 2, footerY + 40);

      ctx.font = "700 24px Cairo, sans-serif";
      ctx.fillText(store.footerSubtitle || "", width / 2, footerY + 84);

      drawBottomMosqueAndPalms(ctx, width, height, theme);
      const dateStr = new Date().toISOString().slice(0, 10);
      downloadCanvasPng(canvas, `salo-weekly-${pos}-${activeTheme}-${dateStr}.png`);
    } finally {
      els.exportPngBtn.disabled = false;
    }
  }

  /* ---------------- Daily PNG Exporter (All 5 Positions + I3) ---------------- */

  async function exportDailyPng() {
    if (!dailyData) return;
    els.exportPngBtn.disabled = true;

    try {
      await document.fonts.ready;
      const theme = THEMES[activeTheme] || THEMES.emerald;
      const pos = activePosition;
      const logoSrc = dailyData.logo || "assets/app-icon.png";
      const imageMap = await preloadImages([], logoSrc);
      const logoImg = imageMap.get(logoSrc);

      const width = 1080;
      const streaks = dailyData.streaks || [];
      const rowH = 56;
      const streaksCount = Math.max(1, streaks.length);

      let bodyStartY = 588;
      if (pos === "p1") bodyStartY = 368;
      else if (pos === "p2") bodyStartY = 304;
      else if (pos === "p3") bodyStartY = 340;
      else if (pos === "p4") bodyStartY = 486;

      let totalContentBottom = 1200;
      if (pos === "p2") {
        const chipRows = Math.ceil(streaksCount / 2);
        totalContentBottom = bodyStartY + 390 + chipRows * 72;
      } else if (pos === "p3") {
        const leftH = 110 + streaksCount * rowH;
        const rightH = 420;
        totalContentBottom = bodyStartY + Math.max(leftH, rightH);
      } else {
        totalContentBottom = bodyStartY + 350 + streaksCount * rowH;
      }
      const height = Math.max(1060, totalContentBottom + 140);

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, theme.dailyBgStops[0]);
      bgGrad.addColorStop(0.5, theme.dailyBgStops[1]);
      bgGrad.addColorStop(1, theme.dailyBgStops[2]);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = theme.patternDot;
      for (let gx = 20; gx < width; gx += 44) {
        for (let gy = 18; gy < 200; gy += 44) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Top Islamic Arch
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 165);
      ctx.bezierCurveTo(140, 165, 215, 130, 280, 90);
      ctx.bezierCurveTo(355, 44, 445, 36, 540, 14);
      ctx.bezierCurveTo(635, 36, 725, 44, 800, 90);
      ctx.bezierCurveTo(865, 130, 940, 165, width, 165);
      ctx.lineTo(width, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fillStyle = theme.archShade;
      ctx.fill();

      const archGrad = ctx.createLinearGradient(0, 0, width, 0);
      archGrad.addColorStop(0, theme.archStops[0]);
      archGrad.addColorStop(0.5, theme.archStops[1]);
      archGrad.addColorStop(1, theme.archStops[2]);
      ctx.strokeStyle = archGrad;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 165);
      ctx.bezierCurveTo(140, 165, 215, 130, 280, 90);
      ctx.bezierCurveTo(355, 44, 445, 36, 540, 14);
      ctx.bezierCurveTo(635, 36, 725, 44, 800, 90);
      ctx.bezierCurveTo(865, 130, 940, 165, width, 165);
      ctx.stroke();
      ctx.restore();

      drawLantern(ctx, 64, 38);
      drawLantern(ctx, width - 64, 38);
      ctx.textBaseline = "middle";

      // 1. Header Variants
      if (pos === "p1" || pos === "p2" || pos === "p3") {
        drawAppEmblem(ctx, logoImg, width - 165, 52, 98, theme);

        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, width - 645, 76, 410, 48, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawDiamond(ctx, width - 625, 100, 5, theme.diamondColor);
        drawDiamond(ctx, width - 255, 100, 5, theme.diamondColor);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 23px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.dateTitle || "", width - 440, 101, 340);

        const heroGrad = ctx.createLinearGradient(0, 52, 0, 125);
        heroGrad.addColorStop(0, theme.titleStops[0]);
        heroGrad.addColorStop(0.55, theme.titleStops[1]);
        heroGrad.addColorStop(1, theme.titleStops[2]);
        ctx.fillStyle = heroGrad;
        ctx.font = "900 72px Cairo, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(formatArabicNumber(dailyData.dayTotal), 120, 88);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 25px Cairo, sans-serif";
        ctx.fillText(dailyData.heroLabel || "صلاة على النبي ﷺ", 120, 138);

        ctx.strokeStyle = theme.divider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(60, 174);
        ctx.lineTo(width - 60, 174);
        ctx.stroke();
      } else if (pos === "p4") {
        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, 90, 88, width - 180, 186, 26);
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        drawAppEmblem(ctx, logoImg, width / 2, 30, 104, theme);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 24px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.dateTitle || "", width / 2, 158);

        const heroGrad = ctx.createLinearGradient(0, 178, 0, 250);
        heroGrad.addColorStop(0, theme.titleStops[0]);
        heroGrad.addColorStop(0.55, theme.titleStops[1]);
        heroGrad.addColorStop(1, theme.titleStops[2]);
        ctx.fillStyle = heroGrad;
        ctx.font = "900 68px Cairo, sans-serif";
        ctx.fillText(`${formatArabicNumber(dailyData.dayTotal)}`, width / 2 + 95, 222);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 28px Cairo, sans-serif";
        ctx.fillText(dailyData.heroLabel || "صلاة على النبي ﷺ", width / 2 - 125, 224);
      } else {
        // Classic centered header
        drawAppEmblem(ctx, logoImg, width / 2, 28, 126, theme);

        const dateY = 198;
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(120, dateY);
        ctx.lineTo(290, dateY);
        ctx.moveTo(width - 120, dateY);
        ctx.lineTo(width - 290, dateY);
        ctx.stroke();

        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, 290, dateY - 24, 500, 48, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawDiamond(ctx, 310, dateY, 6, theme.diamondColor);
        drawDiamond(ctx, width - 310, dateY, 6, theme.diamondColor);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 28px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.dateTitle || "", width / 2, dateY + 1);

        drawCanvasLaurel(ctx, 792, 304, "right", 1.15);
        drawCanvasLaurel(ctx, 288, 304, "left", 1.15);

        const heroGrad = ctx.createLinearGradient(0, 232, 0, 336);
        heroGrad.addColorStop(0, theme.titleStops[0]);
        heroGrad.addColorStop(0.55, theme.titleStops[1]);
        heroGrad.addColorStop(1, theme.titleStops[2]);
        ctx.fillStyle = heroGrad;
        ctx.font = "900 112px Cairo, sans-serif";
        ctx.fillText(formatArabicNumber(dailyData.dayTotal), width / 2, 288);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 34px Cairo, sans-serif";
        ctx.fillText(dailyData.heroLabel || "صلاة على النبي ﷺ", width / 2, 360);
      }

      // 2. Stat Row Variants (with I3 Icons: Hilal Calendar, Crown, Rosette)
      const statDefs = [
        {
          value: formatArabicNumber(dailyData.weekTotal),
          label: dailyData.weekLabel || "الأسبوع",
          draw: (cx, cy, sc) => drawCanvasHilalCalendar(ctx, cx, cy, sc, theme),
        },
        {
          value: formatArabicNumber(dailyData.allTimeTotal),
          label: dailyData.allTimeLabel || "الإجمالي",
          draw: (cx, cy, sc) => drawCanvasCrownIcon(ctx, cx, cy, sc, theme),
        },
        {
          value: formatArabicNumber(dailyData.playerCount),
          label: dailyData.loversLabel || "محب",
          draw: (cx, cy, sc) => drawCanvasRosette(ctx, cx, cy, 17 * sc, theme),
        },
      ];

      if (pos === "p2") {
        const stripY = 196;
        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, 60, stripY, width - 120, 80, 40);
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        const segW = (width - 120) / 3;
        statDefs.forEach((sd, i) => {
          const sx = width - 60 - (i + 1) * segW;
          if (i > 0) {
            ctx.strokeStyle = theme.divider;
            ctx.beginPath();
            ctx.moveTo(sx + segW, stripY + 16);
            ctx.lineTo(sx + segW, stripY + 64);
            ctx.stroke();
          }
          sd.draw(sx + segW - 38, stripY + 40, 0.85);
          ctx.fillStyle = theme.valueColor;
          ctx.font = "900 26px Cairo, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`${sd.value}  ${sd.label}`, sx + segW / 2 - 14, stripY + 41, segW - 76);
        });
      } else {
        const statY = pos === "p1" || pos === "p3" ? 198 : pos === "p4" ? 308 : 408;
        const statH = pos === "p1" || pos === "p3" ? 120 : 148;
        const statW = 304;
        const xs = [width - 60 - statW, (width - statW) / 2, 60];

        statDefs.forEach((sd, i) => {
          const x = xs[i];
          const g = ctx.createLinearGradient(0, statY, 0, statY + statH);
          g.addColorStop(0, theme.cardTop);
          g.addColorStop(1, theme.cardBot);
          ctx.fillStyle = g;
          roundRectPath(ctx, x, statY, statW, statH, 20);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 2;
          ctx.stroke();

          if (pos === "p1" || pos === "p3") {
            sd.draw(x + 48, statY + statH / 2, 1.1);
            ctx.fillStyle = theme.valueColor;
            ctx.font = "900 32px Cairo, sans-serif";
            ctx.textAlign = "right";
            ctx.fillText(sd.value, x + statW - 22, statY + 44, statW - 96);
            ctx.fillStyle = theme.textPrimary;
            ctx.font = "700 21px Cairo, sans-serif";
            ctx.fillText(sd.label, x + statW - 22, statY + 86, statW - 96);
          } else if (pos === "p4") {
            ctx.fillStyle = theme.frameBg;
            roundRectPath(ctx, x + statW - 64, statY - 20, 46, 40, 10);
            ctx.fill();
            ctx.strokeStyle = theme.accentMain;
            ctx.stroke();
            sd.draw(x + statW - 41, statY, 0.78);

            ctx.fillStyle = theme.valueColor;
            ctx.font = "900 36px Cairo, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(sd.value, x + statW / 2, statY + 66, statW - 24);
            ctx.fillStyle = theme.textPrimary;
            ctx.font = "700 23px Cairo, sans-serif";
            ctx.fillText(sd.label, x + statW / 2, statY + 112, statW - 24);
          } else {
            sd.draw(x + statW / 2, statY + 34, 1.05);
            ctx.fillStyle = theme.valueColor;
            ctx.font = "900 36px Cairo, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(sd.value, x + statW / 2, statY + 86, statW - 24);
            ctx.fillStyle = theme.textPrimary;
            ctx.font = "700 23px Cairo, sans-serif";
            ctx.fillText(sd.label, x + statW / 2, statY + 124, statW - 24);
          }
        });
      }

      const byRank = new Map((dailyData.top3 || []).map((e) => [Number(e.rank), e]));

      // Helper to draw a horizontal medal podium card (used in P2 and P3)
      const drawHorizontalMedalCard = (rank, x, y, w, h) => {
        const entry = byRank.get(rank);
        if (!entry) return;
        const pTheme = theme.podium[rank];
        const pg = ctx.createLinearGradient(0, y, 0, y + h);
        pg.addColorStop(0, pTheme.topBg);
        pg.addColorStop(1, pTheme.botBg);
        ctx.fillStyle = pg;
        roundRectPath(ctx, x, y, w, h, 18);
        ctx.fill();
        ctx.strokeStyle = pTheme.border;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        drawCanvasRibbonMedal(ctx, x + w - 42, y + h / 2 - 4, rank, 0.92, true);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = rank === 1 ? "800 30px Cairo, sans-serif" : "800 26px Cairo, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(entry.name || "", x + w - 80, y + h / 2 + 1, w - 230);

        ctx.fillStyle = pTheme.scoreColor;
        ctx.font = rank === 1 ? "900 34px Cairo, sans-serif" : "900 28px Cairo, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(formatArabicNumber(entry.total), x + 24, y + h / 2 + 1);
      };

      // Helper to draw a streak row inside a container
      const drawStreakRowItem = (row, x, y, w, h, withDivider) => {
        if (withDivider) {
          ctx.strokeStyle = theme.divider;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x + 18, y);
          ctx.lineTo(x + w - 18, y);
          ctx.stroke();
        }
        const midY = y + h / 2;
        drawCanvasRosette(ctx, x + w - 32, midY, 11, theme);
        ctx.fillStyle = theme.textPrimary;
        ctx.font = "800 25px Cairo, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(row.name || "", x + w - 54, midY + 1, w - 225);

        const pillW = 132;
        const pillH = 36;
        const pillX = x + 20;
        const pillY = midY - pillH / 2;
        ctx.fillStyle = makePillGrad(ctx, pillY, pillH, theme);
        roundRectPath(ctx, pillX, pillY, pillW, pillH, 18);
        ctx.fill();
        ctx.strokeStyle = theme.pillBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = theme.pillText;
        ctx.font = "900 20px Cairo, sans-serif";
        ctx.textAlign = "center";
        const label = row.daysText || formatStreakDays(row.days);
        ctx.fillText(label, pillX + pillW / 2, midY + 1);
      };

      // 3. Body Variants (Podium + Streaks)
      if (pos === "p3") {
        // 2-Column Bento: Right = Podium Stack, Left = Streaks Card
        const rightColX = 552;
        const leftColX = 60;
        const colW = 468;

        ctx.fillStyle = makePillGrad(ctx, bodyStartY, 50, theme);
        roundRectPath(ctx, rightColX + 64, bodyStartY, colW - 128, 50, 25);
        ctx.fill();
        ctx.fillStyle = theme.pillText;
        ctx.textAlign = "center";
        ctx.font = "900 28px Cairo, sans-serif";
        ctx.fillText(dailyData.podiumTitle || "متصدرو الجولة", rightColX + colW / 2, bodyStartY + 26);

        drawHorizontalMedalCard(1, rightColX, bodyStartY + 70, colW, 102);
        drawHorizontalMedalCard(2, rightColX, bodyStartY + 186, colW, 92);
        drawHorizontalMedalCard(3, rightColX, bodyStartY + 292, colW, 92);

        // Left column: Streaks banner + card
        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, leftColX, bodyStartY, colW, 50, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = theme.bannerText;
        ctx.font = "800 20px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.streaksTitle || DEFAULT_DAILY_DATA.streaksTitle, leftColX + colW / 2, bodyStartY + 26, colW - 36);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "700 19px Cairo, sans-serif";
        ctx.fillText(dailyData.streaksSubtitle || DEFAULT_DAILY_DATA.streaksSubtitle, leftColX + colW / 2, bodyStartY + 74, colW - 20);

        const sCardY = bodyStartY + 98;
        const sCardH = streaksCount * rowH;
        const sg = ctx.createLinearGradient(0, sCardY, 0, sCardY + sCardH);
        sg.addColorStop(0, theme.cardTop);
        sg.addColorStop(1, theme.cardBot);
        ctx.fillStyle = sg;
        roundRectPath(ctx, leftColX, sCardY, colW, sCardH, 20);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();

        streaks.forEach((row, idx) => {
          drawStreakRowItem(row, leftColX, sCardY + idx * rowH, colW, rowH, idx > 0);
        });
      } else if (pos === "p2") {
        // Horizontal Podium (#1 full width, #2 & #3 side-by-side) + 2-column streak chips
        ctx.fillStyle = makePillGrad(ctx, bodyStartY, 50, theme);
        roundRectPath(ctx, 360, bodyStartY, 360, 50, 25);
        ctx.fill();
        ctx.fillStyle = theme.pillText;
        ctx.textAlign = "center";
        ctx.font = "900 28px Cairo, sans-serif";
        ctx.fillText(dailyData.podiumTitle || "متصدرو الجولة", width / 2, bodyStartY + 26);

        drawHorizontalMedalCard(1, 60, bodyStartY + 68, 960, 94);
        drawHorizontalMedalCard(2, 552, bodyStartY + 176, 468, 86);
        drawHorizontalMedalCard(3, 60, bodyStartY + 176, 468, 86);

        const bannerY = bodyStartY + 302;
        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, 148, bannerY - 24, width - 296, 48, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = theme.bannerText;
        ctx.font = "800 24px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.streaksTitle || DEFAULT_DAILY_DATA.streaksTitle, width / 2, bannerY + 1, width - 340);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "700 21px Cairo, sans-serif";
        ctx.fillText(dailyData.streaksSubtitle || DEFAULT_DAILY_DATA.streaksSubtitle, width / 2, bannerY + 42);

        const chipsStartY = bannerY + 68;
        streaks.forEach((row, idx) => {
          const isRight = idx % 2 === 0;
          const rIdx = Math.floor(idx / 2);
          const cx = isRight ? 552 : 60;
          const cy = chipsStartY + rIdx * 70;
          ctx.fillStyle = theme.rowBg;
          roundRectPath(ctx, cx, cy, 468, 58, 16);
          ctx.fill();
          ctx.strokeStyle = theme.cardBorder;
          ctx.lineWidth = 1.8;
          ctx.stroke();
          drawStreakRowItem(row, cx, cy, 468, 58, false);
        });
      } else {
        // Classic, P1, P4: 3-Column Podium with I3 Ribbon Medals + Full Streaks Card
        const podHeaderY = bodyStartY;
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(60, podHeaderY + 25);
        ctx.lineTo(350, podHeaderY + 25);
        ctx.moveTo(width - 60, podHeaderY + 25);
        ctx.lineTo(width - 350, podHeaderY + 25);
        ctx.stroke();

        ctx.fillStyle = makePillGrad(ctx, podHeaderY, 50, theme);
        roundRectPath(ctx, 360, podHeaderY, 360, 50, 25);
        ctx.fill();
        ctx.strokeStyle = theme.pillBorder;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = theme.pillText;
        ctx.textAlign = "center";
        ctx.font = "900 30px Cairo, sans-serif";
        ctx.fillText(dailyData.podiumTitle || "متصدرو الجولة", width / 2, podHeaderY + 26);

        const podiumBottomY = podHeaderY + 236;
        const podiumSpecs = [
          { rank: 3, x: width - 60 - 278, w: 278, h: 130, ...theme.podium[3], badgeColors: ["#f3bd8d", "#c97f46", "#8e4f20"] },
          { rank: 1, x: (width - 344) / 2, w: 344, h: 162, ...theme.podium[1], badgeColors: ["#fff1aa", "#e5b73b", "#b58016"] },
          { rank: 2, x: 60, w: 278, h: 130, ...theme.podium[2], badgeColors: ["#ffffff", "#c8d3d9", "#8d9aa2"] },
        ];

        podiumSpecs.forEach((spec) => {
          const entry = byRank.get(spec.rank);
          if (!entry) return;
          const y = podiumBottomY - spec.h;
          const cx = spec.x + spec.w / 2;

          const pg = ctx.createLinearGradient(0, y, 0, y + spec.h);
          pg.addColorStop(0, spec.topBg);
          pg.addColorStop(1, spec.botBg);
          ctx.fillStyle = pg;
          roundRectPath(ctx, spec.x, y, spec.w, spec.h, 22);
          ctx.fill();
          ctx.strokeStyle = spec.border;
          ctx.lineWidth = 2.5;
          ctx.stroke();

          // I3 Royal Ribbon Medal perched on top of podium card
          drawCanvasRibbonMedal(ctx, cx, y - 10, spec.rank, spec.rank === 1 ? 1.08 : 0.92, true);

          if (spec.rank === 1) {
            drawCanvasLaurel(ctx, cx + 124, y + spec.h / 2 - 4, "right", 0.56);
            drawCanvasLaurel(ctx, cx - 124, y + spec.h / 2 - 4, "left", 0.56);
          }

          ctx.fillStyle = theme.textPrimary;
          ctx.font = spec.rank === 1 ? "800 32px Cairo, sans-serif" : "800 28px Cairo, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(entry.name || "", cx, y + (spec.rank === 1 ? 58 : 48), spec.w - (spec.rank === 1 ? 86 : 30));

          ctx.fillStyle = spec.scoreColor;
          ctx.font = spec.rank === 1 ? "900 38px Cairo, sans-serif" : "900 32px Cairo, sans-serif";
          ctx.fillText(formatArabicNumber(entry.total), cx, y + (spec.rank === 1 ? 108 : 92));

          const bgBadge = ctx.createLinearGradient(0, podiumBottomY - 20, 0, podiumBottomY + 20);
          bgBadge.addColorStop(0, spec.badgeColors[0]);
          bgBadge.addColorStop(0.55, spec.badgeColors[1]);
          bgBadge.addColorStop(1, spec.badgeColors[2]);
          ctx.fillStyle = bgBadge;
          ctx.beginPath();
          ctx.arc(cx, podiumBottomY, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#fff8d6";
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = "#163014";
          ctx.font = "900 22px Cairo, sans-serif";
          ctx.fillText(formatArabicNumber(spec.rank), cx, podiumBottomY + 1);
        });

        const bannerY = podiumBottomY + 46;
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(60, bannerY);
        ctx.lineTo(148, bannerY);
        ctx.moveTo(width - 60, bannerY);
        ctx.lineTo(width - 148, bannerY);
        ctx.stroke();

        ctx.fillStyle = theme.frameBg;
        roundRectPath(ctx, 148, bannerY - 24, width - 296, 48, 14);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();
        drawDiamond(ctx, 170, bannerY, 6, theme.diamondColor);
        drawDiamond(ctx, width - 170, bannerY, 6, theme.diamondColor);

        ctx.fillStyle = theme.bannerText;
        ctx.font = "800 24px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(dailyData.streaksTitle || DEFAULT_DAILY_DATA.streaksTitle, width / 2, bannerY + 1, width - 350);

        ctx.fillStyle = theme.textPrimary;
        ctx.font = "700 22px Cairo, sans-serif";
        ctx.fillText(dailyData.streaksSubtitle || DEFAULT_DAILY_DATA.streaksSubtitle, width / 2, bannerY + 44);

        const streaksCardY = bannerY + 68;
        const streaksCardH = streaksCount * rowH;
        const cardX = 132;
        const cardW = width - 264;
        const sg = ctx.createLinearGradient(0, streaksCardY, 0, streaksCardY + streaksCardH);
        sg.addColorStop(0, theme.cardTop);
        sg.addColorStop(1, theme.cardBot);
        ctx.fillStyle = sg;
        roundRectPath(ctx, cardX, streaksCardY, cardW, streaksCardH, 20);
        ctx.fill();
        ctx.strokeStyle = theme.accentMain;
        ctx.lineWidth = 2;
        ctx.stroke();

        streaks.forEach((row, idx) => {
          drawStreakRowItem(row, cardX, streaksCardY + idx * rowH, cardW, rowH, idx > 0);
        });
      }

      drawBottomMosqueAndPalms(ctx, width, height, theme);
      const dateSuffix = dailyData.date || new Date().toISOString().slice(0, 10);
      downloadCanvasPng(canvas, `salo-daily-${pos}-${activeTheme}-${dateSuffix}.png`);
    } finally {
      els.exportPngBtn.disabled = false;
    }
  }

  function exportPng() {
    if (activeTemplate === "daily") {
      return exportDailyPng();
    }
    return exportWeeklyPng();
  }

  /* ---------------- Status, Import & Clipboard Paste ---------------- */

  function showStatus(message, isError = false) {
    if (!els.statusBanner) return;
    els.statusBanner.textContent = message;
    els.statusBanner.classList.toggle("is-error", isError);
    els.statusBanner.hidden = false;
  }

  function openPastePanel(hintMessage) {
    if (!els.pastePanel) return;
    els.pastePanel.hidden = false;
    if (hintMessage) {
      showStatus(hintMessage);
    }
    els.pasteJsonInput?.focus();
  }

  function closePastePanel() {
    if (!els.pastePanel) return;
    els.pastePanel.hidden = true;
    if (els.pasteJsonInput) {
      els.pasteJsonInput.value = "";
    }
  }

  function applyImportedData(parsed, sourceName = "JSON") {
    if (parsed && typeof parsed.theme === "string" && Object.prototype.hasOwnProperty.call(THEMES, parsed.theme)) {
      setActiveTheme(parsed.theme);
    }
    if (parsed && typeof parsed.position === "string" && VALID_POSITIONS.has(parsed.position)) {
      setActivePosition(parsed.position);
    }

    if (isDailyPayload(parsed)) {
      const normalizedDaily = normalizeDailyData(parsed);
      if (normalizedDaily) {
        dailyData = normalizedDaily;
        renderDaily(dailyData);
        setActiveTemplate("daily");
        closePastePanel();
        showStatus(`تم استيراد ${sourceName} في قالب الإحصائيات اليومية بنجاح.`);
        return true;
      }
    }

    const normalizedWeekly = normalizeWeeklyData(parsed);
    if (normalizedWeekly) {
      weeklyData = normalizedWeekly;
      renderWeekly(weeklyData);
      setActiveTemplate("weekly");
      closePastePanel();
      showStatus(`تم استيراد ${sourceName} (${weeklyData.items.length} عنصر) في قالب الجولة الأسبوعية بنجاح.`);
      return true;
    }

    showStatus(
      "ملف JSON غير صالح: يجب أن يحتوي على بيانات القالب الأسبوعي (top10/items) أو اليومي (dayTotal/top3/streaks).",
      true
    );
    return false;
  }

  function parseAndApplyJsonText(text, sourceName = "JSON") {
    const cleaned = String(text || "").replace(/^\uFEFF/, "").trim();
    if (!cleaned) {
      showStatus("نص JSON فارغ.", true);
      return false;
    }
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      showStatus("تعذر قراءة نص JSON. تأكد من صحة التنسيق.", true);
      console.error("JSON parse error:", err);
      return false;
    }
    return applyImportedData(parsed, sourceName);
  }

  async function handleJsonFile(file) {
    if (!file) return;
    try {
      const text = await file.text();
      parseAndApplyJsonText(text, file.name);
    } catch (err) {
      showStatus("تعذر قراءة ملف JSON. تأكد من صحة التنسيق.", true);
      console.error("JSON import error:", err);
    }
  }

  async function handlePasteFromClipboard() {
    if (navigator.clipboard && typeof navigator.clipboard.readText === "function") {
      try {
        const text = await navigator.clipboard.readText();
        if (text && text.trim()) {
          if (parseAndApplyJsonText(text, "الحافظة")) return;
          if (els.pasteJsonInput) {
            els.pasteJsonInput.value = text;
          }
          openPastePanel();
          return;
        }
        openPastePanel("الحافظة فارغة. الصق نص JSON في المربع أدناه.");
        return;
      } catch (err) {
        console.warn("Clipboard read fallback:", err);
      }
    }
    openPastePanel("تعذر القراءة المباشرة من الحافظة. الصق نص JSON في المربع أدناه ثم اضغط تطبيق.");
  }

  /* ---------------- Initialization ---------------- */

  async function loadJsonSafe(path) {
    const res = await fetch(path, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function init() {
    const [weeklyResult, dailyResult] = await Promise.allSettled([
      loadJsonSafe("./data.json"),
      loadJsonSafe("./daily-data.json"),
    ]);

    if (weeklyResult.status === "fulfilled") {
      weeklyData = normalizeWeeklyData(weeklyResult.value);
      if (weeklyData) {
        renderWeekly(weeklyData);
      } else {
        els.emptyState.hidden = false;
        els.emptyState.textContent = "تنسيق data.json غير صالح";
      }
    } else {
      els.emptyState.hidden = false;
      els.emptyState.textContent = "تعذر تحميل البيانات من data.json";
      console.error("Failed to load data.json:", weeklyResult.reason);
    }

    if (dailyResult.status === "fulfilled") {
      dailyData = normalizeDailyData(dailyResult.value) || DEFAULT_DAILY_DATA;
    } else {
      dailyData = DEFAULT_DAILY_DATA;
    }
    renderDaily(dailyData);

    const params = new URLSearchParams(window.location.search);
    const initialTemplate = params.get("template") === "daily" ? "daily" : "weekly";
    setActiveTemplate(initialTemplate);

    let savedPos = "classic";
    let savedTheme = "emerald";
    try {
      savedPos = localStorage.getItem("salo-position") || "classic";
      savedTheme = localStorage.getItem("salo-theme") || "emerald";
    } catch (_) {
      // Ignore storage errors
    }
    const queryPos = params.get("position");
    const queryTheme = params.get("theme");
    setActivePosition(queryPos || savedPos, Boolean(queryPos));
    setActiveTheme(queryTheme || savedTheme, Boolean(queryTheme));

    els.tabWeekly?.addEventListener("click", () => setActiveTemplate("weekly"));
    els.tabDaily?.addEventListener("click", () => setActiveTemplate("daily"));
    els.positionSwitcher?.addEventListener("click", (e) => {
      const chip = e.target.closest(".pos-chip");
      if (chip?.dataset.position) {
        setActivePosition(chip.dataset.position);
      }
    });
    els.themeSwitcher?.addEventListener("click", (e) => {
      const chip = e.target.closest(".theme-chip");
      if (chip?.dataset.theme) {
        setActiveTheme(chip.dataset.theme);
      }
    });

    els.importJsonBtn.addEventListener("click", () => els.importJsonInput.click());
    els.importJsonInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      handleJsonFile(file);
      e.target.value = "";
    });

    els.pasteJsonBtn.addEventListener("click", handlePasteFromClipboard);
    els.applyPasteBtn.addEventListener("click", () =>
      parseAndApplyJsonText(els.pasteJsonInput.value, "الحافظة")
    );
    els.cancelPasteBtn.addEventListener("click", closePastePanel);
    els.pasteJsonInput.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        parseAndApplyJsonText(els.pasteJsonInput.value, "الحافظة");
      }
    });

    document.addEventListener("paste", (e) => {
      if (document.activeElement === els.pasteJsonInput) return;
      const text = e.clipboardData?.getData("text");
      if (!text) return;
      const trimmed = text.trim();
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        e.preventDefault();
        parseAndApplyJsonText(trimmed, "الحافظة");
      }
    });

    document.body.addEventListener("dragover", (e) => {
      e.preventDefault();
      document.body.classList.add("is-dragover");
    });
    document.body.addEventListener("dragleave", () => {
      document.body.classList.remove("is-dragover");
    });
    document.body.addEventListener("drop", (e) => {
      e.preventDefault();
      document.body.classList.remove("is-dragover");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleJsonFile(file);
    });

    els.exportPngBtn.addEventListener("click", exportPng);
  }

  init();
})();
