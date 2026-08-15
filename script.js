(function () {
  const cfg = window.SITE_CONFIG || {};

  /* ---------- helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const suitIcons = ["♠", "♦", "♣", "♥"];

  function renderBrand(el, imgHeight) {
    if (!el) return;
    if (cfg.logoImage) {
      const img = document.createElement("img");
      img.src = cfg.logoImage;
      img.alt = cfg.appName || "App logo";
      if (imgHeight) img.style.height = imgHeight;
      el.appendChild(img);
    } else {
      el.textContent = cfg.appName || "APP";
    }
  }

  /* ---------- topbar ---------- */
  renderBrand($("topbarBrand"));
  const topbarRegister = $("topbarRegister");
  if (topbarRegister) {
    topbarRegister.href = cfg.registerUrl || "#";
    topbarRegister.textContent = cfg.registerLabel || "Register";
  }

  /* ---------- hero text ---------- */
  if ($("eyebrow")) $("eyebrow").textContent = cfg.eyebrow || "";
  if ($("heroLogo")) $("heroLogo").textContent = cfg.appName || "APP";
  if ($("tagline")) $("tagline").textContent = cfg.tagline || "";
  if ($("subTagline")) $("subTagline").textContent = cfg.subTagline || "";
  if ($("bonusChip")) $("bonusChip").textContent = cfg.bonusText || "";

  /* ---------- bottom sticky bar ---------- */
  const bottomDl = $("bottomDownload");
  if (bottomDl) bottomDl.href = cfg.downloadUrl || "#";
  if ($("bottomDownloadLabel")) $("bottomDownloadLabel").textContent = cfg.downloadLabel || "Download App";
  if ($("bottomBonus")) $("bottomBonus").textContent = cfg.bottomBarBonusText || cfg.bonusText || "";

  /* ---------- hero 3D card stack ---------- */
  const stackEl = $("cardStack");
  if (stackEl) {
    const images = Array.isArray(cfg.heroSlides) ? cfg.heroSlides.filter(Boolean) : [];
    const cardEls = [];

    if (images.length > 0) {
      images.forEach((src, i) => {
        const card = document.createElement("div");
        card.className = "stack-card";
        const img = document.createElement("img");
        img.src = src;
        img.alt = (cfg.appName || "App") + " screenshot " + (i + 1);
        card.appendChild(img);
        stackEl.appendChild(card);
        cardEls.push(card);
      });
    } else {
      // fallback: CSS suit placeholder cards
      const angles = [0, 1, 2, 3, 4];
      angles.forEach((i) => {
        const card = document.createElement("div");
        card.className = "stack-card";
        const ph = document.createElement("div");
        const isRed = i % 2 === 0;
        ph.className = "stack-placeholder " + (isRed ? "red" : "black");
        ph.textContent = suitIcons[i % suitIcons.length];
        card.appendChild(ph);
        stackEl.appendChild(card);
        cardEls.push(card);
      });
    }

    if (cardEls.length > 0) {
      // order[0] = index of the card currently on top (front)
      let order = cardEls.map((_, i) => i);

      function applyOrder() {
        order.forEach((cardIndex, pos) => {
          const el = cardEls[cardIndex];
          el.classList.remove("pos-0", "pos-1", "pos-2", "pos-hidden");
          if (pos === 0) el.classList.add("pos-0");
          else if (pos === 1) el.classList.add("pos-1");
          else if (pos === 2) el.classList.add("pos-2");
          else el.classList.add("pos-hidden");
        });
      }
      applyOrder();

      function advance() {
        order.push(order.shift());
        applyOrder();
      }

      let timer = null;
      function startAuto() {
        if (cardEls.length > 1) {
          timer = setInterval(advance, cfg.heroSlideInterval || 3000);
        }
      }
      function restartAuto() {
        if (timer) clearInterval(timer);
        startAuto();
      }
      startAuto();

      // tap the stack to manually advance
      stackEl.style.cursor = cardEls.length > 1 ? "pointer" : "default";
      stackEl.addEventListener("click", () => {
        if (cardEls.length > 1) {
          advance();
          restartAuto();
        }
      });
    }
  }

  /* ---------- winner ticker ---------- */
  const tickerWrap = $("winnerTickerWrap");
  const tickerEl = $("winnerTicker");
  const tickerCfg = cfg.winnerTicker || {};
  if (tickerWrap && tickerEl && tickerCfg.enabled !== false) {
    const names = Array.isArray(tickerCfg.names) && tickerCfg.names.length ? tickerCfg.names : ["Player"];
    const min = Number.isFinite(tickerCfg.minPoints) ? tickerCfg.minPoints : 50;
    const max = Number.isFinite(tickerCfg.maxPoints) ? tickerCfg.maxPoints : 5000;
    const count = tickerCfg.count || 16;

    function randPoints() {
      const val = Math.floor(Math.random() * (max - min + 1)) + min;
      return val.toLocaleString("en-US");
    }
    function maskName(name) {
      // প্রথম অক্ষর দেখায়, বাকিটা *** দিয়ে ঢাকা — বাস্তবসম্মত অ্যানোনিমাইজড লুকের জন্য
      if (name.length <= 2) return name;
      return name[0] + "***" + name[name.length - 1];
    }

    const entries = [];
    for (let i = 0; i < count; i++) {
      const name = names[Math.floor(Math.random() * names.length)];
      entries.push({ name: maskName(name), points: randPoints() });
    }

    // seamless loop: লিস্টটা ডাবল করে বসানো হচ্ছে
    const doubled = entries.concat(entries);
    doubled.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "winner-item";
      item.innerHTML = `
        <span class="winner-icon" aria-hidden="true">🏆</span>
        <span class="winner-name">${entry.name}</span>
        <span class="winner-text">জিতলেন</span>
        <span class="winner-points">${entry.points} পয়েন্ট</span>
      `;
      tickerEl.appendChild(item);
    });

    tickerEl.style.animationDuration = (tickerCfg.speed || 35) + "s";
  } else if (tickerWrap) {
    tickerWrap.style.display = "none";
  }

  /* ---------- games: infinite marquee ---------- */
  const gamesEyebrowEl = $("gamesEyebrow");
  if (gamesEyebrowEl) gamesEyebrowEl.textContent = cfg.gamesEyebrow || "";
  const gamesTitleEl = $("gamesTitle");
  if (gamesTitleEl) gamesTitleEl.textContent = cfg.gamesTitle || "";

  function renderMarqueeRow(el, images) {
    if (!el || images.length === 0) return;
    // duplicate the list so the translateX(-50%) loop is seamless
    const doubled = images.concat(images);
    doubled.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "77CK game " + ((i % images.length) + 1);
      img.loading = "lazy";
      el.appendChild(img);
    });
  }

  const allGames = Array.isArray(cfg.games) ? cfg.games.filter(Boolean) : [];
  if (allGames.length > 0) {
    const mid = Math.ceil(allGames.length / 2);
    const row1Images = allGames.slice(0, mid);
    const row2Images = allGames.slice(mid).length > 0 ? allGames.slice(mid) : allGames.slice().reverse();
    renderMarqueeRow($("marqueeRow1"), row1Images);
    renderMarqueeRow($("marqueeRow2"), row2Images);
  }

  /* ---------- stats ---------- */
  if ($("whyEyebrow")) $("whyEyebrow").textContent = cfg.whyEyebrow || "";
  if ($("whyTitle")) $("whyTitle").textContent = cfg.whyTitle || "";

  const statsGrid = $("statsGrid");
  if (statsGrid && Array.isArray(cfg.stats)) {
    cfg.stats.forEach((s, i) => {
      const el = document.createElement("div");
      el.className = "stat reveal";
      el.style.transitionDelay = (i % 4) * 0.08 + "s";
      el.innerHTML = `
        <span class="stat-suit" aria-hidden="true">${s.suit || "♠"}</span>
        <div class="stat-icon" aria-hidden="true">${s.icon || ""}</div>
        <div class="num" data-target="${s.number}" data-suffix="${s.suffix || ""}">0${s.suffix || ""}</div>
        <div class="label">${s.label || ""}</div>
      `;
      statsGrid.appendChild(el);
    });
  }

  /* ---------- footer ---------- */
  renderBrand($("footerBrand"));
  if ($("footerNote")) $("footerNote").textContent = cfg.footerNote || "";

  const socialMap = {
    whatsapp: "WA", telegram: "TG", facebook: "FB", youtube: "YT", instagram: "IG",
  };
  const socialWrap = $("footerSocial");
  if (socialWrap && cfg.social) {
    Object.keys(socialMap).forEach((key) => {
      const url = cfg.social[key];
      if (url) {
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = socialMap[key];
        socialWrap.appendChild(a);
      }
    });
  }

  /* ---------- scroll reveal (+ glow-pulse for stat cards) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.classList.contains("stat")) {
            entry.target.classList.add("glow-pulse");
          }
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));

  /* ---------- count-up numbers ---------- */
  const numEls = document.querySelectorAll(".stat .num");
  const countIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1200;
        const start = performance.now();
        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countIo.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  numEls.forEach((el) => countIo.observe(el));
})();
