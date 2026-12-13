window.FitWorkouts = (function () {
  const TEMPLATES = {
    push: {
      title: 'Push (Klatka / Barki / Triceps)',
      exercises: ['Wyciskanie sztangi na ławce', 'Wyciskanie hantli skos górny', 'OHP / Wyciskanie nad głowę', 'Wznosy hantli bokiem', 'Prostowanie na wyciągu']
    },
    pull: {
      title: 'Pull (Plecy / Biceps)',
      exercises: ['Podciąganie na drążku', 'Wiosłowanie sztangą', 'Ściąganie drążka wyciągu', 'Face Pull', 'Uginanie ramion ze sztangą']
    },
    legs: {
      title: 'Legs (Nogi / Brzuch)',
      exercises: ['Przysiad ze sztangą', 'Rumuński martwy ciąg', 'Wypychanie na suwnicy', 'Uginanie nóg leżąc', 'Wspięcia na łydki']
    },
    fbw: {
      title: 'Full Body Workout',
      exercises: ['Przysiad ze sztangą', 'Wyciskanie na ławce', 'Wiosłowanie hantlem', 'OHP', 'Martwy ciąg']
    }
  };

  const RAW_COOKED_ITEMS = [
    { id: 'rice', name: 'Ryż biały / basmati', ratio: 2.8, note: '100 g suchego = ok. 280 g ugotowanego' },
    { id: 'pasta', name: 'Makaron pełnoziarnisty / durum', ratio: 2.3, note: '100 g suchego = ok. 230 g ugotowanego' },
    { id: 'buckwheat', name: 'Kasza gryczana / jaglana', ratio: 2.6, note: '100 g suchej = ok. 260 g ugotowanej' },
    { id: 'oats', name: 'Płatki owsiane na wodzie/mleku', ratio: 3.2, note: '100 g suchych = ok. 320 g owsianki' },
    { id: 'chicken', name: 'Pierś z kurczaka / indyka', ratio: 0.74, note: '100 g surowego = ok. 74 g usmażonego' },
    { id: 'beef', name: 'Wołowina chuda / mielona', ratio: 0.72, note: '100 g surowej = ok. 72 g usmażonej' },
    { id: 'potato', name: 'Ziemniaki gotowane', ratio: 0.92, note: '100 g surowych = ok. 92 g ugotowanych' }
  ];

  let restInterval = null;
  let restSeconds = 90;
  let restRunning = false;

  function stopRestTimer() {
    if (restInterval) {
      clearInterval(restInterval);
      restInterval = null;
    }
    restRunning = false;
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.22].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 920;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.14);
      });
    } catch {
    }
    if (navigator.vibrate) navigator.vibrate([180, 90, 180]);
  }

  function openRawCookedModal(openModal) {
    openModal(`
      <h2>${FitIcons.svg('refresh', 18, 'accent-brand')} <span>Przelicznik Surowy / Ugotowany</span></h2>
      <p class="muted-small">Dokładnie przelicz wagę po obróbce na gramaturę surowego produktu z etykiety.</p>
      <div class="stack-form">
        <label class="field">
          <span>Produkt</span>
          <select id="rcItemSelect">
            ${RAW_COOKED_ITEMS.map((item) => `<option value="${item.id}">${item.name}</option>`).join('')}
          </select>
        </label>
        <div class="gender-switch">
          <button type="button" class="pill active" data-rc-dir="cookedToRaw">Mam ugotowane &rarr; ile surowego?</button>
          <button type="button" class="pill" data-rc-dir="rawToCooked">Mam surowe &rarr; ile wyjdzie?</button>
        </div>
        <label class="field">
          <span>Waga na wadze kuchennej (g)</span>
          <input id="rcGramsInput" type="number" min="1" max="5000" value="200">
        </label>
        <div id="rcResultBox" class="calc-preview"></div>
      </div>
    `);

    const ui = FitStorage.getUiState();
    const rcSaved = ui.rawCooked || {};
    let dir = rcSaved.dir || 'cookedToRaw';
    const sel = document.getElementById('rcItemSelect');
    const gramsIn = document.getElementById('rcGramsInput');
    if (rcSaved.item) sel.value = rcSaved.item;
    if (rcSaved.grams) gramsIn.value = rcSaved.grams;
    document.querySelectorAll('[data-rc-dir]').forEach((x) => x.classList.toggle('active', x.dataset.rcDir === dir));
    const box = document.getElementById('rcResultBox');

    function update() {
      FitStorage.saveUiState({ rawCooked: { dir, item: sel.value, grams: gramsIn.value } });
      const item = RAW_COOKED_ITEMS.find((x) => x.id === sel.value) || RAW_COOKED_ITEMS[0];
      const g = Math.max(1, Number(gramsIn.value || 100));
      const out = dir === 'cookedToRaw' ? Math.round(g / item.ratio) : Math.round(g * item.ratio);
      const label = dir === 'cookedToRaw' ? 'Waga surowego produktu (do wpisania w dziennik):' : 'Szacowana waga po ugotowaniu/usmażeniu:';
      box.innerHTML = `
        <div class="stat-row"><span>${label}</span><strong class="accent-brand" style="font-size:20px;">${out} g</strong></div>
        <p class="muted-small" style="margin-top:6px;">${item.note}</p>
      `;
    }

    update();
    sel.addEventListener('change', update);
    gramsIn.addEventListener('input', update);
    document.querySelectorAll('[data-rc-dir]').forEach((btn) => {
      btn.addEventListener('click', () => {
        dir = btn.dataset.rcDir;
        document.querySelectorAll('[data-rc-dir]').forEach((x) => x.classList.toggle('active', x === btn));
        update();
      });
    });
  }

  function openStrengthModal({ date, weightKg, openModal, showToast, onSaved }) {
    stopRestTimer();
    restSeconds = 90;

    function formatSec(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function render() {
      const logs = FitStorage.getStrengthByDate(date);
      const prs = FitStorage.getPersonalRecords();
      const totalVol = logs.reduce((s, x) => s + Number(x.sets) * Number(x.reps) * Number(x.weightKg), 0);
      const prKeys = Object.keys(prs);

      openModal(`
        <h2>${FitIcons.svg('dumbbell', 18, 'accent-brand')} <span>Trening Siłowy & Rekordy (PR)</span></h2>
        <p class="muted-small">Zapisuj serie, ciężar i kontroluj przerwy. Rekordy 1RM aktualizują się automatycznie.</p>

        <div class="timer-box">
          <div>
            <div class="muted-small ico-inline">${FitIcons.svg('clock', 12)} <span>Stoper przerw</span></div>
            <div id="restClock" class="timer-clock">${formatSec(restSeconds)}</div>
          </div>
          <div class="chips-row">
            <button type="button" class="chip-btn" data-rest-sec="60">60s</button>
            <button type="button" class="chip-btn" data-rest-sec="90">90s</button>
            <button type="button" class="chip-btn" data-rest-sec="120">2m</button>
            <button type="button" id="restToggleBtn" class="mini-btn primary">${restRunning ? 'Pauza' : 'Start'}</button>
          </div>
        </div>

        <div class="pills-scroll" style="margin:12px 0 6px;">
          ${Object.entries(TEMPLATES).map(([k, t]) => `<button type="button" class="pill" data-st-tpl="${k}">${t.title.split(' ')[0]}</button>`).join('')}
        </div>

        <form id="strengthSetForm" class="stack-form" style="margin-top:6px;">
          <label class="field">
            <span>Ćwiczenie</span>
            <input id="stExerciseInput" list="stExercisesDatalist" placeholder="Np. Wyciskanie sztangi na ławce" required>
            <datalist id="stExercisesDatalist">
              ${Object.values(TEMPLATES).flatMap((t) => t.exercises).map((ex) => `<option value="${ex}">`).join('')}
            </datalist>
          </label>
          <div class="form-row three-col">
            <label class="field"><span>Serie</span><input id="stSets" type="number" min="1" max="20" value="4" required></label>
            <label class="field"><span>Powt.</span><input id="stReps" type="number" min="1" max="50" value="8" required></label>
            <label class="field"><span>Ciężar (kg)</span><input id="stWeight" type="number" min="1" step="0.5" value="80" required></label>
          </div>
          <button class="btn-primary full" type="submit">${FitIcons.svg('plus', 15)} <span>Dodaj ćwiczenie</span></button>
        </form>

        <div style="margin-top:14px;">
          <div class="section-head">
            <h3>Dzisiejsza sesja (${Math.round(totalVol)} kg objętości)</h3>
            ${logs.length ? `<button id="saveStrengthAsKcalBtn" class="mini-btn primary" type="button">Zapisz kcal</button>` : ''}
          </div>
          <div class="recipe-steps">
            ${logs.length === 0
              ? '<p class="muted-small">Brak ćwiczeń dzisiaj — wybierz szablon lub wpisz ćwiczenie.</p>'
              : logs.map((item, idx) => `
                  <div class="meal-split-row">
                    <div>
                      <strong>${item.exercise}</strong>
                      <div class="muted-small">${item.sets} x ${item.reps} · ${item.weightKg} kg (1RM ~ ${item.est1RM} kg)</div>
                    </div>
                    <button type="button" class="icon-mini-btn" data-del-st="${idx}">${FitIcons.svg('trash', 13)}</button>
                  </div>
                `).join('')}
          </div>
        </div>

        ${prKeys.length ? `
          <div style="margin-top:14px;">
            <h3>${FitIcons.svg('award', 15, 'accent-brand')} <span>Twoje Rekordy Życiowe (PR)</span></h3>
            <div class="recipe-steps">
              ${prKeys.slice(0, 6).map((ex) => `
                <div class="meal-split-row">
                  <span>${ex}</span>
                  <strong class="accent-brand">${prs[ex].weightKg} kg x ${prs[ex].reps} (1RM ${prs[ex].est1RM} kg)</strong>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `);

      const clockEl = document.getElementById('restClock');
      const toggleBtn = document.getElementById('restToggleBtn');
      const stUi = FitStorage.getUiState().strengthDraft || {};
      const exIn = document.getElementById('stExerciseInput');
      const setsIn = document.getElementById('stSets');
      const repsIn = document.getElementById('stReps');
      const wtIn = document.getElementById('stWeight');
      if (stUi.exercise && exIn) exIn.value = stUi.exercise;
      if (stUi.sets && setsIn) setsIn.value = stUi.sets;
      if (stUi.reps && repsIn) repsIn.value = stUi.reps;
      if (stUi.weight && wtIn) wtIn.value = stUi.weight;
      const saveStrengthDraft = () => {
        FitStorage.saveUiState({
          strengthDraft: {
            exercise: exIn?.value || '',
            sets: setsIn?.value || '4',
            reps: repsIn?.value || '8',
            weight: wtIn?.value || '80'
          }
        });
      };
      [exIn, setsIn, repsIn, wtIn].forEach((el) => el?.addEventListener('input', saveStrengthDraft));

      document.querySelectorAll('[data-rest-sec]').forEach((b) => {
        b.addEventListener('click', () => {
          stopRestTimer();
          restSeconds = Number(b.dataset.restSec);
          clockEl.textContent = formatSec(restSeconds);
          toggleBtn.textContent = 'Start';
        });
      });

      toggleBtn.addEventListener('click', () => {
        if (restRunning) {
          stopRestTimer();
          toggleBtn.textContent = 'Start';
        } else {
          if (restSeconds <= 0) restSeconds = 90;
          restRunning = true;
          toggleBtn.textContent = 'Pauza';
          restInterval = setInterval(() => {
            restSeconds -= 1;
            clockEl.textContent = formatSec(Math.max(0, restSeconds));
            if (restSeconds <= 0) {
              stopRestTimer();
              toggleBtn.textContent = 'Start';
              beep();
              showToast('Koniec przerwy — wracaj pod sztangę!');
            }
          }, 1000);
        }
      });

      document.querySelectorAll('[data-st-tpl]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tpl = TEMPLATES[btn.dataset.stTpl];
          if (!tpl) return;
          document.getElementById('stExerciseInput').value = tpl.exercises[0];
          saveStrengthDraft();
          showToast(`Wybrano szablon ${tpl.title} — wpisz serię i dodaj`);
        });
      });

      document.getElementById('strengthSetForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const exercise = document.getElementById('stExerciseInput').value.trim();
        const sets = Math.max(1, Number(document.getElementById('stSets').value || 1));
        const reps = Math.max(1, Number(document.getElementById('stReps').value || 1));
        const w = Math.max(0.5, Number(document.getElementById('stWeight').value || 1));
        const prRes = FitStorage.logLiftProgress({ exercise, weightKg: w, reps, sets, date });
        const list = FitStorage.getStrengthByDate(date);
        list.push({ id: Date.now(), exercise, sets, reps, weightKg: w, est1RM: prRes.est1RM });
        FitStorage.saveStrengthByDate(date, list);
        showToast(prRes.isNewPR ? `Nowy rekord 1RM w ${exercise}: ${prRes.est1RM} kg!` : 'Dodano ćwiczenie');
        render();
      });

      document.querySelectorAll('[data-del-st]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const list = FitStorage.getStrengthByDate(date);
          list.splice(Number(btn.dataset.delSt), 1);
          FitStorage.saveStrengthByDate(date, list);
          render();
        });
      });

      document.getElementById('saveStrengthAsKcalBtn')?.addEventListener('click', () => {
        const mins = Math.max(25, logs.length * 11);
        const burned = Math.round(5.5 * Number(weightKg || 78) * (mins / 60));
        const wos = FitStorage.getWorkoutsByDate(date);
        wos.push({ id: Date.now(), type: 'gym', name: `Sesja siłowa (${logs.length} ćw.)`, minutes: mins, kcal: burned });
        FitStorage.saveWorkoutsByDate(date, wos);
        if (onSaved) onSaved();
        showToast(`Zapisano sesję siłową (-${burned} kcal)`);
      });
    }

    render();
  }

  const FEATURED_LIFTS = [
    { key: 'Wyciskanie sztangi na ławce', short: 'Klatka (Ławka)', muscle: 'chest' },
    { key: 'Uginanie ramion ze sztangą', short: 'Biceps Curl', muscle: 'biceps' },
    { key: 'Wyciskanie francuskie', short: 'Triceps', muscle: 'triceps' },
    { key: 'Przysiad ze sztangą', short: 'Przysiad', muscle: 'quads' },
    { key: 'Martwy ciąg', short: 'Martwy ciąg', muscle: 'hamstrings' },
    { key: 'OHP / Wyciskanie nad głowę', short: 'Barki OHP', muscle: 'shoulders' },
    { key: 'Wiosłowanie sztangą', short: 'Plecy Wiosło', muscle: 'back' },
    { key: 'Curl hantlami / młotkowy', short: 'Młotki Curl', muscle: 'biceps' },
    { key: 'Prostowanie na wyciągu', short: 'Wyciąg Triceps', muscle: 'triceps' },
    { key: 'Uginanie nadgarstków', short: 'Przedramię', muscle: 'forearms' }
  ];

  let trainingDeps = null;

  function setTrainingSubTab(mode) {
    const isPr = mode !== 'atlas';
    FitStorage.saveUiState({ trainingSubTab: isPr ? 'pr' : 'atlas' });
    document.getElementById('trainingSubTabPr')?.classList.toggle('active', isPr);
    document.getElementById('trainingSubTabAtlas')?.classList.toggle('active', !isPr);
    document.getElementById('trainingPrPane')?.classList.toggle('hidden', !isPr);
    document.getElementById('trainingAtlasPane')?.classList.toggle('hidden', isPr);
    if (isPr) renderPrDashboard();
    else renderAtlasView();
  }

  function renderPrDashboard() {
    const ui = FitStorage.getUiState();
    const prs = FitStorage.getPersonalRecords();
    const history = FitStorage.getStrengthHistory();
    const selectedLift = ui.selectedLift || FEATURED_LIFTS[0].key;

    const allKnownLifts = Array.from(new Set([
      ...FEATURED_LIFTS.map((l) => l.key),
      ...Object.keys(prs),
      ...history.map((h) => h.exercise)
    ]));

    const cardsEl = document.getElementById('prFeaturedGrid');
    if (cardsEl) {
      cardsEl.innerHTML = FEATURED_LIFTS.map((lift) => {
        const pr = prs[lift.key];
        const active = selectedLift === lift.key;
        return `
          <button type="button" class="pill ${active ? 'active' : ''}" data-select-lift="${lift.key}">
            <span>${lift.short}</span>
            ${pr ? `<strong style="color:#fafafa;">${pr.est1RM}</strong>` : ''}
          </button>
        `;
      }).join('');
      cardsEl.querySelectorAll('[data-select-lift]').forEach((b) => {
        b.addEventListener('click', () => {
          FitStorage.saveUiState({ selectedLift: b.dataset.selectLift });
          renderPrDashboard();
        });
      });
    }

    const selEl = document.getElementById('prExerciseSelect');
    if (selEl) {
      selEl.innerHTML = allKnownLifts.map((name) => `<option value="${name.replace(/"/g, '&quot;')}">${name}</option>`).join('') +
        '<option value="__custom__">+ Wpisz własne ćwiczenie...</option>';
      if (allKnownLifts.includes(selectedLift)) selEl.value = selectedLift;
    }

    const customWrap = document.getElementById('prCustomLiftWrap');
    if (customWrap) customWrap.classList.toggle('hidden', selEl?.value !== '__custom__');

    const liftLogs = history.filter((h) => h.exercise === selectedLift);
    const pr = prs[selectedLift];
    const latest = liftLogs.length ? liftLogs[liftLogs.length - 1] : null;
    const first = liftLogs.length ? liftLogs[0] : null;
    const peak1RM = pr ? Number(pr.est1RM) : (liftLogs.length ? Math.max(...liftLogs.map((x) => Number(x.est1RM))) : 0);
    const progDelta = latest && first ? Math.round((Number(latest.est1RM) - Number(first.est1RM)) * 10) / 10 : 0;

    const heroValEl = document.getElementById('prHeroVal');
    const heroDeltaEl = document.getElementById('prHeroDelta');
    const heroMetaEl = document.getElementById('prHeroMeta');
    if (heroValEl) heroValEl.textContent = peak1RM ? `${peak1RM} kg` : '—';
    if (heroDeltaEl) {
      heroDeltaEl.textContent = progDelta > 0 ? `+${progDelta} kg` : progDelta < 0 ? `${progDelta} kg` : '';
      heroDeltaEl.className = `pr-hero-delta ${progDelta > 0 ? 'emerald' : ''}`;
    }
    if (heroMetaEl) {
      heroMetaEl.textContent = latest
        ? `Ostatnio: ${latest.weightKg} kg x ${latest.reps} · ${latest.date}`
        : `Wpisz ciężar i powtórzenia poniżej, aby policzyć Max 1RM`;
    }

    const zonesEl = document.getElementById('prWorkZones');
    if (zonesEl) {
      if (peak1RM > 0) {
        const pcts = [90, 85, 80, 75, 70];
        zonesEl.innerHTML = pcts.map((pct) => {
          const kg = Math.round((peak1RM * (pct / 100)) * 2) / 2;
          return `<span class="pr-zone-chip"><strong>${pct}%</strong> ${kg} kg</span>`;
        }).join('');
        zonesEl.classList.remove('hidden');
      } else {
        zonesEl.innerHTML = '';
        zonesEl.classList.add('hidden');
      }
    }

    const chartEl = document.getElementById('strengthChartContainer');
    if (chartEl && window.FitCharts?.renderStrengthChart) {
      FitCharts.renderStrengthChart(chartEl, liftLogs);
    }

    const histEl = document.getElementById('prHistoryList');
    if (histEl) {
      if (liftLogs.length === 0) {
        histEl.innerHTML = '<p class="muted-small">Brak zapisanych serii dla tego ćwiczenia.</p>';
      } else {
        histEl.innerHTML = [...liftLogs].reverse().slice(0, 12).map((item) => `
          <div class="meal-split-row">
            <div>
              <strong>${item.weightKg} kg x ${item.reps} (${item.sets || 1} s.)</strong>
              <div class="muted-small">${item.date} · Max 1RM: ${item.est1RM} kg</div>
            </div>
            <button type="button" class="icon-mini-btn" data-del-pr-id="${item.id}" title="Usuń wpis">${FitIcons.svg('trash', 13)}</button>
          </div>
        `).join('');
        histEl.querySelectorAll('[data-del-pr-id]').forEach((b) => {
          b.addEventListener('click', () => {
            FitStorage.deleteLiftHistoryEntry(b.dataset.delPrId);
            renderPrDashboard();
            trainingDeps?.showToast?.('Usunięto wpis');
          });
        });
      }
    }
  }

  function openExerciseDetailModal(ex) {
    if (!trainingDeps) return;
    const muscle = FitAtlas.getMuscle(ex.muscle || FitStorage.getUiState().selectedMuscle || 'chest');
    const prs = FitStorage.getPersonalRecords();
    const curPr = ex.trackLift ? prs[ex.trackLift] : null;

    trainingDeps.openModal(`
      <div class="section-head" style="margin-bottom:6px;">
        <div class="chips-row">
          <span class="badge kcal">${muscle.name} · ${ex.tier}</span>
          ${ex.equip ? `<span class="badge">${ex.equip}</span>` : ''}
        </div>
        <span class="muted-small">Tempo ${ex.tempo} · ${ex.reps}</span>
      </div>
      <h2>${FitIcons.svg('dumbbell', 18, 'accent-brand')} <span>${ex.name}</span></h2>
      <div class="atlas-muscle-pills">
        <span class="atlas-target-tag"><strong>Główny:</strong> ${ex.target}</span>
        ${ex.synergists ? `<span class="atlas-target-tag muted"><strong>Pomocnicze:</strong> ${ex.synergists}</span>` : ''}
      </div>

      <div class="demo-stage">
        <div id="demoSvgWrap" class="demo-svg-wrap">${FitAtlas.renderDemoStage(ex.demo, { mode: 'play1', dur: '2.3s', muscle: muscle.id })}</div>
        <div id="demoPhaseTrack" class="demo-phase-track">
          <div class="demo-phase-fill"></div>
        </div>
        <div class="demo-phase-labels">
          <span>Start</span>
          <span class="accent-brand">Szczyt skurczu</span>
          <span>Powrót</span>
        </div>
        <div class="demo-controls-bar">
          <button type="button" class="chip-btn active" data-demo-mode="play1">Ruch 1x</button>
          <button type="button" class="chip-btn" data-demo-mode="slow">Slow-Mo</button>
          <button type="button" class="chip-btn" data-demo-mode="start">Start</button>
          <button type="button" class="chip-btn" data-demo-mode="peak">Szczyt</button>
        </div>
      </div>

      <div class="detail-section">
        <h3>Pozycja startowa 1:1</h3>
        <p class="muted-small" style="margin-top:4px; line-height:1.5;">${ex.setup}</p>
      </div>

      <div class="detail-section">
        <h3>Wykonanie krok po kroku</h3>
        <div class="recipe-steps">
          ${ex.steps.map((s, idx) => `<div class="step-item"><strong>Krok ${idx + 1}:</strong> ${s}</div>`).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h3>Czego unikać</h3>
        <p class="muted-small" style="margin-top:4px; line-height:1.5;">${ex.mistakes}</p>
      </div>

      ${ex.trackLift ? `
        <div class="detail-section">
          <div class="stat-row" style="margin-bottom:10px;">
            <span>Twój aktualny Max PR:</span>
            <strong class="accent-brand">${curPr ? curPr.est1RM + ' kg (' + curPr.weightKg + 'x' + curPr.reps + ')' : 'Brak wpisu'}</strong>
          </div>
          <button id="jumpToPrBtn" class="btn-primary full" type="button">
            ${FitIcons.svg('trend', 16)} <span>Wpisz ciężar i policz Max PR</span>
          </button>
        </div>
      ` : ''}
    `);

    const demoWrap = document.getElementById('demoSvgWrap');
    const phaseTrack = document.getElementById('demoPhaseTrack');
    const phaseFill = phaseTrack?.querySelector('.demo-phase-fill');
    document.querySelectorAll('[data-demo-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.demoMode;
        document.querySelectorAll('[data-demo-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        if (!demoWrap) return;
        const dur = mode === 'slow' ? '4.6s' : '2.3s';
        demoWrap.innerHTML = FitAtlas.renderDemoStage(ex.demo, { mode, dur, muscle: muscle.id });
        const svg = demoWrap.querySelector('svg');
        if (phaseFill) {
          phaseFill.style.animation = 'none';
          void phaseFill.offsetWidth;
          phaseFill.style.animation = `phaseSweep ${dur} ease-in-out infinite`;
          phaseFill.style.animationPlayState = (mode === 'start' || mode === 'peak') ? 'paused' : 'running';
          if (mode === 'start') {
            phaseFill.style.animation = 'none';
            phaseFill.style.width = '6%';
          } else if (mode === 'peak') {
            phaseFill.style.animation = 'none';
            phaseFill.style.width = '100%';
          }
        }
        if (!svg) return;
        if (mode === 'start' && svg.pauseAnimations) {
          svg.pauseAnimations();
          svg.setCurrentTime(0);
        } else if (mode === 'peak' && svg.pauseAnimations) {
          svg.pauseAnimations();
          svg.setCurrentTime(1.15);
        } else if (svg.unpauseAnimations) {
          svg.unpauseAnimations();
        }
      });
    });

    document.getElementById('jumpToPrBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ selectedLift: ex.trackLift, trainingSubTab: 'pr' });
      trainingDeps.closeModal();
      setTrainingSubTab('pr');
      const wIn = document.getElementById('prWeightInput');
      if (wIn) wIn.focus();
    });
  }

  function renderAtlasView() {
    const ui = FitStorage.getUiState();
    const selectedMuscleId = ui.selectedMuscle || 'chest';
    const muscle = FitAtlas.getMuscle(selectedMuscleId);
    const side = ui.mannequinSide || muscle.side || 'front';
    const equipFilter = ui.atlasEquip || 'all';
    const searchQuery = String(ui.atlasSearch || '').trim().toLowerCase();

    document.getElementById('mqFrontBtn')?.classList.toggle('active', side === 'front');
    document.getElementById('mqBackBtn')?.classList.toggle('active', side === 'back');
    document.querySelectorAll('[data-atlas-equip]').forEach((b) => b.classList.toggle('active', b.dataset.atlasEquip === equipFilter));

    const stage = document.getElementById('mannequinStage');
    if (stage) {
      stage.innerHTML = FitAtlas.renderMannequin(side, selectedMuscleId);
      stage.querySelectorAll('[data-muscle]').forEach((zone) => {
        zone.addEventListener('click', () => {
          const mId = zone.dataset.muscle;
          FitStorage.saveUiState({ selectedMuscle: mId });
          renderAtlasView();
        });
      });
    }

    const pillsEl = document.getElementById('atlasMusclePills');
    if (pillsEl) {
      pillsEl.innerHTML = FitAtlas.MUSCLE_GROUPS.map((m) => `
        <button type="button" class="pill ${m.id === selectedMuscleId ? 'active' : ''}" data-atlas-muscle="${m.id}">${m.name}</button>
      `).join('');
      pillsEl.querySelectorAll('[data-atlas-muscle]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = FitAtlas.getMuscle(b.dataset.atlasMuscle);
          FitStorage.saveUiState({ selectedMuscle: m.id, mannequinSide: m.side });
          renderAtlasView();
        });
      });
    }

    const titleEl = document.getElementById('atlasSelectedTitle');
    const descEl = document.getElementById('atlasSelectedDesc');
    const countEl = document.getElementById('atlasCountBadge');
    if (titleEl) titleEl.textContent = searchQuery ? 'Wyniki wyszukiwania' : muscle.fullName;
    if (descEl) descEl.textContent = searchQuery ? `Filtr: "${ui.atlasSearch}" we wszystkich partiach` : muscle.focus;

    const listEl = document.getElementById('atlasExercisesList');
    if (listEl) {
      const baseList = searchQuery ? FitAtlas.getAllExercises() : FitAtlas.getExercises(selectedMuscleId).map((x) => ({ ...x, muscle: selectedMuscleId }));
      const exs = baseList.filter((ex) => {
        const matchEquip = equipFilter === 'all' || ex.equip === equipFilter;
        const matchSearch = !searchQuery || ex.name.toLowerCase().includes(searchQuery) || ex.target.toLowerCase().includes(searchQuery) || (ex.equip || '').toLowerCase().includes(searchQuery);
        return matchEquip && matchSearch;
      });
      if (countEl) countEl.textContent = `${exs.length} ćw.`;

      const prs = FitStorage.getPersonalRecords();
      if (exs.length === 0) {
        listEl.innerHTML = '<div class="card"><p class="muted-small">Brak ćwiczeń dla wybranego filtra sprzętu lub frazy.</p></div>';
      } else {
        listEl.innerHTML = exs.map((ex) => {
          const pr = ex.trackLift ? prs[ex.trackLift] : null;
          return `
            <div class="card atlas-ex-card" data-open-ex="${ex.id}" data-open-muscle="${ex.muscle || selectedMuscleId}" role="button" tabindex="0">
              <div class="atlas-ex-thumb">${FitAtlas.renderDemoThumb(ex.demo, ex.muscle || selectedMuscleId)}</div>
              <div class="atlas-ex-info">
                <div class="atlas-ex-top">
                  <span class="badge kcal">${ex.tier}</span>
                  ${ex.equip ? `<span class="muted-xs">${ex.equip}</span>` : ''}
                  <span class="muted-xs">· ${ex.reps}</span>
                </div>
                <strong class="atlas-ex-name">${ex.name}</strong>
                <span class="muted-small">${pr ? 'PR: ' + pr.est1RM + ' kg' : ex.target}</span>
              </div>
              <span class="muted-small">${FitIcons.svg('chevRight', 16)}</span>
            </div>
          `;
        }).join('');

        listEl.querySelectorAll('[data-open-ex]').forEach((card) => {
          card.addEventListener('click', () => {
            const found = exs.find((x) => x.id === card.dataset.openEx);
            if (found) openExerciseDetailModal({ ...found, muscle: card.dataset.openMuscle || selectedMuscleId });
          });
        });
      }
    }
  }

  function initTrainingTab(deps) {
    trainingDeps = deps;
    const ui = FitStorage.getUiState();
    const prDraft = ui.prDraft || {};

    document.getElementById('trainingSubTabPr')?.addEventListener('click', () => setTrainingSubTab('pr'));
    document.getElementById('trainingSubTabAtlas')?.addEventListener('click', () => setTrainingSubTab('atlas'));

    document.getElementById('mqFrontBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ mannequinSide: 'front' });
      renderAtlasView();
    });
    document.getElementById('mqBackBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ mannequinSide: 'back' });
      renderAtlasView();
    });

    const atlasSearchEl = document.getElementById('atlasSearchInput');
    if (atlasSearchEl) {
      if (ui.atlasSearch) atlasSearchEl.value = ui.atlasSearch;
      atlasSearchEl.addEventListener('input', (e) => {
        FitStorage.saveUiState({ atlasSearch: e.target.value });
        renderAtlasView();
      });
    }
    document.querySelectorAll('[data-atlas-equip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        FitStorage.saveUiState({ atlasEquip: chip.dataset.atlasEquip });
        renderAtlasView();
      });
    });

    const selEl = document.getElementById('prExerciseSelect');
    const customWrap = document.getElementById('prCustomLiftWrap');
    const customIn = document.getElementById('prCustomExerciseInput');
    const wIn = document.getElementById('prWeightInput');
    const rIn = document.getElementById('prRepsInput');
    const sIn = document.getElementById('prSetsInput');
    const dIn = document.getElementById('prDateInput');

    if (dIn) dIn.value = prDraft.date || new Date().toISOString().slice(0, 10);
    if (wIn && prDraft.weight) wIn.value = prDraft.weight;
    if (rIn && prDraft.reps) rIn.value = prDraft.reps;
    if (sIn && prDraft.sets) sIn.value = prDraft.sets;
    if (customIn && prDraft.customName) customIn.value = prDraft.customName;

    const savePrDraft = () => {
      FitStorage.saveUiState({
        prDraft: {
          weight: wIn?.value || '',
          reps: rIn?.value || '5',
          sets: sIn?.value || '3',
          date: dIn?.value || '',
          customName: customIn?.value || ''
        }
      });
    };
    [wIn, rIn, sIn, dIn, customIn].forEach((el) => el?.addEventListener('input', savePrDraft));

    selEl?.addEventListener('change', () => {
      if (selEl.value === '__custom__') {
        customWrap?.classList.remove('hidden');
        customIn?.focus();
      } else {
        customWrap?.classList.add('hidden');
        FitStorage.saveUiState({ selectedLift: selEl.value });
        renderPrDashboard();
      }
    });

    document.getElementById('prLogForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const chosen = selEl?.value === '__custom__' ? (customIn?.value || '').trim() : selEl?.value;
      if (!chosen) return;
      const weightKg = Math.max(0.5, Number(wIn?.value || 0));
      const reps = Math.max(1, Math.round(Number(rIn?.value || 1)));
      const sets = Math.max(1, Math.round(Number(sIn?.value || 1)));
      const date = dIn?.value || new Date().toISOString().slice(0, 10);
      if (!weightKg) return;

      const res = FitStorage.logLiftProgress({ exercise: chosen, weightKg, reps, sets, date });
      FitStorage.saveUiState({ selectedLift: chosen, prDraft: { ...FitStorage.getUiState().prDraft, weight: '', customName: '' } });
      if (wIn) wIn.value = '';
      if (customIn) customIn.value = '';
      customWrap?.classList.add('hidden');
      renderPrDashboard();
      deps.showToast(res.isNewPR ? `Nowy rekord PR (${chosen}): ${res.est1RM} kg!` : `Zapisano wynik: ${weightKg} kg x ${reps}`);
    });

    setTrainingSubTab(ui.trainingSubTab || 'pr');
  }

  function renderTrainingTab() {
    const ui = FitStorage.getUiState();
    setTrainingSubTab(ui.trainingSubTab || 'pr');
  }

  return {
    openStrengthModal,
    openRawCookedModal,
    stopRestTimer,
    initTrainingTab,
    renderTrainingTab,
    setTrainingSubTab
  };
})();
