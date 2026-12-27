/* ==========================================================================
   JUNGLE PALACE · KARANA ESTATE — INTERACTIVE CONTROLLER
   Handles Hero Switcher, Aerial Estate Explorer, Suites Filter & Lightbox,
   6-Day Blueprint + Rain Protocol, Trishula Viewer, Scale Ladder,
   Live Buyout Estimator, and Inquiry Brief Generator.
   ========================================================================== */

(function () {
  const DATA = window.KARANA_DATA;
  if (!DATA) return;

  const state = {
    heroIdx: 0,
    activeHotspotIdx: 0,
    mapMode: "aerial", // "aerial" | "zones"
    spaceFilter: "all",
    activeDayIdx: 0,
    rainMode: false,
    trishulaIdx: 0,
    ladderIdx: 0,
    guests: 13,
    nights: 6,
    selectedModules: new Set(DATA.estimatorModules.filter(m => m.defaultOn).map(m => m.id)),
    inquiryTrack: "buyout",
    lightboxSpaceId: null,
    lightboxImgIdx: 0
  };

  /* Helper: format USD */
  function fmtUSD(n) {
    return "$" + Math.round(n).toLocaleString("en-US");
  }

  /* ========================================================================
     1. NAVIGATION & SCROLL REVEAL
     ======================================================================== */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileClose = document.getElementById("mobile-drawer-close");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const navLinks = document.querySelectorAll(".nav-links a");

    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        mobileDrawer.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    }
    const closeDrawer = () => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.remove("open");
      document.body.style.overflow = "";
    };
    if (mobileClose) mobileClose.addEventListener("click", closeDrawer);
    document.querySelectorAll(".mobile-drawer a").forEach(a => a.addEventListener("click", closeDrawer));

    // Active nav highlighting
    const sections = Array.from(navLinks)
      .map(a => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach(s => obs.observe(s));
    }

    // Smooth scroll reveals
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            revObs.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      revealEls.forEach(el => revObs.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add("in-view"));
    }
  }

  /* ========================================================================
     2. HERO VANTAGE SWITCHER
     ======================================================================== */
  function initHero() {
    const mediaContainer = document.getElementById("hero-slides");
    const vantageList = document.getElementById("hero-vantage-list");
    if (!mediaContainer || !vantageList) return;

    mediaContainer.innerHTML = DATA.heroVantages.map((v, i) => `
      <div class="hero-slide ${i === 0 ? "active" : ""}" data-hero-idx="${i}">
        <img src="${v.src}" alt="${v.alt}" ${i === 0 ? 'fetchpriority="high"' : ''}>
      </div>
    `).join("");

    vantageList.innerHTML = DATA.heroVantages.map((v, i) => `
      <button type="button" class="vantage-btn ${i === 0 ? "active" : ""}" id="vantage-btn-${v.id}" data-idx="${i}">
        <span>${v.code}</span>
        ${v.label}
      </button>
    `).join("");

    function setHero(idx) {
      state.heroIdx = idx;
      mediaContainer.querySelectorAll(".hero-slide").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
      vantageList.querySelectorAll(".vantage-btn").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
    }

    vantageList.addEventListener("click", (e) => {
      const btn = e.target.closest(".vantage-btn");
      if (!btn) return;
      setHero(Number(btn.dataset.idx));
    });
  }

  /* ========================================================================
     3. INTERACTIVE AERIAL ESTATE EXPLORER (9-STOP TOUR)
     ======================================================================== */
  function initEstateExplorer() {
    const hotspotsLayer = document.getElementById("map-hotspots");
    const chipStrip = document.getElementById("hotspot-strip");
    const prevBtn = document.getElementById("tour-prev-btn");
    const nextBtn = document.getElementById("tour-next-btn");
    const modeAerialBtn = document.getElementById("map-mode-aerial");
    const modeZonesBtn = document.getElementById("map-mode-zones");
    const layerAerial = document.getElementById("map-layer-aerial");
    const layerZones = document.getElementById("map-layer-zones");

    if (!hotspotsLayer) return;

    // Render clickable pins over real top-down drone image
    hotspotsLayer.innerHTML = DATA.hotspots.map((h, i) => `
      <button
        type="button"
        class="hotspot-pin ${i === 0 ? "active" : ""}"
        id="hotspot-pin-${h.id}"
        data-idx="${i}"
        style="left: ${h.x}%; top: ${h.y}%;"
        aria-label="Inspect ${h.name}"
      >
        <span class="hotspot-index">${h.index}</span>
        <span class="hotspot-label">${h.shortLabel}</span>
      </button>
    `).join("");

    // Render quick-jump strip below
    chipStrip.innerHTML = DATA.hotspots.map((h, i) => `
      <button type="button" class="hotspot-chip ${i === 0 ? "active" : ""}" id="hotspot-chip-${h.id}" data-idx="${i}">
        ${h.index} · ${h.shortLabel}
      </button>
    `).join("");

    function renderInspector(idx) {
      state.activeHotspotIdx = idx;
      const h = DATA.hotspots[idx];

      // Sync active pins & chips
      hotspotsLayer.querySelectorAll(".hotspot-pin").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
      chipStrip.querySelectorAll(".hotspot-chip").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });

      document.getElementById("tour-counter").textContent = `${h.index} / 0${DATA.hotspots.length}`;
      document.getElementById("inspector-zone").textContent = h.zone;
      document.getElementById("inspector-title").textContent = h.name;
      document.getElementById("inspector-desc").textContent = h.desc;

      const mainImg = document.getElementById("inspector-main-img");
      mainImg.src = h.images[0].src;
      mainImg.alt = h.images[0].caption;

      const thumbsWrap = document.getElementById("inspector-thumbs");
      if (h.images.length > 1) {
        thumbsWrap.style.display = "flex";
        thumbsWrap.innerHTML = h.images.map((im, ti) => `
          <button type="button" class="inspector-thumb ${ti === 0 ? "active" : ""}" data-src="${im.src}" data-alt="${im.caption}" aria-label="View photo ${ti + 1}">
            <img src="${im.src}" alt="${im.caption}">
          </button>
        `).join("");
      } else {
        thumbsWrap.style.display = "none";
        thumbsWrap.innerHTML = "";
      }

      document.getElementById("inspector-specs").innerHTML = h.specs.map(s => `
        <div>
          <div class="spec-item-label">${s.label}</div>
          <div class="spec-item-value">${s.value}</div>
        </div>
      `).join("");

      document.getElementById("inspector-highlights").innerHTML = h.highlights.map(item => `<li>${item}</li>`).join("");
    }

    // Thumbnail switcher inside inspector
    document.getElementById("inspector-thumbs").addEventListener("click", (e) => {
      const btn = e.target.closest(".inspector-thumb");
      if (!btn) return;
      const mainImg = document.getElementById("inspector-main-img");
      mainImg.src = btn.dataset.src;
      mainImg.alt = btn.dataset.alt;
      document.querySelectorAll("#inspector-thumbs .inspector-thumb").forEach(b => b.classList.toggle("active", b === btn));
    });

    // Click main inspector image to inspect full-screen in Lightbox
    const inspectorMainImg = document.getElementById("inspector-main-img");
    if (inspectorMainImg) {
      inspectorMainImg.style.cursor = "zoom-in";
      inspectorMainImg.title = "Click to view full screen";
      inspectorMainImg.addEventListener("click", () => {
        const h = DATA.hotspots[state.activeHotspotIdx];
        const lb = document.getElementById("space-lightbox");
        if (!lb || !h) return;
        document.getElementById("lightbox-img").src = inspectorMainImg.src;
        document.getElementById("lightbox-img").alt = inspectorMainImg.alt;
        document.getElementById("lightbox-tag").textContent = h.zone;
        document.getElementById("lightbox-title").textContent = h.name;
        document.getElementById("lightbox-desc").textContent = h.desc;
        document.getElementById("lightbox-capacity").textContent = h.specs.map(s => `${s.label}: ${s.value}`).join(" · ");
        document.getElementById("lightbox-finish").textContent = h.highlights.join(" • ");
        document.getElementById("lightbox-counter").textContent = `Estate Stop ${h.index} / 0${DATA.hotspots.length}`;
        state.lightboxSpaceId = "__hotspot__";
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    }

    hotspotsLayer.addEventListener("click", (e) => {
      const pin = e.target.closest(".hotspot-pin");
      if (!pin) return;
      renderInspector(Number(pin.dataset.idx));
    });

    chipStrip.addEventListener("click", (e) => {
      const chip = e.target.closest(".hotspot-chip");
      if (!chip) return;
      renderInspector(Number(chip.dataset.idx));
    });

    prevBtn.addEventListener("click", () => {
      const next = (state.activeHotspotIdx - 1 + DATA.hotspots.length) % DATA.hotspots.length;
      renderInspector(next);
    });

    nextBtn.addEventListener("click", () => {
      const next = (state.activeHotspotIdx + 1) % DATA.hotspots.length;
      renderInspector(next);
    });

    // Map layer mode toggle (Aerial Photo vs Architectural Zone Plan)
    function setMapMode(mode) {
      state.mapMode = mode;
      modeAerialBtn.classList.toggle("active", mode === "aerial");
      modeZonesBtn.classList.toggle("active", mode === "zones");
      layerAerial.classList.toggle("hidden", mode !== "aerial");
      layerZones.classList.toggle("hidden", mode !== "zones");
    }

    modeAerialBtn.addEventListener("click", () => setMapMode("aerial"));
    modeZonesBtn.addEventListener("click", () => setMapMode("zones"));

    renderInspector(0);
  }

  /* ========================================================================
     4. SUITES & SANCTUARY SPACES + LIGHTBOX
     ======================================================================== */
  function initSpaces() {
    const grid = document.getElementById("spaces-grid");
    const tabs = document.getElementById("spaces-filter-tabs");
    if (!grid || !tabs) return;

    function renderGrid() {
      const items = state.spaceFilter === "all"
        ? DATA.spaces
        : DATA.spaces.filter(s => s.category === state.spaceFilter);

      grid.innerHTML = items.map(s => `
        <article class="space-card" id="space-card-${s.id}" data-space-id="${s.id}" tabindex="0" role="button" aria-label="Open details for ${s.name}">
          <div class="space-card-media">
            <img src="${s.images[0]}" alt="${s.name} at Jungle Palace Bali">
            <span class="space-card-tag">${s.tag}</span>
          </div>
          <div class="space-card-body">
            <div class="space-card-top">
              <h3 class="space-card-title">${s.name}</h3>
              <span class="space-card-meta">${s.meta}</span>
            </div>
            <p class="space-card-desc">${s.desc}</p>
            <div class="space-card-footer">
              <span>${s.capacity.split("·")[0].trim()}</span>
              <span class="space-inspect-cta">Inspect →</span>
            </div>
          </div>
        </article>
      `).join("");
    }

    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      state.spaceFilter = btn.dataset.filter;
      tabs.querySelectorAll(".filter-tab").forEach(b => b.classList.toggle("active", b === btn));
      renderGrid();
    });

    // Lightbox wiring
    const lightbox = document.getElementById("space-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTag = document.getElementById("lightbox-tag");
    const lbTitle = document.getElementById("lightbox-title");
    const lbDesc = document.getElementById("lightbox-desc");
    const lbCapacity = document.getElementById("lightbox-capacity");
    const lbFinish = document.getElementById("lightbox-finish");
    const lbCounter = document.getElementById("lightbox-counter");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbClose = document.getElementById("lightbox-close");

    function openLightbox(spaceId) {
      const space = DATA.spaces.find(s => s.id === spaceId);
      if (!space) return;
      state.lightboxSpaceId = spaceId;
      state.lightboxImgIdx = 0;
      renderLightboxContent(space);
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function renderLightboxContent(space) {
      lbImg.src = space.images[state.lightboxImgIdx];
      lbImg.alt = space.name;
      lbTag.textContent = space.tag;
      lbTitle.textContent = space.name;
      lbDesc.textContent = space.desc;
      lbCapacity.textContent = space.capacity;
      lbFinish.textContent = space.finish;
      lbCounter.textContent = `${state.lightboxImgIdx + 1} / ${space.images.length} photos · Space ${DATA.spaces.indexOf(space) + 1} of ${DATA.spaces.length}`;
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
      state.lightboxSpaceId = null;
    }

    function stepLightbox(delta) {
      if (state.lightboxSpaceId === "__hotspot__") {
        const nextIdx = (state.activeHotspotIdx + delta + DATA.hotspots.length) % DATA.hotspots.length;
        state.activeHotspotIdx = nextIdx;
        const pin = document.getElementById(`hotspot-pin-${DATA.hotspots[nextIdx].id}`);
        if (pin) pin.click();
        const h = DATA.hotspots[nextIdx];
        lbImg.src = h.images[0].src;
        lbImg.alt = h.images[0].caption;
        lbTag.textContent = h.zone;
        lbTitle.textContent = h.name;
        lbDesc.textContent = h.desc;
        lbCapacity.textContent = h.specs.map(s => `${s.label}: ${s.value}`).join(" · ");
        lbFinish.textContent = h.highlights.join(" • ");
        lbCounter.textContent = `Estate Stop ${h.index} / 0${DATA.hotspots.length}`;
        return;
      }
      const currentIdx = DATA.spaces.findIndex(s => s.id === state.lightboxSpaceId);
      if (currentIdx === -1) return;
      const space = DATA.spaces[currentIdx];
      if (space.images.length > 1 && state.lightboxImgIdx + delta >= 0 && state.lightboxImgIdx + delta < space.images.length) {
        state.lightboxImgIdx += delta;
        renderLightboxContent(space);
      } else {
        const nextSpaceIdx = (currentIdx + delta + DATA.spaces.length) % DATA.spaces.length;
        const nextSpace = DATA.spaces[nextSpaceIdx];
        state.lightboxSpaceId = nextSpace.id;
        state.lightboxImgIdx = 0;
        renderLightboxContent(nextSpace);
      }
    }

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".space-card");
      if (card) openLightbox(card.dataset.spaceId);
    });
    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".space-card");
        if (card) {
          e.preventDefault();
          openLightbox(card.dataset.spaceId);
        }
      }
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", () => stepLightbox(-1));
    lbNext.addEventListener("click", () => stepLightbox(1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!state.lightboxSpaceId) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    });

    renderGrid();
  }

  /* ========================================================================
     5. 6-DAY OFFSITE BLUEPRINT + RAIN-DAY PROTOCOL + CONNECTION MENU
     ======================================================================== */
  function initWeekBlueprint() {
    const dayNav = document.getElementById("day-nav");
    const rainToggle = document.getElementById("rain-protocol-toggle");
    const exercisesGrid = document.getElementById("exercises-grid");
    if (!dayNav) return;

    dayNav.innerHTML = DATA.weekDays.map((d, i) => `
      <button type="button" class="day-btn ${i === 0 ? "active" : ""}" id="day-btn-${i + 1}" data-idx="${i}">
        <span class="day-btn-num">${d.day}</span>
        <span class="day-btn-title">${d.shortTitle}</span>
        <span class="day-btn-focus">${d.focus}</span>
      </button>
    `).join("");

    exercisesGrid.innerHTML = DATA.connectionExercises.map(ex => `
      <div class="exercise-card">
        <div class="exercise-meta">${ex.duration} · Facilitated</div>
        <h4>${ex.title}</h4>
        <p>${ex.desc}</p>
      </div>
    `).join("");

    function renderDay() {
      const d = DATA.weekDays[state.activeDayIdx];
      dayNav.querySelectorAll(".day-btn").forEach((b, i) => b.classList.toggle("active", i === state.activeDayIdx));
      document.getElementById("day-detail-title").textContent = `${d.day} — ${d.shortTitle}`;
      document.getElementById("day-detail-tagline").textContent = d.tagline;

      rainToggle.classList.toggle("active", state.rainMode);
      rainToggle.setAttribute("aria-pressed", String(state.rainMode));
      document.getElementById("rain-toggle-label").textContent = state.rainMode
        ? "Rain-Day Protocol Active"
        : "Preview Rain-Day Protocol";

      document.getElementById("timeline-blocks").innerHTML = d.blocks.map(b => {
        const useRain = state.rainMode && b.rainTitle;
        return `
          <div class="time-block ${useRain ? "rain-alt" : ""}">
            <div>
              <div class="time-block-period">${useRain ? "Rain Backup" : b.period}</div>
              <div class="time-block-hours">${b.hours}</div>
            </div>
            <div>
              <h4>${useRain ? b.rainTitle : b.title}</h4>
              <p>${useRain ? b.rainDesc : b.desc}</p>
            </div>
          </div>
        `;
      }).join("");
    }

    dayNav.addEventListener("click", (e) => {
      const btn = e.target.closest(".day-btn");
      if (!btn) return;
      state.activeDayIdx = Number(btn.dataset.idx);
      renderDay();
    });

    rainToggle.addEventListener("click", () => {
      state.rainMode = !state.rainMode;
      renderDay();
    });

    renderDay();
  }

  /* ========================================================================
     6. TRISHULA BIO DOME & CIVILIZATION DESIGN SCALE LADDER
     ======================================================================== */
  function initVisionSection() {
    const tabsWrap = document.getElementById("trishula-tabs");
    const trishImg = document.getElementById("trishula-img");
    const trishCaption = document.getElementById("trishula-caption-text");
    const ladderWrap = document.getElementById("ladder-steps");
    const venturesWrap = document.getElementById("ventures-strip");

    if (tabsWrap) {
      tabsWrap.innerHTML = DATA.trishulaViews.map((v, i) => `
        <button type="button" class="trishula-tab ${i === 0 ? "active" : ""}" id="trishula-tab-${v.id}" data-idx="${i}">
          ${v.label}
        </button>
      `).join("");

      function setTrishula(idx) {
        state.trishulaIdx = idx;
        const v = DATA.trishulaViews[idx];
        trishImg.src = v.src;
        trishImg.alt = v.caption;
        trishCaption.textContent = v.caption;
        tabsWrap.querySelectorAll(".trishula-tab").forEach((b, i) => b.classList.toggle("active", i === idx));
      }

      tabsWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".trishula-tab");
        if (!btn) return;
        setTrishula(Number(btn.dataset.idx));
      });
      setTrishula(0);
    }

    if (ladderWrap) {
      ladderWrap.innerHTML = DATA.scaleLadder.map((s, i) => `
        <button type="button" class="ladder-btn ${i === 0 ? "active" : ""}" id="ladder-btn-${s.id}" data-idx="${i}">
          <div class="ladder-stage-num">${s.stage}</div>
          <div class="ladder-stage-name">${s.name}</div>
          <div class="ladder-stage-time">${s.timeline}</div>
        </button>
      `).join("");

      function setLadder(idx) {
        state.ladderIdx = idx;
        const s = DATA.scaleLadder[idx];
        ladderWrap.querySelectorAll(".ladder-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
        document.getElementById("ladder-headline").textContent = s.headline;
        document.getElementById("ladder-desc").textContent = s.desc;
        document.getElementById("ladder-metrics").innerHTML = s.metrics.map(m => `
          <div class="ladder-metric-item">
            <span>${m.label}</span>
            ${m.value}
          </div>
        `).join("");
      }

      ladderWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".ladder-btn");
        if (!btn) return;
        setLadder(Number(btn.dataset.idx));
      });
      setLadder(0);
    }

    if (venturesWrap) {
      venturesWrap.innerHTML = DATA.ecosystemVentures.map(v => `
        <div class="venture-item">
          <h4>${v.name}</h4>
          <p>${v.desc}</p>
        </div>
      `).join("");
    }
  }

  /* ========================================================================
     7. LIVE FULL-ESTATE BUYOUT ESTIMATOR (LOCKED RATE CARD)
     ======================================================================== */
  function calculateEstimate() {
    const g = state.guests;
    const n = state.nights;
    const singleGuests = Math.min(g, 14);
    const sharedGuests = Math.max(0, g - 14);

    // Base 5 nights: $1,000 pp/night single (up to 14 keys), $700 pp/night shared (guests 15-20)
    const fiveNightSingle = singleGuests * 1000 * 5;
    const fiveNightShared = sharedGuests * 700 * 5;
    let baseFive = Math.max(50000, fiveNightSingle + fiveNightShared);

    // Night 6: $750 pp (25% off single rate across all guests)
    const nightSix = n === 6 ? g * 750 : 0;

    const subtotal = baseFive + nightSix;
    const tax = subtotal * 0.10; // +10% PBJT government tax, 0% service charge
    const total = subtotal + tax;
    const perPerson = subtotal / g;

    return { singleGuests, sharedGuests, baseFive, nightSix, subtotal, tax, total, perPerson };
  }

  function initEstimator() {
    const slider = document.getElementById("guest-slider");
    const dur5 = document.getElementById("duration-5-btn");
    const dur6 = document.getElementById("duration-6-btn");
    const modulesWrap = document.getElementById("estimator-modules");
    const carryBtn = document.getElementById("carry-to-inquiry-btn");

    if (!slider) return;

    modulesWrap.innerHTML = DATA.estimatorModules.map(m => `
      <button type="button" class="module-chip ${state.selectedModules.has(m.id) ? "selected" : ""}" id="mod-chip-${m.id}" data-id="${m.id}">
        <span>${m.label}</span>
        <span class="module-check">${state.selectedModules.has(m.id) ? "✓" : ""}</span>
      </button>
    `).join("");

    function updateEstimatorUI() {
      const est = calculateEstimate();
      document.getElementById("guest-readout").textContent = `${state.guests} Guests`;
      dur5.classList.toggle("active", state.nights === 5);
      dur6.classList.toggle("active", state.nights === 6);

      document.getElementById("est-total").textContent = fmtUSD(est.subtotal);
      document.getElementById("est-per-person").textContent = `${fmtUSD(est.perPerson)} / guest · ${state.nights} nights`;

      document.getElementById("est-keys").textContent = est.sharedGuests > 0
        ? `14 Private Keys + ${est.sharedGuests} Shared ($700/nt)`
        : `${est.singleGuests} Private Keys (Single Occupancy)`;

      document.getElementById("est-base-five").textContent = fmtUSD(est.baseFive);

      const n6Row = document.getElementById("est-night6-row");
      if (state.nights === 6) {
        n6Row.style.display = "flex";
        document.getElementById("est-night6").textContent = fmtUSD(est.nightSix);
      } else {
        n6Row.style.display = "none";
      }

      document.getElementById("est-tax").textContent = fmtUSD(est.tax);
      document.getElementById("est-grand-total").textContent = fmtUSD(est.total);
    }

    slider.addEventListener("input", () => {
      state.guests = Number(slider.value);
      updateEstimatorUI();
    });

    dur5.addEventListener("click", () => { state.nights = 5; updateEstimatorUI(); });
    dur6.addEventListener("click", () => { state.nights = 6; updateEstimatorUI(); });

    modulesWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".module-chip");
      if (!btn) return;
      const id = btn.dataset.id;
      if (state.selectedModules.has(id)) {
        state.selectedModules.delete(id);
      } else {
        state.selectedModules.add(id);
      }
      btn.classList.toggle("selected", state.selectedModules.has(id));
      btn.querySelector(".module-check").textContent = state.selectedModules.has(id) ? "✓" : "";
    });

    carryBtn.addEventListener("click", () => {
      const est = calculateEstimate();
      const selectedLabels = DATA.estimatorModules
        .filter(m => state.selectedModules.has(m.id))
        .map(m => m.label)
        .join(", ");

      setInquiryTrack("buyout");
      document.getElementById("inq-guests").value = String(state.guests);
      document.getElementById("inq-nights").value = String(state.nights);
      document.getElementById("inq-notes").value =
        `Configured via Estimator: ${state.guests} guests for ${state.nights} nights (est. ${fmtUSD(est.subtotal)} + 10% PBJT = ${fmtUSD(est.total)}). Focus modules: ${selectedLabels || "Standard full buyout"}.`;

      document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("inq-name").focus(), 600);
    });

    updateEstimatorUI();
  }

  /* ========================================================================
     8. DIRECT INQUIRY & COPYABLE RETREAT BRIEF GENERATOR
     ======================================================================== */
  function setInquiryTrack(track) {
    state.inquiryTrack = track;
    document.getElementById("track-buyout-btn").classList.toggle("active", track === "buyout");
    document.getElementById("track-explore-btn").classList.toggle("active", track === "explore");
    const buyoutFields = document.getElementById("buyout-specific-fields");
    buyoutFields.style.display = track === "buyout" ? "contents" : "none";
    document.getElementById("inq-submit-btn").textContent = track === "buyout"
      ? "Generate Retreat Inquiry Brief →"
      : "Request Early Access & Scouting Brief →";
  }

  function initInquiryForm() {
    const buyoutBtn = document.getElementById("track-buyout-btn");
    const exploreBtn = document.getElementById("track-explore-btn");
    const form = document.getElementById("inquiry-form");
    const confirmation = document.getElementById("inquiry-confirmation");
    const briefOutput = document.getElementById("brief-preview");
    const copyBtn = document.getElementById("copy-brief-btn");
    const resetBtn = document.getElementById("reset-inquiry-btn");

    if (!form) return;

    buyoutBtn.addEventListener("click", () => setInquiryTrack("buyout"));
    exploreBtn.addEventListener("click", () => setInquiryTrack("explore"));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("inq-name").value.trim();
      const org = document.getElementById("inq-org").value.trim() || "Independent / Personal";
      const contact = document.getElementById("inq-contact").value.trim();
      const windowVal = document.getElementById("inq-window").value;
      const guests = document.getElementById("inq-guests").value;
      const nights = document.getElementById("inq-nights").value;
      const notes = document.getElementById("inq-notes").value.trim();

      const briefLines = [
        `JUNGLE PALACE · KARANA ESTATE — ${state.inquiryTrack === "buyout" ? "PRIVATE BUYOUT INQUIRY" : "PROJECT & SCOUTING INQUIRY"}`,
        `────────────────────────────`,
        `From:       ${name} (${org})`,
        `Contact:    ${contact}`,
        `Window:     ${windowVal}`,
        ...(state.inquiryTrack === "buyout" ? [`Format:     ${guests} guests · ${nights} nights (All-Inclusive Full Buyout)`] : [`Interest:   Project Updates / Organizer Scouting Visit / 2028 Residency`]),
        `Notes:      ${notes || "Interested in exploring availability & aligning on vision."}`,
        `────────────────────────────`,
        `Sober Sanctuary Policy Acknowledged · Tampaksiring, Bali`
      ];

      briefOutput.textContent = briefLines.join("\n");
      form.style.display = "none";
      confirmation.classList.add("visible");
    });

    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(briefOutput.textContent);
        copyBtn.textContent = "Copied Brief to Clipboard ✓";
        setTimeout(() => { copyBtn.textContent = "Copy Brief for Telegram / WhatsApp"; }, 2500);
      } catch {
        copyBtn.textContent = "Select & Copy Above";
      }
    });

    resetBtn.addEventListener("click", () => {
      confirmation.classList.remove("visible");
      form.style.display = "block";
    });
  }

  function preloadInteractiveAssets() {
    const urls = new Set();
    DATA.heroVantages.forEach(v => urls.add(v.src));
    DATA.hotspots.forEach(h => h.images.forEach(im => urls.add(im.src)));
    DATA.spaces.forEach(s => s.images.forEach(src => urls.add(src)));
    DATA.trishulaViews.forEach(v => urls.add(v.src));
    urls.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }

  /* Boot everything on DOM ready */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initHero();
    initEstateExplorer();
    initSpaces();
    initWeekBlueprint();
    initVisionSection();
    initEstimator();
    initInquiryForm();
    preloadInteractiveAssets();
  });
})();
