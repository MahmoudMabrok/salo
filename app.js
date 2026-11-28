(() => {
  "use strict";

  let appData = null;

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

  function countryCodeToEmoji(code) {
    if (!code || typeof code !== "string" || code.length !== 2) return "";
    return code
      .toUpperCase()
      .replace(/./g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));
  }

  function normalizeData(raw) {
    if (!raw || typeof raw !== "object") return null;

    // Support user's round/top10 JSON format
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

    // Support store/items schema
    if (Array.isArray(raw.items)) {
      return {
        store: { ...DEFAULT_STORE, ...(raw.store || {}) },
        dailyOffers: Array.isArray(raw.dailyOffers) ? raw.dailyOffers : [],
        items: raw.items,
      };
    }

    return null;
  }

  const els = {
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHeader(store) {
    if (!store) return;
    const name = store.name || "صلّوا عليه";
    const tagline = store.tagline || "الجولة الأسبوعية";
    if (els.storeLogo) {
      els.storeLogo.src = store.logo || "assets/app-icon.png";
      els.storeLogo.alt = name;
    }
    document.title = `${name} — ${tagline}`;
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
        const rank = item.rank ?? idx + 1;
        const unavailableBadge = !available
          ? `<span class="unavailable-pill">${escapeHtml(item.unavailableText || "غير متوفر حالياً")}</span>`
          : "";

        return `
          <article class="leader-card ${available ? "" : "is-unavailable"}">
            <div class="leader-right">
              <span class="rank-badge">${escapeHtml(rank)}</span>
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

  /* ---------------- Canvas 2D PNG Exporter ---------------- */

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
    const assetPaths = items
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
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1;
    roundRectPath(ctx, x, y, w, h, 3);
    ctx.stroke();
  }

  function drawLantern(ctx, cx, topY) {
    ctx.save();
    ctx.strokeStyle = "#f5ce5b";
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
    ctx.strokeStyle = "#f5ce5b";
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

  async function exportPng() {
    if (!appData) return;
    els.exportPngBtn.disabled = true;

    try {
      await document.fonts.ready;
      const items = appData.items || [];
      const store = appData.store || {};
      const logoSrc = store.logo || "assets/app-icon.png";
      const imageMap = await preloadImages(items, logoSrc);

      const width = 1080;
      const singleCol = items.length <= 5;
      const rowsPerCol = singleCol ? Math.max(1, items.length) : Math.ceil(items.length / 2);
      const rowHeight = 72;
      const rowGap = 14;
      const gridHeight = rowsPerCol * rowHeight + Math.max(0, rowsPerCol - 1) * rowGap;
      const height = 760 + gridHeight + 250;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      // Background gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#042813");
      bgGrad.addColorStop(0.5, "#0a4c25");
      bgGrad.addColorStop(1, "#032211");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle golden glow at top and bottom
      const topGlow = ctx.createRadialGradient(width / 2, 160, 20, width / 2, 160, 380);
      topGlow.addColorStop(0, "rgba(245, 206, 91, 0.22)");
      topGlow.addColorStop(1, "transparent");
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, 540);

      // Hanging lanterns
      drawLantern(ctx, 110, 42);
      drawLantern(ctx, width - 110, 42);

      // App Emblem (Play Store icon or fallback)
      const embW = 148;
      const embH = 148;
      const embX = (width - embW) / 2;
      const embY = 44;
      const logoImg = imageMap.get(logoSrc);
      if (logoImg) {
        ctx.save();
        roundRectPath(ctx, embX, embY, embW, embH, 32);
        ctx.clip();
        ctx.drawImage(logoImg, embX, embY, embW, embH);
        ctx.restore();
        ctx.strokeStyle = "#f5ce5b";
        ctx.lineWidth = 3;
        roundRectPath(ctx, embX, embY, embW, embH, 32);
        ctx.stroke();
      } else {
        const embGrad = ctx.createLinearGradient(embX, embY, embX + embW, embY + embH);
        embGrad.addColorStop(0, "#14723d");
        embGrad.addColorStop(1, "#06381c");
        ctx.fillStyle = embGrad;
        roundRectPath(ctx, embX, embY, embW, embH, 32);
        ctx.fill();
        ctx.strokeStyle = "#f5ce5b";
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // Main Title
      const titleGrad = ctx.createLinearGradient(0, 220, 0, 290);
      titleGrad.addColorStop(0, "#fff5be");
      titleGrad.addColorStop(0.55, "#f5ce5b");
      titleGrad.addColorStop(1, "#c58d1c");
      ctx.fillStyle = titleGrad;
      ctx.font = "900 72px Cairo, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(store.tagline || "الجولة الأسبوعية", width / 2, 255);

      // Date Pill
      const pillGrad = ctx.createLinearGradient(0, 315, 0, 372);
      pillGrad.addColorStop(0, "#fff0a8");
      pillGrad.addColorStop(0.5, "#ecc24c");
      pillGrad.addColorStop(1, "#c9921f");

      ctx.strokeStyle = "#f5ce5b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(90, 344);
      ctx.lineTo(310, 344);
      ctx.moveTo(width - 90, 344);
      ctx.lineTo(width - 310, 344);
      ctx.stroke();

      ctx.fillStyle = pillGrad;
      roundRectPath(ctx, 320, 314, 440, 60, 30);
      ctx.fill();
      ctx.strokeStyle = "#fff4bd";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#163014";
      ctx.font = "800 30px Cairo, sans-serif";
      ctx.fillText(store.roundTitle || "", width / 2, 345);

      // Summary Stat Cards
      const cardY = 408;
      const cardH = 148;
      // Right card (Prayers)
      ctx.fillStyle = "rgba(8, 56, 28, 0.92)";
      roundRectPath(ctx, 430, cardY, 590, cardH, 24);
      ctx.fill();
      ctx.strokeStyle = "rgba(245, 206, 91, 0.72)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#fff0a8";
      ctx.font = "900 62px Cairo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(formatNumber(store.totalPrayers), 980, cardY + 58);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 30px Cairo, sans-serif";
      ctx.fillText(store.currency || "صلاة على النبي ﷺ", 980, cardY + 112);

      // Tasbih circle icon in right card
      ctx.strokeStyle = "#f5ce5b";
      ctx.lineWidth = 4;
      for (let a = 0; a < 10; a++) {
        const ang = (a / 10) * Math.PI * 2;
        ctx.fillStyle = "#f5ce5b";
        ctx.beginPath();
        ctx.arc(510 + Math.cos(ang) * 34, cardY + 68 + Math.sin(ang) * 34, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Left card (Lovers)
      ctx.fillStyle = "rgba(8, 56, 28, 0.92)";
      roundRectPath(ctx, 60, cardY, 344, cardH, 24);
      ctx.fill();
      ctx.strokeStyle = "rgba(245, 206, 91, 0.72)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#fff0a8";
      ctx.font = "900 62px Cairo, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(formatNumber(store.totalLovers), 368, cardY + 58);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 30px Cairo, sans-serif";
      ctx.fillText(store.loversLabel || "محب", 368, cardY + 112);

      // People icon in left card
      ctx.fillStyle = "#f5ce5b";
      ctx.beginPath();
      ctx.arc(138, cardY + 56, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(138, cardY + 98, 26, Math.PI, 0);
      ctx.fill();

      // Section Header ("العشرة الأوائل")
      const secY = 594;
      ctx.strokeStyle = "#f5ce5b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(60, secY + 30);
      ctx.lineTo(340, secY + 30);
      ctx.moveTo(width - 60, secY + 30);
      ctx.lineTo(width - 340, secY + 30);
      ctx.stroke();

      ctx.fillStyle = pillGrad;
      roundRectPath(ctx, 350, secY, 380, 60, 30);
      ctx.fill();
      ctx.strokeStyle = "#fff4bd";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#163014";
      ctx.textAlign = "center";
      ctx.font = "900 34px Cairo, sans-serif";
      ctx.fillText(store.sectionTitle || "العشرة الأوائل", width / 2, secY + 32);

      // Leaderboard (single centered column if <= 5 items, otherwise 2 columns)
      const startY = 684;
      const colW = singleCol ? 720 : 468;
      const rightColX = singleCol ? (width - colW) / 2 : width - 60 - colW;
      const leftColX = 60;

      items.forEach((item, idx) => {
        const available = normalizeAvailability(item.availability);
        const isFirstCol = idx < rowsPerCol;
        const rowIndex = isFirstCol ? idx : idx - rowsPerCol;
        const x = isFirstCol ? rightColX : leftColX;
        const y = startY + rowIndex * (rowHeight + rowGap);

        ctx.save();
        if (!available) ctx.globalAlpha = 0.55;

        ctx.fillStyle = "rgba(6, 52, 26, 0.9)";
        roundRectPath(ctx, x, y, colW, rowHeight, 16);
        ctx.fill();
        ctx.strokeStyle = "rgba(245, 206, 91, 0.65)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Rank Circle
        const rankX = x + colW - 34;
        const rankY = y + rowHeight / 2;
        ctx.fillStyle = "#f5ce5b";
        ctx.beginPath();
        ctx.arc(rankX, rankY, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#163014";
        ctx.font = "900 22px Cairo, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(item.rank ?? idx + 1), rankX, rankY + 1);

        // Flag / Asset Icon
        const flagX = rankX - 66;
        const flagY = rankY - 12;
        const preloaded = imageMap.get(item.icon);
        if (preloaded) {
          ctx.drawImage(preloaded, flagX, flagY - 4, 34, 34);
        } else {
          drawCanvasFlag(ctx, item.country, flagX, flagY, 36, 24);
        }

        // Name
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 24px Cairo, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText(item.title || "", flagX - 12, rankY + 1, 205);

        // Score
        ctx.fillStyle = "#fff0a8";
        ctx.font = "800 26px Cairo, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(formatNumber(item.price), x + 18, rankY + 1);

        ctx.restore();
      });

      // Footer Banner
      const footerY = startY + gridHeight + 34;
      ctx.fillStyle = pillGrad;
      roundRectPath(ctx, 110, footerY, width - 220, 114, 28);
      ctx.fill();
      ctx.strokeStyle = "#fff5c4";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#163014";
      ctx.textAlign = "center";
      ctx.font = "900 34px Cairo, sans-serif";
      ctx.fillText(store.footerTitle || "", width / 2, footerY + 40);

      ctx.font = "700 24px Cairo, sans-serif";
      ctx.fillText(store.footerSubtitle || "", width / 2, footerY + 84);

      // Bottom Mosque Silhouette
      ctx.fillStyle = "#031a0d";
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - 45);
      ctx.lineTo(180, height - 45);
      ctx.quadraticCurveTo(260, height - 95, 340, height - 45);
      ctx.lineTo(440, height - 45);
      ctx.quadraticCurveTo(540, height - 125, 640, height - 45);
      ctx.lineTo(740, height - 45);
      ctx.quadraticCurveTo(820, height - 95, 900, height - 45);
      ctx.lineTo(width, height - 45);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `prices-${new Date().toISOString().slice(0, 10)}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, "image/png");
    } finally {
      els.exportPngBtn.disabled = false;
    }
  }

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
    const normalized = normalizeData(parsed);
    if (!normalized) {
      showStatus("ملف JSON غير صالح: يجب أن يحتوي على top10 أو items.", true);
      return false;
    }
    appData = normalized;
    renderHeader(appData.store);
    renderItems(appData.items);
    closePastePanel();
    showStatus(`تم استيراد ${sourceName} (${appData.items.length} عنصر) ومعاينته بنجاح.`);
    return true;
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

  async function init() {
    try {
      const res = await fetch("./data.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const parsed = await res.json();
      appData = normalizeData(parsed);
      if (!appData) throw new Error("Invalid data.json format");
      renderHeader(appData.store);
      renderItems(appData.items || []);
    } catch (err) {
      els.emptyState.hidden = false;
      els.emptyState.textContent = "تعذر تحميل البيانات من data.json";
      console.error("Failed to load data.json:", err);
    }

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
