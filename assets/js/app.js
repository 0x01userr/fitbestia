(function () {
  const SLOT_META = {
    breakfast: { key: 'breakfast', label: 'Śniadanie', icon: 'sun' },
    snack2: { key: 'snack2', label: 'II Śniadanie', icon: 'utensils' },
    second_breakfast: { key: 'second_breakfast', label: 'II Śniadanie', icon: 'utensils' },
    lunch: { key: 'lunch', label: 'Obiad', icon: 'bowl' },
    dinner: { key: 'dinner', label: 'Kolacja', icon: 'moon' },
    snack: { key: 'snack', label: 'Przekąski', icon: 'utensils' }
  };

  const ALLERGEN_LABELS = {
    gluten: 'Bez glutenu',
    lactose: 'Bez laktozy',
    nuts: 'Bez orzechów',
    eggs: 'Bez jaj',
    fish: 'Bez ryb',
    soy: 'Bez soi'
  };

  const state = {
    activeTab: 'diary',
    selectedDate: todayIso(),
    profile: FitStorage.getProfile(),
    entries: [],
    waterMl: 0,
    workouts: [],
    steps: 0,
    checkedSupps: [],
    customMeals: [],
    favorites: FitStorage.getFavoriteMeals(),
    weeklyPlan: FitStorage.getWeeklyPlan(),
    autoPlanConfig: FitStorage.getAutoPlanConfig(),
    autoPlanDraft: null,
    swapSlotIdx: null,
    mealFilter: 'all',
    mealTag: 'all',
    mealSearch: '',
    qpGender: 'male',
    qpGoal: 'lose',
    deferredInstallPrompt: null,
    timerInterval: null,
    timerSecondsLeft: 0,
    timerRunning: false,
    undoEntry: null,
    undoTimer: null
  };

  function todayIso() {
    const d = new Date();
    const tzOffset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
  }

  function shiftDate(iso, deltaDays) {
    const d = new Date(iso + 'T12:00:00');
    d.setDate(d.getDate() + deltaDays);
    return d.toISOString().slice(0, 10);
  }

  function formatDateLabel(iso) {
    const today = todayIso();
    if (iso === today) return 'Dzisiaj';
    if (iso === shiftDate(today, -1)) return 'Wczoraj';
    if (iso === shiftDate(today, 1)) return 'Jutro';
    return new Date(iso + 'T12:00:00').toLocaleDateString('pl-PL', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.innerHTML = '';
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
  }

  function showUndoToast(msg, undoEntry, onUndo) {
    const el = document.getElementById('toast');
    if (!el) return;
    state.undoEntry = undoEntry;
    clearTimeout(toastTimer);
    el.innerHTML = `<span>${escapeHtml(msg)}</span> <button id="toastUndoBtn" type="button" class="toast-undo-btn">Cofnij</button>`;
    el.classList.remove('hidden');
    document.getElementById('toastUndoBtn')?.addEventListener('click', async () => {
      clearTimeout(toastTimer);
      el.classList.add('hidden');
      if (state.undoEntry) {
        const entryToRestore = { ...state.undoEntry };
        state.undoEntry = null;
        await onUndo(entryToRestore);
      }
    });
    toastTimer = setTimeout(() => {
      state.undoEntry = null;
      el.classList.add('hidden');
    }, 5000);
  }

  function stopKitchenTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
  }

  function playTimerBeep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25, 0.5].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.15);
      });
    } catch {
    }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }

  function openModal(html) {
    document.getElementById('modalContent').innerHTML = html;
    document.getElementById('modalBackdrop').classList.remove('hidden');
  }

  function closeModal() {
    stopKitchenTimer();
    if (window.FitWorkouts) FitWorkouts.stopRestTimer();
    document.getElementById('modalBackdrop').classList.add('hidden');
    document.getElementById('modalContent').innerHTML = '';
  }

  function animateNumber(el, targetVal) {
    if (!el) return;
    const startVal = Number(el.textContent.replace(/[^0-9.-]/g, '')) || 0;
    const endVal = Math.round(targetVal);
    if (startVal === endVal) {
      el.textContent = endVal;
      return;
    }
    const startTime = performance.now();
    const duration = 260;
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(startVal + (endVal - startVal) * eased);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function getDiarySlots() {
    const mealsCount = Number(state.profile.meals_per_day || 4);
    let base;
    if (mealsCount === 3) {
      base = ['breakfast', 'lunch', 'dinner'];
    } else if (mealsCount === 5) {
      base = ['breakfast', 'snack2', 'lunch', 'snack', 'dinner'];
    } else {
      base = ['breakfast', 'lunch', 'dinner', 'snack'];
    }

    const activeSet = new Set(base);
    (state.entries || []).forEach((e) => {
      const s = e.meal_slot === 'second_breakfast' ? 'snack2' : (e.meal_slot || 'lunch');
      if (!activeSet.has(s) && SLOT_META[s]) {
        activeSet.add(s);
        base.push(s);
      }
    });

    return base.map((k) => SLOT_META[k] || { key: k, label: k, icon: 'utensils' });
  }

  function getEffectiveTargets() {
    const cfg = state.autoPlanConfig || {};
    const hasTrainingToday = (state.workouts || []).length > 0;
    const styleId = cfg.dietMode || state.profile.diet_style || 'balanced';
    const cyclingEnabled = Boolean(cfg.useCycling);

    if (cyclingEnabled && window.FitCoach?.buildCyclingProfile) {
      const cyc = FitCoach.buildCyclingProfile(state.profile, styleId);
      const activeDay = hasTrainingToday ? cyc.trainingDay : cyc.restDay;
      return {
        kcal: activeDay.kcal,
        protein: activeDay.protein,
        carbs: activeDay.carbs,
        fat: activeDay.fat,
        fiber: Number(state.profile.target_fiber_g || 30),
        water: hasTrainingToday ? Number(state.profile.target_water_ml || 2700) + 450 : Number(state.profile.target_water_ml || 2700),
        modeLabel: hasTrainingToday ? `Dzień Treningowy (${activeDay.label})` : `Dzień Nietreningowy (${activeDay.label})`,
        isCycling: true
      };
    }

    return {
      kcal: Number(state.profile.target_kcal || 2200),
      protein: Number(state.profile.target_protein_g || 160),
      carbs: Number(state.profile.target_carbs_g || 225),
      fat: Number(state.profile.target_fat_g || 70),
      fiber: Number(state.profile.target_fiber_g || 30),
      water: Number(state.profile.target_water_ml || 2700),
      modeLabel: '',
      isCycling: false
    };
  }

  function switchTab(tab) {
    state.activeTab = tab;
    FitStorage.saveUiState({ activeTab: tab });
    if (window.FitOverlay) {
      FitOverlay.setActiveTab(tab);
      FitOverlay.hapticTap(6);
    }
    if (tab !== 'scanner') {
      FitScanner.stop();
    }
    document.querySelectorAll('.tab-view').forEach((v) => {
      v.classList.toggle('active', v.id === 'tab-' + tab);
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    if (tab === 'meals') {
      try {
        renderMeals();
        renderWeekPlan();
      } catch {
      }
    }
    if (tab === 'training') {
      try {
        FitWorkouts.renderTrainingTab();
      } catch {
      }
    }
    if (tab === 'progress') {
      try {
        refreshProgress();
      } catch {
      }
    }
    if (tab === 'calculator') syncCalculatorInputs();
    if (tab === 'scanner') {
      FitScanner.renderScanHistory();
      FitScanner.renderQuickDatabaseMatches(document.getElementById('scanNameSearchInput')?.value || '');
    }
    if (typeof broadcastSnapshot === 'function') broadcastSnapshot();
  }

  function updateHeaderStatus() {
    const badge = document.getElementById('syncBadge');
    const dot = document.getElementById('syncDot');
    const initials = document.getElementById('accountInitials');
    const user = FitStorage.getUser();

    if (FitAPI.isCloudActive() && user) {
      badge.textContent = 'Chmura MySQL';
      badge.classList.add('online');
      if (dot) dot.style.background = '#4ade80';
      initials.textContent = user.name.slice(0, 2).toUpperCase();
    } else if (FitAPI.isDbConnected()) {
      badge.textContent = 'Tryb lokalny';
      badge.classList.remove('online');
      if (dot) dot.style.background = '#fbbf24';
      initials.textContent = 'FB';
    } else if (location.hostname.endsWith('github.io')) {
      badge.textContent = 'GitHub PWA PRO';
      badge.classList.add('online');
      if (dot) dot.style.background = '#4ade80';
      initials.textContent = 'FB';
    } else {
      badge.textContent = 'Tryb lokalny';
      badge.classList.remove('online');
      if (dot) dot.style.background = '#38bdf8';
      initials.textContent = user ? user.name.slice(0, 2).toUpperCase() : 'FB';
    }
    updateShoppingBadge();
  }

  function updateShoppingBadge() {
    const badge = document.getElementById('shoppingCountBadge');
    if (!badge) return;
    const pending = FitStorage.getShoppingList().filter((x) => !x.done).length;
    badge.textContent = pending;
    badge.classList.toggle('hidden', pending === 0);
  }

  function getAllMeals() {
    const builtin = (window.FitMealsData && (FitMealsData.BUILTIN_MEALS || FitMealsData.READY_MEALS)) || [];
    return [...(state.customMeals || []), ...builtin];
  }

  function computeDayTotalsAndBurn() {
    const eff = getEffectiveTargets();
    const totals = (state.entries || []).reduce(
      (acc, e) => {
        acc.kcal += Number(e.kcal || 0);
        acc.protein += Number(e.protein_g || 0);
        acc.carbs += Number(e.carbs_g || 0);
        acc.sugar += Number(e.sugar_g || 0);
        acc.fat += Number(e.fat_g || 0);
        acc.fiber += Number(e.fiber_g || 0);
        acc.salt += Number(e.salt_g || 0);
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, sugar: 0, fat: 0, fiber: 0, salt: 0 }
    );
    const burnedFromWorkouts = (state.workouts || []).reduce((s, w) => s + Number(w.kcal || 0), 0);
    const burnedFromSteps = Math.round((state.steps || 0) * 0.035);
    const burnedKcal = Math.round((burnedFromWorkouts + burnedFromSteps) * 0.5);
    return { eff, totals, burnedKcal, rawBurned: burnedFromWorkouts + burnedFromSteps };
  }

  function broadcastSnapshot() {
    try {
      const { eff, totals, burnedKcal } = computeDayTotalsAndBurn();
      const scoreObj = window.FitPlanner?.calculateDayScore
        ? FitPlanner.calculateDayScore({
            eatenKcal: Math.round(totals.kcal),
            targetKcal: eff.kcal,
            proteinG: totals.protein,
            targetProteinG: eff.protein,
            fiberG: totals.fiber,
            targetFiberG: eff.fiber,
            waterMl: state.waterMl,
            targetWaterMl: eff.water,
            workoutsCount: (state.workouts || []).length,
            steps: state.steps
          })
        : { score: 0, label: '' };
      const streak = window.FitPlanner?.calculateStreak
        ? FitPlanner.calculateStreak(FitStorage.getAllDiary())
        : 0;
      const snap = {
        activeTab: state.activeTab || 'diary',
        selectedDate: state.selectedDate,
        dateLabel: formatDateLabel(state.selectedDate),
        totals,
        burnedKcal,
        targets: eff,
        dayScore: scoreObj.score || 0,
        dayScoreLabel: scoreObj.label || '',
        streak,
        entries: [...(state.entries || [])],
        slots: getDiarySlots(),
        favorites: [...(state.favorites || [])],
        meals: getAllMeals(),
        mealFilter: state.mealFilter || 'all',
        mealTag: state.mealTag || 'all',
        mealSearch: state.mealSearch || '',
        waterMl: state.waterMl || 0,
        steps: state.steps || 0,
        bodyWeightKg: Number(state.profile?.weight_kg || 78)
      };
      window.__FIT_SNAPSHOT__ = snap;
      window.dispatchEvent(new CustomEvent('fitbestia:snapshot', { detail: snap }));
    } catch {
    }
  }

  function buildScaledIngredientsHtml(meal, scale) {
    return (meal.ingredients || []).map((ing) => {
      const scaled = Math.round(ing.grams * scale * 10) / 10;
      return `<li><span>${escapeHtml(ing.name)}</span><strong>${scaled} ${escapeHtml(ing.unit || 'g')}</strong></li>`;
    }).join('');
  }

  function openAccountModal() {
    const user = FitStorage.getUser();
    const isCloud = FitAPI.isCloudActive();
    const dbReady = FitAPI.isDbConnected();
    const cfg = state.autoPlanConfig || {};

    openModal(`
      <h2>Profil, Cykl DT/DNT & Kopia Danych</h2>
      <p class="muted-small">Aplikacja automatycznie zapisuje postępy, rekordy i jadłospisy w pamięci urządzenia.</p>

      <div class="detail-section">
        <div class="macro-big-grid">
          <div class="macro-big-card"><strong>${state.profile.target_kcal}</strong><span>Cel kcal</span></div>
          <div class="macro-big-card"><strong style="color:var(--protein);">${state.profile.target_protein_g}g</strong><span>Białko</span></div>
          <div class="macro-big-card"><strong style="color:var(--carbs);">${state.profile.target_carbs_g}g</strong><span>Węgle</span></div>
          <div class="macro-big-card"><strong style="color:var(--fat);">${state.profile.target_fat_g}g</strong><span>Tłuszcze</span></div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Tryb DT / DNT (Rotacja kalorii w dni treningowe)</h3>
        <div class="card" style="padding:12px;">
          <label class="toggle-row">
            <div>
              <strong>Dynamiczne podbicie DT / cięcie DNT</strong>
              <div class="muted-small">W dni z wpisanym treningiem siłowym lub cardio cel rośnie o +10% (węglowodany).</div>
            </div>
            <input id="toggleCyclingCb" type="checkbox" ${cfg.useCycling ? 'checked' : ''} style="width:20px; height:20px;">
          </label>
          <div class="form-row two-col" style="margin-top:10px;">
            <button id="openProtocolBtn" class="btn-secondary" type="button">Protokół Suplementów</button>
            <button id="openOverlayThemeBtn" class="btn-secondary" type="button">Motyw Overlayu</button>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Kopia zapasowa JSON (Export / Import)</h3>
        <div class="form-row two-col">
          <button id="exportBackupBtn" class="btn-secondary" type="button">Eksportuj dane</button>
          <label class="btn-secondary" style="text-align:center; cursor:pointer;">
            <span>Importuj kopię</span>
            <input id="importBackupInput" type="file" accept="application/json" class="hidden">
          </label>
        </div>
      </div>

      ${dbReady ? `
        <div class="detail-section">
          <h3>Opcjonalna synchronizacja MySQL</h3>
          ${isCloud && user ? `
            <p class="muted-small">Zalogowano jako <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)}).</p>
            <button id="logoutBtn" class="btn-secondary full" type="button" style="margin-top:8px;">Wyloguj (powrót do trybu lokalnego)</button>
          ` : `
            <div class="segmented-bar" style="margin-bottom:10px;">
              <button id="authTabLogin" class="seg-btn active" type="button">Logowanie</button>
              <button id="authTabRegister" class="seg-btn" type="button">Rejestracja</button>
            </div>
            <form id="loginForm" class="calc-form">
              <label class="field"><span>E-mail</span><input id="loginEmail" type="email" required></label>
              <label class="field"><span>Hasło</span><input id="loginPassword" type="password" required></label>
              <button class="btn-primary full" type="submit">Zaloguj</button>
            </form>
            <form id="registerForm" class="calc-form hidden">
              <label class="field"><span>Imię / Pseudonim</span><input id="regName" type="text" required></label>
              <label class="field"><span>E-mail</span><input id="regEmail" type="email" required></label>
              <label class="field"><span>Hasło (min. 6 znaków)</span><input id="regPassword" type="password" minlength="6" required></label>
              <button class="btn-primary full" type="submit">Utwórz konto</button>
            </form>
          `}
        </div>
      ` : ''}

      <div class="detail-section">
        <h3>Instalacja jako aplikacja na iPhone / Android</h3>
        <div class="calc-preview" style="font-size:12px;">
          <div><strong>iPhone (Safari):</strong> Ikona <strong>Udostępnij</strong> -> <strong>Do ekranu głównego</strong></div>
          <div style="margin-top:4px;"><strong>Android (Chrome):</strong> Menu <strong>...</strong> -> <strong>Zainstaluj aplikację</strong></div>
        </div>
      </div>

      <div class="detail-section">
        <h3>O aplikacji & Ekran powitalny</h3>
        <div class="card" style="padding:12px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="assets/img/logo.jpg" alt="FitBestia" style="width:40px; height:40px; border-radius:10px; object-fit:cover;">
            <div>
              <strong>FitBestia · Wersja 1.0 Beta</strong>
              <div class="muted-small">Stworzona przez <strong>Pepco</strong></div>
            </div>
          </div>
          <button id="reopenWelcomeBtn" class="btn-secondary full" type="button" style="margin-top:10px;">Pokaż ekran powitalny z logo</button>
        </div>
      </div>

      <div class="detail-section">
        <button id="resetAppDataBtn" class="mini-btn full" type="button" style="color:#fb7185; border-color:rgba(251,113,133,0.35);">Wyczyść pamięć lokalną aplikacji</button>
      </div>
    `);

    document.getElementById('reopenWelcomeBtn')?.addEventListener('click', () => {
      closeModal();
      openWelcomeSplash();
    });

    document.getElementById('toggleCyclingCb')?.addEventListener('change', (e) => {
      state.autoPlanConfig = FitStorage.saveAutoPlanConfig({
        ...state.autoPlanConfig,
        useCycling: e.target.checked
      });
      renderDiary();
      showToast(e.target.checked ? 'Włączono cykl kaloryczny DT / DNT!' : 'Wyłączono rotację DT / DNT.');
    });

    document.getElementById('openProtocolBtn')?.addEventListener('click', openCoachProtocolModal);
    document.getElementById('openOverlayThemeBtn')?.addEventListener('click', () => window.FitOverlay?.openOverlaySettingsModal?.());

    document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
      const payload = JSON.stringify(FitStorage.exportAll(), null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fitbestia-backup-${todayIso()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Pobrano kopię zapasową JSON!');
    });

    document.getElementById('importBackupInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        FitStorage.importAll(data);
        state.profile = FitStorage.getProfile();
        state.favorites = FitStorage.getFavoriteMeals();
        state.weeklyPlan = FitStorage.getWeeklyPlan();
        state.autoPlanConfig = FitStorage.getAutoPlanConfig();
        state.customMeals = FitStorage.getCustomMeals();
        syncCalculatorInputs();
        await loadDiary();
        renderMeals();
        updateShoppingBadge();
        closeModal();
        showToast('Przywrócono wszystkie dane z kopii!');
      } catch (err) {
        showToast(err.message || 'Błąd odczytu pliku kopii.');
      }
    });

    document.getElementById('resetAppDataBtn')?.addEventListener('click', () => {
      openModal(`
        <h2>Wyczyścić pamięć lokalną?</h2>
        <p class="muted-small" style="margin-top:6px;">Ta operacja usunie lokalne wpisy posiłków, wagę, rekordy siłowe i własne przepisy. Zrób wcześniej eksport JSON.</p>
        <div class="form-row two-col" style="margin-top:16px;">
          <button id="cancelResetBtn" class="btn-secondary" type="button">Anuluj</button>
          <button id="confirmResetBtn" class="btn-primary" type="button">Tak, wyczyść wszystko</button>
        </div>
      `);
      document.getElementById('cancelResetBtn').addEventListener('click', openAccountModal);
      document.getElementById('confirmResetBtn').addEventListener('click', () => {
        Object.keys(localStorage).forEach((k) => {
          if (k.startsWith('fb_') || k.startsWith('fitbestia')) localStorage.removeItem(k);
        });
        location.reload();
      });
    });

    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('registerForm');
    document.getElementById('authTabLogin')?.addEventListener('click', (e) => {
      e.target.classList.add('active');
      document.getElementById('authTabRegister')?.classList.remove('active');
      loginForm?.classList.remove('hidden');
      regForm?.classList.add('hidden');
    });
    document.getElementById('authTabRegister')?.addEventListener('click', (e) => {
      e.target.classList.add('active');
      document.getElementById('authTabLogin')?.classList.remove('active');
      regForm?.classList.remove('hidden');
      loginForm?.classList.add('hidden');
    });
    loginForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await FitAPI.login({
          email: document.getElementById('loginEmail').value,
          password: document.getElementById('loginPassword').value
        });
        updateHeaderStatus();
        state.profile = await FitAPI.getProfile();
        syncCalculatorInputs();
        await loadDiary();
        closeModal();
        showToast('Zalogowano pomyślnie.');
      } catch (err) {
        showToast(err.message || 'Błąd logowania.');
      }
    });
    regForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await FitAPI.register({
          name: document.getElementById('regName').value,
          email: document.getElementById('regEmail').value,
          password: document.getElementById('regPassword').value
        });
        updateHeaderStatus();
        closeModal();
        showToast('Konto utworzone!');
      } catch (err) {
        showToast(err.message || 'Błąd rejestracji.');
      }
    });
    document.getElementById('logoutBtn')?.addEventListener('click', async () => {
      await FitAPI.logout();
      updateHeaderStatus();
      closeModal();
      showToast('Przełączono na tryb lokalny.');
    });
  }

  function openCoachProtocolModal() {
    const windows = window.FitCoach?.getWorkoutNutritionWindows
      ? FitCoach.getWorkoutNutritionWindows(state.profile)
      : { preWorkout: {}, intraWorkout: {}, postWorkout: {} };
    const supps = window.FitCoach?.getSupplementProtocol
      ? FitCoach.getSupplementProtocol(state.profile)
      : [];

    openModal(`
      <h2>Protokół Okołotreningowy & Suplementy</h2>
      <p class="muted-small">Indywidualnie przeliczone pod Twoją wagę ${state.profile.weight_kg} kg i cel (${state.profile.goal_type}).</p>

      <div class="detail-section">
        <h3>Okna żywieniowe treningu</h3>
        <div class="coach-windows-grid">
          <div class="card coach-window-card">
            <div class="badge macro-p" style="margin-bottom:6px;">${escapeHtml(windows.preWorkout.timing || 'Przed')}</div>
            <p class="muted-small">${escapeHtml(windows.preWorkout.rule || '')}</p>
            <strong style="display:block; margin-top:6px; font-size:12px;">${escapeHtml(windows.preWorkout.example || '')}</strong>
          </div>
          <div class="card coach-window-card">
            <div class="badge" style="margin-bottom:6px;">${escapeHtml(windows.intraWorkout.timing || 'W trakcie')}</div>
            <p class="muted-small">${escapeHtml(windows.intraWorkout.rule || '')}</p>
            <strong style="display:block; margin-top:6px; font-size:12px;">${escapeHtml(windows.intraWorkout.example || '')}</strong>
          </div>
          <div class="card coach-window-card">
            <div class="badge macro-c" style="margin-bottom:6px;">${escapeHtml(windows.postWorkout.timing || 'Po treningu')}</div>
            <p class="muted-small">${escapeHtml(windows.postWorkout.rule || '')}</p>
            <strong style="display:block; margin-top:6px; font-size:12px;">${escapeHtml(windows.postWorkout.example || '')}</strong>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Rekomendowany stos suplementów (Tier A / Wsparcie)</h3>
        <div class="recipe-steps">
          ${supps.map((s) => `
            <div class="step-item" style="flex-direction:column; gap:4px;">
              <div style="display:flex; justify-content:space-between; width:100%;">
                <strong>${escapeHtml(s.name)} — ${escapeHtml(s.dose)}</strong>
                <span class="badge ${s.tier === 'Tier A (Podstawa)' ? 'brand-chip' : ''}">${escapeHtml(s.tier)}</span>
              </div>
              <div class="muted-small">${escapeHtml(s.when)} · ${escapeHtml(s.why)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `);
  }

  function openQuickWizardModal() {
    openModal(`
      <h2>Szybki Kreator Planu Kcal</h2>
      <p class="muted-small">Podaj parametry sylwetkowe, aby dopasować budżet kalorii, makro oraz układ posiłków.</p>

      <form id="modalWizardForm" class="calc-form" style="margin-top:12px;">
        <div class="form-row two-col">
          <label class="field">
            <span>Płeć</span>
            <select id="mwGender">
              <option value="male" ${state.profile.gender === 'male' ? 'selected' : ''}>Mężczyzna</option>
              <option value="female" ${state.profile.gender === 'female' ? 'selected' : ''}>Kobieta</option>
            </select>
          </label>
          <label class="field">
            <span>Cel</span>
            <select id="mwGoal">
              <option value="lose" ${state.profile.goal_type === 'cut' ? 'selected' : ''}>Schudnąć</option>
              <option value="maintain" ${state.profile.goal_type === 'maintain' ? 'selected' : ''}>Przytrzymać</option>
              <option value="gain" ${state.profile.goal_type === 'bulk' ? 'selected' : ''}>Przytyć</option>
            </select>
          </label>
        </div>
        <div class="form-row three-col">
          <label class="field"><span>Wzrost (cm)</span><input id="mwHeight" type="number" min="120" max="230" step="0.5" value="${state.profile.height_cm}" required></label>
          <label class="field"><span>Wiek</span><input id="mwAge" type="number" min="14" max="95" value="${state.profile.age}" required></label>
          <label class="field"><span>Waga (kg)</span><input id="mwWeight" type="number" min="35" max="250" step="0.1" value="${state.profile.weight_kg}" required></label>
        </div>
        <div class="form-row two-col">
          <label class="field">
            <span>Aktywność</span>
            <select id="mwActivity">
              <option value="1.2">Niska (siedząca)</option>
              <option value="1.375">Lekka (1–2x tydz.)</option>
              <option value="1.55" selected>Średnia (3–4x tydz.)</option>
              <option value="1.725">Wysoka (5–6x tydz.)</option>
            </select>
          </label>
          <label class="field">
            <span>Posiłków w ciągu dnia</span>
            <select id="mwMeals">
              <option value="3" ${Number(state.profile.meals_per_day) === 3 ? 'selected' : ''}>3 posiłki</option>
              <option value="4" ${Number(state.profile.meals_per_day || 4) === 4 ? 'selected' : ''}>4 posiłki</option>
              <option value="5" ${Number(state.profile.meals_per_day) === 5 ? 'selected' : ''}>5 posiłków</option>
            </select>
          </label>
        </div>
        <div id="mwLivePreview" class="calc-preview"></div>
        <button class="btn-primary full" type="submit">Uruchom plan & przejdź do Dziennika</button>
      </form>
    `);

    const updateMw = () => {
      const bp = FitCalculator.buildQuickBlueprint({
        height_cm: document.getElementById('mwHeight').value,
        age: document.getElementById('mwAge').value,
        weight_kg: document.getElementById('mwWeight').value,
        gender: document.getElementById('mwGender').value,
        simpleGoal: document.getElementById('mwGoal').value,
        activity_level: document.getElementById('mwActivity').value,
        meals_per_day: document.getElementById('mwMeals').value,
        diet_style: state.profile.diet_style || 'balanced'
      });
      document.getElementById('mwLivePreview').innerHTML = `
        <div class="preview-headline">Twój cel: <strong>${bp.profile.target_kcal} kcal</strong> / dzień</div>
        <div class="preview-grid">
          <div><span>BMR</span><strong>${bp.profile.bmr_kcal} kcal</strong></div>
          <div><span>TDEE</span><strong>${bp.profile.tdee_kcal} kcal</strong></div>
          <div><span>Białko</span><strong style="color:var(--protein);">${bp.profile.target_protein_g} g</strong></div>
          <div><span>Węgle / Tłuszcz</span><strong>${bp.profile.target_carbs_g} / ${bp.profile.target_fat_g} g</strong></div>
        </div>
      `;
    };
    updateMw();
    document.getElementById('modalWizardForm').addEventListener('input', updateMw);
    document.getElementById('modalWizardForm').addEventListener('change', updateMw);
    document.getElementById('modalWizardForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const bp = FitCalculator.buildQuickBlueprint({
        height_cm: document.getElementById('mwHeight').value,
        age: document.getElementById('mwAge').value,
        weight_kg: document.getElementById('mwWeight').value,
        gender: document.getElementById('mwGender').value,
        simpleGoal: document.getElementById('mwGoal').value,
        activity_level: document.getElementById('mwActivity').value,
        meals_per_day: document.getElementById('mwMeals').value,
        diet_style: state.profile.diet_style || 'balanced'
      });
      await applyBlueprint(bp, false);
      FitStorage.setOnboarded();
      closeModal();
      showToast(`Gotowe! Twój plan to ${bp.profile.target_kcal} kcal.`);
    });
  }

  function openShoppingModal() {
    const items = FitStorage.getShoppingList();
    const pendingCount = items.filter((x) => !x.done).length;
    const grouped = window.FitFoodsDB?.groupShoppingByAisle
      ? FitFoodsDB.groupShoppingByAisle(items)
      : [{ aisle: 'Wszystkie produkty', items: items.map((item, idx) => ({ ...item, _idx: idx })) }];

    openModal(`
      <div class="modal-header-row">
        <h2>Lista zakupów (${pendingCount} do kupienia)</h2>
      </div>
      <p class="muted-small">Produkty posegregowane automatycznie według działów sklepowych.</p>

      <form id="addShopItemForm" class="inline-form" style="margin:12px 0;">
        <input id="shopManualInput" type="text" placeholder="Dodaj produkt (np. Skyr 3 szt)..." required>
        <button class="btn-primary" type="submit">Dodaj</button>
      </form>

      ${items.length === 0 ? '<p class="muted-small">Lista jest pusta. Otwórz dowolny przepis lub Auto-Jadłospis, aby dodać składniki.</p>' : `
        <div class="aisle-groups">
          ${grouped.map((g) => `
            <div class="aisle-block">
              <div class="aisle-title">${escapeHtml(g.aisle)} (${g.items.length})</div>
              <div class="shop-list">
                ${g.items.map((it) => `
                  <label class="shop-item ${it.done ? 'done' : ''}">
                    <input type="checkbox" data-shop-toggle="${it._idx}" ${it.done ? 'checked' : ''}>
                    <span class="shop-name">${escapeHtml(it.name)}</span>
                    <span class="shop-qty">${it.grams ? it.grams + ' ' + escapeHtml(it.unit || 'g') : ''}</span>
                  </label>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="form-row three-col" style="margin-top:14px;">
          <button id="copyShopListBtn" class="btn-secondary" type="button">Kopiuj listę</button>
          <button id="clearDoneShopBtn" class="btn-secondary" type="button">Usuń kupione</button>
          <button id="clearAllShopBtn" class="btn-secondary" type="button">Wyczyść</button>
        </div>
      `}
    `);

    document.getElementById('addShopItemForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('shopManualInput').value.trim();
      if (!name) return;
      FitStorage.addShoppingItems([{ name, grams: 0, unit: '' }]);
      updateShoppingBadge();
      openShoppingModal();
    });

    document.querySelectorAll('[data-shop-toggle]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const list = FitStorage.getShoppingList();
        const idx = Number(cb.dataset.shopToggle);
        if (list[idx]) {
          list[idx].done = cb.checked;
          FitStorage.saveShoppingList(list);
          updateShoppingBadge();
          openShoppingModal();
        }
      });
    });

    document.getElementById('copyShopListBtn')?.addEventListener('click', async () => {
      const text = grouped
        .map((g) => `${g.aisle.toUpperCase()}:\n` + g.items.filter((i) => !i.done).map((i) => `- ${i.name}${i.grams ? ` (${i.grams} ${i.unit || 'g'})` : ''}`).join('\n'))
        .filter((blk) => blk.includes('- '))
        .join('\n\n');
      try {
        await navigator.clipboard.writeText(text || 'Lista zakupów FitBestia jest pusta.');
        showToast('Skopiowano listę zakupów do schowka!');
      } catch {
        showToast('Nie udało się skopiować automatycznie.');
      }
    });

    document.getElementById('clearDoneShopBtn')?.addEventListener('click', () => {
      FitStorage.saveShoppingList(FitStorage.getShoppingList().filter((x) => !x.done));
      updateShoppingBadge();
      openShoppingModal();
    });

    document.getElementById('clearAllShopBtn')?.addEventListener('click', () => {
      FitStorage.saveShoppingList([]);
      updateShoppingBadge();
      openShoppingModal();
    });
  }

  function openWorkoutModal() {
    const presets = FitMealsData.WORKOUT_PRESETS || [];
    const weight = Number(state.profile.weight_kg || 75);
    const windows = window.FitCoach?.getWorkoutNutritionWindows ? FitCoach.getWorkoutNutritionWindows(state.profile) : null;

    openModal(`
      <h2>Dodaj trening (Cardio / Aktywność)</h2>
      <p class="muted-small">Spalone kalorie wyliczane ze wzoru MET pod Twoją wagę (${weight} kg).</p>

      <div class="preset-chips">
        ${presets.map((p, idx) => `
          <button type="button" class="chip-btn" data-workout-preset="${idx}">
            ${FitIcons.workoutIcon(p.id)}
            <span>${escapeHtml(p.label || p.name)}</span>
          </button>
        `).join('')}
      </div>

      <form id="workoutForm" class="calc-form" style="margin-top:12px;">
        <label class="field"><span>Rodzaj aktywności</span><input id="wkName" type="text" value="Bieganie / Kardio" required></label>
        <div class="form-row two-col">
          <label class="field"><span>Czas (minuty)</span><input id="wkMinutes" type="number" min="5" max="360" value="45" required></label>
          <label class="field"><span>Spalone kcal</span><input id="wkKcal" type="number" min="10" max="3000" value="${Math.round(weight * 0.14 * 45)}" required></label>
        </div>
        ${windows ? `
          <div class="calc-preview" style="font-size:12px;">
            <strong>Po treningu:</strong> ${escapeHtml(windows.postWorkout.example || '')}
          </div>
        ` : ''}
        <button class="btn-primary full" type="submit">Zapisz aktywność do dnia</button>
      </form>
    `);

    let currentMet = 7.5;
    const recalcKcal = () => {
      const mins = Number(document.getElementById('wkMinutes').value || 0);
      document.getElementById('wkKcal').value = Math.round(currentMet * 3.5 * weight / 200 * mins);
    };

    document.querySelectorAll('[data-workout-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[Number(btn.dataset.workoutPreset)];
        document.getElementById('wkName').value = p.label || p.name;
        currentMet = p.met;
        recalcKcal();
        document.querySelectorAll('[data-workout-preset]').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.getElementById('wkMinutes').addEventListener('input', recalcKcal);

    document.getElementById('workoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const list = FitStorage.getWorkoutsByDate(state.selectedDate);
      list.push({
        id: 'wk-' + Date.now(),
        name: document.getElementById('wkName').value.trim(),
        minutes: Number(document.getElementById('wkMinutes').value),
        kcal: Number(document.getElementById('wkKcal').value)
      });
      state.workouts = FitStorage.saveWorkoutsByDate(state.selectedDate, list);
      renderDiary();
      closeModal();
      showToast('Dodano trening do dziennika!');
    });
  }

  function openManageSupplementsModal() {
    const list = FitStorage.getSupplementCatalog();
    openModal(`
      <h2>Zarządzaj suplementacją</h2>
      <p class="muted-small">Dostosuj swój codzienny stack suplementacyjny i dawki.</p>

      <div class="recipe-steps" style="margin-top:12px;">
        ${list.map((s, idx) => `
          <div class="step-item" style="justify-content:space-between; align-items:center;">
            <span><strong>${escapeHtml(s.name)}</strong> <span class="muted-small">(${escapeHtml(s.dose)})</span></span>
            <button type="button" class="entry-del" data-del-supp="${idx}">&times;</button>
          </div>
        `).join('')}
      </div>

      <form id="addSuppForm" class="calc-form" style="margin-top:12px;">
        <div class="form-row two-col">
          <label class="field"><span>Nazwa</span><input id="newSuppName" type="text" placeholder="np. Ashwagandha KSM-66" required></label>
          <label class="field"><span>Dawka</span><input id="newSuppDose" type="text" placeholder="np. 500 mg" required></label>
        </div>
        <button class="btn-primary full" type="submit">Dodaj suplement do listy</button>
      </form>
    `);

    document.querySelectorAll('[data-del-supp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = FitStorage.getSupplementCatalog();
        next.splice(Number(btn.dataset.delSupp), 1);
        FitStorage.saveSupplementCatalog(next);
        renderDiary();
        openManageSupplementsModal();
      });
    });

    document.getElementById('addSuppForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newSuppName').value.trim();
      const dose = document.getElementById('newSuppDose').value.trim();
      if (!name) return;
      const next = FitStorage.getSupplementCatalog();
      next.push({ id: 'supp-' + Date.now(), name, dose });
      FitStorage.saveSupplementCatalog(next);
      renderDiary();
      openManageSupplementsModal();
    });
  }

  function buildCurrentAutoPlan() {
    const eff = getEffectiveTargets();
    const cfg = state.autoPlanConfig || {};
    const mealsPerDay = Number(cfg.mealsPerDay || state.profile.meals_per_day || 4);
    const lockedItems = {};
    if (state.autoPlanDraft && Array.isArray(state.autoPlanDraft.items)) {
      state.autoPlanDraft.items.forEach((it) => {
        if (it.locked) {
          lockedItems[it.slot] = it;
        }
      });
    }

    const plan = FitPlanner.buildOptimizedDayPlan(state.profile, getAllMeals(), {
      targetKcal: eff.kcal,
      targetProtein: eff.protein,
      targetCarbs: eff.carbs,
      targetFat: eff.fat,
      mealsPerDay,
      dietMode: cfg.dietMode || state.profile.diet_style || 'balanced',
      exclusions: cfg.exclusions || [],
      lockedItems,
      seed: Math.floor(Math.random() * 10000)
    });

    state.autoPlanDraft = plan;
    state.swapSlotIdx = null;
    return plan;
  }

  function openAutoPlanModal(keepCurrentDraft = false) {
    if (!keepCurrentDraft || !state.autoPlanDraft) {
      buildCurrentAutoPlan();
    }
    renderAutoPlanModalBody();
  }

  function renderAutoPlanModalBody() {
    const plan = state.autoPlanDraft;
    if (!plan) return;
    const cfg = state.autoPlanConfig || {};
    const dietMode = cfg.dietMode || state.profile.diet_style || 'balanced';
    const exclusions = cfg.exclusions || [];
    const mealsPerDay = Number(cfg.mealsPerDay || state.profile.meals_per_day || 4);
    const totals = plan.totals;
    const targets = plan.targets;
    const diffKcal = Math.round(totals.kcal - targets.kcal);
    const absDiff = Math.abs(diffKcal);
    const accuracyTone = absDiff <= 25 ? 'emerald' : absDiff <= 70 ? 'sky' : 'amber';
    const dietStyles = window.FitCoach?.getDietStyles ? FitCoach.getDietStyles() : [
      { id: 'balanced', label: 'Zbilansowana' },
      { id: 'high_protein', label: 'Wysokobiałkowa' },
      { id: 'low_carb', label: 'Low-Carb' },
      { id: 'keto', label: 'Keto' }
    ];
    const gapProt = Math.max(0, targets.protein - totals.protein);
    const boosters = (absDiff > 45 || gapProt > 12) && window.FitCoach?.findMicroBoosters
      ? FitCoach.findMicroBoosters({
          gapKcal: targets.kcal - totals.kcal,
          gapProtein: targets.protein - totals.protein,
          gapCarbs: targets.carbs - totals.carbs,
          gapFat: targets.fat - totals.fat
        })
      : [];

    let swapDrawerHtml = '';
    if (state.swapSlotIdx !== null && plan.items[state.swapSlotIdx]) {
      const targetItem = plan.items[state.swapSlotIdx];
      const candidates = FitPlanner.getReplacementCandidates(targetItem, getAllMeals(), plan.items, {
        dietMode,
        exclusions
      });
      swapDrawerHtml = `
        <div class="autoplan-swap-drawer card" style="margin-bottom:12px;">
          <div class="section-head" style="margin-bottom:8px;">
            <div>
              <strong>Zamiana: ${escapeHtml(targetItem.slotLabel)}</strong>
              <div class="muted-xs">Wybierz inny posiłek przeskalowany do ~${targetItem.kcal} kcal</div>
            </div>
            <button id="closeSwapDrawerBtn" class="mini-btn" type="button">Zamknij</button>
          </div>
          <div class="swap-candidates-list">
            ${candidates.map((c, idx) => `
              <button type="button" class="swap-cand-row" data-pick-swap="${idx}">
                <div style="text-align:left; flex:1; min-width:0;">
                  <div class="swap-cand-title">${escapeHtml(c.meal.title)}</div>
                  <div class="muted-xs">${c.preview.scaleLabel} · B ${c.preview.protein}g · W ${c.preview.carbs}g · T ${c.preview.fat}g</div>
                </div>
                <span class="badge kcal">${c.preview.kcal} kcal</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    openModal(`
      <div class="modal-header-row">
        <h2>Auto-Jadłospis PRO</h2>
        <span class="badge ${accuracyTone}">${diffKcal > 0 ? '+' : ''}${diffKcal} kcal vs cel</span>
      </div>
      <p class="muted-small">Inteligentnie skalowany pod Twój cel <strong>${targets.kcal} kcal</strong> (B ${targets.protein}g · W ${targets.carbs}g · T ${targets.fat}g).</p>

      <div class="autoplan-controls">
        <div class="autoplan-ctrl-row">
          <select id="apDietSelect" class="compact-select" aria-label="Styl diety">
            ${dietStyles.map((d) => `<option value="${d.id}" ${dietMode === d.id ? 'selected' : ''}>${escapeHtml(d.label)}</option>`).join('')}
            <option value="vegetarian" ${dietMode === 'vegetarian' ? 'selected' : ''}>Wegetariańska</option>
          </select>
          <select id="apMealsCountSelect" class="compact-select" aria-label="Liczba posiłków">
            <option value="3" ${mealsPerDay === 3 ? 'selected' : ''}>3 posiłki</option>
            <option value="4" ${mealsPerDay === 4 ? 'selected' : ''}>4 posiłki</option>
            <option value="5" ${mealsPerDay === 5 ? 'selected' : ''}>5 posiłków</option>
          </select>
        </div>
        <div class="pills-scroll" style="margin-top:8px;">
          ${Object.entries(ALLERGEN_LABELS).map(([key, label]) => `
            <button type="button" class="tag-chip ${exclusions.includes(key) ? 'active' : ''}" data-ap-excl="${key}">${escapeHtml(label)}</button>
          `).join('')}
        </div>
      </div>

      <div class="detail-section" style="margin-top:10px;">
        <div class="calc-preview autoplan-summary-box">
          <div class="autoplan-sum-head">
            <span>Suma zestawu: <strong style="color:var(--brand-bright);">${totals.kcal} kcal</strong> <span class="muted-xs">/ ${targets.kcal} kcal</span></span>
            <span class="muted-xs">Błonnik: ${totals.fiber} g</span>
          </div>
          <div class="preview-grid" style="margin-top:8px;">
            <div><span>Białko</span><strong style="color:var(--protein);">${totals.protein} / ${targets.protein} g</strong></div>
            <div><span>Węgle</span><strong style="color:var(--carbs);">${totals.carbs} / ${targets.carbs} g</strong></div>
            <div><span>Tłuszcz</span><strong style="color:var(--fat);">${totals.fat} / ${targets.fat} g</strong></div>
          </div>
        </div>
      </div>

      ${swapDrawerHtml}

      <div class="autoplan-list">
        ${plan.items.map((item, idx) => `
          <div class="autoplan-meal-card ${item.locked ? 'is-locked' : ''}">
            <div class="autoplan-meal-top">
              <div class="ico-inline" style="flex:1; min-width:0;">
                ${FitIcons.mealDishBadge(item.baseMeal || item, 19)}
                <div style="min-width:0;">
                  <div class="autoplan-slot-kicker">${escapeHtml(item.slotLabel)} · <span class="scale-pill">${escapeHtml(item.scaleLabel || (item.scale + 'x'))}</span></div>
                  <div class="autoplan-meal-name">${escapeHtml(item.title)}</div>
                  <div class="muted-small">B ${item.protein}g · W ${item.carbs}g · T ${item.fat}g · ~${item.prepMinutes || 15} min</div>
                </div>
              </div>
              <span class="badge kcal">${item.kcal} kcal</span>
            </div>
            <div class="autoplan-meal-actions">
              <div class="scale-stepper">
                <button type="button" class="step-mini-btn" data-ap-scale="${idx}" data-delta="-0.15">${FitIcons.svg('minus', 12)}</button>
                <span class="step-scale-val">${item.scale}x</span>
                <button type="button" class="step-mini-btn" data-ap-scale="${idx}" data-delta="0.15">${FitIcons.svg('plus', 12)}</button>
              </div>
              <div class="chips-row">
                <button type="button" class="mini-btn" data-ap-open="${idx}">Przepis</button>
                <button type="button" class="mini-btn" data-ap-swap="${idx}">${FitIcons.svg('swap', 12)} <span>Zamień</span></button>
                <button type="button" class="mini-btn ${item.locked ? 'primary' : ''}" data-ap-lock="${idx}" title="Zablokuj posiłek przy losowaniu">
                  ${FitIcons.svg(item.locked ? 'lock' : 'unlock', 12)}
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      ${boosters.length ? `
        <div class="calc-preview" style="margin-top:10px; font-size:12px;">
          <strong>Podpowiedź Trenera (dopińanie makro):</strong> ${escapeHtml(boosters[0].name)} (${boosters[0].unitLabel}) -> +${boosters[0].kcal} kcal (B ${boosters[0].protein}g · W ${boosters[0].carbs}g · T ${boosters[0].fat}g)
        </div>
      ` : ''}

      <label class="toggle-row" style="margin-top:12px;">
        <span class="muted-small">Zastąp obecne wpisy z dnia ${formatDateLabel(state.selectedDate)} (zamiast dopisywać)</span>
        <input id="apReplaceDayCb" type="checkbox" style="width:18px; height:18px;">
      </label>

      <div class="form-row two-col" style="margin-top:10px;">
        <button id="rerollAutoPlanBtn" class="btn-secondary" type="button">${FitIcons.svg('shuffle', 15)} <span>Losuj inne</span></button>
        <button id="shopAutoPlanBtn" class="btn-secondary" type="button">${FitIcons.svg('cart', 15)} <span>Do zakupów</span></button>
      </div>
      <button id="applyAutoPlanBtn" class="btn-primary full" type="button" style="margin-top:8px;">
        ${FitIcons.svg('bolt', 16)}
        <span>Wstaw cały dzień (${totals.kcal} kcal) do dziennika</span>
      </button>
    `);

    document.getElementById('apDietSelect')?.addEventListener('change', (e) => {
      state.autoPlanConfig = FitStorage.saveAutoPlanConfig({ ...state.autoPlanConfig, dietMode: e.target.value });
      buildCurrentAutoPlan();
      renderAutoPlanModalBody();
    });

    document.getElementById('apMealsCountSelect')?.addEventListener('change', (e) => {
      state.autoPlanConfig = FitStorage.saveAutoPlanConfig({ ...state.autoPlanConfig, mealsPerDay: Number(e.target.value) });
      buildCurrentAutoPlan();
      renderAutoPlanModalBody();
    });

    document.querySelectorAll('[data-ap-excl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.apExcl;
        const curr = new Set(state.autoPlanConfig.exclusions || []);
        if (curr.has(key)) curr.delete(key);
        else curr.add(key);
        state.autoPlanConfig = FitStorage.saveAutoPlanConfig({ ...state.autoPlanConfig, exclusions: Array.from(curr) });
        buildCurrentAutoPlan();
        renderAutoPlanModalBody();
      });
    });

    document.querySelectorAll('[data-ap-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.apScale);
        const delta = Number(btn.dataset.delta);
        const item = state.autoPlanDraft.items[idx];
        const base = item.baseMeal || item;
        const nextScale = Math.max(0.5, Math.min(2.5, Math.round((item.scale + delta) * 20) / 20));
        const slotMeta = { slot: item.slot, diarySlot: item.diarySlot, label: item.slotLabel, pct: item.targetPct };
        const updated = FitPlanner.scaleMeal ? FitPlanner.scaleMeal(base, nextScale, slotMeta) : null;
        if (updated) {
          state.autoPlanDraft.items[idx] = { ...updated, locked: true };
          state.autoPlanDraft.totals = FitPlanner.computeTotals(state.autoPlanDraft.items, state.autoPlanDraft.targets);
          renderAutoPlanModalBody();
        }
      });
    });

    document.querySelectorAll('[data-ap-lock]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.apLock);
        state.autoPlanDraft.items[idx].locked = !state.autoPlanDraft.items[idx].locked;
        renderAutoPlanModalBody();
      });
    });

    document.querySelectorAll('[data-ap-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.apOpen);
        const item = state.autoPlanDraft.items[idx];
        openMealDetailModal(item.baseMeal || item, item.scale || 1);
      });
    });

    document.querySelectorAll('[data-ap-swap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.apSwap);
        state.swapSlotIdx = state.swapSlotIdx === idx ? null : idx;
        renderAutoPlanModalBody();
      });
    });

    document.getElementById('closeSwapDrawerBtn')?.addEventListener('click', () => {
      state.swapSlotIdx = null;
      renderAutoPlanModalBody();
    });

    document.querySelectorAll('[data-pick-swap]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = state.swapSlotIdx;
        if (idx === null || !plan.items[idx]) return;
        const targetItem = plan.items[idx];
        const candidates = FitPlanner.getReplacementCandidates(targetItem, getAllMeals(), plan.items, {
          dietMode,
          exclusions
        });
        const chosen = candidates[Number(btn.dataset.pickSwap)];
        if (chosen) {
          state.autoPlanDraft.items[idx] = { ...chosen.preview, locked: true };
          const rebalanced = FitPlanner.rebalancePlanItems(state.autoPlanDraft.items, state.autoPlanDraft.targets);
          state.autoPlanDraft.items = rebalanced.items;
          state.autoPlanDraft.totals = rebalanced.totals;
          state.swapSlotIdx = null;
          renderAutoPlanModalBody();
          showToast(`Podmieniono ${targetItem.slotLabel}!`);
        }
      });
    });

    document.getElementById('rerollAutoPlanBtn').addEventListener('click', () => {
      buildCurrentAutoPlan();
      renderAutoPlanModalBody();
    });

    document.getElementById('shopAutoPlanBtn').addEventListener('click', () => {
      const ings = plan.items.flatMap((m) => (m.ingredients || []));
      FitStorage.addShoppingItems(ings);
      updateShoppingBadge();
      showToast('Dodano dokładnie przeskalowane składniki do zakupów!');
    });

    document.getElementById('applyAutoPlanBtn').addEventListener('click', async () => {
      if (document.getElementById('apReplaceDayCb')?.checked) {
        await FitAPI.clearDiaryDate(state.selectedDate);
      }
      for (const item of plan.items) {
        await FitAPI.addDiaryEntry({
          entry_date: state.selectedDate,
          meal_slot: item.diarySlot || item.slot,
          name: item.scale && item.scale !== 1 ? `${item.title} (${item.scaleLabel})` : item.title,
          brand: 'FitBestia Jadłospis',
          grams: Math.round(350 * (item.scale || 1)),
          kcal: item.kcal,
          protein_g: item.protein,
          carbs_g: item.carbs,
          sugar_g: Math.round(item.carbs * 0.14),
          fat_g: item.fat,
          fiber_g: item.fiber || 5,
          salt_g: 0.9
        });
      }
      await loadDiary();
      closeModal();
      showToast(`Wstawiono zbilansowany dzień (${plan.totals.kcal} kcal)!`);
    });
  }

  async function loadDiary() {
    const res = await FitAPI.getDiary(state.selectedDate);
    state.entries = res.entries || [];
    state.waterMl = res.water_ml || 0;
    state.workouts = FitStorage.getWorkoutsByDate(state.selectedDate);
    state.steps = FitStorage.getStepsByDate(state.selectedDate);
    state.checkedSupps = FitStorage.getSupplementsByDate(state.selectedDate);
    renderDiary();
    renderWater();
  }

  function renderWater() {
    const eff = getEffectiveTargets();
    const targetWater = eff.water;
    const pct = Math.min(100, Math.round((state.waterMl / Math.max(1, targetWater)) * 100));

    const elCurrent = document.getElementById('progressWaterCurrent');
    const elTarget = document.getElementById('progressWaterTarget');
    const elFill = document.getElementById('waterMeterFill');
    if (elCurrent) elCurrent.textContent = state.waterMl + ' ml';
    if (elTarget) elTarget.textContent = targetWater;
    if (elFill) elFill.style.height = pct + '%';

    const dCurr = document.getElementById('diaryWaterCurrent');
    const dTarget = document.getElementById('diaryWaterTarget');
    const dFill = document.getElementById('diaryWaterFill');
    if (dCurr) dCurr.textContent = state.waterMl;
    if (dTarget) dTarget.textContent = targetWater;
    if (dFill) dFill.style.height = pct + '%';
  }

  function renderDiary() {
    document.getElementById('diaryDateInput').value = state.selectedDate;
    document.getElementById('diaryDateLabel').textContent = formatDateLabel(state.selectedDate);

    const eff = getEffectiveTargets();
    const totals = state.entries.reduce(
      (acc, e) => {
        acc.kcal += Number(e.kcal || 0);
        acc.protein += Number(e.protein_g || 0);
        acc.carbs += Number(e.carbs_g || 0);
        acc.sugar += Number(e.sugar_g || 0);
        acc.fat += Number(e.fat_g || 0);
        acc.fiber += Number(e.fiber_g || 0);
        acc.salt += Number(e.salt_g || 0);
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, sugar: 0, fat: 0, fiber: 0, salt: 0 }
    );

    const burnedFromWorkouts = state.workouts.reduce((s, w) => s + Number(w.kcal || 0), 0);
    const burnedFromSteps = Math.round(state.steps * 0.035);
    const burned = burnedFromWorkouts + burnedFromSteps;

    const eaten = Math.round(totals.kcal);
    const target = eff.kcal;
    const effectiveTarget = target + Math.round(burned * 0.5);
    const remaining = effectiveTarget - eaten;
    const pct = Math.min(100, Math.round((eaten / Math.max(1, effectiveTarget)) * 100));

    const remEl = document.getElementById('kcalRemaining');
    const remLabel = document.getElementById('kcalRemainingLabel');
    if (remEl && remLabel) {
      if (remaining >= 0) {
        animateNumber(remEl, remaining);
        remEl.classList.remove('is-over');
        remLabel.classList.remove('is-over');
        remLabel.textContent = 'Kalorie pozostałe';
      } else {
        animateNumber(remEl, Math.abs(remaining));
        remEl.classList.add('is-over');
        remLabel.classList.add('is-over');
        remLabel.textContent = 'kcal ponad cel';
      }
    }

    const tEl = document.getElementById('kcalTargetDisplay');
    const eEl = document.getElementById('kcalEatenDisplay');
    const bEl = document.getElementById('kcalBurnedDisplay');
    const bWrap = document.getElementById('kcalBurnWrap');
    if (tEl) tEl.textContent = effectiveTarget;
    if (eEl) eEl.textContent = eaten;
    const burnHalf = Math.round(burned * 0.5);
    if (bEl) bEl.textContent = burnHalf;
    if (bWrap) bWrap.classList.toggle('hidden', burnHalf <= 0);

    const cyclePill = document.getElementById('coachDayCyclePill');
    if (cyclePill) {
      if (eff.isCycling) {
        cyclePill.textContent = eff.modeLabel;
        cyclePill.classList.remove('hidden');
      } else {
        cyclePill.classList.add('hidden');
      }
    }

    const ringEl = document.getElementById('kcalRingProgress');
    if (ringEl) {
      const mainCirc = 2 * Math.PI * 36;
      const ratio = Math.min(1, Math.max(0, eaten / Math.max(1, effectiveTarget)));
      ringEl.style.strokeDasharray = mainCirc.toFixed(2);
      ringEl.style.strokeDashoffset = (mainCirc * (1 - ratio)).toFixed(2);
      ringEl.style.stroke = remaining < 0 ? '#ff453a' : 'var(--brand-bright)';
    }
    const pctEl = document.getElementById('kcalRingPct');
    if (pctEl) pctEl.textContent = pct + '%';

    const pTarget = eff.protein;
    const cTarget = eff.carbs;
    const fTarget = eff.fat;
    const fibTarget = eff.fiber;

    const pValEl = document.getElementById('proteinVal');
    const cValEl = document.getElementById('carbsVal');
    const fValEl = document.getElementById('fatVal');
    if (pValEl) pValEl.textContent = `${Math.round(totals.protein)}/${pTarget}g`;
    if (cValEl) cValEl.textContent = `${Math.round(totals.carbs)}/${cTarget}g`;
    if (fValEl) fValEl.textContent = `${Math.round(totals.fat)}/${fTarget}g`;

    const pLeftEl = document.getElementById('proteinLeftVal');
    const cLeftEl = document.getElementById('carbsLeftVal');
    const fLeftEl = document.getElementById('fatLeftVal');
    if (pLeftEl) pLeftEl.textContent = `${Math.max(0, Math.round(pTarget - totals.protein))}g`;
    if (cLeftEl) cLeftEl.textContent = `${Math.max(0, Math.round(cTarget - totals.carbs))}g`;
    if (fLeftEl) fLeftEl.textContent = `${Math.max(0, Math.round(fTarget - totals.fat))}g`;

    const miniCircum = 2 * Math.PI * 15;
    const setMiniRing = (arcId, val, cap) => {
      const rPct = Math.min(100, Math.max(0, Math.round((val / Math.max(1, cap)) * 100)));
      const aEl = document.getElementById(arcId);
      if (aEl) {
        aEl.style.strokeDasharray = miniCircum.toFixed(2);
        aEl.style.strokeDashoffset = (miniCircum * (1 - rPct / 100)).toFixed(2);
      }
    };
    setMiniRing('pMiniArc', totals.protein, pTarget);
    setMiniRing('cMiniArc', totals.carbs, cTarget);
    setMiniRing('fMiniArc', totals.fat, fTarget);

    const weekStrip = document.getElementById('weekDayStrip');
    if (weekStrip) {
      const dayNames = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'];
      const baseDt = new Date(state.selectedDate + 'T12:00:00');
      const items = [];
      for (let d = -3; d <= 3; d++) {
        const dt = new Date(baseDt);
        dt.setDate(dt.getDate() + d);
        const iso = dt.toISOString().slice(0, 10);
        const lbl = dayNames[dt.getDay()];
        const num = dt.getDate();
        const isSel = iso === state.selectedDate;
        const isToday = iso === todayIso();
        items.push(`
          <button type="button" class="ios-day-pill ${isSel ? 'active' : ''} ${isToday ? 'is-today' : ''}" data-pick-iso="${iso}">
            <span>${lbl}</span>
            <strong>${num}</strong>
          </button>
        `);
      }
      weekStrip.innerHTML = items.join('');
      weekStrip.querySelectorAll('[data-pick-iso]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedDate = btn.dataset.pickIso;
          FitStorage.saveUiState({ selectedDate: state.selectedDate });
          loadDiary();
        });
      });
    }

    if (window.FitOverlay?.syncHud) {
      FitOverlay.syncHud({
        remaining,
        remainingLabel: remaining >= 0 ? 'kcal zostało' : 'kcal ponad cel',
        protein: totals.protein,
        carbs: totals.carbs,
        fat: totals.fat,
        pct
      });
    }

    const inspectBreakdown = () => {
      window.FitOverlay?.openMacroBreakdownOverlay?.({
        eaten,
        target: effectiveTarget,
        protein: totals.protein,
        pTarget,
        carbs: totals.carbs,
        cTarget,
        fat: totals.fat,
        fTarget,
        entries: state.entries,
        slots: getDiarySlots()
      });
    };
    const arcTrig = document.getElementById('v5ArcTrigger');
    if (arcTrig) {
      arcTrig.style.cursor = 'pointer';
      arcTrig.onclick = inspectBreakdown;
    }
    document.querySelectorAll('#legacyHeroWrap .ios-macro-card').forEach((tile) => {
      tile.style.cursor = 'pointer';
      tile.onclick = inspectBreakdown;
    });

    const scoreObj = FitPlanner.calculateDayScore({
      eatenKcal: eaten,
      targetKcal: target,
      proteinG: totals.protein,
      targetProteinG: pTarget,
      fiberG: totals.fiber,
      targetFiberG: fibTarget,
      waterMl: state.waterMl,
      targetWaterMl: eff.water,
      workoutsCount: state.workouts.length,
      steps: state.steps
    });
    animateNumber(document.getElementById('dayScoreValue'), scoreObj.score);
    const labelEl = document.getElementById('dayScoreLabel');
    if (labelEl) {
      labelEl.textContent = scoreObj.label;
      labelEl.style.color = scoreObj.color;
    }

    const streak = FitPlanner.calculateStreak(FitStorage.getAllDiary());
    const streakValEl = document.getElementById('streakValue');
    streakValEl.textContent = `${streak} ${streak === 1 ? 'dzień' : 'dni'}`;
    const progressStreakEl = document.getElementById('progressStreakBadge');
    if (progressStreakEl) progressStreakEl.textContent = streakValEl.textContent;

    const stepsTarget = Number(state.profile.activity_level) >= 1.55 ? 10000 : 8000;
    document.getElementById('diaryStepsDisplay').textContent = state.steps;
    document.getElementById('diaryStepsTarget').textContent = stepsTarget;
    document.getElementById('diaryStepsFill').style.width = Math.min(100, Math.round((state.steps / stepsTarget) * 100)) + '%';

    const wkEl = document.getElementById('diaryWorkoutsList');
    if (wkEl) {
      wkEl.innerHTML = state.workouts.map((w, idx) => `
        <div class="workout-pill">
          <span class="ico-inline">${FitIcons.workoutIcon('run')} <span>${escapeHtml(w.name)} (${w.minutes}m · -${w.kcal} kcal)</span></span>
          <button type="button" data-del-wk="${idx}">&times;</button>
        </div>
      `).join('');
      wkEl.querySelectorAll('[data-del-wk]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const list = FitStorage.getWorkoutsByDate(state.selectedDate);
          list.splice(Number(btn.dataset.delWk), 1);
          state.workouts = FitStorage.saveWorkoutsByDate(state.selectedDate, list);
          renderDiary();
        });
      });
    }

    const hintEl = document.getElementById('smartRecommendHint');
    if (hintEl) {
      const remP = Math.max(0, Math.round(pTarget - totals.protein));
      hintEl.textContent = remaining > 120
        ? `Zostało ${remaining} kcal i ${remP} g białka — zobacz dopasowane dania i boostery`
        : 'Budżet domknięty — zobacz lekkie boostery białka i błonnika';
    }

    const suppList = FitStorage.getSupplementCatalog();
    const suppStrip = document.getElementById('supplementsStrip');
    suppStrip.innerHTML = suppList.map((s) => {
      const done = state.checkedSupps.includes(s.id);
      return `
        <button type="button" class="supp-pill ${done ? 'done' : ''}" data-supp-id="${escapeHtml(s.id)}">
          <span class="supp-check">${done ? FitIcons.svg('check', 12) : ''}</span>
          <span style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(s.name)} <small>${escapeHtml(s.dose)}</small></span>
        </button>
      `;
    }).join('');
    suppStrip.querySelectorAll('[data-supp-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.FitOverlay?.hapticTap?.(6);
        state.checkedSupps = FitStorage.toggleSupplementForDate(state.selectedDate, btn.dataset.suppId);
        renderDiary();
      });
    });

    const slotsContainer = document.getElementById('mealSlotsContainer');
    const activeSlots = getDiarySlots();

    slotsContainer.innerHTML = activeSlots.map((slot) => {
      const items = state.entries.filter((e) => {
        const s = e.meal_slot === 'second_breakfast' ? 'snack2' : (e.meal_slot || 'lunch');
        return s === slot.key;
      });
      const slotKcal = Math.round(items.reduce((s, x) => s + Number(x.kcal || 0), 0));
      const slotP = Math.round(items.reduce((s, x) => s + Number(x.protein_g || 0), 0));
      const isEmpty = items.length === 0;

      return `
        <div class="slot-card ${isEmpty ? 'is-empty' : 'has-items'}">
          <div class="slot-head">
            <div class="slot-title">
              <span class="ico-badge ${isEmpty ? '' : 'brand'}">${FitIcons.svg(slot.icon, 15)}</span>
              <div>
                <strong>${escapeHtml(slot.label)}</strong>
                <div class="muted-xs">${isEmpty ? 'Pusto · dodaj lub zeskanuj' : `${slotKcal} kcal${slotP > 0 ? ` · B ${slotP}g` : ''}`}</div>
              </div>
            </div>
            <div class="chips-row">
              <button class="slot-copy-btn" data-copy-slot="${slot.key}" title="Kopiuj tę porę z wczoraj" type="button">
                ${FitIcons.svg('copy', 12)}
              </button>
              <button class="mini-add-btn" data-add-slot="${slot.key}" type="button">
                ${FitIcons.svg('plus', 13)}
                <span>Dodaj</span>
              </button>
            </div>
          </div>
          ${isEmpty ? '' : `
            <div class="slot-items">
              ${items.map((item) => `
                <div class="entry-row" data-edit-entry="${item.id}">
                  <div class="entry-main">
                    <div class="entry-name">${escapeHtml(item.name)}</div>
                    <div class="entry-meta">${item.grams}g · B ${Math.round(item.protein_g)}g · W ${Math.round(item.carbs_g)}g · T ${Math.round(item.fat_g)}g</div>
                  </div>
                  <div class="entry-right">
                    <strong>${Math.round(item.kcal)} kcal</strong>
                    <button class="entry-del" data-del-id="${item.id}" aria-label="Usuń wpis" type="button">&times;</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `;
    }).join('');

    slotsContainer.querySelectorAll('[data-add-slot]').forEach((btn) => {
      btn.addEventListener('click', () => openAddFoodModal(btn.dataset.addSlot));
    });

    slotsContainer.querySelectorAll('[data-copy-slot]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const slotKey = btn.dataset.copySlot;
        const yesterday = shiftDate(state.selectedDate, -1);
        const count = await FitAPI.copyDay(yesterday, state.selectedDate, slotKey);
        if (count > 0) {
          await loadDiary();
          showToast(`Skopiowano ${count} pozycji do ${SLOT_META[slotKey]?.label || slotKey}!`);
        } else {
          showToast('Wczoraj nie było wpisów dla tej pory dnia.');
        }
      });
    });

    slotsContainer.querySelectorAll('[data-edit-entry]').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-del-id]')) return;
        const id = row.dataset.editEntry;
        const entry = state.entries.find((x) => String(x.id) === String(id));
        if (entry) openEditEntryModal(entry);
      });
    });

    slotsContainer.querySelectorAll('[data-del-id]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const removed = await FitAPI.deleteDiaryEntry(state.selectedDate, btn.dataset.delId);
        await loadDiary();
        if (removed) {
          showUndoToast(`Usunięto "${removed.name}"`, removed, async (restored) => {
            await FitAPI.addDiaryEntry({ ...restored, entry_date: state.selectedDate });
            await loadDiary();
            showToast('Przywrócono wpis!');
          });
        } else {
          showToast('Usunięto wpis z dziennika.');
        }
      });
    });
    broadcastSnapshot();
  }

  function openSmartRecommendModal() {
    const eff = getEffectiveTargets();
    const totals = state.entries.reduce(
      (acc, e) => {
        acc.kcal += Number(e.kcal || 0);
        acc.protein += Number(e.protein_g || 0);
        acc.carbs += Number(e.carbs_g || 0);
        acc.fat += Number(e.fat_g || 0);
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0 }
    );
    const remainingKcal = Math.max(80, Math.round(eff.kcal - totals.kcal));
    const remainingProtein = Math.max(0, Math.round(eff.protein - totals.protein));
    const remainingCarbs = Math.max(0, Math.round(eff.carbs - totals.carbs));
    const remainingFat = Math.max(0, Math.round(eff.fat - totals.fat));

    const suggestions = FitPlanner.recommendForRemaining({
      remainingKcal,
      remainingProtein,
      allMeals: getAllMeals()
    });
    const boosters = window.FitCoach?.findMicroBoosters
      ? FitCoach.findMicroBoosters({
          gapKcal: remainingKcal,
          gapProtein: remainingProtein,
          gapCarbs: remainingCarbs,
          gapFat: remainingFat
        })
      : [];

    openModal(`
      <h2>Co jeszcze zjeść dzisiaj?</h2>
      <p class="muted-small">Zostało: <strong>${remainingKcal} kcal</strong> · B <strong>${remainingProtein}g</strong> · W ${remainingCarbs}g · T ${remainingFat}g</p>

      ${boosters.length ? `
        <div class="detail-section">
          <h3>Szybkie mikro-boostery do 150 kcal / wysokie białko</h3>
          <div class="quick-food-list">
            ${boosters.slice(0, 3).map((b, idx) => `
              <div class="quick-food-row" data-add-booster="${idx}">
                <div>
                  <strong>${escapeHtml(b.name)}</strong>
                  <div class="muted-small">${escapeHtml(b.unitLabel)} · B ${b.protein}g · W ${b.carbs}g · T ${b.fat}g</div>
                </div>
                <span class="badge kcal">+ ${b.kcal} kcal</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="detail-section">
        <h3>Dopasowane posiłki z księgi (kliknij aby przeskalować lub dodać)</h3>
        <div class="recipe-steps">
          ${suggestions.map((m) => {
            const fitScale = Math.max(0.5, Math.min(2, Math.round((remainingKcal / Math.max(120, m.kcal)) * 4) / 4));
            const sKcal = Math.round(m.kcal * fitScale);
            const sP = Math.round(m.protein * fitScale);
            return `
              <div class="step-item" style="justify-content:space-between; align-items:center; cursor:pointer;" data-rec-slug="${escapeHtml(m.slug)}" data-rec-scale="${fitScale}">
                <div class="ico-inline" style="min-width:0; flex:1;">
                  ${FitIcons.mealDishBadge(m, 19)}
                  <div>
                    <strong>${escapeHtml(m.title)}</strong>
                    <div class="muted-small">${fitScale}x · ${sKcal} kcal · B ${sP}g</div>
                  </div>
                </div>
                <button type="button" class="mini-add-btn" data-quick-rec-slug="${escapeHtml(m.slug)}" data-quick-rec-scale="${fitScale}">Dodaj</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `);

    document.querySelectorAll('[data-add-booster]').forEach((row) => {
      row.addEventListener('click', async () => {
        const b = boosters[Number(row.dataset.addBooster)];
        if (!b) return;
        await FitAPI.addDiaryEntry({
          entry_date: state.selectedDate,
          meal_slot: 'snack',
          name: `${b.name} (${b.unitLabel})`,
          brand: 'FitBestia Booster',
          grams: b.grams,
          kcal: b.kcal,
          protein_g: b.protein,
          carbs_g: b.carbs,
          sugar_g: Math.round(b.carbs * 0.15),
          fat_g: b.fat,
          fiber_g: 1.5,
          salt_g: 0.2
        });
        await loadDiary();
        closeModal();
        showToast(`Dodano ${b.name} (${b.kcal} kcal)!`);
      });
    });

    document.querySelectorAll('[data-quick-rec-slug]').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const meal = getAllMeals().find((x) => x.slug === btn.dataset.quickRecSlug);
        const scale = Number(btn.dataset.quickRecScale || 1);
        if (!meal) return;
        await FitAPI.addDiaryEntry({
          entry_date: state.selectedDate,
          meal_slot: meal.category === 'breakfast' ? 'breakfast' : meal.category === 'lunch' ? 'lunch' : meal.category === 'dinner' ? 'dinner' : 'snack',
          name: scale !== 1 ? `${meal.title} (${scale}x)` : meal.title,
          brand: 'FitBestia Rekomendacja',
          grams: Math.round(320 * scale),
          kcal: Math.round(meal.kcal * scale),
          protein_g: Math.round(meal.protein * scale * 10) / 10,
          carbs_g: Math.round(meal.carbs * scale * 10) / 10,
          sugar_g: Math.round(meal.carbs * scale * 0.14),
          fat_g: Math.round(meal.fat * scale * 10) / 10,
          fiber_g: Math.round((meal.fiber || 5) * scale * 10) / 10,
          salt_g: 0.8
        });
        await loadDiary();
        closeModal();
        showToast(`Dodano "${meal.title}" (${scale}x)!`);
      });
    });

    document.querySelectorAll('[data-rec-slug]').forEach((row) => {
      row.addEventListener('click', () => {
        const meal = getAllMeals().find((x) => x.slug === row.dataset.recSlug);
        const scale = Number(row.dataset.recScale || 1);
        if (meal) openMealDetailModal(meal, scale);
      });
    });
  }

  function openCombosModal() {
    const combos = FitStorage.getCombos();
    const slots = getDiarySlots();
    openModal(`
      <h2>Ulubione Zestawy (Combos)</h2>
      <p class="muted-small">Zapisz produkty z dowolnej pory dnia jako gotowy zestaw 1 kliknięciem.</p>

      <div class="detail-section">
        <h3>Zapisz z dzisiejszego dziennika</h3>
        <div class="form-row two-col">
          ${slots.map((s) => `<button type="button" class="btn-secondary" data-save-combo-slot="${s.key}">Zapisz ${escapeHtml(s.label)}</button>`).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h3>Twoje zestawy (${combos.length})</h3>
        ${combos.length === 0 ? '<p class="muted-small">Brak zapisanych zestawów.</p>' : `
          <div class="recipe-steps">
            ${combos.map((c) => {
              const totalKcal = Math.round(c.items.reduce((s, x) => s + Number(x.kcal || 0), 0));
              return `
                <div class="step-item" style="justify-content:space-between; align-items:center;">
                  <div>
                    <strong>${escapeHtml(c.name)}</strong>
                    <div class="muted-small">${c.items.length} składniki · ${totalKcal} kcal</div>
                  </div>
                  <div class="chips-row">
                    <button type="button" class="mini-add-btn" data-apply-combo="${c.id}">Dodaj</button>
                    <button type="button" class="entry-del" data-del-combo="${c.id}">&times;</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `);

    document.querySelectorAll('[data-save-combo-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = btn.dataset.saveComboSlot;
        const items = state.entries.filter((e) => (e.meal_slot === 'second_breakfast' ? 'snack2' : e.meal_slot) === slot);
        if (!items.length) {
          showToast('Ta pora dnia jest pusta.');
          return;
        }
        const label = SLOT_META[slot]?.label || slot;
        FitStorage.saveCombo({
          name: `${label} (${items.map((i) => i.name.split(' ')[0]).slice(0, 2).join(' + ')})`,
          slot,
          items: items.map((i) => ({ ...i }))
        });
        showToast('Zapisano zestaw!');
        openCombosModal();
      });
    });

    document.querySelectorAll('[data-apply-combo]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const combo = FitStorage.getCombos().find((c) => c.id === btn.dataset.applyCombo);
        if (!combo) return;
        for (const it of combo.items) {
          await FitAPI.addDiaryEntry({ ...it, entry_date: state.selectedDate });
        }
        await loadDiary();
        closeModal();
        showToast(`Wstawiono zestaw "${combo.name}"!`);
      });
    });

    document.querySelectorAll('[data-del-combo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        FitStorage.deleteCombo(btn.dataset.delCombo);
        openCombosModal();
      });
    });
  }

  function openEditEntryModal(entry) {
    const slots = getDiarySlots();
    const currentSlot = entry.meal_slot === 'second_breakfast' ? 'snack2' : (entry.meal_slot || 'lunch');
    const ratioBase = Math.max(1, Number(entry.grams));

    openModal(`
      <h2>Edytuj wpis: ${escapeHtml(entry.name)}</h2>
      <p class="muted-small">${escapeHtml(entry.brand || 'FitBestia')} · obecnie ${entry.grams} g</p>
      <form id="editEntryForm" class="calc-form" style="margin-top:12px;">
        <div class="form-row two-col">
          <label class="field"><span>Gramatura / porcja (g)</span><input id="editGramsInput" type="number" min="1" max="5000" step="1" value="${entry.grams}" required></label>
          <label class="field">
            <span>Pora dnia</span>
            <select id="editSlotSelect">
              ${slots.map((s) => `<option value="${s.key}" ${currentSlot === s.key ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
            </select>
          </label>
        </div>
        <div id="editPreviewBox" class="calc-preview"></div>
        <div class="form-row two-col">
          <button id="deleteInsideEditBtn" type="button" class="btn-secondary" style="color:#fb7185;">Usuń z dnia</button>
          <button class="btn-primary" type="submit">Zapisz zmiany</button>
        </div>
      </form>
    `);

    const gramsEl = document.getElementById('editGramsInput');
    const renderPreview = () => {
      const r = Number(gramsEl.value || 1) / ratioBase;
      document.getElementById('editPreviewBox').innerHTML = `
        <strong>${Math.round(entry.kcal * r)} kcal</strong> ·
        B ${Math.round(entry.protein_g * r * 10) / 10}g ·
        W ${Math.round(entry.carbs_g * r * 10) / 10}g ·
        T ${Math.round(entry.fat_g * r * 10) / 10}g
      `;
    };
    renderPreview();
    gramsEl.addEventListener('input', renderPreview);

    document.getElementById('deleteInsideEditBtn').addEventListener('click', async () => {
      await FitAPI.deleteDiaryEntry(state.selectedDate, entry.id);
      await loadDiary();
      closeModal();
      showToast('Usunięto wpis z dziennika.');
    });

    document.getElementById('editEntryForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const g = Math.max(1, Number(gramsEl.value));
      const newSlot = document.getElementById('editSlotSelect').value;
      await FitAPI.updateDiaryEntryGrams(state.selectedDate, entry.id, g, newSlot);
      await loadDiary();
      closeModal();
      showToast('Zaktualizowano wpis!');
    });
  }

  function openAddFoodModal(defaultSlot) {
    const slots = getDiarySlots();
    const customFoods = FitStorage.getCustomFoods();
    const recents = FitStorage.getRecentFoods();
    const categories = window.FitFoodsDB?.getCategories ? FitFoodsDB.getCategories() : [
      { id: 'all', label: 'Wszystkie' },
      { id: 'Mięso', label: 'Mięso' },
      { id: 'Nabiał', label: 'Nabiał' },
      { id: 'Zboża', label: 'Zboża' },
      { id: 'Owoce', label: 'Owoce' },
      { id: 'Warzywa', label: 'Warzywa' }
    ];

    let activeCat = 'all';
    let activeTag = 'all';

    openModal(`
      <div class="modal-header-row">
        <h2>Dodaj produkt (Baza ${FitFoodsDB.BUILTIN_FOODS.length + customFoods.length}+)</h2>
        <button id="openCustomFoodCreatorBtn" class="mini-btn primary" type="button">+ Własny produkt</button>
      </div>

      <label class="field" style="margin-top:8px;">
        <span>Wybierz porę dnia</span>
        <select id="quickAddSlotSelect">
          ${slots.map((s) => `<option value="${s.key}" ${s.key === defaultSlot ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
        </select>
      </label>

      <div class="search-wrap" style="margin-top:10px;">
        <span class="search-icon">${FitIcons.svg('search', 16)}</span>
        <input id="quickFoodSearch" type="search" placeholder="Szukaj np. skyr, kurczak, łosoś, płatki, czekolada...">
      </div>

      <div class="pills-scroll" style="margin-top:8px;">
        ${categories.map((c) => `<button type="button" class="pill ${c.id === 'all' ? 'active' : ''}" data-food-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`).join('')}
      </div>
      <div class="pills-scroll" style="margin-top:6px;">
        <button type="button" class="tag-chip active" data-food-tag="all">Wszystkie</button>
        <button type="button" class="tag-chip" data-food-tag="highp">Wysokobiałkowe (15g+)</button>
        <button type="button" class="tag-chip" data-food-tag="lowkcal">Lekkie (&le;120 kcal)</button>
        <button type="button" class="tag-chip" data-food-tag="fiber">Błonnik (5g+)</button>
        <button type="button" class="tag-chip" data-food-tag="vegan">Roślinne</button>
      </div>

      <div id="quickFoodResults" class="quick-food-list" style="margin-top:10px; max-height:46vh; overflow-y:auto;"></div>

      ${recents.length > 0 ? `
        <h3 style="margin-top:12px;">Ostatnio dodawane</h3>
        <div id="recentFoodResults" class="quick-food-list"></div>
      ` : ''}
    `);

    const resultsEl = document.getElementById('quickFoodResults');
    const searchEl = document.getElementById('quickFoodSearch');

    const renderList = () => {
      const matches = FitFoodsDB.search(searchEl.value, activeCat, activeTag, customFoods).slice(0, 40);
      if (matches.length === 0) {
        resultsEl.innerHTML = '<p class="muted-small">Brak produktów w tym filtrze. Dodaj własny przyciskiem powyżej.</p>';
        return;
      }
      resultsEl.innerHTML = matches.map((f, idx) => {
        const quality = FitFoodsDB.rateFoodQuality ? FitFoodsDB.rateFoodQuality(f) : null;
        return `
          <div class="quick-food-row" data-pick-food="${idx}">
            <div style="min-width:0; flex:1;">
              <strong>${escapeHtml(f.name)}</strong>
              <div class="muted-small">
                ${escapeHtml(f.brand || f.category)} · 100g: B ${f.protein_100g}g · W ${f.carbs_100g}g · T ${f.fat_100g}g
                ${quality ? `<span class="quality-dot ${quality.tone}">${escapeHtml(quality.label)}</span>` : ''}
              </div>
            </div>
            <span class="badge kcal">${Math.round(f.kcal_100g)} kcal</span>
          </div>
        `;
      }).join('');

      resultsEl.querySelectorAll('[data-pick-food]').forEach((row) => {
        row.addEventListener('click', () => {
          const food = matches[Number(row.dataset.pickFood)];
          const slot = document.getElementById('quickAddSlotSelect').value;
          openPortionPickerForFood(food, slot);
        });
      });
    };

    renderList();
    searchEl.addEventListener('input', renderList);

    document.querySelectorAll('[data-food-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-food-cat]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.dataset.foodCat;
        renderList();
      });
    });

    document.querySelectorAll('[data-food-tag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-food-tag]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTag = btn.dataset.foodTag;
        renderList();
      });
    });

    document.getElementById('openCustomFoodCreatorBtn')?.addEventListener('click', () => {
      openCustomFoodModal(document.getElementById('quickAddSlotSelect').value);
    });

    const recentEl = document.getElementById('recentFoodResults');
    if (recentEl) {
      recentEl.innerHTML = recents.slice(0, 8).map((f, idx) => `
        <div class="quick-food-row" data-pick-recent="${idx}">
          <div>
            <strong>${escapeHtml(f.name)}</strong>
            <div class="muted-small">Porcja: ${f.serving_g}g · B ${f.protein_100g}g / 100g</div>
          </div>
          <span class="badge kcal">${Math.round(f.kcal_100g)} kcal</span>
        </div>
      `).join('');
      recentEl.querySelectorAll('[data-pick-recent]').forEach((row) => {
        row.addEventListener('click', () => {
          const food = recents[Number(row.dataset.pickRecent)];
          const slot = document.getElementById('quickAddSlotSelect').value;
          openPortionPickerForFood(food, slot);
        });
      });
    }
  }

  function openCustomFoodModal(defaultSlot) {
    openModal(`
      <h2>Dodaj własny produkt</h2>
      <p class="muted-small">Wartości wpisz dla 100 g produktu — produkt zapisze się na stałe w Twojej bazie.</p>
      <form id="customFoodCreateForm" class="calc-form" style="margin-top:10px;">
        <div class="form-row two-col">
          <label class="field"><span>Nazwa produktu</span><input id="cfName" type="text" placeholder="np. Kefir proteinowy" required></label>
          <label class="field"><span>Firma / Kategoria</span><input id="cfBrand" type="text" value="Własny"></label>
        </div>
        <div class="form-row three-col">
          <label class="field"><span>Kcal / 100g</span><input id="cfKcal" type="number" step="0.1" min="0" required></label>
          <label class="field"><span>Białko (g)</span><input id="cfP" type="number" step="0.1" min="0" required></label>
          <label class="field"><span>Węgle (g)</span><input id="cfC" type="number" step="0.1" min="0" required></label>
        </div>
        <div class="form-row three-col">
          <label class="field"><span>Tłuszcz (g)</span><input id="cfF" type="number" step="0.1" min="0" required></label>
          <label class="field"><span>Błonnik (g)</span><input id="cfFib" type="number" step="0.1" value="1"></label>
          <label class="field"><span>Porcja (g)</span><input id="cfServ" type="number" min="1" value="150"></label>
        </div>
        <div class="form-row two-col">
          <button id="backToAddFoodBtn" class="btn-secondary" type="button">Wróć do bazy</button>
          <button class="btn-primary" type="submit">Zapisz & Wybierz porcję</button>
        </div>
      </form>
    `);

    document.getElementById('backToAddFoodBtn').addEventListener('click', () => openAddFoodModal(defaultSlot));
    document.getElementById('customFoodCreateForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const food = {
        name: document.getElementById('cfName').value.trim(),
        brand: document.getElementById('cfBrand').value.trim() || 'Własny',
        category: 'Własne',
        kcal_100g: Number(document.getElementById('cfKcal').value || 0),
        protein_100g: Number(document.getElementById('cfP').value || 0),
        carbs_g: Number(document.getElementById('cfC').value || 0),
        carbs_100g: Number(document.getElementById('cfC').value || 0),
        sugar_100g: 0,
        fat_100g: Number(document.getElementById('cfF').value || 0),
        fiber_100g: Number(document.getElementById('cfFib').value || 0),
        salt_100g: 0.2,
        serving_g: Number(document.getElementById('cfServ').value || 100),
        tags: []
      };
      FitStorage.saveCustomFood(food);
      showToast('Zapisano produkt w Mojej Bazie!');
      openPortionPickerForFood(food, defaultSlot);
    });
  }

  function openPortionPickerForFood(food, slot) {
    const defGrams = Math.round(Number(food.serving_g || 100));
    const quality = FitFoodsDB.rateFoodQuality ? FitFoodsDB.rateFoodQuality(food) : null;
    const presets = FitFoodsDB.portionPresets ? FitFoodsDB.portionPresets(food) : [
      { grams: 50, label: '50 g' },
      { grams: 100, label: '100 g' },
      { grams: defGrams, label: `Porcja (${defGrams}g)` }
    ];

    openModal(`
      <h2>${escapeHtml(food.name)}</h2>
      <p class="muted-small">${escapeHtml(food.brand || food.category || 'FitBestia')} · 100g = ${Math.round(food.kcal_100g)} kcal (B ${food.protein_100g}g · W ${food.carbs_100g}g · T ${food.fat_100g}g)</p>
      ${quality ? `<div class="quality-banner ${quality.tone}" style="margin-top:8px;">Ocena FitBestia: <strong>${escapeHtml(quality.label)}</strong> (${quality.score}/100)</div>` : ''}

      <div class="portion-presets" style="margin-top:12px;">
        ${presets.map((p) => `<button type="button" class="chip-btn" data-pgrams="${p.grams}">${escapeHtml(p.label)}</button>`).join('')}
      </div>

      <form id="portionConfirmForm" class="calc-form" style="margin-top:12px;">
        <label class="field">
          <span>Wpisz wagę (g / ml)</span>
          <input id="portionGramsInput" type="number" min="1" max="5000" step="1" value="${defGrams}" required>
        </label>
        <div id="portionMacroPreview" class="calc-preview"></div>
        <button class="btn-primary full" type="submit">Dodaj do dziennika</button>
      </form>
    `);

    const gInput = document.getElementById('portionGramsInput');
    const preview = () => {
      const g = Math.max(1, Number(gInput.value || 100));
      const m = FitFoodsDB.computeNutrition(food, g);
      document.getElementById('portionMacroPreview').innerHTML = `
        <strong>${Math.round(m.kcal)} kcal</strong> · Białko ${m.protein_g} g · Węgle ${m.carbs_g} g · Tłuszcz ${m.fat_g} g · Błonnik ${m.fiber_g} g
      `;
    };
    preview();
    gInput.addEventListener('input', preview);
    document.querySelectorAll('[data-pgrams]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gInput.value = btn.dataset.pgrams;
        preview();
      });
    });

    document.getElementById('portionConfirmForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const g = Math.max(1, Number(gInput.value || 100));
      const m = FitFoodsDB.computeNutrition(food, g);
      await FitAPI.addDiaryEntry({
        entry_date: state.selectedDate,
        meal_slot: slot,
        barcode: food.barcode || '',
        name: food.name,
        brand: food.brand || food.category || '',
        ...m
      });
      await loadDiary();
      closeModal();
      showToast(`Dodano ${food.name} (${g}g)!`);
    });
  }

  function openMealsSubTab(mode) {
    FitStorage.saveUiState({ mealsSubTab: mode });
    const isRecipes = mode !== 'week';
    document.getElementById('mealsSubTabRecipes').classList.toggle('active', isRecipes);
    document.getElementById('mealsSubTabWeekPlan').classList.toggle('active', !isRecipes);
    document.getElementById('mealsRecipesPane').classList.toggle('hidden', !isRecipes);
    document.getElementById('mealsWeekPlanPane').classList.toggle('hidden', isRecipes);
    if (!isRecipes) renderWeekPlan();
  }

  function renderWeekPlan() {
    const eff = getEffectiveTargets();
    const targetKcal = eff.kcal;
    document.getElementById('weekPlanTargetKcal').textContent = targetKcal;
    const cfg = state.autoPlanConfig || {};

    const templatesEl = document.getElementById('planTemplatesGrid');
    if (templatesEl) {
      templatesEl.innerHTML = FitMealsData.PLAN_TEMPLATES.map((tpl) => {
        const active = (state.weeklyPlan?.templateTitle === tpl.title);
        return `
          <button type="button" class="tpl-card ${active ? 'active' : ''}" data-apply-tpl="${tpl.id}">
            <strong>${escapeHtml(tpl.title)}</strong>
            <span>${escapeHtml(tpl.subtitle)}</span>
          </button>
        `;
      }).join('');

      templatesEl.querySelectorAll('[data-apply-tpl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tpl = FitMealsData.PLAN_TEMPLATES.find((t) => t.id === btn.dataset.applyTpl);
          if (!tpl) return;
          const kcal = tpl.kcalOffset ? Math.max(1400, targetKcal + tpl.kcalOffset) : targetKcal;
          const nextProfile = { ...state.profile, target_kcal: kcal };
          if (tpl.dietMode) {
            state.autoPlanConfig = FitStorage.saveAutoPlanConfig({ ...state.autoPlanConfig, dietMode: tpl.dietMode });
          }
          state.weeklyPlan = FitPlanner.generateWeeklyPlan(nextProfile, getAllMeals(), {
            templateTitle: tpl.title,
            targetKcal: kcal,
            dietMode: tpl.dietMode || cfg.dietMode || 'balanced',
            exclusions: cfg.exclusions || [],
            mealsPerDay: cfg.mealsPerDay || state.profile.meals_per_day || 4
          });
          FitStorage.saveWeeklyPlan(state.weeklyPlan);
          renderWeekPlan();
          showToast(`Wygenerowano plan 7-dniowy: ${tpl.title}!`);
        });
      });
    }

    if (!state.weeklyPlan || !state.weeklyPlan.days || !state.weeklyPlan.days[0]?.totals) {
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals(), {
        targetKcal,
        targetProtein: eff.protein,
        targetCarbs: eff.carbs,
        targetFat: eff.fat,
        dietMode: cfg.dietMode || 'balanced',
        exclusions: cfg.exclusions || [],
        mealsPerDay: cfg.mealsPerDay || state.profile.meals_per_day || 4
      });
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
    }

    const daysEl = document.getElementById('weekPlanDaysList');
    daysEl.innerHTML = state.weeklyPlan.days.map((d, dIdx) => `
      <div class="slot-card">
        <div class="slot-head">
          <div>
            <strong>${escapeHtml(d.dayName)}</strong>
            <div class="muted-small">Razem: <strong style="color:var(--brand-bright);">${d.totals.kcal} kcal</strong> · B ${d.totals.protein}g · W ${d.totals.carbs}g · T ${d.totals.fat}g</div>
          </div>
          <div class="chips-row">
            <button type="button" class="mini-btn" data-reroll-day="${dIdx}" title="Losuj ten dzień">${FitIcons.svg('shuffle', 12)}</button>
            <button type="button" class="mini-btn" data-shop-day="${dIdx}">${FitIcons.svg('cart', 12)}</button>
            <button type="button" class="mini-add-btn" data-insert-day="${dIdx}">Do dziś</button>
          </div>
        </div>
        <div class="slot-items">
          ${d.items.map((m) => `
            <div class="entry-row" data-wp-meal="${escapeHtml(m.slug)}" data-wp-scale="${m.scale || 1}">
              <div class="entry-main">
                <div class="entry-name">${escapeHtml(m.slotLabel)}: ${escapeHtml(m.title)}</div>
                <div class="entry-meta">${escapeHtml(m.scaleLabel || (m.scale + 'x'))} · B ${m.protein}g · W ${m.carbs}g · T ${m.fat}g</div>
              </div>
              <span class="badge kcal">${m.kcal} kcal</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    daysEl.querySelectorAll('[data-reroll-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dIdx = Number(btn.dataset.rerollDay);
        state.weeklyPlan = FitPlanner.rerollSingleDay(state.weeklyPlan, dIdx, state.profile, getAllMeals());
        FitStorage.saveWeeklyPlan(state.weeklyPlan);
        renderWeekPlan();
        showToast(`Wylosowano nowe posiłki dla: ${state.weeklyPlan.days[dIdx].dayName}`);
      });
    });

    daysEl.querySelectorAll('[data-shop-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = state.weeklyPlan.days[Number(btn.dataset.shopDay)];
        FitStorage.addShoppingItems(d.items.flatMap((m) => m.ingredients || []));
        updateShoppingBadge();
        showToast(`Dodano składniki z dnia ${d.dayName} do listy zakupów!`);
      });
    });

    daysEl.querySelectorAll('[data-insert-day]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const d = state.weeklyPlan.days[Number(btn.dataset.insertDay)];
        for (const m of d.items) {
          await FitAPI.addDiaryEntry({
            entry_date: state.selectedDate,
            meal_slot: m.diarySlot || m.slot,
            name: m.scale !== 1 ? `${m.title} (${m.scaleLabel})` : m.title,
            brand: 'Plan 7 dni FitBestia',
            grams: Math.round(350 * (m.scale || 1)),
            kcal: m.kcal,
            protein_g: m.protein,
            carbs_g: m.carbs,
            sugar_g: Math.round(m.carbs * 0.14),
            fat_g: m.fat,
            fiber_g: m.fiber || 5,
            salt_g: 0.9
          });
        }
        await loadDiary();
        switchTab('diary');
        showToast(`Wstawiono ${d.dayName} do dziennika!`);
      });
    });

    daysEl.querySelectorAll('[data-wp-meal]').forEach((row) => {
      row.addEventListener('click', () => {
        const meal = getAllMeals().find((x) => x.slug === row.dataset.wpMeal);
        if (meal) openMealDetailModal(meal, Number(row.dataset.wpScale || 1));
      });
    });
  }

  function renderMeals() {
    const grid = document.getElementById('mealsGrid');
    const all = getAllMeals();
    const countLabelEl = document.getElementById('mealsRecipeCountLabel');
    if (countLabelEl) countLabelEl.textContent = `Przepisy (${all.length})`;

    const q = state.mealSearch.trim().toLowerCase();

    const filtered = all.filter((m) => {
      if (state.mealFilter === 'fav' && !state.favorites.includes(m.slug)) return false;
      if (state.mealFilter === 'custom' && !m.isCustom) return false;
      if (!['all', 'fav', 'custom'].includes(state.mealFilter) && m.category !== state.mealFilter) return false;

      if (state.mealTag === 'quick' && Number(m.prepMinutes || 20) > 10) return false;
      if (state.mealTag === 'highp' && Number(m.protein || 0) < 40) return false;
      if (state.mealTag === 'cut' && Number(m.kcal || 0) > 460) return false;
      if (state.mealTag === 'bulk' && Number(m.kcal || 0) < 580) return false;
      if (state.mealTag === 'prep' && !(m.tags || []).includes('Meal prep')) return false;
      if (state.mealTag === 'vege' && !(m.tags || []).some((t) => t.toLowerCase().includes('wegetar'))) return false;

      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        (m.tags || []).some((t) => t.toLowerCase().includes(q)) ||
        (m.ingredients || []).some((i) => i.name.toLowerCase().includes(q))
      );
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="card" style="text-align:center; padding:24px 16px;">
          <p class="muted-small" style="margin-bottom:12px;">Brak przepisów dla wybranych filtrów.</p>
          <button id="resetMealsFilterFallbackBtn" type="button" class="btn-primary">Resetuj filtry (${all.length})</button>
        </div>
      `;
      document.getElementById('resetMealsFilterFallbackBtn')?.addEventListener('click', () => {
        state.mealFilter = 'all';
        state.mealTag = 'all';
        state.mealSearch = '';
        FitStorage.saveUiState({ mealFilter: 'all', mealTag: 'all', mealSearch: '' });
        const si = document.getElementById('mealSearchInput');
        if (si) si.value = '';
        document.querySelectorAll('[data-meal-cat]').forEach((x) => x.classList.toggle('active', x.dataset.mealCat === 'all'));
        document.querySelectorAll('[data-meal-tag]').forEach((x) => x.classList.toggle('active', x.dataset.mealTag === 'all'));
        renderMeals();
      });
      broadcastSnapshot();
      return;
    }

    const catLabels = { breakfast: 'Śniadanie', lunch: 'Obiad', dinner: 'Kolacja', snack: 'Przekąska', shake: 'Koktajl' };
    grid.innerHTML = filtered.map((m) => {
      const isFav = state.favorites.includes(m.slug);
      const mTotalK = Math.max(1, m.protein * 4 + m.carbs * 4 + m.fat * 9);
      const mpPct = Math.round(((m.protein * 4) / mTotalK) * 100);
      const mcPct = Math.round(((m.carbs * 4) / mTotalK) * 100);
      const mfPct = Math.max(0, 100 - mpPct - mcPct);
      return `
        <article class="card meal-card cat-${escapeHtml(m.category)}" data-meal-slug="${escapeHtml(m.slug)}">
          <div class="meal-card-top">
            <div class="meal-title-wrap">
              ${FitIcons.mealDishBadge(m, 20)}
              <div>
                <h3 class="meal-title">${escapeHtml(m.title)}</h3>
                <div class="meal-sub">${escapeHtml(catLabels[m.category] || 'Danie')} · ${m.prepMinutes || 15} min · ${escapeHtml(m.difficulty || 'Łatwy')}</div>
              </div>
            </div>
            <button type="button" class="fav-btn ${isFav ? 'active' : ''}" data-fav-slug="${escapeHtml(m.slug)}" aria-label="Ulubione">
              ${FitIcons.svg('heart', 16)}
            </button>
          </div>
          <div class="meal-badges">
            <span class="badge kcal">${m.kcal} kcal</span>
            <span class="badge macro-p">B ${m.protein}g</span>
            <span class="badge macro-c">W ${m.carbs}g</span>
            <span class="badge macro-f">T ${m.fat}g</span>
            ${m.fiber ? `<span class="badge">Bł ${m.fiber}g</span>` : ''}
          </div>
          <div class="macro-ribbon" style="height:4px; margin-top:10px;">
            <div class="ribbon-seg protein" style="width:${mpPct}%;"></div>
            <div class="ribbon-seg carbs" style="width:${mcPct}%;"></div>
            <div class="ribbon-seg fat" style="width:${mfPct}%;"></div>
          </div>
          <div class="meal-tags-row">
            ${(m.tags || []).slice(0, 3).map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.meal-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fav-slug]')) return;
        const meal = all.find((x) => x.slug === card.dataset.mealSlug);
        if (meal) openMealDetailModal(meal);
      });
    });

    grid.querySelectorAll('[data-fav-slug]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        FitStorage.toggleFavoriteMeal(btn.dataset.favSlug);
        state.favorites = FitStorage.getFavoriteMeals();
        renderMeals();
      });
    });
    broadcastSnapshot();
  }

  function openMealDetailModal(meal, initialScale = 1) {
    let scale = [0.5, 0.75, 1, 1.25, 1.5, 2].includes(initialScale) ? initialScale : (Math.round(initialScale * 4) / 4 || 1);
    const totalPrepSec = (Number(meal.prepMinutes || 10) * 60);
    state.timerSecondsLeft = totalPrepSec;
    stopKitchenTimer();
    const isFav = state.favorites.includes(meal.slug);
    const slots = getDiarySlots();

    const formatMMSS = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

    openModal(`
      <div class="modal-meal-hero cat-${escapeHtml(meal.category)}">
        ${FitIcons.mealDishBadge(meal, 22)}
        <div style="flex:1; min-width:0;">
          <h2>${escapeHtml(meal.title)}</h2>
          <p class="muted-small">Czas: ${meal.prepMinutes || 15} min · ${escapeHtml(meal.difficulty || 'Łatwy')}</p>
        </div>
        <button id="modalFavBtn" class="fav-btn ${isFav ? 'active' : ''}" type="button">
          ${FitIcons.svg('heart', 18)}
        </button>
      </div>

      ${meal.allergens && meal.allergens.length ? `
        <div class="meal-tags-row" style="margin-top:8px;">
          <span class="muted-xs">Alergeny:</span>
          ${meal.allergens.map((a) => `<span class="tag-pill">${escapeHtml(a)}</span>`).join('')}
        </div>
      ` : ''}

      <div class="detail-section">
        <div class="section-head">
          <h3>Skala porcji</h3>
          <div class="scale-pills">
            ${[0.5, 0.75, 1, 1.25, 1.5, 2].map((sc) => `<button type="button" class="chip-btn ${Math.abs(scale - sc) < 0.05 ? 'active' : ''}" data-meal-scale="${sc}">${sc}x</button>`).join('')}
          </div>
        </div>
        <div id="mealMacroGrid" class="macro-big-grid" style="margin-top:10px;"></div>
      </div>

      <div class="detail-section">
        <div class="section-head">
          <h3>Składniki</h3>
          <button id="addIngToShopBtn" class="mini-btn" type="button">${FitIcons.svg('cart', 13)} <span>Do zakupów</span></button>
        </div>
        <ul id="mealIngredientsUl" class="ingredient-list">${buildScaledIngredientsHtml(meal, scale)}</ul>
      </div>

      <div class="detail-section">
        <div class="section-head">
          <h3>Jak przygotować krok po kroku</h3>
          <div class="timer-pill">
            <span id="timerDisplay">${formatMMSS(state.timerSecondsLeft)}</span>
            <button id="timerToggleBtn" type="button" class="mini-btn">Start</button>
          </div>
        </div>
        <div class="recipe-steps">
          ${(meal.steps || []).map((st, idx) => `
            <label class="step-item step-check-label">
              <input type="checkbox" style="margin-top:2px;">
              <div>
                <span class="step-num">${idx + 1}</span>
                <span>${escapeHtml(st)}</span>
              </div>
            </label>
          `).join('')}
        </div>
        ${meal.tips ? `<div class="tip-box"><strong>Wskazówka Szefa Kuchni:</strong> ${escapeHtml(meal.tips)}</div>` : ''}
      </div>

      <div class="detail-section">
        <h3>Dodaj do Dziennika (${formatDateLabel(state.selectedDate)})</h3>
        <div class="form-row two-col" style="margin-top:8px;">
          <select id="mealAddSlot">
            ${slots.map((s) => `<option value="${s.key}" ${(meal.category === s.key || (meal.category === 'shake' && s.key === 'snack')) ? 'selected' : ''}>${escapeHtml(s.label)}</option>`).join('')}
          </select>
          <button id="addMealToDiaryBtn" class="btn-primary" type="button">Dodaj do dnia</button>
        </div>
      </div>

      <div class="detail-section qr-share-card">
        <div>
          <strong>Kod QR przepisu FitBestia</strong>
          <p class="muted-small">Zeskanuj telefonem z zakładki Skaner, aby otworzyć przepis.</p>
        </div>
        <div id="mealQrCanvas" class="qr-box"></div>
      </div>

      ${meal.isCustom ? `
        <div class="detail-section">
          <button id="deleteCustomMealBtn" class="mini-btn full" type="button" style="color:#fb7185;">Usuń ten własny przepis</button>
        </div>
      ` : ''}
    `);

    const updateMacrosView = () => {
      document.getElementById('mealMacroGrid').innerHTML = `
        <div class="macro-big-card"><strong>${Math.round(meal.kcal * scale)}</strong><span>kcal</span></div>
        <div class="macro-big-card"><strong style="color:var(--protein);">${Math.round(meal.protein * scale)}g</strong><span>Białko</span></div>
        <div class="macro-big-card"><strong style="color:var(--carbs);">${Math.round(meal.carbs * scale)}g</strong><span>Węgle</span></div>
        <div class="macro-big-card"><strong style="color:var(--fat);">${Math.round(meal.fat * scale)}g</strong><span>Tłuszcze</span></div>
      `;
      document.getElementById('mealIngredientsUl').innerHTML = buildScaledIngredientsHtml(meal, scale);
    };
    updateMacrosView();

    document.querySelectorAll('[data-meal-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        scale = Number(btn.dataset.mealScale);
        document.querySelectorAll('[data-meal-scale]').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        updateMacrosView();
      });
    });

    document.getElementById('timerToggleBtn').addEventListener('click', () => {
      const btn = document.getElementById('timerToggleBtn');
      const disp = document.getElementById('timerDisplay');
      if (state.timerRunning) {
        stopKitchenTimer();
        window.FitOverlay?.stopFloatingTimer?.();
        btn.textContent = 'Start';
      } else {
        state.timerRunning = true;
        btn.textContent = 'Pauza';
        window.FitOverlay?.startFloatingTimer?.(state.timerSecondsLeft, 'Gotowanie');
        state.timerInterval = setInterval(() => {
          state.timerSecondsLeft--;
          disp.textContent = formatMMSS(Math.max(0, state.timerSecondsLeft));
          if (state.timerSecondsLeft <= 0) {
            stopKitchenTimer();
            btn.textContent = 'Koniec';
            playTimerBeep();
            showToast('Czas gotowania minął!');
          }
        }, 1000);
      }
    });

    document.getElementById('modalFavBtn').addEventListener('click', () => {
      FitStorage.toggleFavoriteMeal(meal.slug);
      state.favorites = FitStorage.getFavoriteMeals();
      document.getElementById('modalFavBtn').classList.toggle('active', state.favorites.includes(meal.slug));
      renderMeals();
    });

    document.getElementById('addIngToShopBtn').addEventListener('click', () => {
      const scaledIngs = (meal.ingredients || []).map((i) => ({ ...i, grams: Math.round(i.grams * scale) }));
      FitStorage.addShoppingItems(scaledIngs);
      updateShoppingBadge();
      showToast('Składniki dodane do listy zakupów!');
    });

    document.getElementById('deleteCustomMealBtn')?.addEventListener('click', async () => {
      await FitAPI.deleteCustomMeal(meal);
      state.customMeals = FitStorage.getCustomMeals();
      renderMeals();
      closeModal();
      showToast('Usunięto własny przepis.');
    });

    const qrWrap = document.getElementById('mealQrCanvas');
    if (window.QRCode && qrWrap) {
      new QRCode(qrWrap, {
        text: JSON.stringify({ app: 'FitBestia', slug: meal.slug, title: meal.title, kcal: meal.kcal, protein: meal.protein, carbs: meal.carbs, fat: meal.fat }),
        width: 96,
        height: 96,
        colorDark: '#0d0f14',
        colorLight: '#ffffff'
      });
    }

    document.getElementById('addMealToDiaryBtn').addEventListener('click', async () => {
      const slot = document.getElementById('mealAddSlot').value;
      const baseGrams = (meal.ingredients || []).reduce((sum, i) => sum + Number(i.grams || 0), 0) || 320;
      await FitAPI.addDiaryEntry({
        entry_date: state.selectedDate,
        meal_slot: slot,
        name: scale === 1 ? meal.title : `${meal.title} (${scale}x)`,
        brand: 'Księga FitBestia',
        grams: Math.round(baseGrams * scale),
        kcal: Math.round(meal.kcal * scale),
        protein_g: Math.round(meal.protein * scale * 10) / 10,
        carbs_g: Math.round(meal.carbs * scale * 10) / 10,
        sugar_g: Math.round(meal.carbs * scale * 0.12),
        fat_g: Math.round(meal.fat * scale * 10) / 10,
        fiber_g: Math.round((meal.fiber || 5) * scale * 10) / 10,
        salt_g: 0.8
      });
      await loadDiary();
      closeModal();
      switchTab('diary');
      showToast(`Dodano "${meal.title}" (${scale}x)!`);
    });
  }

  function openCustomMealModal() {
    openModal(`
      <h2>Stwórz własny posiłek</h2>
      <p class="muted-small">Zapisz autorski przepis w swojej księdze posiłków z natychmiastowym kodem QR.</p>
      <form id="customMealForm" class="calc-form" style="margin-top:12px;">
        <label class="field"><span>Nazwa posiłku</span><input id="cmTitle" type="text" placeholder="np. Omlet z łososiem" required></label>
        <div class="form-row two-col">
          <label class="field">
            <span>Kategoria</span>
            <select id="cmCategory">
              <option value="breakfast">Śniadanie</option>
              <option value="lunch">Obiad</option>
              <option value="dinner">Kolacja</option>
              <option value="snack">Przekąska</option>
              <option value="shake">Koktajl</option>
            </select>
          </label>
          <label class="field"><span>Czas przygotowania (min)</span><input id="cmTime" type="number" min="1" max="240" value="15" required></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Kcal porcji</span><input id="cmKcal" type="number" min="20" max="3000" required></label>
          <label class="field"><span>Białko (g)</span><input id="cmProtein" type="number" step="0.5" min="0" required></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Węgle (g)</span><input id="cmCarbs" type="number" step="0.5" min="0" required></label>
          <label class="field"><span>Tłuszcze (g)</span><input id="cmFat" type="number" step="0.5" min="0" required></label>
        </div>
        <label class="field"><span>Składniki (każdy w nowej linii)</span><textarea id="cmIngredients" rows="3" placeholder="Jaja 3 szt&#10;Łosoś wędzony 80g"></textarea></label>
        <label class="field"><span>Jak przygotować (kroki w nowych liniach)</span><textarea id="cmSteps" rows="3" placeholder="Roztrzep jaja..."></textarea></label>
        <button class="btn-primary full" type="submit">Zapisz własny przepis</button>
      </form>
    `);

    document.getElementById('customMealForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const ingLines = document.getElementById('cmIngredients').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const stepLines = document.getElementById('cmSteps').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const saved = await FitAPI.saveCustomMeal({
        title: document.getElementById('cmTitle').value.trim(),
        category: document.getElementById('cmCategory').value,
        prepMinutes: Number(document.getElementById('cmTime').value || 15),
        difficulty: 'Własny',
        kcal: Number(document.getElementById('cmKcal').value),
        protein: Number(document.getElementById('cmProtein').value),
        carbs: Number(document.getElementById('cmCarbs').value),
        fat: Number(document.getElementById('cmFat').value),
        fiber: 4,
        tags: ['Własny'],
        ingredients: ingLines.length ? ingLines.map((line) => ({ name: line, grams: 100, unit: 'porcja' })) : [{ name: 'Składniki własne', grams: 250, unit: 'g' }],
        steps: stepLines.length ? stepLines : ['Przygotuj według własnej receptury.'],
        tips: 'Zapisane w Twojej bibliotece FitBestia.'
      });
      state.customMeals = [saved, ...state.customMeals];
      renderMeals();
      closeModal();
      showToast('Dodano własny posiłek!');
    });
  }

  function renderQuickBlueprintBox(bp) {
    const box = document.getElementById('quickPlanResultBox');
    if (!box) return;
    box.classList.remove('hidden');
    const cycling = window.FitCoach?.buildCyclingProfile
      ? FitCoach.buildCyclingProfile(bp.profile, bp.profile.diet_style || 'balanced')
      : null;

    box.innerHTML = `
      <div class="blueprint-head">
        <div>
          <span class="badge kcal">${escapeHtml(bp.goalBadge)}</span>
          <strong style="display:block; margin-top:4px; font-size:17px;">Twój cel dzienny: ${bp.profile.target_kcal} kcal</strong>
        </div>
        <div class="blueprint-diff">${bp.dailyDeltaKcal > 0 ? '+' : ''}${bp.dailyDeltaKcal} kcal / dzień</div>
      </div>
      <div class="preview-grid">
        <div><span>BMR (${escapeHtml(bp.profile.formula_used || 'Mifflin')})</span><strong>${bp.profile.bmr_kcal} kcal</strong></div>
        <div><span>TDEE</span><strong>${bp.profile.tdee_kcal} kcal</strong></div>
        <div><span>Białko</span><strong style="color:var(--protein);">${bp.profile.target_protein_g} g</strong></div>
        <div><span>Węgle</span><strong style="color:var(--carbs);">${bp.profile.target_carbs_g} g</strong></div>
        <div><span>Tłuszcze</span><strong style="color:var(--fat);">${bp.profile.target_fat_g} g</strong></div>
        <div><span>Woda</span><strong style="color:var(--water);">${bp.profile.target_water_ml} ml</strong></div>
      </div>
      ${cycling ? `
        <div class="blueprint-forecast" style="margin-top:8px;">
          Rotacja DT / DNT: <strong>Trening ${cycling.trainingDay.kcal} kcal</strong> (W ${cycling.trainingDay.carbs}g) · <strong>Regeneracja ${cycling.restDay.kcal} kcal</strong>
        </div>
      ` : ''}
      ${bp.estimatedWeeks > 0 ? `<div class="blueprint-forecast">Cel: <strong>${bp.profile.target_weight_kg} kg</strong> za ~<strong>${bp.estimatedWeeks} tyg.</strong> (${escapeHtml(bp.estimatedDateIso)})</div>` : ''}
      <div class="blueprint-splits">
        <div class="blueprint-splits-title">Optymalny podział na ${bp.mealSplits.length} posiłki:</div>
        <div class="splits-grid">
          ${bp.mealSplits.map((ms) => `
            <div class="split-card">
              <strong>${escapeHtml(ms.label)}</strong>
              <span class="split-kcal">${ms.kcal} kcal</span>
              <span class="split-macro">B ${ms.protein} · W ${ms.carbs} · T ${ms.fat}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  async function applyBlueprint(blueprint, goDiary = false) {
    state.profile = await FitAPI.saveProfile({ ...state.profile, ...blueprint.profile });
    state.autoPlanConfig = FitStorage.saveAutoPlanConfig({
      ...state.autoPlanConfig,
      dietMode: blueprint.profile.diet_style || state.autoPlanConfig.dietMode || 'balanced',
      mealsPerDay: blueprint.profile.meals_per_day || 4
    });
    syncCalculatorInputs();
    renderQuickBlueprintBox(blueprint);
    renderDiary();
    renderWater();
    state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals(), state.autoPlanConfig);
    FitStorage.saveWeeklyPlan(state.weeklyPlan);
    if (goDiary) switchTab('diary');
  }

  function syncCalculatorInputs() {
    const p = state.profile;
    const ui = FitStorage.getUiState();
    const qpDraft = ui.qpDraft || {};
    const calcDraft = ui.calcDraft || {};
    const tools = ui.calcTools || {};

    state.qpGender = qpDraft.gender || p.gender || 'male';
    const fallbackGoal = p.goal_type === 'bulk' ? 'gain' : p.goal_type === 'maintain' ? 'maintain' : 'lose';
    state.qpGoal = qpDraft.goal || fallbackGoal;

    document.querySelectorAll('[data-qp-gender]').forEach((btn) => btn.classList.toggle('active', btn.dataset.qpGender === state.qpGender));
    document.querySelectorAll('[data-qp-goal]').forEach((btn) => btn.classList.toggle('active', btn.dataset.qpGoal === state.qpGoal));

    document.getElementById('qpHeight').value = qpDraft.height ?? p.height_cm;
    document.getElementById('qpAge').value = qpDraft.age ?? p.age;
    document.getElementById('qpWeight').value = qpDraft.weight ?? p.weight_kg;
    document.getElementById('qpActivity').value = String(qpDraft.activity ?? p.activity_level ?? '1.55');
    document.getElementById('qpMealsCount').value = String(qpDraft.meals ?? p.meals_per_day ?? '4');
    const qpDietEl = document.getElementById('qpDietStyle');
    if (qpDietEl) qpDietEl.value = String(qpDraft.dietStyle ?? p.diet_style ?? 'balanced');

    document.getElementById('calcGender').value = calcDraft.gender ?? p.gender;
    document.getElementById('calcAge').value = calcDraft.age ?? p.age;
    document.getElementById('calcHeight').value = calcDraft.height ?? p.height_cm;
    document.getElementById('calcWeight').value = calcDraft.weight ?? p.weight_kg;
    document.getElementById('calcTargetWeight').value = calcDraft.targetWeight ?? p.target_weight_kg;
    document.getElementById('calcActivity').value = String(calcDraft.activity ?? p.activity_level ?? '1.55');
    document.getElementById('calcGoal').value = calcDraft.goal ?? p.goal_type;
    document.getElementById('calcRate').value = String(calcDraft.rate ?? p.weekly_rate_kg ?? '0.5');
    document.getElementById('calcProteinPerKg').value = calcDraft.proteinPerKg ?? p.protein_per_kg ?? 2.0;
    document.getElementById('calcFatPercent').value = calcDraft.fatPercent ?? p.fat_percent ?? 28;
    const bfEl = document.getElementById('calcBodyFatPct');
    if (bfEl) bfEl.value = calcDraft.bodyFat ?? (p.body_fat_pct || '');
    const calcDietEl = document.getElementById('calcDietStyle');
    if (calcDietEl) calcDietEl.value = calcDraft.dietStyle ?? (p.diet_style || 'balanced');
    const calcMealsEl = document.getElementById('calcMealsPerDay');
    if (calcMealsEl) calcMealsEl.value = String(calcDraft.mealsPerDay ?? (p.meals_per_day || 4));

    if (tools.rmWeight && document.getElementById('rmWeight')) document.getElementById('rmWeight').value = tools.rmWeight;
    if (tools.rmReps && document.getElementById('rmReps')) document.getElementById('rmReps').value = tools.rmReps;
    if (tools.bfWaist && document.getElementById('bfWaist')) document.getElementById('bfWaist').value = tools.bfWaist;
    if (tools.bfNeck && document.getElementById('bfNeck')) document.getElementById('bfNeck').value = tools.bfNeck;
    if (tools.bfHip && document.getElementById('bfHip')) document.getElementById('bfHip').value = tools.bfHip;

    updateCalcPreview();
    update1RMPreview();
    updateBFPreview();
  }

  function readCalcFormValues() {
    const bfRaw = Number(document.getElementById('calcBodyFatPct')?.value || 0);
    return FitCalculator.calculate({
      gender: document.getElementById('calcGender').value,
      age: document.getElementById('calcAge').value,
      height_cm: document.getElementById('calcHeight').value,
      weight_kg: document.getElementById('calcWeight').value,
      target_weight_kg: document.getElementById('calcTargetWeight').value,
      activity_level: document.getElementById('calcActivity').value,
      goal_type: document.getElementById('calcGoal').value,
      weekly_rate_kg: document.getElementById('calcRate').value,
      meals_per_day: document.getElementById('calcMealsPerDay')?.value || state.profile.meals_per_day || 4,
      diet_style: document.getElementById('calcDietStyle')?.value || 'balanced',
      body_fat_pct: bfRaw > 4 ? bfRaw : null,
      protein_per_kg: document.getElementById('calcProteinPerKg').value,
      fat_percent: document.getElementById('calcFatPercent').value
    });
  }

  function updateCalcPreview() {
    const calc = readCalcFormValues();
    document.getElementById('calcPreviewBox').innerHTML = `
      <div class="preview-headline">Cel dzienny: <strong>${calc.target_kcal} kcal</strong> <span class="muted-xs">(${escapeHtml(calc.formula_used || 'Mifflin')})</span></div>
      <div class="preview-grid">
        <div><span>BMR</span><strong>${calc.bmr_kcal} kcal</strong></div>
        <div><span>TDEE</span><strong>${calc.tdee_kcal} kcal</strong></div>
        <div><span>Białko</span><strong style="color:var(--protein);">${calc.target_protein_g} g</strong></div>
        <div><span>Węgle</span><strong style="color:var(--carbs);">${calc.target_carbs_g} g</strong></div>
        <div><span>Tłuszcze</span><strong style="color:var(--fat);">${calc.target_fat_g} g</strong></div>
        <div><span>Woda</span><strong style="color:var(--water);">${calc.target_water_ml} ml</strong></div>
      </div>
    `;
  }

  function update1RMPreview() {
    const res = FitCalculator.calculate1RM(document.getElementById('rmWeight')?.value, document.getElementById('rmReps')?.value);
    const box = document.getElementById('rmResultBox');
    if (!box) return;
    box.innerHTML = `
      <div class="section-head" style="margin-bottom:6px;">
        <div class="preview-headline" style="margin-bottom:0;">Szacowany Max (1RM): <strong>${res.oneRm} kg</strong></div>
        <button id="openCalcPlatesBtn" type="button" class="mini-btn">${FitIcons.svg('plate', 13)} <span>Talerze</span></button>
      </div>
      <div class="preview-grid">
        <div><span>90% (~4 powt.)</span><strong>${res.p90} kg</strong></div>
        <div><span>80% (~8 powt.)</span><strong>${res.p80} kg</strong></div>
        <div><span>70% (~12 powt.)</span><strong>${res.p70} kg</strong></div>
      </div>
    `;
    document.getElementById('openCalcPlatesBtn')?.addEventListener('click', () => {
      FitWorkouts.openPlateCalculatorModal(openModal, res.p80 || res.oneRm);
    });
  }

  function updateBFPreview() {
    const gender = document.getElementById('calcGender')?.value || state.profile.gender;
    const hipWrap = document.getElementById('bfHipWrap');
    if (hipWrap) hipWrap.classList.toggle('hidden', gender !== 'female');
    const res = FitCalculator.calculateBodyFat({
      gender,
      heightCm: document.getElementById('calcHeight')?.value || state.profile.height_cm,
      weightKg: document.getElementById('calcWeight')?.value || state.profile.weight_kg,
      waistCm: document.getElementById('bfWaist')?.value,
      neckCm: document.getElementById('bfNeck')?.value,
      hipCm: document.getElementById('bfHip')?.value
    });
    const box = document.getElementById('bfResultBox');
    if (!box) return;
    box.innerHTML = `
      <div class="section-head" style="margin-bottom:6px;">
        <span class="muted-small">Wzór US Navy & BMI</span>
        <button id="applyBfToCalcBtn" type="button" class="mini-btn">Wstaw ${res.bodyFatPct}% do Kcal</button>
      </div>
      <div class="preview-grid">
        <div><span>BMI</span><strong>${res.bmi}</strong></div>
        <div><span>Tkanka tł.</span><strong style="color:var(--brand-bright);">${res.bodyFatPct}%</strong></div>
        <div><span>Mięśnie (LBM)</span><strong style="color:var(--emerald);">${res.leanMass} kg</strong></div>
      </div>
    `;
    document.getElementById('applyBfToCalcBtn')?.addEventListener('click', () => {
      const el = document.getElementById('calcBodyFatPct');
      if (el) {
        el.value = res.bodyFatPct;
        updateCalcPreview();
        showToast(`Użyto ${res.bodyFatPct}% BF — BMR liczone wzorem Katch-McArdle (LBM)!`);
      }
    });
  }

  function renderMeasurementsSummary() {
    const list = FitStorage.getMeasurements();
    const el = document.getElementById('measurementsSummary');
    if (el) {
      if (!list.length) {
        el.innerHTML = '<p class="muted-small">Brak zapisanych pomiarów obwodów.</p>';
      } else {
        const first = list[0];
        const latest = list[list.length - 1];
        const delta = (key) => {
          if (list.length < 2 || !latest[key] || !first[key]) return '';
          const d = Math.round((latest[key] - first[key]) * 10) / 10;
          return d === 0 ? '' : ` <span style="color:${d < 0 ? '#4ade80' : '#38bdf8'};">(${d > 0 ? '+' : ''}${d}cm)</span>`;
        };
        el.innerHTML = `
          <div class="step-item" style="flex-direction:column; gap:6px;">
            <div style="display:flex; justify-content:space-between; width:100%;">
              <strong>Ostatni pomiar (${latest.date})</strong>
              <button id="delLastMeasBtn" type="button" class="mini-btn" style="color:#fb7185;">Usuń ostatni</button>
            </div>
            <div class="muted-small">Pas: ${latest.waist || '—'}cm${delta('waist')} · Klatka: ${latest.chest || '—'}cm${delta('chest')} · Biceps: ${latest.arm || '—'}cm${delta('arm')} · Udo: ${latest.thigh || '—'}cm${delta('thigh')}</div>
          </div>
        `;
        document.getElementById('delLastMeasBtn')?.addEventListener('click', () => {
          FitStorage.deleteMeasurement(latest.date);
          renderMeasurementsSummary();
          refreshProgress();
          showToast(`Usunięto pomiar z dnia ${latest.date}`);
        });
      }
    }

    const chartCont = document.getElementById('measurementsChartContainer');
    const metricKey = document.getElementById('measurementsMetricSelect')?.value || 'waist';
    if (chartCont && window.FitCharts?.renderMeasurementsChart) {
      FitCharts.renderMeasurementsChart(chartCont, list, metricKey);
    }
  }

  function openWeeklyReportModal() {
    const allDiary = FitStorage.getAllDiary();
    const weights = FitStorage.getWeights();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = shiftDate(todayIso(), -i);
      const entries = allDiary[d] || [];
      days.push({
        date: d,
        kcal: entries.reduce((s, x) => s + Number(x.kcal || 0), 0),
        protein: entries.reduce((s, x) => s + Number(x.protein_g || 0), 0),
        carbs: entries.reduce((s, x) => s + Number(x.carbs_g || 0), 0),
        fat: entries.reduce((s, x) => s + Number(x.fat_g || 0), 0)
      });
    }

    const diag = window.FitCoach?.analyzeProgress
      ? FitCoach.analyzeProgress({
          profile: state.profile,
          calories: days.map((d) => ({ entry_date: d.date, kcal: d.kcal, protein_g: d.protein, carbs_g: d.carbs, fat_g: d.fat })),
          weights,
          measurements: FitStorage.getMeasurements(),
          checkins: FitStorage.getAllCheckins(),
          workoutsCount: 0
        })
      : null;

    openModal(`
      <h2>Raport Tygodniowy & Trener Bestii</h2>
      <p class="muted-small">Analiza ostatnich 7 dni względem celu (${state.profile.target_kcal} kcal).</p>
      <div class="detail-section">
        <div class="macro-big-grid">
          <div class="macro-big-card"><strong>${diag ? diag.avgKcal : 0}</strong><span>Śr. kcal/dzień</span></div>
          <div class="macro-big-card"><strong style="color:var(--protein);">${diag ? diag.avgP : 0}g</strong><span>Śr. białko</span></div>
          <div class="macro-big-card"><strong style="color:var(--emerald);">${diag ? diag.adherencePct : 0}%</strong><span>Dyscyplina</span></div>
          <div class="macro-big-card"><strong>${diag && diag.slopePerWeek !== null ? (diag.slopePerWeek > 0 ? '+' : '') + diag.slopePerWeek : '—'}</strong><span>Tempo kg/tydz.</span></div>
        </div>
      </div>

      ${diag ? `
        <div class="tip-box" style="margin-top:12px;">
          <strong>Werdykt Trenera:</strong> ${escapeHtml(diag.coachVerdict)}
          <div class="muted-small" style="margin-top:4px;">${escapeHtml(diag.etaText)}</div>
        </div>
      ` : ''}

      <div class="detail-section">
        <h3>Dzień po dniu</h3>
        <div class="recipe-steps">
          ${days.map((d) => `
            <div class="step-item" style="justify-content:space-between;">
              <strong>${escapeHtml(d.date.slice(5))}</strong>
              <span>${Math.round(d.kcal)} kcal (B ${Math.round(d.protein)}g)</span>
            </div>
          `).join('')}
        </div>
      </div>
    `);
  }

  async function refreshProgress() {
    const days = Number(document.getElementById('chartRangeSelect')?.value || 14);
    const data = await FitAPI.getProgress(days);
    const allWeights = FitStorage.getWeights();
    const weights = data.weights || [];
    const calories = data.calories || [];
    const measurements = FitStorage.getMeasurements();
    const checkins = FitStorage.getAllCheckins();

    FitCharts.renderWeightChart(document.getElementById('weightChartContainer'), weights, state.profile.target_weight_kg);
    FitCharts.renderCaloriesChart(document.getElementById('caloriesChartContainer'), calories, state.profile.target_kcal);
    FitCharts.renderMacrosTrendChart(document.getElementById('macrosTrendChartContainer'), calories);
    FitCharts.renderHeatmap(document.getElementById('consistencyHeatmap'), FitStorage.getAllDiary(), state.profile.target_kcal);

    const wStatsEl = document.getElementById('weightStatsRow');
    if (wStatsEl) {
      if (weights.length > 0) {
        const firstW = Number(weights[0].weight_kg);
        const lastW = Number(weights[weights.length - 1].weight_kg);
        const diffW = Math.round((lastW - firstW) * 10) / 10;
        const leftW = Math.round((Number(state.profile.target_weight_kg) - lastW) * 10) / 10;
        wStatsEl.innerHTML = `
          <span>Ostatnia: <strong>${lastW} kg</strong></span>
          <span>Zmiana: <strong style="color:${diffW <= 0 ? '#4ade80' : '#fbbf24'};">${diffW > 0 ? '+' : ''}${diffW} kg</strong></span>
          <span>Do celu: <strong>${leftW > 0 ? '+' : ''}${leftW} kg</strong></span>
        `;
      } else {
        wStatsEl.innerHTML = '';
      }
    }

    const wListEl = document.getElementById('weightHistoryList');
    if (wListEl) {
      const recentW = allWeights.slice(-6).reverse();
      wListEl.innerHTML = recentW.length ? recentW.map((w) => `
        <span class="chip-btn" style="display:inline-flex; gap:6px;">
          <span>${w.log_date.slice(5)}: <strong>${w.weight_kg} kg</strong></span>
          <button type="button" data-del-weight="${w.log_date}" style="background:none; border:none; color:#fb7185; cursor:pointer; padding:0;">&times;</button>
        </span>
      `).join('') : '';
      wListEl.querySelectorAll('[data-del-weight]').forEach((btn) => {
        btn.addEventListener('click', () => {
          FitStorage.deleteWeight(btn.dataset.delWeight);
          refreshProgress();
          showToast('Usunięto pomiar wagi.');
        });
      });
    }

    const avgEl = document.getElementById('avgMacrosSummary');
    if (avgEl) {
      const activeDays = calories.filter((c) => Number(c.kcal) > 0);
      if (activeDays.length > 0) {
        const n = activeDays.length;
        const avgK = Math.round(activeDays.reduce((s, c) => s + Number(c.kcal || 0), 0) / n);
        const avgP = Math.round(activeDays.reduce((s, c) => s + Number(c.protein_g || 0), 0) / n);
        const avgC = Math.round(activeDays.reduce((s, c) => s + Number(c.carbs_g || 0), 0) / n);
        const avgF = Math.round(activeDays.reduce((s, c) => s + Number(c.fat_g || 0), 0) / n);
        avgEl.innerHTML = `<span>Średnio (${n}d): <strong>${avgK} kcal</strong></span><span>B <strong>${avgP}g</strong></span><span>W <strong>${avgC}g</strong></span><span>T <strong>${avgF}g</strong></span>`;
      } else {
        avgEl.innerHTML = '';
      }
    }

    if (window.FitCoach?.analyzeProgress) {
      const diag = FitCoach.analyzeProgress({
        profile: state.profile,
        calories,
        weights: allWeights,
        measurements,
        checkins,
        workoutsCount: state.workouts.length
      });

      const banner = document.getElementById('coachProgressBanner');
      if (banner) {
        const readiness = FitCoach.computeReadinessScore
          ? FitCoach.computeReadinessScore({
              sleep: diag.avgSleep || 7.5,
              energy: diag.avgEnergy || 4,
              adherencePct: diag.adherencePct || 80
            })
          : null;
        const refeed = FitCoach.computeRefeedSchedule
          ? FitCoach.computeRefeedSchedule(state.profile, Math.max(1, Math.round(diag.loggedDaysCount / 7)))
          : null;
        banner.innerHTML = `
          <div class="section-head">
            <div>
              <strong>Trener Bestii — Diagnoza & Korekta</strong>
              <div class="muted-xs">Dyscyplina ${diag.adherencePct}% · Trend 7-dniowy: ${diag.latestAvg} kg</div>
            </div>
            ${diag.suggestedKcalDelta !== 0 ? `<button id="applyCoachDeltaBtn" class="mini-btn primary" type="button">Koryguj ${diag.suggestedKcalDelta > 0 ? '+' : ''}${diag.suggestedKcalDelta} kcal</button>` : ''}
          </div>
          <p class="muted-small" style="margin-top:6px;">${escapeHtml(diag.coachVerdict)}</p>
          <div class="muted-xs" style="margin-top:4px; color:#38bdf8;">${escapeHtml(diag.etaText)}</div>
          ${readiness || refeed ? `
            <div class="chips-row" style="margin-top:8px;">
              ${readiness ? `<span class="badge ${readiness.score >= 75 ? 'emerald' : readiness.score >= 55 ? 'sky' : 'amber'}">Gotowość treningowa: ${readiness.score}/100 (${escapeHtml(readiness.zone)})</span>` : ''}
              ${refeed && refeed.needed ? `<span class="badge kcal">${escapeHtml(refeed.title)}</span>` : ''}
            </div>
          ` : ''}
        `;
        document.getElementById('applyCoachDeltaBtn')?.addEventListener('click', async () => {
          const nextKcal = Math.max(1300, state.profile.target_kcal + diag.suggestedKcalDelta);
          const nextCarbs = Math.max(30, state.profile.target_carbs_g + Math.round(diag.suggestedKcalDelta / 4));
          state.profile = await FitAPI.saveProfile({ ...state.profile, target_kcal: nextKcal, target_carbs_g: nextCarbs });
          renderDiary();
          refreshProgress();
          showToast(`Skorygowano cel do ${nextKcal} kcal!`);
        });
      }

      const bmEl = document.getElementById('bodyMetricsCards');
      if (bmEl && diag.bodyMetrics) {
        const bm = diag.bodyMetrics;
        bmEl.innerHTML = `
          <div class="macro-big-grid">
            <div class="macro-big-card"><strong>${bm.bmi}</strong><span>BMI</span></div>
            <div class="macro-big-card"><strong>${bm.whtr ?? '—'}</strong><span>WHtR (${bm.whtr ? escapeHtml(bm.whtrLabel.split(' ')[0]) : 'brak pasa'})</span></div>
            <div class="macro-big-card"><strong style="color:var(--emerald);">${bm.ffmi ?? '—'}</strong><span>FFMI ${bm.ffmiTier ? '· ' + escapeHtml(bm.ffmiTier.split(' ')[0]) : ''}</span></div>
            <div class="macro-big-card"><strong>${diag.avgSleep ? diag.avgSleep + 'h' : '—'}</strong><span>Śr. sen</span></div>
          </div>
        `;
      }
    }

    const ciToday = FitStorage.getCheckinByDate(todayIso());
    const ciEl = document.getElementById('checkinStatusText');
    if (ciToday) {
      document.getElementById('ciSleep').value = ciToday.sleep;
      document.getElementById('ciEnergy').value = ciToday.energy;
      if (ciEl) ciEl.textContent = `Dzisiejszy zapis: ${ciToday.sleep}h snu · Energia ${ciToday.energy}/5`;
    }

    renderMeasurementsSummary();
    renderWater();
  }

  async function init() {
    FitIcons.injectStaticIcons();
    FitStorage.requestPersistence();
    const initialUi = FitStorage.getUiState();
    if (initialUi.selectedDate && /^\d{4}-\d{2}-\d{2}$/.test(initialUi.selectedDate)) {
      state.selectedDate = initialUi.selectedDate;
    }
    if (initialUi.mealFilter) state.mealFilter = initialUi.mealFilter;
    if (initialUi.mealTag) state.mealTag = initialUi.mealTag;
    if (typeof initialUi.mealSearch === 'string') state.mealSearch = initialUi.mealSearch;

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      document.getElementById('installBtn').classList.remove('hidden');
    });

    document.getElementById('installBtn').addEventListener('click', async () => {
      if (state.deferredInstallPrompt) {
        state.deferredInstallPrompt.prompt();
        await state.deferredInstallPrompt.userChoice;
        state.deferredInstallPrompt = null;
        document.getElementById('installBtn').classList.add('hidden');
      } else {
        openAccountModal();
      }
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.activeTab === btn.dataset.tab) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          switchTab(btn.dataset.tab);
        }
      });
    });

    document.getElementById('accountBtn').addEventListener('click', openAccountModal);
    document.getElementById('shoppingBtn').addEventListener('click', openShoppingModal);
    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });

    document.getElementById('prevDayBtn').addEventListener('click', () => {
      state.selectedDate = shiftDate(state.selectedDate, -1);
      FitStorage.saveUiState({ selectedDate: state.selectedDate });
      loadDiary();
    });
    document.getElementById('nextDayBtn').addEventListener('click', () => {
      state.selectedDate = shiftDate(state.selectedDate, 1);
      FitStorage.saveUiState({ selectedDate: state.selectedDate });
      loadDiary();
    });
    document.getElementById('diaryDateInput').addEventListener('change', (e) => {
      if (e.target.value) {
        state.selectedDate = e.target.value;
        FitStorage.saveUiState({ selectedDate: state.selectedDate });
        loadDiary();
      }
    });

    document.getElementById('quickAddHeroBtn')?.addEventListener('click', () => openAddFoodModal('lunch'));
    document.getElementById('quickScanFromDiary').addEventListener('click', () => switchTab('scanner'));
    document.getElementById('quickWizardBtn').addEventListener('click', openQuickWizardModal);
    document.getElementById('autoPlanFromDiary').addEventListener('click', () => openAutoPlanModal(false));
    document.getElementById('autoPlanMealsBtn').addEventListener('click', () => openAutoPlanModal(false));
    document.getElementById('smartRecommendBtn').addEventListener('click', openSmartRecommendModal);

    document.getElementById('clearDiaryDayBtn')?.addEventListener('click', async () => {
      if (!state.entries.length) {
        showToast('Dzisiejszy dziennik jest już pusty.');
        return;
      }
      const cleared = await FitAPI.clearDiaryDate(state.selectedDate);
      await loadDiary();
      showToast(`Wyczyszczono ${cleared.length} wpisów z dnia ${formatDateLabel(state.selectedDate)}.`);
    });

    document.getElementById('quickAddFoodBtn')?.addEventListener('click', () => {
      const h = new Date().getHours();
      const mealsPerDay = Number(state.profile.meals_per_day || 4);
      let slot = h < 11 ? 'breakfast' : h < 16 ? 'lunch' : h < 19 ? 'snack' : 'dinner';
      if (mealsPerDay === 5 && h >= 11 && h < 13) slot = 'snack2';
      openAddFoodModal(slot);
    });

    document.getElementById('copyYesterdayBtn').addEventListener('click', async () => {
      const yesterday = shiftDate(state.selectedDate, -1);
      const count = await FitAPI.copyDay(yesterday, state.selectedDate);
      if (count > 0) {
        await loadDiary();
        showToast(`Skopiowano ${count} pozycji z poprzedniego dnia!`);
      } else {
        showToast('Poprzedni dzień nie ma żadnych wpisów.');
      }
    });

    document.querySelectorAll('[data-add-water]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const delta = Number(btn.dataset.addWater);
        state.waterMl = await FitAPI.addWater(state.selectedDate, delta);
        renderWater();
        renderDiary();
        showToast(delta > 0 ? `+${delta} ml wody` : `${delta} ml wody`);
      });
    });

    document.getElementById('openWorkoutModalBtn').addEventListener('click', openWorkoutModal);
    document.getElementById('openStrengthModalBtn').addEventListener('click', () => {
      FitWorkouts.openStrengthModal({
        date: state.selectedDate,
        weightKg: state.profile.weight_kg,
        openModal,
        showToast,
        onSaved: () => {
          closeModal();
          loadDiary();
        }
      });
    });
    document.getElementById('openCombosBtn').addEventListener('click', openCombosModal);
    document.getElementById('openRawCookedBtn').addEventListener('click', () => FitWorkouts.openRawCookedModal(openModal));
    document.getElementById('openPlateCalcBtn')?.addEventListener('click', () => FitWorkouts.openPlateCalculatorModal(openModal, 100));

    const saveCheckinLive = (notify) => {
      const sleep = Number(document.getElementById('ciSleep').value || 7.5);
      const energy = Number(document.getElementById('ciEnergy').value || 4);
      FitStorage.saveCheckinByDate(todayIso(), { sleep, energy });
      const ciStatus = document.getElementById('checkinStatusText');
      if (ciStatus) ciStatus.textContent = `Dzisiejszy zapis: ${sleep}h snu · Energia ${energy}/5`;
      if (notify) {
        refreshProgress();
        showToast('Zapisano check-in regeneracji!');
      }
    };
    document.getElementById('ciSleep')?.addEventListener('input', () => saveCheckinLive(false));
    document.getElementById('ciEnergy')?.addEventListener('change', () => saveCheckinLive(false));
    document.getElementById('checkinForm').addEventListener('submit', (e) => {
      e.preventDefault();
      saveCheckinLive(true);
    });
    document.getElementById('addStepsBtn').addEventListener('click', () => {
      state.steps = FitStorage.saveStepsByDate(state.selectedDate, state.steps + 2000);
      renderDiary();
      showToast('+2000 kroków zapisane!');
    });
    document.getElementById('manageSuppBtn').addEventListener('click', openManageSupplementsModal);

    document.getElementById('mealsSubTabRecipes').addEventListener('click', () => openMealsSubTab('recipes'));
    document.getElementById('mealsSubTabWeekPlan').addEventListener('click', () => openMealsSubTab('week'));
    document.getElementById('regenWeekPlanBtn').addEventListener('click', () => {
      const eff = getEffectiveTargets();
      const cfg = state.autoPlanConfig || {};
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals(), {
        targetKcal: eff.kcal,
        targetProtein: eff.protein,
        targetCarbs: eff.carbs,
        targetFat: eff.fat,
        dietMode: cfg.dietMode || 'balanced',
        exclusions: cfg.exclusions || [],
        mealsPerDay: cfg.mealsPerDay || state.profile.meals_per_day || 4
      });
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
      renderWeekPlan();
      showToast('Wygenerowano nowy plan 7-dniowy!');
    });
    document.getElementById('shopWholeWeekBtn').addEventListener('click', () => {
      if (!state.weeklyPlan) return;
      const allIngs = state.weeklyPlan.days.flatMap((d) => d.items.flatMap((i) => i.ingredients || []));
      FitStorage.addShoppingItems(allIngs);
      updateShoppingBadge();
      showToast('Dodano posegregowane zakupy na cały tydzień!');
    });

    const searchInput = document.getElementById('mealSearchInput');
    if (searchInput && state.mealSearch) searchInput.value = state.mealSearch;
    document.querySelectorAll('[data-meal-cat]').forEach((x) => x.classList.toggle('active', x.dataset.mealCat === state.mealFilter));
    document.querySelectorAll('[data-meal-tag]').forEach((x) => x.classList.toggle('active', x.dataset.mealTag === state.mealTag));

    document.getElementById('mealSearchInput').addEventListener('input', (e) => {
      state.mealSearch = e.target.value;
      FitStorage.saveUiState({ mealSearch: state.mealSearch });
      renderMeals();
    });
    document.querySelectorAll('[data-meal-cat]').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('[data-meal-cat]').forEach((x) => x.classList.remove('active'));
        pill.classList.add('active');
        state.mealFilter = pill.dataset.mealCat;
        FitStorage.saveUiState({ mealFilter: state.mealFilter });
        renderMeals();
      });
    });
    document.querySelectorAll('[data-meal-tag]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('[data-meal-tag]').forEach((x) => x.classList.remove('active'));
        chip.classList.add('active');
        state.mealTag = chip.dataset.mealTag;
        FitStorage.saveUiState({ mealTag: state.mealTag });
        renderMeals();
      });
    });
    document.getElementById('openCustomMealBtn').addEventListener('click', openCustomMealModal);
    document.getElementById('openMealPrepBtn')?.addEventListener('click', () => {
      if (window.FitMealPrep?.openMealPrepModal) {
        FitMealPrep.openMealPrepModal({
          allMeals: getAllMeals(),
          selectedDate: state.selectedDate,
          openModal,
          closeModal,
          showToast,
          onDiaryUpdated: loadDiary,
          onShopUpdated: updateShoppingBadge
        });
      }
    });

    const saveQpDraft = () => {
      const qpDraft = {
        gender: state.qpGender,
        goal: state.qpGoal,
        height: document.getElementById('qpHeight').value,
        age: document.getElementById('qpAge').value,
        weight: document.getElementById('qpWeight').value,
        activity: document.getElementById('qpActivity').value,
        meals: document.getElementById('qpMealsCount').value,
        dietStyle: document.getElementById('qpDietStyle')?.value || 'balanced'
      };
      FitStorage.saveUiState({ qpDraft });
      renderQuickBlueprintBox(FitCalculator.buildQuickBlueprint({
        height_cm: qpDraft.height,
        age: qpDraft.age,
        weight_kg: qpDraft.weight,
        gender: qpDraft.gender,
        simpleGoal: qpDraft.goal,
        activity_level: qpDraft.activity,
        meals_per_day: qpDraft.meals,
        diet_style: qpDraft.dietStyle
      }));
    };

    document.querySelectorAll('[data-qp-gender]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qpGender = btn.dataset.qpGender;
        document.querySelectorAll('[data-qp-gender]').forEach((x) => x.classList.toggle('active', x === btn));
        saveQpDraft();
      });
    });
    document.querySelectorAll('[data-qp-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.qpGoal = btn.dataset.qpGoal;
        document.querySelectorAll('[data-qp-goal]').forEach((x) => x.classList.toggle('active', x === btn));
        saveQpDraft();
      });
    });
    document.getElementById('quickPlanForm').addEventListener('input', saveQpDraft);
    document.getElementById('quickPlanForm').addEventListener('change', saveQpDraft);
    document.getElementById('quickPlanForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const blueprint = FitCalculator.buildQuickBlueprint({
        height_cm: document.getElementById('qpHeight').value,
        age: document.getElementById('qpAge').value,
        weight_kg: document.getElementById('qpWeight').value,
        gender: state.qpGender,
        simpleGoal: state.qpGoal,
        activity_level: document.getElementById('qpActivity').value,
        meals_per_day: document.getElementById('qpMealsCount').value,
        diet_style: document.getElementById('qpDietStyle')?.value || 'balanced'
      });
      await applyBlueprint(blueprint, true);
      FitStorage.setOnboarded();
      showToast(`Zapisano plan: ${blueprint.profile.target_kcal} kcal!`);
    });

    const saveCalcDraft = () => {
      FitStorage.saveUiState({
        calcDraft: {
          gender: document.getElementById('calcGender').value,
          age: document.getElementById('calcAge').value,
          height: document.getElementById('calcHeight').value,
          weight: document.getElementById('calcWeight').value,
          targetWeight: document.getElementById('calcTargetWeight').value,
          activity: document.getElementById('calcActivity').value,
          goal: document.getElementById('calcGoal').value,
          rate: document.getElementById('calcRate').value,
          proteinPerKg: document.getElementById('calcProteinPerKg').value,
          fatPercent: document.getElementById('calcFatPercent').value,
          bodyFat: document.getElementById('calcBodyFatPct')?.value || '',
          dietStyle: document.getElementById('calcDietStyle')?.value || 'balanced',
          mealsPerDay: document.getElementById('calcMealsPerDay')?.value || '4'
        }
      });
    };

    document.getElementById('calculatorForm').addEventListener('input', () => {
      saveCalcDraft();
      updateCalcPreview();
      updateBFPreview();
    });
    document.getElementById('calculatorForm').addEventListener('change', () => {
      saveCalcDraft();
      updateCalcPreview();
    });
    document.getElementById('calculatorForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const nextProfile = readCalcFormValues();
      state.profile = await FitAPI.saveProfile({ ...state.profile, ...nextProfile });
      state.autoPlanConfig = FitStorage.saveAutoPlanConfig({
        ...state.autoPlanConfig,
        dietMode: nextProfile.diet_style || state.autoPlanConfig.dietMode || 'balanced',
        mealsPerDay: nextProfile.meals_per_day || 4
      });
      FitStorage.saveUiState({ calcDraft: null });
      renderDiary();
      renderWater();
      showToast(`Zapisano cel: ${state.profile.target_kcal} kcal!`);
      switchTab('diary');
    });

    const saveCalcToolsDraft = () => {
      FitStorage.saveUiState({
        calcTools: {
          rmWeight: document.getElementById('rmWeight')?.value,
          rmReps: document.getElementById('rmReps')?.value,
          bfWaist: document.getElementById('bfWaist')?.value,
          bfNeck: document.getElementById('bfNeck')?.value,
          bfHip: document.getElementById('bfHip')?.value
        }
      });
    };
    ['rmWeight', 'rmReps'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        saveCalcToolsDraft();
        update1RMPreview();
      });
    });
    ['bfWaist', 'bfNeck', 'bfHip'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        saveCalcToolsDraft();
        updateBFPreview();
      });
    });

    const manualBarcodeEl = document.getElementById('manualBarcodeInput');
    if (manualBarcodeEl) {
      if (initialUi.manualBarcode) manualBarcodeEl.value = initialUi.manualBarcode;
      manualBarcodeEl.addEventListener('input', (e) => FitStorage.saveUiState({ manualBarcode: e.target.value }));
    }

    const weightDateEl = document.getElementById('weightDateInput');
    const weightInEl = document.getElementById('weightInput');
    weightDateEl.value = initialUi.weightDate || todayIso();
    if (initialUi.weightDraft) weightInEl.value = initialUi.weightDraft;
    weightInEl.addEventListener('input', (e) => FitStorage.saveUiState({ weightDraft: e.target.value }));
    weightDateEl.addEventListener('change', (e) => FitStorage.saveUiState({ weightDate: e.target.value }));
    document.getElementById('weightForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const w = Number(weightInEl.value);
      const d = weightDateEl.value || todayIso();
      if (!w) return;
      await FitAPI.logWeight(d, w);
      weightInEl.value = '';
      FitStorage.saveUiState({ weightDraft: '' });
      if (d === todayIso()) {
        state.profile.weight_kg = w;
        FitStorage.saveProfile(state.profile);
      }
      await refreshProgress();
      showToast(`Zapisano wagę: ${w} kg`);
    });

    const measFields = ['mWaist', 'mChest', 'mArm', 'mThigh', 'mHips'];
    const measKeys = ['waist', 'chest', 'arm', 'thigh', 'hips'];
    const savedMeas = FitStorage.getMeasurements();
    const latestMeas = savedMeas.length ? savedMeas[savedMeas.length - 1] : {};
    const measDraft = initialUi.measDraft || {};
    measFields.forEach((fid, idx) => {
      const el = document.getElementById(fid);
      const val = measDraft[fid] ?? (latestMeas[measKeys[idx]] > 0 ? latestMeas[measKeys[idx]] : '');
      if (el && val !== '') el.value = val;
      el?.addEventListener('input', () => {
        const nextDraft = {};
        measFields.forEach((k) => { nextDraft[k] = document.getElementById(k)?.value || ''; });
        FitStorage.saveUiState({ measDraft: nextDraft });
      });
    });
    document.getElementById('measurementsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      FitStorage.saveMeasurement({
        date: todayIso(),
        waist: Number(document.getElementById('mWaist').value || 0),
        chest: Number(document.getElementById('mChest').value || 0),
        arm: Number(document.getElementById('mArm').value || 0),
        thigh: Number(document.getElementById('mThigh').value || 0),
        hips: Number(document.getElementById('mHips').value || 0)
      });
      FitStorage.saveUiState({ measDraft: null });
      renderMeasurementsSummary();
      refreshProgress();
      showToast('Zapisano dzisiejsze obwody ciała!');
    });
    document.getElementById('measurementsMetricSelect')?.addEventListener('change', renderMeasurementsSummary);

    const chartSel = document.getElementById('chartRangeSelect');
    if (initialUi.chartRange) chartSel.value = String(initialUi.chartRange);
    document.getElementById('openWeeklyReportBtn').addEventListener('click', openWeeklyReportModal);
    chartSel.addEventListener('change', () => {
      FitStorage.saveUiState({ chartRange: chartSel.value });
      refreshProgress();
    });

    FitScanner.init({
      getSelectedDate: () => state.selectedDate,
      onAddedDiary: async () => {
        await loadDiary();
        switchTab('diary');
        showToast('Dodano zeskanowany produkt!');
      },
      onMealQr: (qrObj) => {
        const found = getAllMeals().find((m) => m.slug === qrObj.slug);
        if (found) {
          switchTab('meals');
          openMealDetailModal(found);
          showToast('Otwarto posiłek z kodu QR!');
        } else if (qrObj.title) {
          const dynamicMeal = {
            slug: qrObj.slug || 'qr-meal',
            title: qrObj.title,
            category: 'lunch',
            prepMinutes: 15,
            difficulty: 'Łatwy',
            kcal: Number(qrObj.kcal || 0),
            protein: Number(qrObj.protein || 0),
            carbs: Number(qrObj.carbs || 0),
            fat: Number(qrObj.fat || 0),
            fiber: Number(qrObj.fiber || 0),
            tags: ['Z kodu QR'],
            ingredients: [{ name: 'Porcja z kodu QR', grams: 300, unit: 'g' }],
            steps: ['Posiłek zaimportowany z kodu QR FitBestia.'],
            tips: ''
          };
          openMealDetailModal(dynamicMeal);
        } else {
          showToast('Nie znaleziono posiłku dla tego kodu QR.');
        }
      }
    });

    await FitAPI.checkStatus();
    updateHeaderStatus();
    state.profile = await FitAPI.getProfile();
    state.customMeals = await FitAPI.getCustomMeals();
    syncCalculatorInputs();
    const qpDraft = initialUi.qpDraft || {};
    renderQuickBlueprintBox(FitCalculator.buildQuickBlueprint({
      height_cm: qpDraft.height ?? state.profile.height_cm,
      age: qpDraft.age ?? state.profile.age,
      weight_kg: qpDraft.weight ?? state.profile.weight_kg,
      gender: qpDraft.gender ?? state.profile.gender,
      simpleGoal: qpDraft.goal ?? (state.profile.goal_type === 'bulk' ? 'gain' : state.profile.goal_type === 'maintain' ? 'maintain' : 'lose'),
      activity_level: qpDraft.activity ?? state.profile.activity_level,
      meals_per_day: qpDraft.meals ?? (state.profile.meals_per_day || 4),
      diet_style: qpDraft.dietStyle ?? (state.profile.diet_style || 'balanced')
    }));
    await loadDiary();
    try {
      renderMeals();
    } catch {
    }
    try {
      FitWorkouts.initTrainingTab({ openModal, closeModal, showToast });
    } catch {
    }

    window.__FIT_BRIDGE__ = {
      switchTab,
      openAddFoodModal,
      openAutoPlanModal,
      openMealDetailModal,
      openCustomMealModal,
      openPortionPicker: openPortionPickerForFood,
      openQuickWizard: openQuickWizardModal,
      copyYesterday: async () => {
        const yesterday = shiftDate(state.selectedDate, -1);
        const count = await FitAPI.copyDay(yesterday, state.selectedDate);
        if (count > 0) {
          await loadDiary();
          showToast(`Skopiowano ${count} pozycji z poprzedniego dnia!`);
        } else {
          showToast('Poprzedni dzień nie ma żadnych wpisów.');
        }
      },
      quickWater: async (ml) => {
        state.waterMl = await FitAPI.addWater(state.selectedDate, ml);
        renderWater();
        renderDiary();
        showToast(ml > 0 ? `+${ml} ml wody` : `${ml} ml wody`);
      },
      toggleFavorite: (slug) => {
        FitStorage.toggleFavoriteMeal(slug);
        state.favorites = FitStorage.getFavoriteMeals();
        renderMeals();
      },
      quickAddMealToday: async (meal) => {
        if (!meal) return;
        const slot = meal.category === 'breakfast' ? 'breakfast' : meal.category === 'lunch' ? 'lunch' : meal.category === 'dinner' ? 'dinner' : 'snack';
        await FitAPI.addDiaryEntry({
          entry_date: state.selectedDate,
          meal_slot: slot,
          name: meal.title,
          brand: 'Księga Posiłków FitBestia',
          grams: 350,
          kcal: Math.round(meal.kcal || 0),
          protein_g: Math.round(meal.protein || 0),
          carbs_g: Math.round(meal.carbs || 0),
          sugar_g: Math.round((meal.carbs || 0) * 0.14),
          fat_g: Math.round(meal.fat || 0),
          fiber_g: Math.round(meal.fiber || 5),
          salt_g: 0.8
        });
        await loadDiary();
        showToast(`Dodano "${meal.title}" do dziennika!`);
      },
      updateMealFilters: (patch) => {
        if (!patch) return;
        if (patch.mealFilter !== undefined) {
          state.mealFilter = patch.mealFilter;
          FitStorage.saveUiState({ mealFilter: patch.mealFilter });
          document.querySelectorAll('[data-meal-cat]').forEach((x) => x.classList.toggle('active', x.dataset.mealCat === state.mealFilter));
        }
        if (patch.mealTag !== undefined) {
          state.mealTag = patch.mealTag;
          FitStorage.saveUiState({ mealTag: patch.mealTag });
          document.querySelectorAll('[data-meal-tag]').forEach((x) => x.classList.toggle('active', x.dataset.mealTag === state.mealTag));
        }
        if (patch.mealSearch !== undefined) {
          state.mealSearch = patch.mealSearch;
          FitStorage.saveUiState({ mealSearch: patch.mealSearch });
          const si = document.getElementById('mealSearchInput');
          if (si && si.value !== state.mealSearch) si.value = state.mealSearch;
        }
        renderMeals();
      },
      openMealPrep: () => {
        window.FitMealPrep?.openMealPrepModal?.({
          allMeals: getAllMeals(),
          selectedDate: state.selectedDate,
          openModal,
          closeModal,
          showToast,
          onDiaryUpdated: loadDiary,
          onShopUpdated: updateShoppingBadge
        });
      },
      showToast,
      openShopping: openShoppingModal,
      openAccount: openAccountModal
    };

    if (window.FitOverlay?.init) {
      FitOverlay.init({
        openModal,
        closeModal,
        showToast,
        switchTab,
        openAddFoodModal,
        openPortionPicker: openPortionPickerForFood,
        openAutoPlanModal,
        openMealDetailModal,
        openMealPrep: window.__FIT_BRIDGE__.openMealPrep,
        quickWater: window.__FIT_BRIDGE__.quickWater
      });
    }
    if (initialUi.mealsSubTab) openMealsSubTab(initialUi.mealsSubTab);
    if (initialUi.activeTab && ['diary', 'training', 'scanner', 'meals', 'calculator', 'progress'].includes(initialUi.activeTab)) {
      switchTab(initialUi.activeTab);
    }

    broadcastSnapshot();
    window.addEventListener('fitbestia:refresh-diary', () => {
      loadDiary();
    });
    window.FitTsxLoader?.mountTsxApp?.().then(() => {
      broadcastSnapshot();
    });

    if (!initialUi.seenWelcomeBetaV2) {
      openWelcomeSplash(true);
    } else {
      playBootSting();
      if (!FitStorage.isOnboarded()) {
        openQuickWizardModal();
      }
    }
  }

  function playBootSting() {
    const sting = document.getElementById('fbBootSting');
    if (!sting) return;
    sting.classList.remove('hidden', 'closing');
    setTimeout(() => {
      sting.classList.add('closing');
      setTimeout(() => {
        sting.classList.add('hidden');
        sting.classList.remove('closing');
      }, 360);
    }, 920);
  }

  function openWelcomeSplash(triggerOnboardingAfter = false) {
    const splash = document.getElementById('fbWelcomeSplash');
    if (!splash) return;
    FitIcons.injectStaticIcons();
    splash.classList.remove('hidden', 'closing', 'animate-in');
    void splash.offsetWidth;
    splash.classList.add('animate-in');

    const closeSplash = () => {
      FitStorage.saveUiState({ seenWelcomeBetaV1: true, seenWelcomeBetaV2: true });
      splash.classList.add('closing');
      setTimeout(() => {
        splash.classList.add('hidden');
        splash.classList.remove('closing', 'animate-in');
      }, 340);
    };

    const enterBtn = document.getElementById('welcomeEnterBtn');
    const tourBtn = document.getElementById('welcomeTourBtn');
    if (enterBtn) {
      enterBtn.onclick = () => {
        window.FitOverlay?.hapticTap?.(8);
        closeSplash();
        if (triggerOnboardingAfter && !FitStorage.isOnboarded()) {
          setTimeout(() => openQuickWizardModal(), 360);
        }
      };
    }
    if (tourBtn) {
      tourBtn.onclick = () => {
        window.FitOverlay?.hapticTap?.(6);
        closeSplash();
        setTimeout(() => window.FitOverlay?.openTourOverlay?.(), 340);
      };
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
