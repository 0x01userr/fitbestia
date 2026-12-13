window.FitScanner = (function () {
  let html5Qr = null;
  let scanning = false;
  let onDecodedMealCallback = null;
  let onAddedDiaryCallback = null;
  let getSelectedDateCallback = () => new Date().toISOString().slice(0, 10);

  function showNotice(msg) {
    const el = document.getElementById('scannerNotice');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.innerHTML = '';
    } else {
      el.classList.remove('hidden');
      el.innerHTML = `${FitIcons.svg('bolt', 16)}<span>${escapeHtml(msg)}</span>`;
    }
  }

  function renderScanHistory() {
    const el = document.getElementById('scanHistoryList');
    if (!el) return;
    const history = FitStorage.getScanHistory();
    if (!history.length) {
      el.innerHTML = '<p class="muted-small">Brak historii — zeskanuj pierwszy produkt powyżej.</p>';
      return;
    }
    el.innerHTML = history.slice(0, 10).map((f, idx) => `
      <div class="meal-card" data-history-idx="${idx}" style="padding:10px 12px;">
        <div class="meal-card-top">
          <div>
            <div style="font-weight:700; font-size:13.5px;">${escapeHtml(f.name)}</div>
            <div class="muted-small">100g: ${Math.round(f.kcal_100g)} kcal · B ${f.protein_100g}g · W ${f.carbs_100g}g · T ${f.fat_100g}g</div>
          </div>
          <span class="badge kcal">${FitIcons.svg('plus', 11)} Dodaj</span>
        </div>
      </div>
    `).join('');

    el.querySelectorAll('[data-history-idx]').forEach((card) => {
      card.addEventListener('click', () => {
        const food = history[Number(card.dataset.historyIdx)];
        if (food) renderFoodResult(food, false);
      });
    });
  }

  async function stop() {
    const wrap = document.getElementById('qrReaderWrap');
    const idle = document.querySelector('.scanner-viewfinder-idle');
    const startBtn = document.getElementById('startScanBtn');
    const stopBtn = document.getElementById('stopScanBtn');
    if (html5Qr && scanning) {
      try {
        await html5Qr.stop();
        await html5Qr.clear();
      } catch {
      }
    }
    scanning = false;
    if (wrap) wrap.classList.add('hidden');
    if (idle) idle.classList.remove('hidden');
    if (startBtn) startBtn.classList.remove('hidden');
    if (stopBtn) stopBtn.classList.add('hidden');
  }

  async function start() {
    showNotice('');
    if (typeof Html5Qrcode === 'undefined') {
      showNotice('Biblioteka skanera jeszcze się ładuje lub brak połączenia z internetem. Wpisz kod ręcznie poniżej.');
      return;
    }

    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      showNotice('Kamera na iPhone i Androidzie wymaga połączenia HTTPS (np. GitHub Pages). Wpisz kod ręcznie poniżej.');
      return;
    }

    const wrap = document.getElementById('qrReaderWrap');
    const idle = document.querySelector('.scanner-viewfinder-idle');
    const startBtn = document.getElementById('startScanBtn');
    const stopBtn = document.getElementById('stopScanBtn');

    wrap.classList.remove('hidden');
    if (idle) idle.classList.add('hidden');
    startBtn.classList.add('hidden');
    stopBtn.classList.remove('hidden');

    try {
      html5Qr = new Html5Qrcode('qrReader', { verbose: false });
      scanning = true;
      await html5Qr.start(
        { facingMode: 'environment' },
        {
          fps: 10,
          qrbox: { width: 250, height: 170 },
          aspectRatio: 1.333
        },
        async (decodedText) => {
          await stop();
          handleCode(decodedText);
        },
        () => {}
      );
    } catch (err) {
      await stop();
      showNotice('Nie udało się uruchomić aparatu (' + (err?.message || 'brak uprawnień') + '). Sprawdź uprawnienia kamery w Safari/Chrome lub wpisz kod ręcznie.');
    }
  }

  function renderFoodResult(food, saveToHistory = true) {
    if (saveToHistory) {
      FitStorage.addScanHistory(food);
      renderScanHistory();
    }

    const card = document.getElementById('scanResultCard');
    card.classList.remove('hidden');

    const defaultGrams = Number(food.serving_g || 100);
    card.innerHTML = `
      <div class="section-head">
        <div>
          <h3>${escapeHtml(food.name)}</h3>
          <p class="muted-small">${escapeHtml(food.brand || 'Produkt')} · Kod: ${escapeHtml(food.barcode || '-')}</p>
        </div>
        <span class="badge kcal">${Math.round(food.kcal_100g)} kcal / 100g</span>
      </div>

      <div class="micro-strip">
        <span>Białko: <strong>${food.protein_100g}g</strong></span>
        <span>Węgle: <strong>${food.carbs_100g}g</strong></span>
        <span>Tłuszcz: <strong>${food.fat_100g}g</strong></span>
      </div>
      <div class="micro-strip" style="border-top:none; padding-top:4px; margin-top:2px;">
        <span>Błonnik: <strong>${food.fiber_100g || 0}g</strong></span>
        <span>Cukry: <strong>${food.sugar_100g || 0}g</strong></span>
        <span>Sól: <strong>${food.salt_100g || 0}g</strong></span>
      </div>

      <div class="calc-form">
        <div class="form-row two-col">
          <label class="field">
            <span>Ilość (gramy / ml)</span>
            <input id="scanGramsInput" type="number" min="1" max="3000" step="1" value="${defaultGrams}">
          </label>
          <label class="field">
            <span>Posiłek</span>
            <select id="scanSlotSelect">
              <option value="breakfast">Śniadanie</option>
              <option value="lunch" selected>Obiad</option>
              <option value="dinner">Kolacja</option>
              <option value="snack">Przekąska</option>
            </select>
          </label>
        </div>

        <div class="chips-row">
          <button class="chip-btn" type="button" data-preset-g="5">Łyżeczka (5g)</button>
          <button class="chip-btn" type="button" data-preset-g="15">Łyżka (15g)</button>
          <button class="chip-btn" type="button" data-preset-g="100">100g</button>
          <button class="chip-btn" type="button" data-preset-g="${defaultGrams}">Porcja (${defaultGrams}g)</button>
          <button class="chip-btn" type="button" data-preset-g="250">Szklanka (250g)</button>
        </div>

        <div id="scanDynamicMacros" class="calc-preview"></div>
        <button id="scanAddToDiaryBtn" class="btn-primary full" type="button">
          ${FitIcons.svg('plus', 15)}
          <span>Dodaj do dziennika</span>
        </button>
      </div>
    `;

    const gramsInput = document.getElementById('scanGramsInput');
    const preview = document.getElementById('scanDynamicMacros');

    function updatePreview() {
      const g = Math.max(1, Number(gramsInput.value || 100));
      const f = g / 100;
      const kcal = Math.round(food.kcal_100g * f);
      const p = Math.round(food.protein_100g * f * 10) / 10;
      const c = Math.round(food.carbs_100g * f * 10) / 10;
      const fat = Math.round(food.fat_100g * f * 10) / 10;
      preview.innerHTML = `
        <div class="stat-row"><span>Dla porcji <strong>${g} g</strong>:</span><strong class="accent-brand">${kcal} kcal</strong></div>
        <div class="calc-preview-grid">
          <div class="calc-kpi"><strong>${p} g</strong><span>Białko</span></div>
          <div class="calc-kpi"><strong>${c} g</strong><span>Węgle</span></div>
          <div class="calc-kpi"><strong>${fat} g</strong><span>Tłuszcz</span></div>
        </div>
      `;
    }

    updatePreview();
    gramsInput.addEventListener('input', updatePreview);
    card.querySelectorAll('[data-preset-g]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gramsInput.value = btn.dataset.presetG;
        updatePreview();
      });
    });

    document.getElementById('scanAddToDiaryBtn').addEventListener('click', async () => {
      const g = Math.max(1, Number(gramsInput.value || 100));
      const f = g / 100;
      const slot = document.getElementById('scanSlotSelect').value;
      await FitAPI.addDiaryEntry({
        entry_date: getSelectedDateCallback(),
        meal_slot: slot,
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
      if (onAddedDiaryCallback) onAddedDiaryCallback();
    });
  }

  function renderMissingProductForm(code) {
    const card = document.getElementById('scanResultCard');
    card.classList.remove('hidden');
    card.innerHTML = `
      <h3>Nie znaleziono kodu: ${escapeHtml(code)}</h3>
      <p class="muted-small" style="margin-top:4px;">Zapisz ten produkt lokalnie (na 100 g) — zostanie zapamiętany przy kolejnych skanach.</p>
      <form id="customBarcodeForm" class="stack-form">
        <label class="field"><span>Nazwa produktu</span><input id="cbName" required placeholder="Np. Baton proteinowy Fit"></label>
        <div class="form-row two-col">
          <label class="field"><span>Kcal / 100g</span><input id="cbKcal" type="number" step="0.1" required value="360"></label>
          <label class="field"><span>Białko / 100g</span><input id="cbProtein" type="number" step="0.1" required value="30"></label>
        </div>
        <div class="form-row two-col">
          <label class="field"><span>Węgle / 100g</span><input id="cbCarbs" type="number" step="0.1" required value="32"></label>
          <label class="field"><span>Tłuszcze / 100g</span><input id="cbFat" type="number" step="0.1" required value="10"></label>
        </div>
        <button class="btn-primary full" type="submit">Zapisz produkt i wybierz porcję</button>
      </form>
    `;

    document.getElementById('customBarcodeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const food = {
        barcode: code,
        name: document.getElementById('cbName').value.trim(),
        brand: 'Własny produkt',
        kcal_100g: Number(document.getElementById('cbKcal').value || 0),
        protein_100g: Number(document.getElementById('cbProtein').value || 0),
        carbs_100g: Number(document.getElementById('cbCarbs').value || 0),
        sugar_100g: 0,
        fat_100g: Number(document.getElementById('cbFat').value || 0),
        fiber_100g: 0,
        salt_100g: 0,
        serving_g: 100
      };
      FitStorage.saveCustomFood(food);
      renderFoodResult(food);
    });
  }

  async function handleCode(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    showNotice('');

    if (text.startsWith('fitbestia://meal/')) {
      const slug = text.replace('fitbestia://meal/', '').trim();
      if (onDecodedMealCallback) onDecodedMealCallback({ slug });
      return;
    }

    if (text.startsWith('{')) {
      try {
        const obj = JSON.parse(text);
        if (obj.type === 'meal') {
          if (onDecodedMealCallback) onDecodedMealCallback(obj);
          return;
        }
        if (obj.type === 'food') {
          renderFoodResult(obj);
          return;
        }
      } catch {
      }
    }

    const builtin = (FitMealsData.BUILTIN_FOODS || []).find((f) => f.barcode === text);
    if (builtin) {
      renderFoodResult(builtin);
      return;
    }

    const card = document.getElementById('scanResultCard');
    card.classList.remove('hidden');
    card.innerHTML = `<p class="muted-small">Wyszukiwanie kodu <strong>${escapeHtml(text)}</strong> w bazie produktów…</p>`;

    try {
      const food = await FitAPI.lookupBarcode(text);
      renderFoodResult(food);
    } catch {
      renderMissingProductForm(text);
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  return {
    init({ onMealQr, onAddedDiary, getSelectedDate }) {
      onDecodedMealCallback = onMealQr;
      onAddedDiaryCallback = onAddedDiary;
      getSelectedDateCallback = getSelectedDate;

      document.getElementById('startScanBtn')?.addEventListener('click', start);
      document.getElementById('stopScanBtn')?.addEventListener('click', stop);
      document.getElementById('manualBarcodeForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = document.getElementById('manualBarcodeInput').value.trim();
        if (val) handleCode(val);
      });

      document.querySelectorAll('[data-sample-code]').forEach((btn) => {
        btn.addEventListener('click', () => handleCode(btn.dataset.sampleCode));
      });
      document.querySelectorAll('[data-sample-qr]').forEach((btn) => {
        btn.addEventListener('click', () => handleCode(btn.dataset.sampleQr));
      });

      renderScanHistory();
    },
    stop,
    handleCode,
    renderScanHistory
  };
})();
