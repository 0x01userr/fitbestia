(function () {
  const SLOTS = [
    { key: 'breakfast', label: 'Śniadanie', icon: 'sun' },
    { key: 'lunch', label: 'Obiad', icon: 'bowl' },
    { key: 'dinner', label: 'Kolacja', icon: 'moon' },
    { key: 'snack', label: 'Przekąski', icon: 'utensils' }
  ];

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
    mealFilter: 'all',
    mealTag: 'all',
    mealSearch: '',
    qpGender: 'male',
    qpGoal: 'lose',
    deferredInstallPrompt: null,
    timerInterval: null,
    timerSecondsLeft: 0,
    timerRunning: false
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
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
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
    const duration = 280;
    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(startVal + (endVal - startVal) * eased);
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function switchTab(tab) {
    state.activeTab = tab;
    FitStorage.saveUiState({ activeTab: tab });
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
      renderMeals();
      renderWeekPlan();
    }
    if (tab === 'training') FitWorkouts.renderTrainingTab();
    if (tab === 'progress') refreshProgress();
    if (tab === 'calculator') syncCalculatorInputs();
    if (tab === 'scanner') FitScanner.renderScanHistory();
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
    const activeCount = FitStorage.getShoppingList().filter((x) => !x.done).length;
    badge.textContent = activeCount;
    badge.classList.toggle('hidden', activeCount === 0);
  }

  function openAccountModal() {
    const user = FitStorage.getUser();
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const dbReady = FitAPI.isDbConnected();

    openModal(`
      <div class="brand-banner-card card" style="margin-bottom:14px;">
        <img src="assets/img/logo.jpg" alt="FitBestia" class="brand-banner-logo">
        <div>
          <h2 style="margin:0;">FIT<span class="accent-brand">BESTIA</span> PRO</h2>
          <p class="muted-small">Wersja PWA iPhone & Android</p>
        </div>
      </div>

      ${dbReady ? `
        ${user && FitAPI.isCloudActive() ? `
          <div class="card" style="background:var(--bg-elevated); margin-bottom:14px;">
            <div class="stat-row"><span>Zalogowany:</span><strong>${escapeHtml(user.name)}</strong></div>
            <div class="stat-row"><span>E-mail:</span><span>${escapeHtml(user.email)}</span></div>
            <button id="logoutBtn" class="btn-secondary full" style="margin-top:12px;" type="button">Wyloguj się</button>
          </div>
        ` : `
          <div class="pills-scroll" style="margin-bottom:12px;">
            <button id="showLoginTab" class="pill active" type="button">Logowanie</button>
            <button id="showRegisterTab" class="pill" type="button">Rejestracja</button>
          </div>
          <form id="authForm" class="stack-form">
            <label id="authNameField" class="field hidden">
              <span>Imię / Pseudonim</span>
              <input id="authName" placeholder="Np. Kacper">
            </label>
            <label class="field">
              <span>Adres e-mail</span>
              <input id="authEmail" type="email" required placeholder="twoj@email.pl">
            </label>
            <label class="field">
              <span>Hasło (min. 6 znaków)</span>
              <input id="authPassword" type="password" minlength="6" required placeholder="••••••••">
            </label>
            <button id="authSubmitBtn" class="btn-primary full" type="submit">Zaloguj się</button>
          </form>
        `}
      ` : `
        <div class="card" style="background:var(--bg-elevated); margin-bottom:14px;">
          <h3>${FitIcons.svg('bolt', 16, 'accent-brand')} <span>Tryb Lokalny / GitHub Pages</span></h3>
          <p class="muted-small" style="margin-top:4px;">
            Wszystkie dane (plan kcal, dziennik, treningi, obwody, plan 7-dniowy, lista zakupów) zapisują się bezpiecznie w pamięci telefonu.
          </p>
        </div>
      `}

      <div class="card" style="background:var(--bg-elevated); margin-bottom:14px;">
        <h3>${FitIcons.svg('sliders', 15, 'accent-brand')} <span>Ustawienia budżetu treningowego</span></h3>
        <label class="ingredient-item" style="margin-top:8px;">
          <input id="eatBackToggle" type="checkbox" ${state.profile.eat_back_workouts ? 'checked' : ''}>
          <span>Doliczaj spalone kalorie z treningów do dziennego budżetu kcal</span>
        </label>
      </div>

      <div class="card" style="background:var(--bg-elevated); margin-bottom:14px;">
        <h3>${FitIcons.svg('download', 15, 'accent-brand')} <span>Kopia zapasowa danych (JSON)</span></h3>
        <div class="form-row two-col" style="margin-top:10px;">
          <button id="exportBackupBtn" class="btn-secondary" type="button">
            ${FitIcons.svg('download', 14)} <span>Pobierz</span>
          </button>
          <button id="importBackupTrigger" class="btn-secondary" type="button">
            ${FitIcons.svg('upload', 14)} <span>Wczytaj</span>
          </button>
          <input id="importBackupFile" type="file" accept="application/json" class="hidden">
        </div>
      </div>

      <div class="card" style="background:var(--bg-elevated);">
        <h3>${FitIcons.svg('phone', 15, 'accent-brand')} <span>Instalacja na ekranie głównym</span></h3>
        <p class="muted-small" style="margin-top:6px;">
          ${isIos
            ? '<strong>iPhone (Safari):</strong> Kliknij ikonę <strong>Udostępnij</strong> na dole ekranu, a następnie <strong>„Do ekranu początkowego”</strong>.'
            : '<strong>Android (Chrome):</strong> Kliknij <strong>Instaluj</strong> na górze lub menu <strong>⋮ → Zainstaluj aplikację</strong>.'}
        </p>
      </div>
    `);

    document.getElementById('eatBackToggle')?.addEventListener('change', async (e) => {
      state.profile.eat_back_workouts = e.target.checked;
      await FitAPI.saveProfile(state.profile);
      renderDiary();
      showToast(e.target.checked ? 'Spalone kcal dodawane do budżetu' : 'Stały budżet kcal bez doliczania treningów');
    });

    document.getElementById('exportBackupBtn')?.addEventListener('click', () => {
      const data = FitStorage.exportAll();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fitbestia-backup-${todayIso()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Pobrano kopię zapasową JSON');
    });

    document.getElementById('importBackupTrigger')?.addEventListener('click', () => {
      document.getElementById('importBackupFile').click();
    });

    document.getElementById('importBackupFile')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        FitStorage.importAll(JSON.parse(text));
        state.profile = FitStorage.getProfile();
        state.customMeals = FitStorage.getCustomMeals();
        state.favorites = FitStorage.getFavoriteMeals();
        state.weeklyPlan = FitStorage.getWeeklyPlan();
        await loadDiary();
        renderMeals();
        renderWeekPlan();
        updateHeaderStatus();
        closeModal();
        showToast('Przywrócono kopię zapasową!');
      } catch (err) {
        showToast(err.message || 'Błąd importu kopii');
      }
    });

    document.getElementById('logoutBtn')?.addEventListener('click', async () => {
      await FitAPI.logout();
      updateHeaderStatus();
      closeModal();
      showToast('Wylogowano');
    });

    let mode = 'login';
    const loginTab = document.getElementById('showLoginTab');
    const regTab = document.getElementById('showRegisterTab');
    const nameField = document.getElementById('authNameField');
    const submitBtn = document.getElementById('authSubmitBtn');

    loginTab?.addEventListener('click', () => {
      mode = 'login';
      loginTab.classList.add('active');
      regTab.classList.remove('active');
      nameField.classList.add('hidden');
      submitBtn.textContent = 'Zaloguj się';
    });

    regTab?.addEventListener('click', () => {
      mode = 'register';
      regTab.classList.add('active');
      loginTab.classList.remove('active');
      nameField.classList.remove('hidden');
      submitBtn.textContent = 'Załóż konto FitBestia';
    });

    document.getElementById('authForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmail').value.trim();
      const password = document.getElementById('authPassword').value;
      const name = document.getElementById('authName').value.trim();
      const device = navigator.userAgent.slice(0, 80);

      try {
        if (mode === 'register') {
          await FitAPI.register({ name, email, password, device, profile: state.profile });
          showToast('Konto utworzone! Zsynchronizowano profil.');
        } else {
          await FitAPI.login({ email, password, device });
          state.profile = await FitAPI.getProfile();
          await loadDiary();
          showToast('Zalogowano pomyślnie!');
        }
        updateHeaderStatus();
        renderDiary();
        closeModal();
      } catch (err) {
        showToast(err.message || 'Błąd autoryzacji');
      }
    });
  }

  function openQuickWizardModal() {
    const p = state.profile;
    let mGender = p.gender || 'male';
    let mGoal = p.goal_type === 'bulk' ? 'gain' : p.goal_type === 'maintain' ? 'maintain' : 'lose';

    openModal(`
      <div class="brand-banner-card card" style="margin-bottom:12px;">
        <img src="assets/img/logo.jpg" alt="FitBestia" class="brand-banner-logo">
        <div>
          <h2 style="margin:0;">Stwórz plan w 10 sekund</h2>
          <p class="muted-small">Podaj wzrost, wiek, wagę i cel — wyliczymy wszystko automatycznie.</p>
        </div>
      </div>

      <form id="modalWizardForm" class="stack-form">
        <div class="gender-switch">
          <button type="button" class="pill ${mGender === 'male' ? 'active' : ''}" data-mw-gender="male">
            ${FitIcons.svg('male', 14)} <span>Mężczyzna</span>
          </button>
          <button type="button" class="pill ${mGender === 'female' ? 'active' : ''}" data-mw-gender="female">
            ${FitIcons.svg('female', 14)} <span>Kobieta</span>
          </button>
        </div>

        <div class="form-row three-col">
          <label class="field"><span>Wzrost (cm)</span><input id="mwHeight" type="number" min="120" max="230" step="0.5" value="${p.height_cm}" required></label>
          <label class="field"><span>Wiek</span><input id="mwAge" type="number" min="14" max="95" value="${p.age}" required></label>
          <label class="field"><span>Waga (kg)</span><input id="mwWeight" type="number" min="35" max="250" step="0.1" value="${p.weight_kg}" required></label>
        </div>

        <div class="goal-tiles">
          <button type="button" class="goal-tile ${mGoal === 'lose' ? 'active' : ''}" data-mw-goal="lose">
            ${FitIcons.svg('flame', 22, 'accent-brand')}
            <span class="goal-tile-title">Schudnąć</span>
            <span class="goal-tile-sub">Redukcja</span>
          </button>
          <button type="button" class="goal-tile ${mGoal === 'maintain' ? 'active' : ''}" data-mw-goal="maintain">
            ${FitIcons.svg('scale', 22, 'accent-brand')}
            <span class="goal-tile-title">Przytrzymać</span>
            <span class="goal-tile-sub">Utrzymanie</span>
          </button>
          <button type="button" class="goal-tile ${mGoal === 'gain' ? 'active' : ''}" data-mw-goal="gain">
            ${FitIcons.svg('dumbbell', 22, 'accent-brand')}
            <span class="goal-tile-title">Przytyć</span>
            <span class="goal-tile-sub">Masa</span>
          </button>
        </div>

        <label class="field">
          <span>Aktywność fizyczna</span>
          <select id="mwActivity">
            <option value="1.2" ${p.activity_level == 1.2 ? 'selected' : ''}>Niska (praca siedząca, brak sportu)</option>
            <option value="1.375" ${p.activity_level == 1.375 ? 'selected' : ''}>Lekka (1–2 treningi w tygodniu)</option>
            <option value="1.55" ${p.activity_level == 1.55 ? 'selected' : ''}>Średnia (3–4 treningi w tygodniu)</option>
            <option value="1.725" ${p.activity_level == 1.725 ? 'selected' : ''}>Wysoka (5–6 treningów w tygodniu)</option>
          </select>
        </label>

        <button class="btn-primary full" type="submit">
          ${FitIcons.svg('bolt', 16)} <span>Wylicz mój plan kcal i makro</span>
        </button>
      </form>
    `);

    const root = document.getElementById('modalContent');
    root.querySelectorAll('[data-mw-gender]').forEach((b) => {
      b.addEventListener('click', () => {
        mGender = b.dataset.mwGender;
        root.querySelectorAll('[data-mw-gender]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });
    root.querySelectorAll('[data-mw-goal]').forEach((b) => {
      b.addEventListener('click', () => {
        mGoal = b.dataset.mwGoal;
        root.querySelectorAll('[data-mw-goal]').forEach((x) => x.classList.toggle('active', x === b));
      });
    });

    document.getElementById('modalWizardForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const blueprint = FitCalculator.buildQuickBlueprint({
        height_cm: document.getElementById('mwHeight').value,
        age: document.getElementById('mwAge').value,
        weight_kg: document.getElementById('mwWeight').value,
        gender: mGender,
        simpleGoal: mGoal,
        activity_level: document.getElementById('mwActivity').value,
        meals_per_day: state.profile.meals_per_day || 4
      });
      await applyBlueprint(blueprint, true);
      FitStorage.setOnboarded();
      closeModal();
      switchTab('calculator');
      showToast(`Gotowe! Twój plan: ${blueprint.profile.target_kcal} kcal`);
    });
  }

  async function applyBlueprint(blueprint, alsoGenerateWeekPlan = false) {
    state.profile = await FitAPI.saveProfile({ ...state.profile, ...blueprint.profile });
    state.qpGender = state.profile.gender;
    state.qpGoal = state.profile.goal_type === 'bulk' ? 'gain' : state.profile.goal_type === 'maintain' ? 'maintain' : 'lose';
    FitStorage.saveUiState({ qpDraft: null, calcDraft: null });
    syncCalculatorInputs();
    renderQuickBlueprintBox(blueprint);
    if (alsoGenerateWeekPlan) {
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals());
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
      renderWeekPlan();
    }
    renderDiary();
  }

  function renderQuickBlueprintBox(blueprint) {
    const box = document.getElementById('quickPlanResultBox');
    if (!box || !blueprint) return;
    const p = blueprint.profile;
    const deltaSign = blueprint.dailyDeltaKcal > 0 ? '+' : '';
    box.classList.remove('hidden');
    box.innerHTML = `
      <div class="section-head" style="margin-bottom:8px;">
        <strong>${escapeHtml(blueprint.goalBadge)} — Twój Plan</strong>
        <span class="badge kcal">${p.target_kcal} kcal / dzień</span>
      </div>
      <div class="stat-row"><span>BMR / TDEE:</span><span>${p.bmr_kcal} / ${p.tdee_kcal} kcal (${deltaSign}${blueprint.dailyDeltaKcal} kcal)</span></div>
      ${blueprint.estimatedWeeks > 0
        ? `<div class="stat-row"><span>Cel wagi (${p.target_weight_kg} kg):</span><strong>~${blueprint.estimatedWeeks} tyg. (${blueprint.estimatedDateIso})</strong></div>`
        : `<div class="stat-row"><span>Cel wagi:</span><strong>Utrzymanie ${p.weight_kg} kg</strong></div>`}

      <div class="calc-preview-grid">
        <div class="calc-kpi"><strong>${p.target_protein_g} g</strong><span>Białko</span></div>
        <div class="calc-kpi"><strong>${p.target_carbs_g} g</strong><span>Węgle</span></div>
        <div class="calc-kpi"><strong>${p.target_fat_g} g</strong><span>Tłuszcze</span></div>
      </div>

      <div class="micro-strip">
        <span>Błonnik: <strong>${p.target_fiber_g} g</strong></span>
        <span>Woda: <strong>${p.target_water_ml} ml</strong></span>
      </div>

      <div style="margin-top:12px;">
        <div class="muted-small" style="margin-bottom:6px; font-weight:700;">Rozkład makro na ${p.meals_per_day} posiłki:</div>
        <div class="recipe-steps" style="margin-top:0;">
          ${blueprint.mealSplits.map((m) => `
            <div class="meal-split-row">
              <strong>${m.label}</strong>
              <span><strong>${m.kcal} kcal</strong> · B ${m.protein}g · W ${m.carbs}g · T ${m.fat}g</span>
            </div>
          `).join('')}
        </div>
      </div>

      <button id="genWeekFromPlanBtn" class="btn-secondary full" style="margin-top:12px;" type="button">
        ${FitIcons.svg('calendar', 15)} <span>Zobacz gotowy jadłospis 7-dniowy pod ten plan</span>
      </button>
    `;

    document.getElementById('genWeekFromPlanBtn')?.addEventListener('click', () => {
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals());
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
      switchTab('meals');
      openMealsSubTab('week');
      showToast('Wygenerowano 7-dniowy jadłospis pod Twój plan!');
    });
  }

  function openShoppingModal() {
    function renderShopping() {
      const items = FitStorage.getShoppingList();
      updateShoppingBadge();

      openModal(`
        <h2>${FitIcons.svg('cart', 18, 'accent-brand')} <span>Lista zakupów</span></h2>
        <p class="muted-small">Składniki z posiłków i planu 7-dniowego sumują się automatycznie.</p>

        <form id="addShoppingForm" class="inline-form">
          <input id="shopNameInput" placeholder="Dodaj produkt (np. Skyr 3 szt.)" required>
          <button class="btn-primary" type="submit">${FitIcons.svg('plus', 16)}</button>
        </form>

        <div class="recipe-steps" style="margin-top:12px;">
          ${items.length === 0
            ? '<p class="muted-small">Lista zakupów jest pusta. Otwórz dowolny przepis lub Plan 7 dni, aby dodać składniki.</p>'
            : items.map((item, idx) => `
              <label class="ingredient-item ${item.done ? 'done' : ''}">
                <input type="checkbox" data-shop-toggle="${idx}" ${item.done ? 'checked' : ''}>
                <span style="flex:1;">
                  ${item.grams > 0 ? `<strong>${item.grams} ${escapeHtml(item.unit || 'g')}</strong> — ` : ''}${escapeHtml(item.name)}
                </span>
                <button type="button" class="icon-mini-btn" data-shop-del="${idx}">${FitIcons.svg('close', 13)}</button>
              </label>
            `).join('')}
        </div>

        ${items.length > 0 ? `
          <div class="form-row two-col" style="margin-top:14px;">
            <button id="clearDoneShopBtn" class="btn-secondary" type="button">Usuń kupione</button>
            <button id="clearAllShopBtn" class="btn-secondary" type="button">Wyczyść całą</button>
          </div>
        ` : ''}
      `);

      document.getElementById('addShoppingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('shopNameInput').value.trim();
        if (!name) return;
        FitStorage.addShoppingItems([{ name, grams: 0, unit: '' }]);
        renderShopping();
      });

      document.querySelectorAll('[data-shop-toggle]').forEach((chk) => {
        chk.addEventListener('change', () => {
          const list = FitStorage.getShoppingList();
          const idx = Number(chk.dataset.shopToggle);
          if (list[idx]) list[idx].done = chk.checked;
          FitStorage.saveShoppingList(list);
          renderShopping();
        });
      });

      document.querySelectorAll('[data-shop-del]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const list = FitStorage.getShoppingList();
          list.splice(Number(btn.dataset.shopDel), 1);
          FitStorage.saveShoppingList(list);
          renderShopping();
        });
      });

      document.getElementById('clearDoneShopBtn')?.addEventListener('click', () => {
        const list = FitStorage.getShoppingList().filter((x) => !x.done);
        FitStorage.saveShoppingList(list);
        renderShopping();
      });

      document.getElementById('clearAllShopBtn')?.addEventListener('click', () => {
        FitStorage.saveShoppingList([]);
        renderShopping();
      });
    }

    renderShopping();
  }

  function openWorkoutModal() {
    const presets = FitMealsData.WORKOUT_PRESETS || [];
    const weight = Number(state.profile.weight_kg || 78);

    openModal(`
      <h2>${FitIcons.svg('dumbbell', 18, 'accent-brand')} <span>Dodaj trening / aktywność</span></h2>
      <p class="muted-small">Spalone kalorie wyliczamy na podstawie Twojej wagi (${weight} kg) i intensywności.</p>
      <form id="workoutForm" class="stack-form">
        <label class="field">
          <span>Rodzaj aktywności</span>
          <select id="woPreset">
            ${presets.map((p) => `<option value="${p.id}" data-met="${p.met}">${escapeHtml(p.label)}</option>`).join('')}
            <option value="custom" data-met="6">Własny trening</option>
          </select>
        </label>
        <div class="form-row two-col">
          <label class="field"><span>Czas (minuty)</span><input id="woMinutes" type="number" min="5" max="400" value="45" required></label>
          <label class="field"><span>Spalone kcal</span><input id="woKcal" type="number" min="10" max="3000" required></label>
        </div>
        <button class="btn-primary full" type="submit">
          ${FitIcons.svg('flame', 15)} <span>Zapisz trening</span>
        </button>
      </form>
    `);

    const presetSel = document.getElementById('woPreset');
    const minIn = document.getElementById('woMinutes');
    const kcalIn = document.getElementById('woKcal');

    function recalcWoKcal() {
      const opt = presetSel.selectedOptions[0];
      const met = Number(opt?.dataset.met || 6);
      const mins = Math.max(5, Number(minIn.value || 45));
      kcalIn.value = Math.round(met * weight * (mins / 60));
    }

    recalcWoKcal();
    presetSel.addEventListener('change', recalcWoKcal);
    minIn.addEventListener('input', recalcWoKcal);

    document.getElementById('workoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const label = presetSel.selectedOptions[0].textContent;
      const workoutId = presetSel.value;
      const minutes = Number(minIn.value || 45);
      const kcal = Number(kcalIn.value || 0);
      const list = FitStorage.getWorkoutsByDate(state.selectedDate);
      list.push({ id: Date.now(), type: workoutId, name: label, minutes, kcal });
      state.workouts = FitStorage.saveWorkoutsByDate(state.selectedDate, list);
      closeModal();
      renderDiary();
      showToast(`Dodano trening: -${kcal} kcal`);
    });
  }

  function openManageSupplementsModal() {
    openModal(`
      <h2>${FitIcons.svg('pill', 18, 'accent-brand')} <span>Własne suplementy</span></h2>
      <p class="muted-small">Dodaj lub usuń suplementy wyświetlane na liście codziennej.</p>
      <form id="addSuppForm" class="inline-form">
        <input id="newSuppName" placeholder="Np. Białko WPC / Cytrulina / Ashwagandha" required>
        <button class="btn-primary" type="submit">${FitIcons.svg('plus', 16)}</button>
      </form>
      <div id="suppCatalogList" class="recipe-steps" style="margin-top:12px;"></div>
    `);

    function renderCat() {
      const list = FitStorage.getSupplementCatalog();
      document.getElementById('suppCatalogList').innerHTML = list.map((s, idx) => `
        <div class="meal-split-row">
          <span>${escapeHtml(s.name)}</span>
          <button type="button" class="icon-mini-btn" data-del-supp="${idx}">${FitIcons.svg('close', 13)}</button>
        </div>
      `).join('');

      document.querySelectorAll('[data-del-supp]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = FitStorage.getSupplementCatalog();
          next.splice(Number(b.dataset.delSupp), 1);
          FitStorage.saveSupplementCatalog(next);
          renderCat();
          renderDiary();
        });
      });
    }

    renderCat();
    document.getElementById('addSuppForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newSuppName').value.trim();
      if (!name) return;
      const next = FitStorage.getSupplementCatalog();
      next.push({ id: 'supp-' + Date.now(), name });
      FitStorage.saveSupplementCatalog(next);
      document.getElementById('newSuppName').value = '';
      renderCat();
      renderDiary();
    });
  }

  function openAutoPlanModal() {
    const targetKcal = Number(state.profile.target_kcal || 2200);
    const all = getAllMeals();

    function pickRandom(catList) {
      const pool = all.filter((m) => catList.includes(m.category));
      return pool[Math.floor(Math.random() * pool.length)] || all[0];
    }

    function generatePlan() {
      let bestPlan = null;
      let bestDiff = Infinity;

      for (let i = 0; i < 45; i++) {
        const b = pickRandom(['breakfast']);
        const l = pickRandom(['lunch']);
        const d = pickRandom(['dinner']);
        const s = pickRandom(['snack', 'shake']);
        const sumKcal = b.kcal + l.kcal + d.kcal + s.kcal;
        const diff = Math.abs(sumKcal - targetKcal);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestPlan = [
            { slot: 'breakfast', meal: b },
            { slot: 'lunch', meal: l },
            { slot: 'dinner', meal: d },
            { slot: 'snack', meal: s }
          ];
        }
      }
      return bestPlan;
    }

    let plan = generatePlan();

    function renderPlan() {
      const totals = plan.reduce(
        (acc, x) => {
          acc.kcal += x.meal.kcal;
          acc.p += x.meal.protein;
          acc.c += x.meal.carbs;
          acc.f += x.meal.fat;
          return acc;
        },
        { kcal: 0, p: 0, c: 0, f: 0 }
      );

      openModal(`
        <h2>${FitIcons.svg('target', 18, 'accent-brand')} <span>Auto-Jadłospis na dziś</span></h2>
        <p class="muted-small">Dobrano 4 gotowe posiłki najbliżej Twojego celu <strong>${targetKcal} kcal</strong>.</p>

        <div class="calc-preview" style="margin-top:10px;">
          <div class="stat-row"><span>Suma zestawu:</span><strong class="accent-brand">${Math.round(totals.kcal)} kcal</strong></div>
          <div class="calc-preview-grid">
            <div class="calc-kpi"><strong>${Math.round(totals.p)} g</strong><span>Białko</span></div>
            <div class="calc-kpi"><strong>${Math.round(totals.c)} g</strong><span>Węgle</span></div>
            <div class="calc-kpi"><strong>${Math.round(totals.f)} g</strong><span>Tłuszcz</span></div>
          </div>
        </div>

        <div class="recipe-steps" style="margin-top:12px;">
          ${plan.map((item) => {
            const slotLabel = SLOTS.find((s) => s.key === item.slot)?.label || item.slot;
            return `
              <div class="meal-card" style="padding:10px 12px;">
                <div class="meal-card-top">
                  <div class="meal-card-left">
                    <span class="dish-badge" style="width:36px; height:36px;">${FitIcons.dishSvg(FitIcons.mealDishIcon(item.meal), 18)}</span>
                    <div>
                      <div class="muted-small">${slotLabel}</div>
                      <div style="font-weight:700;">${escapeHtml(item.meal.title)}</div>
                      <div class="muted-small">B ${item.meal.protein}g · W ${item.meal.carbs}g · T ${item.meal.fat}g</div>
                    </div>
                  </div>
                  <span class="badge kcal">${Math.round(item.meal.kcal)} kcal</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="form-row two-col" style="margin-top:14px;">
          <button id="rerollPlanBtn" class="btn-secondary" type="button">
            ${FitIcons.svg('shuffle', 15)} <span>Losuj inny</span>
          </button>
          <button id="shopPlanBtn" class="btn-secondary" type="button">
            ${FitIcons.svg('cart', 15)} <span>Do zakupów</span>
          </button>
        </div>
        <button id="applyPlanBtn" class="btn-primary full" style="margin-top:10px;" type="button">
          ${FitIcons.svg('bolt', 15)} <span>Wstaw cały dzień do dziennika</span>
        </button>
      `);

      document.getElementById('rerollPlanBtn').addEventListener('click', () => {
        plan = generatePlan();
        renderPlan();
      });

      document.getElementById('shopPlanBtn').addEventListener('click', () => {
        const allIngs = plan.flatMap((x) => x.meal.ingredients || []);
        FitStorage.addShoppingItems(allIngs);
        updateShoppingBadge();
        showToast('Dodano składniki 4 posiłków do listy zakupów!');
      });

      document.getElementById('applyPlanBtn').addEventListener('click', async () => {
        for (const item of plan) {
          const totalGrams = Math.round((item.meal.ingredients || []).reduce((s, x) => s + Number(x.grams || 0), 0)) || 300;
          await FitAPI.addDiaryEntry({
            entry_date: state.selectedDate,
            meal_slot: item.slot,
            name: item.meal.title,
            brand: 'Auto-Jadłospis FitBestia',
            grams: totalGrams,
            kcal: item.meal.kcal,
            protein_g: item.meal.protein,
            carbs_g: item.meal.carbs,
            sugar_g: 0,
            fat_g: item.meal.fat,
            fiber_g: item.meal.fiber || 0,
            salt_g: 0
          });
        }
        closeModal();
        await loadDiary();
        switchTab('diary');
        showToast('Dodano cały jadłospis do dziennika!');
      });
    }

    renderPlan();
  }

  async function loadDiary() {
    document.getElementById('diaryDateInput').value = state.selectedDate;
    document.getElementById('diaryDateLabel').textContent = formatDateLabel(state.selectedDate);
    const data = await FitAPI.getDiary(state.selectedDate);
    state.entries = data.entries || [];
    state.waterMl = Number(data.water_ml || 0);
    state.workouts = FitStorage.getWorkoutsByDate(state.selectedDate);
    state.steps = FitStorage.getStepsByDate(state.selectedDate);
    state.checkedSupps = FitStorage.getSupplementsByDate(state.selectedDate);
    renderDiary();
  }

  function renderDiary() {
    const p = state.profile;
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

    const burnedKcal = state.workouts.reduce((s, w) => s + Number(w.kcal || 0), 0);
    const eaten = Math.round(totals.kcal);
    const baseTarget = Math.max(1, Math.round(p.target_kcal));
    const effectiveBudget = p.eat_back_workouts ? baseTarget + burnedKcal : baseTarget;
    const diff = effectiveBudget - eaten;

    const dayScore = FitPlanner.calculateDayScore({
      eatenKcal: eaten,
      targetKcal: effectiveBudget,
      proteinG: totals.protein,
      targetProteinG: p.target_protein_g,
      fiberG: totals.fiber,
      targetFiberG: p.target_fiber_g,
      waterMl: state.waterMl,
      targetWaterMl: p.target_water_ml,
      workoutsCount: state.workouts.length,
      steps: state.steps
    });
    const streak = FitPlanner.calculateStreak(FitStorage.getAllDiary());

    const scoreValEl = document.getElementById('dayScoreValue');
    scoreValEl.textContent = `${dayScore.score}`;
    scoreValEl.style.color = dayScore.color;
    document.getElementById('dayScoreLabel').textContent = dayScore.label;
    document.getElementById('streakValue').textContent = `${streak} ${streak === 1 ? 'dzień' : 'dni'}`;

    const ring = document.getElementById('kcalRingProgress');
    const circumference = 2 * Math.PI * 40;
    const pct = Math.min(1, Math.max(0, eaten / effectiveBudget));
    ring.style.strokeDasharray = circumference.toFixed(2);
    ring.style.strokeDashoffset = (circumference * (1 - pct)).toFixed(2);
    ring.style.opacity = pct > 0 ? '1' : '0';
    ring.classList.toggle('over', eaten > effectiveBudget);
    const ringPctEl = document.getElementById('kcalRingPct');
    if (ringPctEl) ringPctEl.textContent = `${Math.round((eaten / effectiveBudget) * 100)}%`;

    animateNumber(document.getElementById('kcalRemaining'), Math.abs(diff));
    document.getElementById('kcalRemainingLabel').textContent = diff >= 0 ? 'kcal zostało' : 'kcal ponad cel';
    document.getElementById('kcalTargetDisplay').textContent = effectiveBudget;
    document.getElementById('kcalEatenDisplay').textContent = eaten;
    document.getElementById('kcalBurnedDisplay').textContent = burnedKcal;

    const macroKcal = totals.protein * 4 + totals.carbs * 4 + totals.fat * 9;
    const rP = document.getElementById('ribbonP');
    const rC = document.getElementById('ribbonC');
    const rF = document.getElementById('ribbonF');
    if (macroKcal > 0) {
      const pPct = Math.round(((totals.protein * 4) / macroKcal) * 100);
      const cPct = Math.round(((totals.carbs * 4) / macroKcal) * 100);
      const fPct = Math.max(0, 100 - pPct - cPct);
      document.getElementById('macroRatioDisplay').textContent = `B ${pPct}% · W ${cPct}% · T ${fPct}%`;
      if (rP && rC && rF) {
        rP.style.width = pPct + '%';
        rC.style.width = cPct + '%';
        rF.style.width = fPct + '%';
      }
    } else {
      document.getElementById('macroRatioDisplay').textContent = 'B 0% · W 0% · T 0%';
      if (rP && rC && rF) {
        rP.style.width = '33%';
        rC.style.width = '34%';
        rF.style.width = '33%';
      }
    }

    setBar('protein', totals.protein, p.target_protein_g);
    setBar('carbs', totals.carbs, p.target_carbs_g);
    setBar('fat', totals.fat, p.target_fat_g);

    document.getElementById('fiberVal').textContent = Math.round(totals.fiber * 10) / 10;
    document.getElementById('fiberTarget').textContent = p.target_fiber_g;
    document.getElementById('sugarVal').textContent = Math.round(totals.sugar * 10) / 10;
    document.getElementById('saltVal').textContent = Math.round(totals.salt * 100) / 100;

    const remP = Math.max(0, Math.round(p.target_protein_g - totals.protein));
    const smartHint = document.getElementById('smartRecommendHint');
    if (smartHint) {
      smartHint.textContent = diff > 80
        ? `Zostało ${diff} kcal i ${remP} g białka — zobacz dopasowane dania`
        : 'Cel kaloryczny osiągnięty — zobacz lekkie przekąski';
    }

    renderWater();

    const stepsTarget = Math.max(1000, Number(p.steps_target || 8000));
    document.getElementById('diaryStepsDisplay').textContent = state.steps;
    document.getElementById('diaryStepsTarget').textContent = stepsTarget;
    const stepsFill = document.getElementById('diaryStepsFill');
    if (stepsFill) stepsFill.style.height = `${Math.min(100, (state.steps / stepsTarget) * 100)}%`;
    const woListEl = document.getElementById('diaryWorkoutsList');
    if (state.workouts.length === 0) {
      woListEl.innerHTML = '';
    } else {
      woListEl.innerHTML = state.workouts.map((w) => `
        <div class="meal-split-row">
          <span class="ico-inline">${FitIcons.svg(FitIcons.workoutIcon(w.type), 14, 'accent-brand')} <span>${escapeHtml(w.name)} (${w.minutes} min)</span></span>
          <div class="chips-row" style="align-items:center;">
            <strong style="color:#4ade80;">-${w.kcal} kcal</strong>
            <button type="button" class="icon-mini-btn" data-del-wo="${w.id}">${FitIcons.svg('close', 13)}</button>
          </div>
        </div>
      `).join('');
      woListEl.querySelectorAll('[data-del-wo]').forEach((b) => {
        b.addEventListener('click', () => {
          const next = state.workouts.filter((x) => String(x.id) !== String(b.dataset.delWo));
          state.workouts = FitStorage.saveWorkoutsByDate(state.selectedDate, next);
          renderDiary();
        });
      });
    }

    const suppStrip = document.getElementById('supplementsStrip');
    const catalog = FitStorage.getSupplementCatalog();
    suppStrip.innerHTML = catalog.map((s) => {
      const done = state.checkedSupps.includes(s.id);
      return `<button type="button" class="supp-pill ${done ? 'active' : ''}" data-supp-id="${escapeHtml(s.id)}">${done ? FitIcons.svg('check', 13) : ''}<span>${escapeHtml(s.name)}</span></button>`;
    }).join('');
    suppStrip.querySelectorAll('[data-supp-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.checkedSupps = FitStorage.toggleSupplementForDate(state.selectedDate, btn.dataset.suppId);
        renderDiary();
      });
    });

    const container = document.getElementById('mealSlotsContainer');
    container.innerHTML = SLOTS.map((slot) => {
      const items = state.entries.filter((e) => e.meal_slot === slot.key);
      const slotKcal = Math.round(items.reduce((s, i) => s + Number(i.kcal || 0), 0));
      return `
        <div class="slot-card ${items.length > 0 ? 'has-items' : ''}">
          <div class="slot-header">
            <div class="slot-title-wrap">
              <span class="slot-ico">${FitIcons.svg(slot.icon, 16)}</span>
              <h3>${slot.label}</h3>
            </div>
            <div class="slot-right-wrap">
              <span class="slot-kcal ${slotKcal > 0 ? 'has-kcal' : ''}">${slotKcal} kcal</span>
              <button class="slot-add-btn" type="button" aria-label="Dodaj do ${slot.label}" data-add-slot="${slot.key}">
                ${FitIcons.svg('plus', 14)}
              </button>
            </div>
          </div>
          <div class="slot-entries">${items.map((item) => `
                  <div class="entry-row">
                    <div class="entry-info">
                      <div class="entry-name">${escapeHtml(item.name)}</div>
                      <div class="entry-meta">
                        ${item.grams} g · B: ${Math.round(item.protein_g)}g · W: ${Math.round(item.carbs_g)}g · T: ${Math.round(item.fat_g)}g
                      </div>
                    </div>
                    <div class="entry-actions">
                      <span class="entry-kcal-badge">${Math.round(item.kcal)} kcal</span>
                      <button class="icon-mini-btn" type="button" title="Zmień gramaturę" data-edit-entry="${item.id}">${FitIcons.svg('edit', 13)}</button>
                      <button class="icon-mini-btn" type="button" title="Usuń" data-del-entry="${item.id}">${FitIcons.svg('trash', 13)}</button>
                    </div>
                  </div>
                `).join('')}</div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-add-slot]').forEach((btn) => {
      btn.addEventListener('click', () => openAddFoodModal(btn.dataset.addSlot));
    });
    container.querySelectorAll('[data-edit-entry]').forEach((btn) => {
      btn.addEventListener('click', () => openEditEntryModal(btn.dataset.editEntry));
    });
    container.querySelectorAll('[data-del-entry]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await FitAPI.deleteDiaryEntry(state.selectedDate, btn.dataset.delEntry);
        await loadDiary();
        showToast('Usunięto wpis');
      });
    });
  }

  function setBar(name, val, target) {
    const safeTarget = Math.max(1, Number(target || 1));
    const rounded = Math.round(val * 10) / 10;
    document.getElementById(name + 'Val').innerHTML = `${rounded} <span class="macro-cap">/ ${safeTarget} g</span>`;
    document.getElementById(name + 'Bar').style.width = `${Math.min(100, (val / safeTarget) * 100)}%`;
  }

  function renderWater() {
    const target = Math.max(500, Number(state.profile.target_water_ml || 2500));
    document.getElementById('diaryWaterCurrent').textContent = state.waterMl;
    document.getElementById('diaryWaterTarget').textContent = target;
    document.getElementById('progressWaterCurrent').textContent = state.waterMl + ' ml';
    document.getElementById('progressWaterTarget').textContent = target;
    const pct = Math.min(100, (state.waterMl / target) * 100);
    document.getElementById('waterMeterFill').style.width = pct + '%';
    const tileFill = document.getElementById('diaryWaterFill');
    if (tileFill) tileFill.style.height = pct + '%';
  }

  function openSmartRecommendModal() {
    const eaten = state.entries.reduce((s, e) => s + Number(e.kcal || 0), 0);
    const eatenP = state.entries.reduce((s, e) => s + Number(e.protein_g || 0), 0);
    const burned = state.workouts.reduce((s, w) => s + Number(w.kcal || 0), 0);
    const budget = (state.profile.target_kcal || 2200) + (state.profile.eat_back_workouts ? burned : 0);
    const remKcal = Math.max(180, Math.round(budget - eaten));
    const remProt = Math.max(0, Math.round((state.profile.target_protein_g || 150) - eatenP));
    let mode = 'all';

    function renderRecs() {
      let pool = getAllMeals();
      if (mode === 'protein') pool = pool.filter((m) => m.protein >= 30);
      else if (mode === 'light') pool = pool.filter((m) => m.kcal <= 340);
      else if (mode === 'shake') pool = pool.filter((m) => m.category === 'shake' || m.category === 'snack');

      const recs = FitPlanner.recommendForRemaining({
        remainingKcal: remKcal,
        remainingProtein: remProt,
        allMeals: pool.length ? pool : getAllMeals()
      });

      openModal(`
        <h2>${FitIcons.svg('sparkles', 18, 'accent-brand')} <span>Co zjeść teraz?</span></h2>
        <p class="muted-small">Dobrano pod pozostałe <strong>${remKcal} kcal</strong> i <strong>${remProt} g białka</strong>.</p>
        <div class="pills-scroll" style="margin:10px 0;">
          <button class="pill ${mode === 'all' ? 'active' : ''}" data-rec-mode="all" type="button">Najlepsze</button>
          <button class="pill ${mode === 'protein' ? 'active' : ''}" data-rec-mode="protein" type="button">Białko 30g+</button>
          <button class="pill ${mode === 'light' ? 'active' : ''}" data-rec-mode="light" type="button">Lekkie (&le;340)</button>
          <button class="pill ${mode === 'shake' ? 'active' : ''}" data-rec-mode="shake" type="button">Szejki / Przekąski</button>
        </div>
        <div class="recipe-steps">
          ${recs.map((m) => `
            <article class="meal-card cat-${escapeHtml(m.category)}" data-rec-slug="${escapeHtml(m.slug)}" style="padding:11px 12px;">
              <div class="meal-card-top">
                <div class="meal-card-left">
                  <span class="dish-badge">${FitIcons.dishSvg(FitIcons.mealDishIcon(m), 20)}</span>
                  <div>
                    <div class="meal-title">${escapeHtml(m.title)}</div>
                    <div class="muted-small">B ${m.protein}g · W ${m.carbs}g · T ${m.fat}g · ${m.prepMinutes} min</div>
                  </div>
                </div>
                <span class="badge kcal">${Math.round(m.kcal)} kcal</span>
              </div>
            </article>
          `).join('')}
        </div>
      `);

      document.querySelectorAll('[data-rec-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.recMode;
          renderRecs();
        });
      });

      document.querySelectorAll('[data-rec-slug]').forEach((card) => {
        card.addEventListener('click', () => {
          const meal = getAllMeals().find((x) => x.slug === card.dataset.recSlug);
          if (meal) openMealDetailModal(meal);
        });
      });
    }

    renderRecs();
  }

  function openCombosModal() {
    function renderCombos() {
      const combos = FitStorage.getCombos();
      const hasEntriesToday = state.entries.length > 0;

      openModal(`
        <h2>${FitIcons.svg('layers', 18, 'accent-brand')} <span>Zestawy / Szybkie Combo</span></h2>
        <p class="muted-small">Zapisz powtarzalny posiłek z dzisiaj jako zestaw, by dodawać go w 1 kliknięcie.</p>

        ${hasEntriesToday ? `
          <form id="saveSlotComboForm" class="stack-form" style="margin-bottom:14px;">
            <div class="form-row two-col">
              <label class="field"><span>Zapisz porę z dzisiaj</span>
                <select id="comboSlotSelect">
                  ${SLOTS.map((s) => `<option value="${s.key}">${s.label}</option>`).join('')}
                </select>
              </label>
              <label class="field"><span>Nazwa zestawu</span>
                <input id="comboNameInput" placeholder="Np. Moje śniadanie stałe" required>
              </label>
            </div>
            <button class="btn-secondary full" type="submit">${FitIcons.svg('plus', 14)} <span>Zapisz jako zestaw</span></button>
          </form>
        ` : ''}

        <div class="recipe-steps">
          ${combos.length === 0
            ? '<p class="muted-small">Brak zapisanych zestawów. Dodaj najpierw pozycje w Dzienniku i zapisz całą porę jako Combo.</p>'
            : combos.map((c) => `
                <div class="meal-card" style="padding:11px 12px;">
                  <div class="meal-card-top">
                    <div>
                      <div class="meal-title">${escapeHtml(c.name)}</div>
                      <div class="muted-small">${c.items.length} poz. · ${Math.round(c.kcal)} kcal · B ${Math.round(c.protein)}g · W ${Math.round(c.carbs)}g · T ${Math.round(c.fat)}g</div>
                    </div>
                    <div class="chips-row">
                      <button type="button" class="mini-btn primary" data-apply-combo="${escapeHtml(c.id)}">Dodaj</button>
                      <button type="button" class="icon-mini-btn" data-del-combo="${escapeHtml(c.id)}">${FitIcons.svg('trash', 13)}</button>
                    </div>
                  </div>
                </div>
              `).join('')}
        </div>
      `);

      document.getElementById('saveSlotComboForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const slotKey = document.getElementById('comboSlotSelect').value;
        const name = document.getElementById('comboNameInput').value.trim();
        const items = state.entries.filter((x) => x.meal_slot === slotKey);
        if (!items.length) {
          showToast('Wybrany posiłek dzisiaj jest pusty');
          return;
        }
        FitStorage.saveCombo({
          name,
          slot: slotKey,
          kcal: items.reduce((s, x) => s + Number(x.kcal || 0), 0),
          protein: items.reduce((s, x) => s + Number(x.protein_g || 0), 0),
          carbs: items.reduce((s, x) => s + Number(x.carbs_g || 0), 0),
          fat: items.reduce((s, x) => s + Number(x.fat_g || 0), 0),
          items
        });
        renderCombos();
        showToast('Zapisano zestaw Combo!');
      });

      document.querySelectorAll('[data-apply-combo]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const combo = FitStorage.getCombos().find((x) => x.id === btn.dataset.applyCombo);
          if (!combo) return;
          for (const item of combo.items) {
            await FitAPI.addDiaryEntry({
              ...item,
              entry_date: state.selectedDate
            });
          }
          closeModal();
          await loadDiary();
          showToast(`Dodano zestaw: ${combo.name}`);
        });
      });

      document.querySelectorAll('[data-del-combo]').forEach((btn) => {
        btn.addEventListener('click', () => {
          FitStorage.deleteCombo(btn.dataset.delCombo);
          renderCombos();
        });
      });
    }

    renderCombos();
  }

  function openEditEntryModal(entryId) {
    const item = state.entries.find((e) => String(e.id) === String(entryId));
    if (!item) return;

    openModal(`
      <h2>Edytuj porcję</h2>
      <p class="muted-small">${escapeHtml(item.name)}</p>
      <form id="editGramsForm" class="stack-form">
        <label class="field">
          <span>Nowa gramatura (g / ml)</span>
          <input id="editGramsInput" type="number" min="1" max="5000" step="1" value="${item.grams}" required>
        </label>
        <button class="btn-primary full" type="submit">Zaktualizuj porcję</button>
      </form>
    `);

    document.getElementById('editGramsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const newG = Math.max(1, Number(document.getElementById('editGramsInput').value || item.grams));
      await FitAPI.updateDiaryEntryGrams(state.selectedDate, item.id, newG);
      closeModal();
      await loadDiary();
      showToast('Zaktualizowano gramaturę');
    });
  }

  function openAddFoodModal(defaultSlot = 'lunch') {
    const recentFoods = FitStorage.getRecentFoods();
    const allFoods = [...FitStorage.getCustomFoods(), ...(FitMealsData.BUILTIN_FOODS || [])];

    openModal(`
      <h2>Dodaj do dziennika</h2>
      <div class="pills-scroll" style="margin:10px 0;">
        <button id="foodTabSearch" class="pill active" type="button">Baza produktów</button>
        <button id="foodTabRecent" class="pill" type="button">Ostatnie (${recentFoods.length})</button>
        <button id="foodTabManual" class="pill" type="button">Wpisz makro</button>
        <button id="foodTabScan" class="pill" type="button">${FitIcons.svg('scan', 13)} <span>Skaner</span></button>
      </div>

      <div id="foodSearchPane">
        <input id="foodModalSearch" type="search" placeholder="Szukaj np. kurczak, skyr, ryż, jajko, indyk…">
        <div id="foodModalList" class="recipe-steps" style="margin-top:10px;"></div>
      </div>

      <div id="foodRecentPane" class="hidden">
        <div id="foodRecentList" class="recipe-steps"></div>
      </div>

      <form id="foodManualForm" class="stack-form hidden">
        <label class="field"><span>Nazwa produktu / posiłku</span><input id="fmName" required placeholder="Np. Kotlet schabowy domowy"></label>
        <div class="form-row two-col">
          <label class="field"><span>Posiłek</span>
            <select id="fmSlot">
              ${SLOTS.map((s) => `<option value="${s.key}" ${s.key === defaultSlot ? 'selected' : ''}>${s.label}</option>`).join('')}
            </select>
          </label>
          <label class="field"><span>Porcja (g / ml)</span><input id="fmGrams" type="number" min="1" value="100" required></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Kalorie (kcal dla porcji)</span><input id="fmKcal" type="number" step="0.1" required placeholder="250"></label>
          <label class="field"><span>Białko (g)</span><input id="fmProtein" type="number" step="0.1" value="0" required></label>
        </div>
        <div class="form-row three-col">
          <label class="field"><span>Węgle (g)</span><input id="fmCarbs" type="number" step="0.1" value="0" required></label>
          <label class="field"><span>Tłuszcze (g)</span><input id="fmFat" type="number" step="0.1" value="0" required></label>
          <label class="field"><span>Błonnik (g)</span><input id="fmFiber" type="number" step="0.1" value="0"></label>
        </div>
        <button class="btn-primary full" type="submit">Dodaj do dziennika</button>
      </form>
    `);

    const searchPane = document.getElementById('foodSearchPane');
    const recentPane = document.getElementById('foodRecentPane');
    const manualForm = document.getElementById('foodManualForm');
    const listEl = document.getElementById('foodModalList');

    function renderListInto(targetEl, items) {
      targetEl.innerHTML = items.slice(0, 25).map((f, idx) => `
        <div class="meal-card" data-pick-idx="${idx}" style="padding:10px 12px;">
          <div class="meal-card-top">
            <div>
              <div style="font-weight:700; font-size:13.5px;">${escapeHtml(f.name)}</div>
              <div class="muted-small">100 g: ${Math.round(f.kcal_100g)} kcal · B ${f.protein_100g}g · W ${f.carbs_100g}g · T ${f.fat_100g}g</div>
            </div>
            <span class="badge kcal">${FitIcons.svg('plus', 11)} Wybierz</span>
          </div>
        </div>
      `).join('') || '<p class="muted-small">Brak pozycji — sprawdź wyszukiwarkę lub skaner.</p>';

      targetEl.querySelectorAll('[data-pick-idx]').forEach((el) => {
        el.addEventListener('click', () => {
          openPortionPickerForFood(items[Number(el.dataset.pickIdx)], defaultSlot);
        });
      });
    }

    function renderFoodItems(query = '') {
      const q = query.trim().toLowerCase();
      const filtered = allFoods.filter((f) =>
        !q || f.name.toLowerCase().includes(q) || (f.brand || '').toLowerCase().includes(q)
      );
      renderListInto(listEl, filtered);
    }

    renderFoodItems();
    renderListInto(document.getElementById('foodRecentList'), recentFoods);

    document.getElementById('foodModalSearch').addEventListener('input', (e) => renderFoodItems(e.target.value));

    function setActiveModalTab(activeId) {
      ['foodTabSearch', 'foodTabRecent', 'foodTabManual'].forEach((id) => {
        document.getElementById(id).classList.toggle('active', id === activeId);
      });
      searchPane.classList.toggle('hidden', activeId !== 'foodTabSearch');
      recentPane.classList.toggle('hidden', activeId !== 'foodTabRecent');
      manualForm.classList.toggle('hidden', activeId !== 'foodTabManual');
    }

    document.getElementById('foodTabSearch').addEventListener('click', () => setActiveModalTab('foodTabSearch'));
    document.getElementById('foodTabRecent').addEventListener('click', () => setActiveModalTab('foodTabRecent'));
    document.getElementById('foodTabManual').addEventListener('click', () => setActiveModalTab('foodTabManual'));
    document.getElementById('foodTabScan').addEventListener('click', () => {
      closeModal();
      switchTab('scanner');
    });

    manualForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await FitAPI.addDiaryEntry({
        entry_date: state.selectedDate,
        meal_slot: document.getElementById('fmSlot').value,
        name: document.getElementById('fmName').value.trim(),
        brand: 'Własny wpis',
        grams: Number(document.getElementById('fmGrams').value || 100),
        kcal: Number(document.getElementById('fmKcal').value || 0),
        protein_g: Number(document.getElementById('fmProtein').value || 0),
        carbs_g: Number(document.getElementById('fmCarbs').value || 0),
        sugar_g: 0,
        fat_g: Number(document.getElementById('fmFat').value || 0),
        fiber_g: Number(document.getElementById('fmFiber').value || 0),
        salt_g: 0
      });
      closeModal();
      await loadDiary();
      showToast('Dodano do dziennika!');
    });
  }

  function openPortionPickerForFood(food, defaultSlot) {
    const defG = Number(food.serving_g || 100);
    openModal(`
      <h2>${escapeHtml(food.name)}</h2>
      <p class="muted-small">${escapeHtml(food.brand || '')} · Na 100g: ${food.kcal_100g} kcal</p>
      <form id="portionPickForm" class="stack-form">
        <div class="form-row two-col">
          <label class="field">
            <span>Ilość (g / ml)</span>
            <input id="ppGrams" type="number" min="1" max="3000" value="${defG}" required>
          </label>
          <label class="field">
            <span>Posiłek</span>
            <select id="ppSlot">
              ${SLOTS.map((s) => `<option value="${s.key}" ${s.key === defaultSlot ? 'selected' : ''}>${s.label}</option>`).join('')}
            </select>
          </label>
        </div>
        <div id="ppPreview" class="calc-preview"></div>
        <button class="btn-primary full" type="submit">
          ${FitIcons.svg('plus', 15)} <span>Dodaj do dziennika</span>
        </button>
      </form>
    `);

    const gramsIn = document.getElementById('ppGrams');
    const prev = document.getElementById('ppPreview');
    function update() {
      const g = Math.max(1, Number(gramsIn.value || defG));
      const f = g / 100;
      prev.innerHTML = `
        <div class="stat-row"><span>Kalorie (${g} g):</span><strong class="accent-brand">${Math.round(food.kcal_100g * f)} kcal</strong></div>
        <div class="calc-preview-grid">
          <div class="calc-kpi"><strong>${(food.protein_100g * f).toFixed(1)} g</strong><span>Białko</span></div>
          <div class="calc-kpi"><strong>${(food.carbs_100g * f).toFixed(1)} g</strong><span>Węgle</span></div>
          <div class="calc-kpi"><strong>${(food.fat_100g * f).toFixed(1)} g</strong><span>Tłuszcz</span></div>
        </div>
      `;
    }
    update();
    gramsIn.addEventListener('input', update);

    document.getElementById('portionPickForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const g = Math.max(1, Number(gramsIn.value || defG));
      const f = g / 100;
      await FitAPI.addDiaryEntry({
        entry_date: state.selectedDate,
        meal_slot: document.getElementById('ppSlot').value,
        name: food.name,
        brand: food.brand || '',
        barcode: food.barcode || '',
        grams: g,
        kcal: Math.round(food.kcal_100g * f * 10) / 10,
        protein_g: Math.round(food.protein_100g * f * 10) / 10,
        carbs_g: Math.round(food.carbs_100g * f * 10) / 10,
        sugar_g: Math.round((food.sugar_100g || 0) * f * 10) / 10,
        fat_g: Math.round(food.fat_100g * f * 10) / 10,
        fiber_g: Math.round((food.fiber_100g || 0) * f * 10) / 10,
        salt_g: Math.round((food.salt_100g || 0) * f * 100) / 100
      });
      closeModal();
      await loadDiary();
      showToast('Dodano produkt!');
    });
  }

  function getAllMeals() {
    return [...state.customMeals, ...(FitMealsData.READY_MEALS || [])];
  }

  function openMealsSubTab(mode) {
    FitStorage.saveUiState({ mealsSubTab: mode });
    const isRecipes = mode === 'recipes';
    document.getElementById('mealsSubTabRecipes').classList.toggle('active', isRecipes);
    document.getElementById('mealsSubTabWeekPlan').classList.toggle('active', !isRecipes);
    document.getElementById('mealsRecipesPane').classList.toggle('hidden', !isRecipes);
    document.getElementById('mealsWeekPlanPane').classList.toggle('hidden', isRecipes);
    if (!isRecipes) renderWeekPlan();
  }

  function renderWeekPlan() {
    const target = Math.round(state.profile.target_kcal || 2228);
    document.getElementById('weekPlanTargetKcal').textContent = target;

    if (!state.weeklyPlan || Math.abs((state.weeklyPlan.targetKcal || 0) - target) > 250) {
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals());
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
    }

    const listEl = document.getElementById('weekPlanDaysList');
    const tplGrid = document.getElementById('planTemplatesGrid');
    if (tplGrid) {
      const templates = FitMealsData.PLAN_TEMPLATES || [];
      tplGrid.innerHTML = templates.map((t) => `
        <button type="button" class="template-card" data-tpl-id="${escapeHtml(t.id)}">
          <span class="badge kcal" style="align-self:flex-start;">${escapeHtml(t.badge)} · ${t.targetKcal} kcal</span>
          <strong>${escapeHtml(t.title)}</strong>
          <span class="muted-small">${escapeHtml(t.subtitle)}</span>
        </button>
      `).join('');
      tplGrid.querySelectorAll('[data-tpl-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tpl = templates.find((x) => x.id === btn.dataset.tplId);
          if (!tpl) return;
          state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals(), {
            targetKcal: tpl.targetKcal,
            maxPrep: tpl.maxPrep || null,
            templateTitle: tpl.title
          });
          FitStorage.saveWeeklyPlan(state.weeklyPlan);
          renderWeekPlan();
          showToast(`Załadowano szablon: ${tpl.title}`);
        });
      });
    }
    if (!listEl) return;

    listEl.innerHTML = state.weeklyPlan.days.map((day) => `
      <div class="slot-card">
        <div class="slot-header">
          <div class="slot-title-wrap">
            <h3>${day.dayName}</h3>
            <span class="slot-kcal">${day.totals.kcal} kcal</span>
          </div>
          <button class="mini-btn primary" type="button" data-apply-weekday="${day.dayIndex}">
            ${FitIcons.svg('bolt', 13)} <span>Wrzuć do dziś</span>
          </button>
        </div>
        <div class="slot-entries">
          ${day.items.map((item) => `
            <div class="entry-row" data-open-plan-meal="${escapeHtml(item.slug)}" style="cursor:pointer;">
              <div class="entry-info ico-inline">
                <span class="dish-badge" style="width:36px; height:36px;">${FitIcons.dishSvg(FitIcons.mealDishIcon(item), 18)}</span>
                <div style="min-width:0;">
                  <div class="entry-name">${escapeHtml(item.title)} ${item.scale !== 1 ? `(${item.scale}x)` : ''}</div>
                  <div class="entry-meta">${item.slotLabel} · B ${item.protein}g · W ${item.carbs}g · T ${item.fat}g</div>
                </div>
              </div>
              <span class="entry-kcal-badge">${item.kcal} kcal</span>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-open-plan-meal]').forEach((row) => {
      row.addEventListener('click', () => {
        const meal = getAllMeals().find((m) => m.slug === row.dataset.openPlanMeal);
        if (meal) openMealDetailModal(meal);
      });
    });

    listEl.querySelectorAll('[data-apply-weekday]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const day = state.weeklyPlan.days[Number(btn.dataset.applyWeekday)];
        if (!day) return;
        for (const item of day.items) {
          const totalG = Math.round((item.ingredients || []).reduce((s, x) => s + Number(x.grams || 0), 0)) || 300;
          await FitAPI.addDiaryEntry({
            entry_date: state.selectedDate,
            meal_slot: item.slot,
            name: item.title + (item.scale !== 1 ? ` (${item.scale}x)` : ''),
            brand: 'Plan 7-dniowy FitBestia',
            grams: totalG,
            kcal: item.kcal,
            protein_g: item.protein,
            carbs_g: item.carbs,
            sugar_g: 0,
            fat_g: item.fat,
            fiber_g: item.fiber || 0,
            salt_g: 0
          });
        }
        await loadDiary();
        switchTab('diary');
        showToast(`Dodano jadłospis (${day.dayName}) do dziennika!`);
      });
    });
  }

  function renderMeals() {
    const q = state.mealSearch.trim().toLowerCase();
    const meals = getAllMeals().filter((m) => {
      if (state.mealFilter === 'custom' && !m.isCustom) return false;
      if (state.mealFilter === 'fav' && !state.favorites.includes(m.slug)) return false;
      if (!['all', 'custom', 'fav'].includes(state.mealFilter) && m.category !== state.mealFilter) return false;

      if (state.mealTag === 'quick' && Number(m.prepMinutes || 15) > 10) return false;
      if (state.mealTag === 'highp' && Number(m.protein || 0) < 40) return false;
      if (state.mealTag === 'cut' && Number(m.kcal || 0) > 460) return false;
      if (state.mealTag === 'bulk' && Number(m.kcal || 0) < 580) return false;
      if (state.mealTag === 'prep' && !(m.tags || []).some((t) => t.toLowerCase().includes('prep'))) return false;

      if (!q) return true;
      const inTitle = m.title.toLowerCase().includes(q);
      const inTags = (m.tags || []).some((t) => t.toLowerCase().includes(q));
      const inIng = (m.ingredients || []).some((i) => i.name.toLowerCase().includes(q));
      return inTitle || inTags || inIng;
    });

    const grid = document.getElementById('mealsGrid');
    if (meals.length === 0) {
      grid.innerHTML = '<div class="card"><p class="muted-small">Brak posiłków pasujących do filtra.</p></div>';
      return;
    }

    grid.innerHTML = meals.map((m) => {
      const isFav = state.favorites.includes(m.slug);
      const macroSum = Math.max(1, m.protein * 4 + m.carbs * 4 + m.fat * 9);
      const pPct = Math.round(((m.protein * 4) / macroSum) * 100);
      const cPct = Math.round(((m.carbs * 4) / macroSum) * 100);
      const fPct = Math.max(0, 100 - pPct - cPct);

      return `
        <article class="meal-card cat-${escapeHtml(m.category)}" data-meal-slug="${escapeHtml(m.slug)}">
          <div class="meal-card-top">
            <div class="meal-card-left">
              <span class="dish-badge">${FitIcons.dishSvg(FitIcons.mealDishIcon(m), 22)}</span>
              <div>
                <div class="meal-title">${escapeHtml(m.title)}</div>
                <div class="muted-small ico-inline">${FitIcons.svg('clock', 12)} <span>${m.prepMinutes} min · ${escapeHtml(m.difficulty || 'Łatwy')}</span></div>
              </div>
            </div>
            <div class="meal-card-right">
              <span class="badge kcal">${Math.round(m.kcal)} kcal</span>
              <button class="fav-btn ${isFav ? 'active' : ''}" type="button" data-fav-slug="${escapeHtml(m.slug)}" aria-label="Ulubione">
                ${FitIcons.svg('heart', 14)}
              </button>
            </div>
          </div>

          <div class="meal-macro-bar" aria-hidden="true">
            <div style="width:${pPct}%; background:var(--protein);"></div>
            <div style="width:${cPct}%; background:var(--carbs);"></div>
            <div style="width:${fPct}%; background:var(--fat);"></div>
          </div>

          <div class="meal-macros-line">
            <span>B: <strong>${Math.round(m.protein)}g</strong></span>
            <span>W: <strong>${Math.round(m.carbs)}g</strong></span>
            <span>T: <strong>${Math.round(m.fat)}g</strong></span>
            <span>Błonnik: <strong>${Math.round(m.fiber || 0)}g</strong></span>
          </div>
          <div class="meal-badges">
            ${(m.tags || []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join('')}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-fav-slug]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const added = FitStorage.toggleFavoriteMeal(btn.dataset.favSlug);
        state.favorites = FitStorage.getFavoriteMeals();
        renderMeals();
        showToast(added ? 'Dodano do ulubionych' : 'Usunięto z ulubionych');
      });
    });

    grid.querySelectorAll('[data-meal-slug]').forEach((card) => {
      card.addEventListener('click', () => {
        const meal = getAllMeals().find((x) => x.slug === card.dataset.mealSlug);
        if (meal) openMealDetailModal(meal);
      });
    });
  }

  function openMealDetailModal(meal) {
    let mult = 1;
    state.timerSecondsLeft = (meal.prepMinutes || 5) * 60;
    stopKitchenTimer();

    function formatTimer(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function renderContent() {
      const kcal = Math.round(meal.kcal * mult);
      const p = Math.round(meal.protein * mult * 10) / 10;
      const c = Math.round(meal.carbs * mult * 10) / 10;
      const f = Math.round(meal.fat * mult * 10) / 10;
      const fib = Math.round((meal.fiber || 0) * mult * 10) / 10;

      openModal(`
        <div style="padding-right:34px; display:flex; align-items:flex-start; gap:10px;">
          <span class="dish-badge">${FitIcons.dishSvg(FitIcons.mealDishIcon(meal), 22)}</span>
          <div>
            <h2 style="font-size:18px; text-transform:none; letter-spacing:0;">${escapeHtml(meal.title)}</h2>
            <p class="muted-small ico-inline" style="margin-top:3px;">${FitIcons.svg('clock', 12)} <span>Przygotowanie: ${meal.prepMinutes} min · Poziom: ${escapeHtml(meal.difficulty || 'Łatwy')}</span></p>
          </div>
        </div>

        <div class="pills-scroll" style="margin:12px 0 8px;">
          ${[0.5, 0.75, 1, 1.25, 1.5, 2].map((mVal) => `
            <button class="pill ${mult === mVal ? 'active' : ''}" type="button" data-mult="${mVal}">${mVal}x</button>
          `).join('')}
          <button id="fitToRemainingBtn" class="pill" type="button">
            ${FitIcons.svg('target', 13)} <span>Dopasuj pod moje kcal</span>
          </button>
        </div>

        <div class="calc-preview">
          <div class="stat-row"><span>Wartość energetyczna (${mult}x)</span><strong class="accent-brand">${kcal} kcal</strong></div>
          <div class="calc-preview-grid">
            <div class="calc-kpi"><strong>${p} g</strong><span>Białko</span></div>
            <div class="calc-kpi"><strong>${c} g</strong><span>Węgle</span></div>
            <div class="calc-kpi"><strong>${f} g</strong><span>Tłuszcz</span></div>
          </div>
          <div class="muted-small" style="margin-top:8px; text-align:center;">Błonnik: ${fib} g</div>
        </div>

        <div class="timer-box">
          <div>
            <div class="muted-small ico-inline">${FitIcons.svg('clock', 12)} <span>Timer kuchenny</span></div>
            <div id="timerClockDisplay" class="timer-clock">${formatTimer(state.timerSecondsLeft)}</div>
          </div>
          <div class="chips-row">
            <button id="timerSet4Btn" class="chip-btn" type="button">4m</button>
            <button id="timerSet10Btn" class="chip-btn" type="button">10m</button>
            <button id="timerToggleBtn" class="mini-btn primary" type="button">${state.timerRunning ? 'Pauza' : 'Start'}</button>
          </div>
        </div>

        <div style="margin-top:14px;">
          <div class="section-head">
            <h3>${FitIcons.svg('cart', 15, 'accent-brand')} <span>Składniki</span></h3>
            <button id="addIngsToShopBtn" class="mini-btn" type="button">${FitIcons.svg('plus', 13)} <span>Lista zakupów</span></button>
          </div>
          <div class="recipe-steps">
            ${(meal.ingredients || []).map((ing) => `
              <label class="ingredient-item">
                <input type="checkbox">
                <span><strong>${Math.round(ing.grams * mult * 10) / 10} ${escapeHtml(ing.unit || 'g')}</strong> — ${escapeHtml(ing.name)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <div style="margin-top:14px;">
          <h3>${FitIcons.svg('utensils', 15, 'accent-brand')} <span>Jak przygotować (krok po kroku)</span></h3>
          <div class="recipe-steps">
            ${(meal.steps || []).map((step, i) => `
              <label class="recipe-step">
                <input type="checkbox">
                <span><strong>Krok ${i + 1}:</strong> ${escapeHtml(step)}</span>
              </label>
            `).join('')}
          </div>
        </div>

        ${meal.tips ? `<div class="notice-box" style="margin-top:12px;">${FitIcons.svg('lightbulb', 16)} <div><strong>Wskazówka:</strong> ${escapeHtml(meal.tips)}</div></div>` : ''}

        <div class="form-row two-col" style="margin-top:16px;">
          <select id="mealAddSlot">
            <option value="breakfast" ${meal.category === 'breakfast' ? 'selected' : ''}>Śniadanie</option>
            <option value="lunch" ${meal.category === 'lunch' ? 'selected' : ''}>Obiad</option>
            <option value="dinner" ${meal.category === 'dinner' ? 'selected' : ''}>Kolacja</option>
            <option value="snack" ${['snack', 'shake'].includes(meal.category) ? 'selected' : ''}>Przekąska</option>
          </select>
          <button id="addMealToDiaryBtn" class="btn-primary" type="button">
            ${FitIcons.svg('plus', 15)} <span>Do dziennika</span>
          </button>
        </div>

        <button id="showMealQrBtn" class="btn-secondary full" style="margin-top:10px;" type="button">
          ${FitIcons.svg('qr', 15)} <span>Pokaż kod QR posiłku</span>
        </button>
        <div id="mealQrWrap" class="hidden" style="text-align:center; margin-top:10px;">
          <div id="mealQrCode" class="qr-box"></div>
          <p class="muted-small">Zeskanuj ten kod w zakładce Skaner, aby szybko otworzyć ten posiłek i dodać go do kalorii.</p>
        </div>
      `);

      const modalRoot = document.getElementById('modalContent');
      modalRoot.querySelectorAll('[data-mult]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mult = Number(btn.dataset.mult);
          renderContent();
        });
      });

      document.getElementById('fitToRemainingBtn').addEventListener('click', () => {
        const eaten = state.entries.reduce((s, e) => s + Number(e.kcal || 0), 0);
        const burned = state.workouts.reduce((s, w) => s + Number(w.kcal || 0), 0);
        const budget = (state.profile.target_kcal || 2200) + (state.profile.eat_back_workouts ? burned : 0);
        const rem = Math.max(180, budget - eaten);
        mult = Math.max(0.4, Math.min(2.5, Math.round((rem / Math.max(100, meal.kcal)) * 20) / 20));
        renderContent();
        showToast(`Dopasowano porcję (${mult}x) do pozostałych ${Math.round(rem)} kcal`);
      });

      modalRoot.querySelectorAll('.ingredient-item input, .recipe-step input').forEach((chk) => {
        chk.addEventListener('change', () => {
          chk.parentElement.classList.toggle('done', chk.checked);
        });
      });

      const clockEl = document.getElementById('timerClockDisplay');
      const toggleBtn = document.getElementById('timerToggleBtn');

      document.getElementById('timerSet4Btn').addEventListener('click', () => {
        stopKitchenTimer();
        state.timerSecondsLeft = 240;
        clockEl.textContent = formatTimer(state.timerSecondsLeft);
        toggleBtn.textContent = 'Start';
      });
      document.getElementById('timerSet10Btn').addEventListener('click', () => {
        stopKitchenTimer();
        state.timerSecondsLeft = 600;
        clockEl.textContent = formatTimer(state.timerSecondsLeft);
        toggleBtn.textContent = 'Start';
      });
      toggleBtn.addEventListener('click', () => {
        if (state.timerRunning) {
          stopKitchenTimer();
          toggleBtn.textContent = 'Start';
        } else {
          if (state.timerSecondsLeft <= 0) state.timerSecondsLeft = 300;
          state.timerRunning = true;
          toggleBtn.textContent = 'Pauza';
          state.timerInterval = setInterval(() => {
            state.timerSecondsLeft -= 1;
            clockEl.textContent = formatTimer(Math.max(0, state.timerSecondsLeft));
            if (state.timerSecondsLeft <= 0) {
              stopKitchenTimer();
              toggleBtn.textContent = 'Start';
              playTimerBeep();
              showToast('Czas gotowania minął!');
            }
          }, 1000);
        }
      });

      document.getElementById('addIngsToShopBtn').addEventListener('click', () => {
        const scaled = (meal.ingredients || []).map((ing) => ({
          name: ing.name,
          grams: Math.round(ing.grams * mult * 10) / 10,
          unit: ing.unit || 'g'
        }));
        FitStorage.addShoppingItems(scaled);
        updateShoppingBadge();
        showToast('Dodano składniki do listy zakupów!');
      });

      document.getElementById('addMealToDiaryBtn').addEventListener('click', async () => {
        const slot = document.getElementById('mealAddSlot').value;
        const totalGrams = Math.round((meal.ingredients || []).reduce((s, x) => s + Number(x.grams || 0), 0) * mult) || 300;
        await FitAPI.addDiaryEntry({
          entry_date: state.selectedDate,
          meal_slot: slot,
          name: meal.title + (mult !== 1 ? ` (${mult}x)` : ''),
          brand: 'Gotowy posiłek FitBestia',
          grams: totalGrams,
          kcal,
          protein_g: p,
          carbs_g: c,
          sugar_g: 0,
          fat_g: f,
          fiber_g: fib,
          salt_g: 0
        });
        closeModal();
        await loadDiary();
        switchTab('diary');
        showToast('Dodano posiłek do dziennika!');
      });

      document.getElementById('showMealQrBtn').addEventListener('click', () => {
        const wrap = document.getElementById('mealQrWrap');
        const box = document.getElementById('mealQrCode');
        wrap.classList.remove('hidden');
        box.innerHTML = '';
        const qrPayload = meal.isCustom
          ? JSON.stringify({
              type: 'meal',
              slug: meal.slug,
              title: meal.title,
              kcal: meal.kcal,
              protein: meal.protein,
              carbs: meal.carbs,
              fat: meal.fat,
              fiber: meal.fiber || 0
            })
          : 'fitbestia://meal/' + meal.slug;

        if (typeof QRCode !== 'undefined') {
          new QRCode(box, {
            text: qrPayload,
            width: 190,
            height: 190,
            colorDark: '#06070a',
            colorLight: '#ffffff'
          });
        } else {
          box.innerHTML = `<code style="color:#000; font-size:12px;">${escapeHtml(qrPayload)}</code>`;
        }
      });
    }

    renderContent();
  }

  function openCustomMealModal() {
    openModal(`
      <h2>${FitIcons.svg('star', 18, 'accent-brand')} <span>Nowy własny posiłek</span></h2>
      <p class="muted-small">Zapisz własne danie z przepisem — dostanie swój kod QR i pojawi się w bazie posiłków.</p>
      <form id="customMealForm" class="stack-form">
        <label class="field"><span>Nazwa posiłku</span><input id="cmTitle" required placeholder="Np. Ryż z indykiem i curry"></label>
        <div class="form-row two-col">
          <label class="field"><span>Kategoria</span>
            <select id="cmCat">
              <option value="breakfast">Śniadanie</option>
              <option value="lunch" selected>Obiad</option>
              <option value="dinner">Kolacja</option>
              <option value="snack">Przekąska</option>
              <option value="shake">Koktajl</option>
            </select>
          </label>
          <label class="field"><span>Czas (min)</span><input id="cmPrep" type="number" min="1" value="15"></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Kalorie (kcal/porcja)</span><input id="cmKcal" type="number" required value="500"></label>
          <label class="field"><span>Białko (g)</span><input id="cmProtein" type="number" step="0.1" required value="40"></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Węgle (g)</span><input id="cmCarbs" type="number" step="0.1" required value="55"></label>
          <label class="field"><span>Tłuszcze (g)</span><input id="cmFat" type="number" step="0.1" required value="12"></label>
        </div>
        <label class="field"><span>Składniki (każdy w nowej linii, np. "Kurczak 150g")</span>
          <textarea id="cmIngredients" rows="3" placeholder="Pierś z kurczaka 150g&#10;Ryż basmati 75g"></textarea>
        </label>
        <label class="field"><span>Jak przygotować (każdy krok w nowej linii)</span>
          <textarea id="cmSteps" rows="3" placeholder="Ugotuj ryż.&#10;Usmaż kurczaka z przyprawami."></textarea>
        </label>
        <button class="btn-primary full" type="submit">Zapisz posiłek</button>
      </form>
    `);

    document.getElementById('customMealForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const ingLines = document.getElementById('cmIngredients').value.split('\n').map((s) => s.trim()).filter(Boolean);
      const stepLines = document.getElementById('cmSteps').value.split('\n').map((s) => s.trim()).filter(Boolean);

      const ingredients = ingLines.map((line) => {
        const m = line.match(/(\d+(?:\.\d+)?)\s*(g|ml|szt)?$/i);
        return {
          name: m ? line.replace(m[0], '').trim() || line : line,
          grams: m ? Number(m[1]) : 100,
          unit: m && m[2] ? m[2] : 'g'
        };
      });

      const saved = await FitAPI.saveCustomMeal({
        title: document.getElementById('cmTitle').value.trim(),
        category: document.getElementById('cmCat').value,
        prepMinutes: Number(document.getElementById('cmPrep').value || 15),
        difficulty: 'Łatwy',
        servings: 1,
        kcal: Number(document.getElementById('cmKcal').value || 0),
        protein: Number(document.getElementById('cmProtein').value || 0),
        carbs: Number(document.getElementById('cmCarbs').value || 0),
        fat: Number(document.getElementById('cmFat').value || 0),
        fiber: 5,
        tags: ['Własny'],
        ingredients: ingredients.length ? ingredients : [{ name: 'Składniki własne', grams: 250, unit: 'g' }],
        steps: stepLines.length ? stepLines : ['Przygotuj składniki i podaj na ciepło.'],
        tips: 'Własny przepis zapisany w FitBestia.'
      });

      state.customMeals = await FitAPI.getCustomMeals();
      closeModal();
      renderMeals();
      openMealDetailModal(saved);
      showToast('Zapisano własny posiłek!');
    });
  }

  function syncCalculatorInputs() {
    const p = state.profile;
    const ui = FitStorage.getUiState();
    const qp = ui.qpDraft || {};
    const cd = ui.calcDraft || {};
    const tools = ui.calcTools || {};

    state.qpGender = qp.gender || p.gender || 'male';
    state.qpGoal = qp.goal || (p.goal_type === 'bulk' ? 'gain' : p.goal_type === 'maintain' ? 'maintain' : 'lose');
    document.getElementById('qpHeight').value = qp.height ?? p.height_cm;
    document.getElementById('qpAge').value = qp.age ?? p.age;
    document.getElementById('qpWeight').value = qp.weight ?? p.weight_kg;
    document.getElementById('qpActivity').value = String(qp.activity ?? p.activity_level);
    document.getElementById('qpMealsCount').value = String(qp.meals ?? (p.meals_per_day || 4));
    document.querySelectorAll('[data-qp-gender]').forEach((b) => b.classList.toggle('active', b.dataset.qpGender === state.qpGender));
    document.querySelectorAll('[data-qp-goal]').forEach((b) => b.classList.toggle('active', b.dataset.qpGoal === state.qpGoal));

    document.getElementById('calcGender').value = cd.gender ?? p.gender;
    document.getElementById('calcAge').value = cd.age ?? p.age;
    document.getElementById('calcHeight').value = cd.height ?? p.height_cm;
    document.getElementById('calcWeight').value = cd.weight ?? p.weight_kg;
    document.getElementById('calcTargetWeight').value = cd.targetWeight ?? p.target_weight_kg;
    document.getElementById('calcActivity').value = String(cd.activity ?? p.activity_level);
    document.getElementById('calcGoal').value = cd.goal ?? p.goal_type;
    document.getElementById('calcRate').value = String(cd.rate ?? p.weekly_rate_kg);
    document.getElementById('calcProteinPerKg').value = cd.proteinPerKg ?? (p.protein_per_kg || 2.0);
    document.getElementById('calcFatPercent').value = cd.fatPercent ?? (p.fat_percent || 28);

    if (tools.rmWeight) document.getElementById('rmWeight').value = tools.rmWeight;
    if (tools.rmReps) document.getElementById('rmReps').value = tools.rmReps;
    if (tools.bfWaist) document.getElementById('bfWaist').value = tools.bfWaist;
    if (tools.bfNeck) document.getElementById('bfNeck').value = tools.bfNeck;
    if (tools.bfHip) document.getElementById('bfHip').value = tools.bfHip;

    updateCalcPreview();
    update1RMPreview();
    updateBFPreview();
  }

  function readCalcFormValues() {
    return FitCalculator.calculate({
      gender: document.getElementById('calcGender').value,
      age: document.getElementById('calcAge').value,
      height_cm: document.getElementById('calcHeight').value,
      weight_kg: document.getElementById('calcWeight').value,
      target_weight_kg: document.getElementById('calcTargetWeight').value,
      activity_level: document.getElementById('calcActivity').value,
      goal_type: document.getElementById('calcGoal').value,
      weekly_rate_kg: document.getElementById('calcRate').value,
      protein_per_kg: document.getElementById('calcProteinPerKg').value,
      fat_percent: document.getElementById('calcFatPercent').value,
      meals_per_day: document.getElementById('qpMealsCount').value || 4
    });
  }

  function updateCalcPreview() {
    const res = readCalcFormValues();
    document.getElementById('bfHipWrap').classList.toggle('hidden', res.gender !== 'female');
    document.getElementById('calcPreviewBox').innerHTML = `
      <div class="stat-row"><span>BMR (podstawowa przemiana):</span><strong>${res.bmr_kcal} kcal</strong></div>
      <div class="stat-row"><span>TDEE (całkowite spalanie):</span><strong>${res.tdee_kcal} kcal</strong></div>
      <div class="stat-row"><span>Twój cel dzienny:</span><strong class="accent-brand">${res.target_kcal} kcal</strong></div>
      <div class="calc-preview-grid">
        <div class="calc-kpi"><strong>${res.target_protein_g} g</strong><span>Białko</span></div>
        <div class="calc-kpi"><strong>${res.target_carbs_g} g</strong><span>Węgle</span></div>
        <div class="calc-kpi"><strong>${res.target_fat_g} g</strong><span>Tłuszcze</span></div>
      </div>
      <div class="micro-strip">
        <span>Błonnik: <strong>${res.target_fiber_g} g</strong></span>
        <span>Woda: <strong>${res.target_water_ml} ml</strong></span>
      </div>
    `;
  }

  function update1RMPreview() {
    const w = document.getElementById('rmWeight')?.value;
    const r = document.getElementById('rmReps')?.value;
    const box = document.getElementById('rmResultBox');
    if (!box) return;
    const res = FitCalculator.calculate1RM(w, r);
    box.innerHTML = `
      <div class="stat-row"><span>Szacowane 1RM (rekord):</span><strong class="accent-brand">${res.oneRm} kg</strong></div>
      <div class="calc-preview-grid">
        <div class="calc-kpi"><strong>${res.p90} kg</strong><span>90% (3–4 powt.)</span></div>
        <div class="calc-kpi"><strong>${res.p80} kg</strong><span>80% (7–8 powt.)</span></div>
        <div class="calc-kpi"><strong>${res.p70} kg</strong><span>70% (10–12 powt.)</span></div>
      </div>
    `;
  }

  function updateBFPreview() {
    const box = document.getElementById('bfResultBox');
    if (!box) return;
    const gender = document.getElementById('calcGender').value;
    const heightCm = document.getElementById('calcHeight').value;
    const weightKg = document.getElementById('calcWeight').value;
    const waistCm = document.getElementById('bfWaist').value;
    const neckCm = document.getElementById('bfNeck').value;
    const hipCm = document.getElementById('bfHip').value;
    const res = FitCalculator.calculateBodyFat({ gender, heightCm, weightKg, waistCm, neckCm, hipCm });
    box.innerHTML = `
      <div class="calc-preview-grid" style="margin-top:0;">
        <div class="calc-kpi"><strong>${res.bmi}</strong><span>BMI</span></div>
        <div class="calc-kpi"><strong class="accent-brand">${res.bodyFatPct}%</strong><span>Tkanka tł.</span></div>
        <div class="calc-kpi"><strong>${res.leanMass} kg</strong><span>Masa mięśniowa (LBM)</span></div>
      </div>
    `;
  }

  function renderMeasurementsSummary() {
    const list = FitStorage.getMeasurements();
    const el = document.getElementById('measurementsSummary');
    if (!el) return;
    if (!list.length) {
      el.innerHTML = '<p class="muted-small">Brak zapisanych obwodów — zapisz pierwszy pomiar, aby śledzić zmiany w cm.</p>';
      return;
    }
    const first = list[0];
    const latest = list[list.length - 1];
    const fields = [
      { key: 'waist', label: 'Pas / Talia' },
      { key: 'chest', label: 'Klatka' },
      { key: 'arm', label: 'Biceps' },
      { key: 'thigh', label: 'Udo' },
      { key: 'hips', label: 'Biodra' }
    ];
    el.innerHTML = fields
      .filter((f) => latest[f.key] > 0)
      .map((f) => {
        const diff = first[f.key] > 0 ? Math.round((latest[f.key] - first[f.key]) * 10) / 10 : 0;
        const diffText = diff === 0 ? 'bez zmian' : (diff > 0 ? `+${diff} cm` : `${diff} cm`);
        return `
          <div class="meal-split-row">
            <span>${f.label} (${latest.date})</span>
            <strong>${latest[f.key]} cm <span class="muted-small">(${diffText})</span></strong>
          </div>
        `;
      }).join('');
  }

  async function openWeeklyReportModal() {
    const data = await FitAPI.getProgress(7);
    const cals = data.calories || [];
    const weights = data.weights || [];
    const streak = FitPlanner.calculateStreak(FitStorage.getAllDiary());
    const n = Math.max(1, cals.length);
    const avgKcal = cals.length ? Math.round(cals.reduce((s, x) => s + Number(x.kcal || 0), 0) / n) : 0;
    const avgP = cals.length ? Math.round(cals.reduce((s, x) => s + Number(x.protein_g || 0), 0) / n) : 0;
    const avgC = cals.length ? Math.round(cals.reduce((s, x) => s + Number(x.carbs_g || 0), 0) / n) : 0;
    const avgF = cals.length ? Math.round(cals.reduce((s, x) => s + Number(x.fat_g || 0), 0) / n) : 0;

    let totalWorkouts = 0;
    let totalBurned = 0;
    for (let i = 0; i < 7; i++) {
      const d = shiftDate(todayIso(), -i);
      const wos = FitStorage.getWorkoutsByDate(d);
      totalWorkouts += wos.length;
      totalBurned += wos.reduce((s, w) => s + Number(w.kcal || 0), 0);
    }

    const wDelta = weights.length >= 2
      ? (Number(weights[weights.length - 1].weight_kg) - Number(weights[0].weight_kg)).toFixed(1)
      : 'brak danych';

    openModal(`
      <div class="brand-banner-card card" style="margin-bottom:14px;">
        <img src="assets/img/logo.jpg" alt="FitBestia" class="brand-banner-logo">
        <div>
          <h2 style="margin:0;">Raport 7-dniowy</h2>
          <p class="muted-small">Podsumowanie formy FITBESTIA</p>
        </div>
      </div>

      <div class="calc-preview">
        <div class="stat-row"><span>Dni z wpisami (ostatnie 7d):</span><strong>${cals.length} / 7</strong></div>
        <div class="stat-row"><span>Aktualna passa (streak):</span><strong class="accent-brand">${streak} dni</strong></div>
        <div class="stat-row"><span>Średnie kalorie:</span><strong>${avgKcal} / ${state.profile.target_kcal} kcal</strong></div>
        <div class="stat-row"><span>Treningi w tygodniu:</span><strong>${totalWorkouts} (-${totalBurned} kcal)</strong></div>
        <div class="stat-row"><span>Zmiana wagi (7d):</span><strong>${wDelta === 'brak danych' ? wDelta : wDelta + ' kg'}</strong></div>
        <div class="calc-preview-grid">
          <div class="calc-kpi"><strong>${avgP} g</strong><span>Śr. Białko</span></div>
          <div class="calc-kpi"><strong>${avgC} g</strong><span>Śr. Węgle</span></div>
          <div class="calc-kpi"><strong>${avgF} g</strong><span>Śr. Tłuszcz</span></div>
        </div>
      </div>
    `);
  }

  async function refreshProgress() {
    renderWater();
    const streak = FitPlanner.calculateStreak(FitStorage.getAllDiary());
    document.getElementById('progressStreakBadge').innerHTML = `${FitIcons.svg('flame', 12)} <span>${streak} ${streak === 1 ? 'dzień' : 'dni'}</span>`;
    FitCharts.renderHeatmap(
      document.getElementById('consistencyHeatmap'),
      FitStorage.getAllDiary(),
      state.profile.target_kcal
    );
    renderMeasurementsSummary();

    const days = Number(document.getElementById('chartRangeSelect').value || 14);
    const data = await FitAPI.getProgress(days);
    const weights = data.weights || [];
    const calories = data.calories || [];

    const statsEl = document.getElementById('weightStatsRow');
    if (weights.length > 0) {
      const latest = weights[weights.length - 1];
      const first = weights[0];
      const delta = (Number(latest.weight_kg) - Number(first.weight_kg)).toFixed(1);
      const sign = Number(delta) > 0 ? '+' : '';
      statsEl.innerHTML = `
        <span>Aktualna: <strong>${Number(latest.weight_kg).toFixed(1)} kg</strong></span>
        <span>Cel: <strong>${state.profile.target_weight_kg} kg</strong></span>
        <span>Zmiana (${days}d): <strong>${sign}${delta} kg</strong></span>
      `;
    } else {
      statsEl.innerHTML = `<span>Cel wagowy: <strong>${state.profile.target_weight_kg} kg</strong></span>`;
    }

    FitCharts.renderWeightChart(
      document.getElementById('weightChartContainer'),
      weights,
      state.profile.target_weight_kg
    );
    FitCharts.renderCaloriesChart(
      document.getElementById('caloriesChartContainer'),
      calories,
      state.profile.target_kcal
    );
    FitCharts.renderMacrosTrendChart(
      document.getElementById('macrosTrendChartContainer'),
      calories
    );

    const checkin = FitStorage.getCheckinByDate(todayIso());
    const ciStatus = document.getElementById('checkinStatusText');
    if (checkin && ciStatus) {
      document.getElementById('ciSleep').value = checkin.sleep;
      document.getElementById('ciEnergy').value = checkin.energy;
      ciStatus.textContent = `Dzisiejszy zapis: ${checkin.sleep}h snu · Energia ${checkin.energy}/5`;
    }

    const avgBox = document.getElementById('avgMacrosSummary');
    if (calories.length > 0) {
      const n = calories.length;
      const avgKcal = Math.round(calories.reduce((s, c) => s + Number(c.kcal || 0), 0) / n);
      const avgP = Math.round(calories.reduce((s, c) => s + Number(c.protein_g || 0), 0) / n);
      const avgC = Math.round(calories.reduce((s, c) => s + Number(c.carbs_g || 0), 0) / n);
      const avgF = Math.round(calories.reduce((s, c) => s + Number(c.fat_g || 0), 0) / n);
      avgBox.innerHTML = `
        <span>Śr. kcal: <strong>${avgKcal}</strong></span>
        <span>B: <strong>${avgP}g</strong></span>
        <span>W: <strong>${avgC}g</strong></span>
        <span>T: <strong>${avgF}g</strong></span>
      `;
    } else {
      avgBox.innerHTML = '<span>Brak danych do średnich makroskładników.</span>';
    }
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
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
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

    document.getElementById('quickScanFromDiary').addEventListener('click', () => switchTab('scanner'));
    document.getElementById('quickWizardBtn').addEventListener('click', openQuickWizardModal);
    document.getElementById('autoPlanFromDiary').addEventListener('click', openAutoPlanModal);
    document.getElementById('autoPlanMealsBtn').addEventListener('click', openAutoPlanModal);
    document.getElementById('smartRecommendBtn').addEventListener('click', openSmartRecommendModal);
    const quickAddBtn = document.getElementById('quickAddFoodBtn');
    if (quickAddBtn) {
      quickAddBtn.addEventListener('click', () => {
        const h = new Date().getHours();
        const slot = h < 11 ? 'breakfast' : h < 13 ? 'second_breakfast' : h < 17 ? 'lunch' : h < 20 ? 'snack' : 'dinner';
        openAddFoodModal(slot);
      });
    }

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
    document.getElementById('openRawCookedBtn').addEventListener('click', () => {
      FitWorkouts.openRawCookedModal(openModal);
    });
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
      state.weeklyPlan = FitPlanner.generateWeeklyPlan(state.profile, getAllMeals());
      FitStorage.saveWeeklyPlan(state.weeklyPlan);
      renderWeekPlan();
      showToast('Wygenerowano nowy plan 7-dniowy!');
    });
    document.getElementById('shopWholeWeekBtn').addEventListener('click', () => {
      if (!state.weeklyPlan) return;
      const allIngs = state.weeklyPlan.days.flatMap((d) => d.items.flatMap((i) => i.ingredients || []));
      FitStorage.addShoppingItems(allIngs);
      updateShoppingBadge();
      showToast('Dodano zakupy na cały tydzień!');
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

    const saveQpDraft = () => {
      const qpDraft = {
        gender: state.qpGender,
        goal: state.qpGoal,
        height: document.getElementById('qpHeight').value,
        age: document.getElementById('qpAge').value,
        weight: document.getElementById('qpWeight').value,
        activity: document.getElementById('qpActivity').value,
        meals: document.getElementById('qpMealsCount').value
      };
      FitStorage.saveUiState({ qpDraft });
      renderQuickBlueprintBox(FitCalculator.buildQuickBlueprint({
        height_cm: qpDraft.height,
        age: qpDraft.age,
        weight_kg: qpDraft.weight,
        gender: qpDraft.gender,
        simpleGoal: qpDraft.goal,
        activity_level: qpDraft.activity,
        meals_per_day: qpDraft.meals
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
        meals_per_day: document.getElementById('qpMealsCount').value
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
          fatPercent: document.getElementById('calcFatPercent').value
        }
      });
    };

    document.getElementById('calculatorForm').addEventListener('input', () => {
      saveCalcDraft();
      updateCalcPreview();
      updateBFPreview();
    });
    document.getElementById('calculatorForm').addEventListener('change', saveCalcDraft);
    document.getElementById('calculatorForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const nextProfile = readCalcFormValues();
      state.profile = await FitAPI.saveProfile({ ...state.profile, ...nextProfile });
      FitStorage.saveUiState({ calcDraft: null });
      renderDiary();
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
      showToast('Zapisano dzisiejsze obwody ciała!');
    });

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
      meals_per_day: qpDraft.meals ?? (state.profile.meals_per_day || 4)
    }));
    await loadDiary();
    renderMeals();
    FitWorkouts.initTrainingTab({ openModal, closeModal, showToast });
    if (initialUi.mealsSubTab) openMealsSubTab(initialUi.mealsSubTab);
    if (initialUi.activeTab && ['diary', 'training', 'scanner', 'meals', 'calculator', 'progress'].includes(initialUi.activeTab)) {
      switchTab(initialUi.activeTab);
    }

    if (!FitStorage.isOnboarded()) {
      openQuickWizardModal();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
