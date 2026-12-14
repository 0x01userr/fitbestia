window.FitOverlay = (function () {
  const THEME_PRESETS = [
    { id: 'crimson', label: 'Bestia Aurora', bright: '#ff3b4e', solid: '#e1192b', soft: 'rgba(255, 59, 78, 0.16)' },
    { id: 'porcelain', label: 'Porcelain Jasny', bright: '#e1192b', solid: '#b91c1c', soft: 'rgba(225, 25, 43, 0.12)' },
    { id: 'ice', label: 'Arctic Pulse', bright: '#38bdf8', solid: '#0284c7', soft: 'rgba(56, 189, 248, 0.16)' },
    { id: 'emerald', label: 'Volt Recovery', bright: '#34d399', solid: '#059669', soft: 'rgba(52, 211, 153, 0.16)' },
    { id: 'amber', label: 'Solar Gold', bright: '#fbbf24', solid: '#d97706', soft: 'rgba(251, 191, 36, 0.16)' },
    { id: 'violet', label: 'Ultraviolet', bright: '#a78bfa', solid: '#7c3aed', soft: 'rgba(167, 139, 250, 0.16)' },
    { id: 'titanium', label: 'Pure Titanium', bright: '#e2e8f0', solid: '#94a3b8', soft: 'rgba(226, 232, 240, 0.14)' }
  ];

  const TOUR_SLIDES = [
    {
      kicker: 'KROK 01 · KOKPIT TELEMETRII',
      title: 'Zegar kalorii, makro i Sticky HUD',
      desc: 'Śledzisz kalorie na zegarze z 48 radialnymi znacznikami. Gdy przewiniesz w dół przez posiłki, u góry pojawi się pływający Sticky Macro HUD, abyś nigdy nie zgubił limitów B/W/T.',
      icon: 'flame',
      pills: ['48-znacznikowa tarcza', 'Pływający Sticky HUD', '2-kolumnowe suplementy']
    },
    {
      kicker: 'KROK 02 · AUTO-JADŁOSPIS PRO',
      title: 'Dopasowany dzień w sekundę',
      desc: 'Solver Auto-Jadłospisu skaluje porcje dokładnie pod Twoje kcal i białko, wyklucza alergeny, pozwala blokować wybrane dania i podmieniać je jednym dotknięciem.',
      icon: 'target',
      pills: ['Dokładne skalowanie 0.65x–2.25x', 'Filtry alergenów', 'Batch Meal Prep 2–5 dni']
    },
    {
      kicker: 'KROK 03 · TRENING & ATLAS 1:1',
      title: 'Plany siłowe, Max PR i technika 3D',
      desc: 'Loguj serie w gotowych splitach (PPL, Upper/Lower, FBW, Arnold, PHUL), sprawdzaj współczynnik siły DOTS, ładuj talerze na sztangę i oglądaj instruktaż 1:1.',
      icon: 'dumbbell',
      pills: ['5 gotowych splitów', 'Kalkulator talerzy & DOTS', 'Timer HIIT / EMOM']
    },
    {
      kicker: 'KROK 04 · SZYBKIE POLECENIA & MOTYWY',
      title: 'Ctrl+K Spotlight i Speed-Dial',
      desc: 'Przeszukuj 260+ produktów, 160 przepisów i 60 ćwiczeń z jednego okna Spotlight, korzystaj z przycisku szybkiego dodawania (+) i zmieniaj kolor akcentu całego interfejsu.',
      icon: 'palette',
      pills: ['6 motywów kolorystycznych', 'Speed-Dial (+)', 'Gesty ściągania okien']
    }
  ];

  const DEFAULT_PREFS = {
    theme: 'crimson',
    density: 'comfortable',
    stickyHud: true,
    dialTicks: true,
    ambientGlow: true,
    showFab: true,
    reducedMotion: false
  };

  let deps = {};
  let prefs = { ...DEFAULT_PREFS };
  let isHeroOffscreen = false;
  let activeTabName = 'diary';
  let spotIndex = 0;
  let lastSpotlightFlat = [];
  let fabOpen = false;
  let tourSlideIdx = 0;

  let floatingTimerInterval = null;
  let floatingTimerSec = 0;
  let floatingTimerTotal = 90;
  let floatingTimerLabel = 'Przerwa';
  let floatingTimerRunning = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hapticTap(ms = 8) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch {
    }
  }

  function loadPrefs() {
    const ui = window.FitStorage?.getUiState ? FitStorage.getUiState() : {};
    prefs = { ...DEFAULT_PREFS, ...(ui.overlayPrefs || {}) };
    return prefs;
  }

  function savePrefs(patch) {
    prefs = { ...prefs, ...patch };
    if (window.FitStorage?.saveUiState) {
      FitStorage.saveUiState({ overlayPrefs: prefs });
    }
    applyPrefs();
    return prefs;
  }

  function applyPrefs() {
    const root = document.documentElement;
    if (prefs.theme && prefs.theme !== 'crimson') {
      root.setAttribute('data-theme', prefs.theme);
    } else {
      root.removeAttribute('data-theme');
    }

    if (prefs.density === 'compact') {
      root.setAttribute('data-density', 'compact');
    } else {
      root.removeAttribute('data-density');
    }

    if (prefs.ambientGlow === false) {
      root.setAttribute('data-glow', 'off');
    } else {
      root.removeAttribute('data-glow');
    }

    if (prefs.reducedMotion) {
      root.setAttribute('data-motion', 'reduced');
    } else {
      root.removeAttribute('data-motion');
    }

    const themeObj = THEME_PRESETS.find((t) => t.id === prefs.theme) || THEME_PRESETS[0];
    const grad = document.getElementById('fbRingGrad');
    if (grad) {
      const stops = grad.querySelectorAll('stop');
      if (stops[0]) stops[0].setAttribute('stop-color', themeObj.solid);
      if (stops[1]) stops[1].setAttribute('stop-color', themeObj.bright);
    }

    const fabWrap = document.getElementById('fbSpeedDial');
    if (fabWrap) {
      fabWrap.classList.toggle('hidden', prefs.showFab === false);
    }

    updateStickyHudVisibility();
    buildDialTicks(Number(root.dataset.lastPct || 0));
  }

  function buildDialTicks(pct = 0) {
    const ticksGroup = document.getElementById('kcalRingTicks');
    if (!ticksGroup) return;
    if (prefs.dialTicks === false) {
      ticksGroup.innerHTML = '';
      return;
    }

    const totalTicks = 48;
    const clampedPct = Math.max(0, Math.min(100, Number(pct || 0)));
    document.documentElement.dataset.lastPct = String(clampedPct);
    const litCount = Math.round((clampedPct / 100) * totalTicks);
    const cx = 48;
    const cy = 48;
    let html = '';

    for (let i = 0; i < totalTicks; i++) {
      const angle = (i / totalTicks) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      const rIn = isMajor ? 44.2 : 45.4;
      const rOut = 47.4;
      const x1 = (cx + Math.cos(angle) * rIn).toFixed(2);
      const y1 = (cy + Math.sin(angle) * rIn).toFixed(2);
      const x2 = (cx + Math.cos(angle) * rOut).toFixed(2);
      const y2 = (cy + Math.sin(angle) * rOut).toFixed(2);
      const cls = `${isMajor ? 'major' : ''} ${i < litCount ? 'lit' : ''}`.trim();
      html += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${cls ? `class="${cls}"` : ''}/>`;
    }

    ticksGroup.innerHTML = html;
  }

  function syncHud({ remaining, remainingLabel, protein, carbs, fat, pct }) {
    const hudKcal = document.getElementById('hudKcalVal');
    const hudP = document.getElementById('hudPVal');
    const hudC = document.getElementById('hudCVal');
    const hudF = document.getElementById('hudFVal');
    if (hudKcal) {
      const absK = Math.abs(Math.round(remaining || 0));
      hudKcal.innerHTML = remaining >= 0
        ? `Zostało <span>${absK} kcal</span>`
        : `Ponad cel <span style="color:#fb7185;">+${absK} kcal</span>`;
      if (remainingLabel) hudKcal.title = remainingLabel;
    }
    if (hudP) hudP.textContent = `${Math.round(protein || 0)}g`;
    if (hudC) hudC.textContent = `${Math.round(carbs || 0)}g`;
    if (hudF) hudF.textContent = `${Math.round(fat || 0)}g`;
    buildDialTicks(pct || 0);
  }

  function setActiveTab(tab) {
    activeTabName = tab || 'diary';
    setFabOpen(false);
    updateStickyHudVisibility();
  }

  function updateStickyHudVisibility() {
    const hud = document.getElementById('stickyMacroHud');
    if (!hud) return;
    const show = Boolean(prefs.stickyHud !== false && activeTabName === 'diary' && isHeroOffscreen);
    hud.classList.toggle('visible', show);
  }

  function setupScrollBehaviors() {
    const topbar = document.querySelector('.topbar');
    const onScroll = () => {
      if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const hero = document.querySelector('#tab-diary #legacyHeroWrap, #tab-diary #heroTelemetryMount');
    if (hero && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isHeroOffscreen = !entry.isIntersecting && entry.boundingClientRect.top < 60;
            updateStickyHudVisibility();
          });
        },
        { threshold: 0.05, rootMargin: '-56px 0px 0px 0px' }
      );
      observer.observe(hero);
    }
  }

  function setupSheetGestures() {
    const sheet = document.getElementById('modalSheet');
    if (!sheet) return;
    let startY = 0;
    let currentY = 0;
    let dragging = false;

    sheet.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        const onHandle = Boolean(e.target.closest('.modal-handle'));
        if (onHandle || sheet.scrollTop <= 1) {
          startY = e.touches[0].clientY;
          currentY = startY;
          dragging = onHandle;
        }
      },
      { passive: true }
    );

    sheet.addEventListener(
      'touchmove',
      (e) => {
        if (!e.touches || !e.touches.length || !startY) return;
        const y = e.touches[0].clientY;
        const dy = y - startY;
        if (!dragging && sheet.scrollTop <= 0 && dy > 16) {
          dragging = true;
          startY = y;
          return;
        }
        if (dragging && dy > 0) {
          currentY = y;
          const damped = Math.min(280, dy * 0.86);
          sheet.style.transition = 'none';
          sheet.style.transform = `translateY(${damped}px)`;
        }
      },
      { passive: true }
    );

    const finishDrag = () => {
      if (!dragging) {
        startY = 0;
        return;
      }
      const dy = currentY - startY;
      dragging = false;
      startY = 0;
      currentY = 0;
      sheet.style.transition = 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
      if (dy > 110) {
        sheet.style.transform = 'translateY(100%)';
        setTimeout(() => {
          sheet.style.transition = '';
          sheet.style.transform = '';
          if (deps.closeModal) deps.closeModal();
        }, 160);
      } else {
        sheet.style.transform = '';
      }
    };

    sheet.addEventListener('touchend', finishDrag, { passive: true });
    sheet.addEventListener('touchcancel', finishDrag, { passive: true });
  }

  function setFabOpen(nextOpen) {
    fabOpen = Boolean(nextOpen);
    const wrap = document.getElementById('fbSpeedDial');
    const scrim = document.getElementById('fbSpeedScrim');
    if (wrap) wrap.classList.toggle('open', fabOpen);
    if (scrim) scrim.classList.toggle('hidden', !fabOpen);
  }

  function formatSecClock(s) {
    const safe = Math.max(0, Math.round(s));
    return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`;
  }

  function renderFloatingTimer() {
    const el = document.getElementById('fbFloatingTimer');
    if (!el) return;
    const clock = document.getElementById('ftClock');
    const lbl = document.getElementById('ftLabel');
    const bar = document.getElementById('ftProgressBar');
    if (!floatingTimerRunning && floatingTimerSec <= 0) {
      el.classList.add('hidden');
      return;
    }
    el.classList.remove('hidden');
    if (clock) clock.textContent = formatSecClock(floatingTimerSec);
    if (lbl) lbl.textContent = floatingTimerLabel;
    if (bar) {
      const pct = Math.max(0, Math.min(100, Math.round((floatingTimerSec / Math.max(1, floatingTimerTotal)) * 100)));
      bar.style.width = `${pct}%`;
    }
  }

  function startFloatingTimer(seconds = 90, label = 'Przerwa') {
    if (document.documentElement.classList.contains('tsx-mounted')) {
      window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action: 'startTimer', payload: { seconds, label } } }));
      return;
    }
    clearInterval(floatingTimerInterval);
    floatingTimerTotal = Math.max(5, Number(seconds || 90));
    floatingTimerSec = floatingTimerTotal;
    floatingTimerLabel = label;
    floatingTimerRunning = true;
    hapticTap(10);
    renderFloatingTimer();
    floatingTimerInterval = setInterval(() => {
      floatingTimerSec--;
      if (floatingTimerSec <= 0) {
        clearInterval(floatingTimerInterval);
        floatingTimerRunning = false;
        floatingTimerSec = 0;
        renderFloatingTimer();
        hapticTap(40);
        deps.showToast?.(`${floatingTimerLabel}: czas minął!`);
        return;
      }
      renderFloatingTimer();
    }, 1000);
  }

  function stopFloatingTimer() {
    clearInterval(floatingTimerInterval);
    floatingTimerRunning = false;
    floatingTimerSec = 0;
    renderFloatingTimer();
  }

  function openQuickPulseSheet() {
    if (document.documentElement.classList.contains('tsx-mounted')) {
      window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action: 'openQuickPulse' } }));
      return;
    }
    if (!deps.openModal) return;
    const profile = window.FitStorage?.getProfile ? FitStorage.getProfile() : { weight_kg: 78 };
    deps.openModal(`
      <div class="modal-header-row">
        <h2>Szybki Puls Dnia</h2>
        <span class="badge kcal">1-Tap Log</span>
      </div>
      <p class="muted-small">Szybkie nawodnienie, minutnik przerwy lub aktualizacja wagi bez przełączania zakładek.</p>

      <div class="detail-section">
        <h3>Dodaj wodę teraz</h3>
        <div class="water-actions-grid" style="margin-top:8px;">
          <button type="button" class="chip-btn brand-chip" data-qp-water="250">+250 ml (szklanka)</button>
          <button type="button" class="chip-btn brand-chip" data-qp-water="500">+500 ml (butelka)</button>
          <button type="button" class="chip-btn" data-qp-water="750">+750 ml (bidon)</button>
          <button type="button" class="chip-btn danger-soft" data-qp-water="-250">-250 ml (cofnij)</button>
        </div>
      </div>

      <div class="detail-section">
        <h3>Pływający Stoper Przerwy / Kuchni</h3>
        <div class="preset-chips">
          <button type="button" class="chip-btn" data-qp-timer="60" data-qp-tlbl="Przerwa 60s">60s</button>
          <button type="button" class="chip-btn" data-qp-timer="90" data-qp-tlbl="Przerwa 90s">90s</button>
          <button type="button" class="chip-btn" data-qp-timer="120" data-qp-tlbl="Przerwa 2m">2 min</button>
          <button type="button" class="chip-btn" data-qp-timer="180" data-qp-tlbl="Przerwa 3m">3 min</button>
          <button type="button" class="chip-btn" data-qp-timer="600" data-qp-tlbl="Gotowanie 10m">10 min</button>
        </div>
      </div>

      <div class="detail-section">
        <h3>Szybki zapis wagi (kg)</h3>
        <form id="qpQuickWeightForm" class="inline-form" style="margin-top:8px;">
          <input id="qpQuickWeightIn" type="number" step="0.1" min="25" max="300" value="${profile.weight_kg || 78}" required>
          <button class="btn-primary" type="submit">Zapisz</button>
        </form>
      </div>
    `);

    document.querySelectorAll('[data-qp-water]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap(8);
        deps.quickWater?.(Number(btn.dataset.qpWater));
      });
    });

    document.querySelectorAll('[data-qp-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startFloatingTimer(Number(btn.dataset.qpTimer), btn.dataset.qpTlbl);
        deps.closeModal?.();
        deps.showToast?.(`Uruchomiono stoper: ${btn.dataset.qpTlbl}`);
      });
    });

    document.getElementById('qpQuickWeightForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const w = Number(document.getElementById('qpQuickWeightIn').value);
      if (!w) return;
      const today = new Date().toISOString().slice(0, 10);
      if (window.FitAPI?.logWeight) await FitAPI.logWeight(today, w);
      const prof = FitStorage.getProfile();
      FitStorage.saveProfile({ ...prof, weight_kg: w });
      deps.closeModal?.();
      deps.showToast?.(`Zapisano dzisiejszą wagę: ${w} kg`);
    });
  }

  function closeTourOverlay() {
    const el = document.getElementById('tourBackdrop');
    if (el) el.classList.add('hidden');
    if (window.FitStorage?.saveUiState) {
      FitStorage.saveUiState({ seenOverlayTourV4: true });
    }
  }

  function renderTourSlide() {
    const slide = TOUR_SLIDES[tourSlideIdx] || TOUR_SLIDES[0];
    const kickerEl = document.getElementById('tourKicker');
    const titleEl = document.getElementById('tourTitle');
    const descEl = document.getElementById('tourDesc');
    const icoEl = document.getElementById('tourVisualIco');
    const pillsEl = document.getElementById('tourPills');
    const dotsEl = document.getElementById('tourDots');
    const nextBtn = document.getElementById('tourNextBtn');

    if (kickerEl) kickerEl.textContent = slide.kicker;
    if (titleEl) titleEl.textContent = slide.title;
    if (descEl) descEl.textContent = slide.desc;
    if (icoEl && window.FitIcons?.svg) {
      icoEl.innerHTML = FitIcons.svg(slide.icon, 36);
    }
    if (pillsEl) {
      pillsEl.innerHTML = slide.pills.map((p) => `<span class="badge sky">${escapeHtml(p)}</span>`).join('');
    }
    if (dotsEl) {
      dotsEl.innerHTML = TOUR_SLIDES.map((_, idx) => `<button type="button" class="tour-dot ${idx === tourSlideIdx ? 'active' : ''}" data-tour-dot="${idx}" aria-label="Slajd ${idx + 1}"></button>`).join('');
      dotsEl.querySelectorAll('[data-tour-dot]').forEach((b) => {
        b.addEventListener('click', () => {
          tourSlideIdx = Number(b.dataset.tourDot);
          renderTourSlide();
        });
      });
    }
    if (nextBtn) {
      nextBtn.textContent = tourSlideIdx >= TOUR_SLIDES.length - 1 ? 'Zaczynamy!' : 'Dalej';
    }
  }

  function openTourOverlay() {
    const el = document.getElementById('tourBackdrop');
    if (!el) return;
    tourSlideIdx = 0;
    renderTourSlide();
    el.classList.remove('hidden');
  }

  function closeSpotlight() {
    const el = document.getElementById('spotlightBackdrop');
    if (el) el.classList.add('hidden');
  }

  function getSpotlightActions() {
    return [
      {
        kind: 'action',
        title: 'Auto-Jadłospis PRO na dziś',
        sub: 'Zbilansuj cały dzień pod Twoje kcal i alergeny',
        icon: 'target',
        badge: 'Dieta',
        run: () => deps.openAutoPlanModal?.(false)
      },
      {
        kind: 'action',
        title: 'Szybki Puls Dnia (Woda / Stoper / Waga)',
        sub: 'Błyskawiczne logowanie wody, masy ciała i stopera przerwy',
        icon: 'bolt',
        badge: '1-Tap',
        run: () => openQuickPulseSheet()
      },
      {
        kind: 'action',
        title: 'Dodaj produkt do dziennika',
        sub: 'Wyszukaj z bazy 260+ produktów lub dodaj własny',
        icon: 'plus',
        badge: 'Dziennik',
        run: () => deps.openAddFoodModal?.('lunch')
      },
      {
        kind: 'action',
        title: 'Skaner kodów kreskowych & QR',
        sub: 'Uruchom aparat albo wyszukaj EAN',
        icon: 'scan',
        badge: 'Skaner',
        run: () => deps.switchTab?.('scanner')
      },
      {
        kind: 'action',
        title: 'Kalkulator Talerzy na Sztangę',
        sub: 'Schemat krążków kg na każdą stronę gryfu',
        icon: 'plate',
        badge: 'Siłownia',
        run: () => window.FitWorkouts?.openPlateCalculatorModal?.(deps.openModal, 100)
      },
      {
        kind: 'action',
        title: 'Batch Meal Prep & Baza Wiedzy',
        sub: 'Gotowanie na zapas 2–5 dni i lista zakupów',
        icon: 'layers',
        badge: 'Meal Prep',
        run: () => deps.openMealPrep?.()
      },
      {
        kind: 'action',
        title: 'Wygląd i motywy Overlayu (6 stylów)',
        sub: 'Zmień kolor akcentu, gęstość kart, Speed-Dial i pasek HUD',
        icon: 'palette',
        badge: 'Wygląd',
        run: () => openOverlaySettingsModal()
      },
      {
        kind: 'action',
        title: 'Przewodnik po funkcjach FitBestia',
        sub: 'Szybki przegląd najważniejszych narzędzi aplikacji',
        icon: 'info',
        badge: 'Przewodnik',
        run: () => openTourOverlay()
      }
    ];
  }

  function renderSpotlightResults(query) {
    const body = document.getElementById('spotlightResults');
    if (!body) return;
    const q = String(query || '').trim().toLowerCase();
    const groups = [];
    lastSpotlightFlat = [];

    const actions = getSpotlightActions().filter(
      (a) => !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q)
    );
    if (actions.length) {
      groups.push({ title: 'Szybkie Akcje', items: actions.slice(0, q ? 5 : 6) });
    }

    if (q.length >= 2) {
      if (window.FitFoodsDB?.search) {
        const customFoods = window.FitStorage?.getCustomFoods ? FitStorage.getCustomFoods() : [];
        const foods = FitFoodsDB.search(q, 'all', 'all', customFoods).slice(0, 5).map((f) => ({
          kind: 'food',
          title: f.name,
          sub: `${f.category || f.brand} · 100g: ${Math.round(f.kcal_100g)} kcal (B ${f.protein_100g}g)`,
          icon: 'utensils',
          badge: `${Math.round(f.kcal_100g)} kcal`,
          run: () => deps.openPortionPicker?.(f, 'snack')
        }));
        if (foods.length) groups.push({ title: 'Produkty spożywcze', items: foods });
      }

      if (window.FitMealsData?.BUILTIN_MEALS) {
        const customMeals = window.FitStorage?.getCustomMeals ? FitStorage.getCustomMeals() : [];
        const allMeals = [...customMeals, ...FitMealsData.BUILTIN_MEALS];
        const meals = allMeals
          .filter((m) => m.title.toLowerCase().includes(q) || (m.tags || []).some((t) => t.toLowerCase().includes(q)))
          .slice(0, 5)
          .map((m) => ({
            kind: 'meal',
            title: m.title,
            sub: `${m.kcal} kcal · B ${m.protein}g · ${m.prepMinutes || 15} min`,
            icon: 'bowl',
            badge: 'Przepis',
            run: () => deps.openMealDetailModal?.(m)
          }));
        if (meals.length) groups.push({ title: 'Przepisy FitBestia', items: meals });
      }

      if (window.FitAtlas?.getAllExercises) {
        const exs = FitAtlas.getAllExercises()
          .filter((ex) => ex.name.toLowerCase().includes(q) || ex.target.toLowerCase().includes(q))
          .slice(0, 5)
          .map((ex) => ({
            kind: 'exercise',
            title: ex.name,
            sub: `${ex.equip} · ${ex.target}`,
            icon: 'dumbbell',
            badge: ex.tier || 'Atlas',
            run: () => window.FitWorkouts?.openExerciseDetailModal?.(ex)
          }));
        if (exs.length) groups.push({ title: 'Atlas Ćwiczeń 1:1', items: exs });
      }
    }

    let flatIdx = 0;
    if (!groups.length) {
      body.innerHTML = '<p class="muted-small" style="padding:12px;">Brak pasujących akcji, produktów, przepisów ani ćwiczeń.</p>';
      return;
    }

    body.innerHTML = groups.map((grp) => `
      <div>
        <div class="spot-group-title">${escapeHtml(grp.title)}</div>
        <div class="spot-list">
          ${grp.items.map((item) => {
            const idx = flatIdx++;
            lastSpotlightFlat.push(item);
            return `
              <button type="button" class="spot-item" data-spot-idx="${idx}">
                <div class="spot-item-main">
                  <span class="ico-badge">${window.FitIcons?.svg ? FitIcons.svg(item.icon, 16) : ''}</span>
                  <div style="min-width:0;">
                    <div class="spot-item-title">${escapeHtml(item.title)}</div>
                    <div class="spot-item-sub">${escapeHtml(item.sub)}</div>
                  </div>
                </div>
                <span class="badge kcal">${escapeHtml(item.badge)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    body.querySelectorAll('[data-spot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = lastSpotlightFlat[Number(btn.dataset.spotIdx)];
        closeSpotlight();
        hapticTap(6);
        item?.run?.();
      });
    });
  }

  function openSpotlight() {
    if (document.documentElement.classList.contains('tsx-mounted')) {
      window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action: 'openSpotlight' } }));
      return;
    }
    const backdrop = document.getElementById('spotlightBackdrop');
    const input = document.getElementById('spotlightInput');
    if (!backdrop || !input) return;
    hapticTap(6);
    setFabOpen(false);
    backdrop.classList.remove('hidden');
    input.value = '';
    spotIndex = 0;
    renderSpotlightResults('');
    setTimeout(() => input.focus(), 40);
  }

  function openOverlaySettingsModal() {
    if (document.documentElement.classList.contains('tsx-mounted')) {
      deps.closeModal?.();
      window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action: 'openThemeStudio' } }));
      return;
    }
    if (!deps.openModal) return;
    deps.openModal(`
      <div class="modal-header-row">
        <h2>Wygląd i Overlay PRO</h2>
        <span class="badge sky">UI v4.0</span>
      </div>
      <p class="muted-small">Spersonalizuj akcent kolorystyczny, gęstość kart oraz paski telemetrii na żywo.</p>

      <div class="detail-section">
        <h3>Akcent kolorystyczny (6 stylów)</h3>
        <div class="theme-swatches">
          ${THEME_PRESETS.map((t) => `
            <button type="button" class="theme-swatch-btn ${prefs.theme === t.id ? 'active' : ''}" data-pick-theme="${t.id}">
              <span class="theme-dot" style="background:${t.bright}; box-shadow: 0 0 10px ${t.soft};"></span>
              <span>${escapeHtml(t.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h3>Gęstość interfejsu</h3>
        <div class="segmented-bar" style="margin-top:8px;">
          <button type="button" class="seg-btn ${prefs.density !== 'compact' ? 'active' : ''}" data-pick-density="comfortable">Przestronny</button>
          <button type="button" class="seg-btn ${prefs.density === 'compact' ? 'active' : ''}" data-pick-density="compact">Kompaktowy</button>
        </div>
      </div>

      <div class="detail-section">
        <h3>Elementy HUD i Efekty</h3>
        <div class="recipe-steps">
          <label class="step-item toggle-row">
            <div>
              <strong>Pływający Sticky Macro HUD</strong>
              <div class="muted-xs">Pokazuj pozostałe kcal i B/W/T po przewinięciu w dół</div>
            </div>
            <input id="prefStickyHud" type="checkbox" ${prefs.stickyHud !== false ? 'checked' : ''} style="width:18px; height:18px;">
          </label>
          <label class="step-item toggle-row">
            <div>
              <strong>Pływający przycisk Speed-Dial (+)</strong>
              <div class="muted-xs">Szybkie menu akcji i stopera w dolnym rogu ekranu</div>
            </div>
            <input id="prefShowFab" type="checkbox" ${prefs.showFab !== false ? 'checked' : ''} style="width:18px; height:18px;">
          </label>
          <label class="step-item toggle-row">
            <div>
              <strong>Precyzyjna podziałka zegara Kcal</strong>
              <div class="muted-xs">48 radialnych znaczników wokół pierścienia celu</div>
            </div>
            <input id="prefDialTicks" type="checkbox" ${prefs.dialTicks !== false ? 'checked' : ''} style="width:18px; height:18px;">
          </label>
          <label class="step-item toggle-row">
            <div>
              <strong>Poświata Obsidian Ambient</strong>
              <div class="muted-xs">Subtelne tło świetlne w górnej części ekranu</div>
            </div>
            <input id="prefAmbientGlow" type="checkbox" ${prefs.ambientGlow !== false ? 'checked' : ''} style="width:18px; height:18px;">
          </label>
          <label class="step-item toggle-row">
            <div>
              <strong>Ogranicz animacje przejść</strong>
              <div class="muted-xs">Natychmiastowe przełączanie kart i zakładek</div>
            </div>
            <input id="prefReducedMotion" type="checkbox" ${prefs.reducedMotion ? 'checked' : ''} style="width:18px; height:18px;">
          </label>
        </div>
      </div>

      <div class="detail-section">
        <button id="launchOverlayTourBtn" class="btn-secondary full" type="button">Otwórz Przewodnik po funkcjach Overlayu</button>
      </div>
    `);

    document.querySelectorAll('[data-pick-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap(6);
        savePrefs({ theme: btn.dataset.pickTheme });
        openOverlaySettingsModal();
        deps.showToast?.('Zmieniono motyw overlayu!');
      });
    });

    document.querySelectorAll('[data-pick-density]').forEach((btn) => {
      btn.addEventListener('click', () => {
        hapticTap(6);
        savePrefs({ density: btn.dataset.pickDensity });
        openOverlaySettingsModal();
      });
    });

    document.getElementById('prefStickyHud')?.addEventListener('change', (e) => savePrefs({ stickyHud: e.target.checked }));
    document.getElementById('prefShowFab')?.addEventListener('change', (e) => savePrefs({ showFab: e.target.checked }));
    document.getElementById('prefDialTicks')?.addEventListener('change', (e) => savePrefs({ dialTicks: e.target.checked }));
    document.getElementById('prefAmbientGlow')?.addEventListener('change', (e) => savePrefs({ ambientGlow: e.target.checked }));
    document.getElementById('prefReducedMotion')?.addEventListener('change', (e) => savePrefs({ reducedMotion: e.target.checked }));
    document.getElementById('launchOverlayTourBtn')?.addEventListener('click', () => {
      deps.closeModal?.();
      openTourOverlay();
    });
  }

  function init(configDeps = {}) {
    deps = configDeps;
    loadPrefs();
    applyPrefs();
    setupScrollBehaviors();
    setupSheetGestures();

    document.getElementById('spotlightTriggerBtn')?.addEventListener('click', openSpotlight);
    document.getElementById('overlayPrefsBtn')?.addEventListener('click', openOverlaySettingsModal);
    document.getElementById('quickLightToggleBtn')?.addEventListener('click', () => {
      hapticTap(7);
      const nextTheme = prefs.theme === 'porcelain' ? 'crimson' : 'porcelain';
      savePrefs({ theme: nextTheme });
      window.dispatchEvent(new CustomEvent('fitbestia:prefs', { detail: { ...prefs, theme: nextTheme } }));
      deps.showToast?.(nextTheme === 'porcelain' ? 'Przełączono na Jasne Studio Porcelain' : 'Przełączono na Ciemny OLED Aurora');
    });
    document.getElementById('hudAddBtn')?.addEventListener('click', () => {
      hapticTap(8);
      deps.openAddFoodModal?.('snack');
    });

    document.getElementById('fabMainBtn')?.addEventListener('click', () => {
      hapticTap(8);
      setFabOpen(!fabOpen);
    });
    document.getElementById('fbSpeedScrim')?.addEventListener('click', () => setFabOpen(false));
    document.querySelectorAll('[data-fab-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.fabAction;
        setFabOpen(false);
        hapticTap(8);
        if (act === 'food') deps.openAddFoodModal?.('snack');
        else if (act === 'scan') deps.switchTab?.('scanner');
        else if (act === 'autoplan') deps.openAutoPlanModal?.(false);
        else if (act === 'pulse') openQuickPulseSheet();
      });
    });

    document.getElementById('ftAdd15Btn')?.addEventListener('click', () => {
      floatingTimerSec += 15;
      floatingTimerTotal = Math.max(floatingTimerTotal, floatingTimerSec);
      renderFloatingTimer();
    });
    document.getElementById('ftStopBtn')?.addEventListener('click', stopFloatingTimer);

    document.getElementById('tourSkipBtn')?.addEventListener('click', closeTourOverlay);
    document.getElementById('tourBackdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'tourBackdrop') closeTourOverlay();
    });
    document.getElementById('tourNextBtn')?.addEventListener('click', () => {
      if (tourSlideIdx < TOUR_SLIDES.length - 1) {
        tourSlideIdx++;
        renderTourSlide();
      } else {
        closeTourOverlay();
      }
    });

    const spotBackdrop = document.getElementById('spotlightBackdrop');
    const spotInput = document.getElementById('spotlightInput');
    document.getElementById('spotlightCloseBtn')?.addEventListener('click', closeSpotlight);
    spotBackdrop?.addEventListener('click', (e) => {
      if (e.target === spotBackdrop) closeSpotlight();
    });
    spotInput?.addEventListener('input', (e) => renderSpotlightResults(e.target.value));

    document.addEventListener('keydown', (e) => {
      if (document.documentElement.classList.contains('tsx-mounted')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSpotlight();
      } else if (e.key === 'Escape') {
        setFabOpen(false);
        closeTourOverlay();
        if (spotBackdrop && !spotBackdrop.classList.contains('hidden')) {
          closeSpotlight();
        }
      } else if (spotBackdrop && !spotBackdrop.classList.contains('hidden') && e.key === 'Enter' && lastSpotlightFlat[spotIndex]) {
        e.preventDefault();
        const item = lastSpotlightFlat[spotIndex];
        closeSpotlight();
        item?.run?.();
      }
    });
  }

  function openMacroBreakdownOverlay({ eaten = 0, target = 2200, protein = 0, pTarget = 160, carbs = 0, cTarget = 225, fat = 0, fTarget = 70, entries = [], slots = [] }) {
    if (document.documentElement.classList.contains('tsx-mounted')) {
      window.dispatchEvent(new CustomEvent('fitbestia:overlay-action', { detail: { action: 'openBreakdown' } }));
      return;
    }
    if (!deps.openModal) return;
    const pKcal = Math.round(protein * 4);
    const cKcal = Math.round(carbs * 4);
    const fKcal = Math.round(fat * 9);
    const totalMacroKcal = Math.max(1, pKcal + cKcal + fKcal);
    const pPct = Math.round((pKcal / totalMacroKcal) * 100);
    const cPct = Math.round((cKcal / totalMacroKcal) * 100);
    const fPct = Math.max(0, 100 - pPct - cPct);

    const r = 44;
    const circ = 2 * Math.PI * r;
    const pLen = (pPct / 100) * circ;
    const cLen = (cPct / 100) * circ;
    const fLen = Math.max(0, circ - pLen - cLen);

    const slotRows = (slots || []).map((sl) => {
      const slotKcal = Math.round(
        (entries || [])
          .filter((e) => (e.meal_slot === 'second_breakfast' ? 'snack2' : (e.meal_slot || 'lunch')) === sl.key)
          .reduce((s, x) => s + Number(x.kcal || 0), 0)
      );
      const pctOfDay = Math.min(100, Math.round((slotKcal / Math.max(1, eaten || target)) * 100));
      return { label: sl.label, kcal: slotKcal, pct: pctOfDay };
    });

    const topFoods = [...(entries || [])]
      .sort((a, b) => Number(b.kcal || 0) - Number(a.kcal || 0))
      .slice(0, 4);

    deps.openModal(`
      <div class="modal-header-row">
        <h2>Rozkład Energii i Makro</h2>
        <span class="badge kcal">${Math.round(eaten)} / ${Math.round(target)} kcal</span>
      </div>
      <p class="muted-small">Dokładny udział kalorii z Białka, Węglowodanów i Tłuszczów w dzisiejszym dniu.</p>

      <div class="breakdown-hero card" style="margin-top:12px;">
        <div class="bd-donut-wrap">
          <svg viewBox="0 0 112 112" class="bd-donut-svg">
            <circle cx="56" cy="56" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="11"/>
            ${eaten > 0 ? `
              <circle cx="56" cy="56" r="${r}" fill="none" stroke="#38bdf8" stroke-width="11" stroke-dasharray="${pLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="0" transform="rotate(-90 56 56)"/>
              <circle cx="56" cy="56" r="${r}" fill="none" stroke="#f59e0b" stroke-width="11" stroke-dasharray="${cLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-pLen).toFixed(2)}" transform="rotate(-90 56 56)"/>
              <circle cx="56" cy="56" r="${r}" fill="none" stroke="#fb7185" stroke-width="11" stroke-dasharray="${fLen.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-(pLen + cLen)).toFixed(2)}" transform="rotate(-90 56 56)"/>
            ` : ''}
          </svg>
          <div class="bd-donut-center">
            <strong>${Math.round(eaten)}</strong>
            <span>kcal dziś</span>
          </div>
        </div>

        <div class="bd-legend-list">
          <div class="bd-legend-row">
            <span class="macro-dot protein"></span>
            <div style="flex:1;">
              <div class="bd-leg-top"><strong>Białko</strong><span>${pPct}% · ${pKcal} kcal</span></div>
              <div class="muted-xs">${Math.round(protein)} / ${Math.round(pTarget)} g</div>
            </div>
          </div>
          <div class="bd-legend-row">
            <span class="macro-dot carbs"></span>
            <div style="flex:1;">
              <div class="bd-leg-top"><strong>Węglowodany</strong><span>${cPct}% · ${cKcal} kcal</span></div>
              <div class="muted-xs">${Math.round(carbs)} / ${Math.round(cTarget)} g</div>
            </div>
          </div>
          <div class="bd-legend-row">
            <span class="macro-dot fat"></span>
            <div style="flex:1;">
              <div class="bd-leg-top"><strong>Tłuszcze</strong><span>${fPct}% · ${fKcal} kcal</span></div>
              <div class="muted-xs">${Math.round(fat)} / ${Math.round(fTarget)} g</div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Kalorie według pór posiłków</h3>
        <div class="slot-dist-bars">
          ${slotRows.map((sr) => `
            <div class="vol-row">
              <div class="vol-row-head">
                <span>${escapeHtml(sr.label)}</span>
                <strong>${sr.kcal} kcal <span class="muted-xs">(${sr.pct}%)</span></strong>
              </div>
              <div class="bar-track"><div class="bar-fill protein" style="width:${sr.pct}%; background:linear-gradient(90deg, var(--brand), var(--brand-bright));"></div></div>
            </div>
          `).join('')}
        </div>
      </div>

      ${topFoods.length ? `
        <div class="detail-section">
          <h3>Najbardziej kaloryczne pozycje dzisiaj</h3>
          <div class="recipe-steps">
            ${topFoods.map((tf) => `
              <div class="step-item" style="justify-content:space-between;">
                <span><strong>${escapeHtml(tf.name)}</strong> <span class="muted-xs">(${tf.grams}g)</span></span>
                <span class="badge kcal">${Math.round(tf.kcal)} kcal</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `);
  }

  return {
    THEME_PRESETS,
    init,
    applyPrefs,
    savePrefs,
    syncHud,
    buildDialTicks,
    setActiveTab,
    hapticTap,
    openSpotlight,
    closeSpotlight,
    openOverlaySettingsModal,
    openQuickPulseSheet,
    openTourOverlay,
    openMacroBreakdownOverlay,
    startFloatingTimer,
    stopFloatingTimer
  };
})();
