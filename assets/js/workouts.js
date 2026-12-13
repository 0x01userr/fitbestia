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
        const w = Math.max(1, Number(document.getElementById('stWeight').value || 1));
        const prRes = FitStorage.updatePersonalRecord(exercise, w, reps);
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

  return { openStrengthModal, openRawCookedModal, stopRestTimer };
})();
