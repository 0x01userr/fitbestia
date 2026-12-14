window.FitMealPrep = (function () {
  const KNOWLEDGE_CARDS = [
    {
      id: 'protein-science',
      tag: 'Żywienie',
      title: 'Ile białka faktycznie potrzebujesz na redukcji vs masie?',
      summary: 'Na redukcji wyższe białko (2.0–2.4 g/kg) chroni tkankę mięśniową i zwiększa sytość. Na masie 1.7–2.1 g/kg w zupełności wystarcza.'
    },
    {
      id: 'water-weight',
      tag: 'Metabolizm',
      title: 'Dlaczego waga skacze o +0.8–1.5 kg po większym posiłku?',
      summary: 'Każdy 1 g glikogenu zmagazynowany w mięśniach wiąże ok. 3 g wody, a sód zwiększa objętość osocza. Oceniaj trend 7-dniowy, nigdy pojedynczy poranek.'
    },
    {
      id: 'raw-cooked',
      tag: 'Kuchnia',
      title: 'Zasada surowej wagi mięsa, ryżu i makaronu',
      summary: 'Wartość odżywcza na etykietach dotyczy produktu przed obróbką. 100g suchego ryżu daje ok. 280g ugotowanego, a 100g kurczaka traci ~26% wody.'
    },
    {
      id: 'rir-overload',
      tag: 'Trening',
      title: 'Jak działa RIR (Powtórzenia w Zapasie) i kiedy dokładać ciężar?',
      summary: 'Większość serii hipertroficznych kończ 1–2 powtórzenia przed załamaniem (RIR 1–2). Gdy zamkniesz górny zakres powtórzeń we wszystkich seriach — dołóż +2.5 kg.'
    },
    {
      id: 'deload-guide',
      tag: 'Regeneracja',
      title: 'Kiedy potrzebny jest Deload (tydzień roztrenowania)?',
      summary: 'Co 6–10 tygodni ciężkich treningów lub gdy Gotowość Trenera spadnie poniżej 55/100 obetnij objętość o 40% na 5–7 dni, zachowując zbliżony ciężar.'
    },
    {
      id: 'fiber-gut',
      tag: 'Zdrowie',
      title: 'Błonnik pokarmowy — złoty środek 14g na 1000 kcal',
      summary: 'Zbyt mała ilość błonnika pogarsza sytość i mikrobiom, ale gwałtowne przekraczanie 60g/dzień bez odpowiedniego nawodnienia powoduje wzdęcia.'
    }
  ];

  function aggregateBatchIngredients(selectedMeals, daysCount) {
    const map = new Map();
    const days = Math.max(1, Math.min(7, Number(daysCount || 3)));

    selectedMeals.forEach((meal) => {
      (meal.ingredients || []).forEach((ing) => {
        const key = (ing.name || '').trim().toLowerCase() + '|' + (ing.unit || 'g');
        const addGrams = Number(ing.grams || 0) * days;
        if (!map.has(key)) {
          map.set(key, {
            name: ing.name,
            grams: addGrams,
            unit: ing.unit || 'g',
            aisle: window.FitFoodsDB?.guessAisle ? FitFoodsDB.guessAisle(ing.name) : 'Produkty suche i zboża'
          });
        } else {
          map.get(key).grams += addGrams;
        }
      });
    });

    return Array.from(map.values()).map((it) => ({
      ...it,
      grams: Math.round(it.grams)
    }));
  }

  function estimateRawCookingNotes(ingredients) {
    const notes = [];
    ingredients.forEach((it) => {
      const n = it.name.toLowerCase();
      if (n.includes('kurczak') || n.includes('indyk') || n.includes('wołow')) {
        notes.push({
          title: it.name,
          rawKg: Math.round((it.grams / 1000) * 100) / 100,
          cookedG: Math.round(it.grams * 0.74),
          tip: 'Pokrój i zamarynuj w jednej dużej misce przed smażeniem partiami.'
        });
      } else if (n.includes('ryż') || n.includes('makaron') || n.includes('kasza')) {
        notes.push({
          title: it.name,
          rawKg: Math.round((it.grams / 1000) * 100) / 100,
          cookedG: Math.round(it.grams * 2.65),
          tip: 'Ugotuj w jednym garnku i podziel wagowo na równe pudełka.'
        });
      }
    });
    return notes.slice(0, 6);
  }

  function shiftIsoDate(iso, deltaDays) {
    const d = new Date(iso + 'T12:00:00');
    d.setDate(d.getDate() + deltaDays);
    return d.toISOString().slice(0, 10);
  }

  function openMealPrepModal({ allMeals, selectedDate, openModal, closeModal, showToast, onDiaryUpdated, onShopUpdated }) {
    const prepCandidates = (allMeals || []).filter(
      (m) => (m.tags || []).includes('Meal Prep') || m.category === 'lunch' || m.category === 'breakfast'
    );
    const ui = FitStorage.getUiState();
    let activeTab = 'batch';
    let daysCount = Number(ui.prepDays || 3);
    let chosenSlugs = new Set(
      (ui.prepSlugs && ui.prepSlugs.length ? ui.prepSlugs : prepCandidates.slice(0, 2).map((m) => m.slug))
    );

    function renderModal() {
      const selectedMeals = prepCandidates.filter((m) => chosenSlugs.has(m.slug));
      const agg = aggregateBatchIngredients(selectedMeals, daysCount);
      const rawNotes = estimateRawCookingNotes(agg);
      const totalPortions = selectedMeals.length * daysCount;
      const dailyKcal = Math.round(selectedMeals.reduce((s, m) => s + Number(m.kcal || 0), 0));
      const dailyProt = Math.round(selectedMeals.reduce((s, m) => s + Number(m.protein || 0), 0));

      openModal(`
        <div class="modal-header-row">
          <h2>Meal Prep & Baza Wiedzy PRO</h2>
        </div>
        <p class="muted-small">Ugotuj na zapas w 1 sesji i zaplanuj pudełka do przodu.</p>

        <div class="segmented-bar" style="margin:10px 0;">
          <button id="mpTabBatch" type="button" class="seg-btn ${activeTab === 'batch' ? 'active' : ''}">Batch Cooking</button>
          <button id="mpTabGuide" type="button" class="seg-btn ${activeTab === 'guide' ? 'active' : ''}">Baza Wiedzy PRO</button>
        </div>

        ${activeTab === 'batch' ? `
          <div class="detail-section">
            <div class="section-head">
              <strong>Na ile dni gotujesz?</strong>
              <div class="scale-pills">
                ${[2, 3, 4, 5].map((d) => `<button type="button" class="chip-btn ${daysCount === d ? 'active' : ''}" data-prep-days="${d}">${d} dni</button>`).join('')}
              </div>
            </div>
          </div>

          <div class="detail-section">
            <h3>Wybierz dania do pudełek (${selectedMeals.length} wybrano)</h3>
            <div class="quick-food-list" style="max-height:190px; overflow-y:auto; margin-top:6px;">
              ${prepCandidates.slice(0, 24).map((m) => {
                const picked = chosenSlugs.has(m.slug);
                return `
                  <label class="shop-item ${picked ? '' : ''}" style="border:1px solid ${picked ? 'rgba(255,59,78,0.5)' : 'var(--border)'}; background:${picked ? 'rgba(255,59,78,0.08)' : 'var(--bg-elevated)'};">
                    <input type="checkbox" data-prep-meal="${m.slug}" ${picked ? 'checked' : ''}>
                    <div style="flex:1; min-width:0;">
                      <strong style="font-size:12.5px; display:block;">${m.title}</strong>
                      <span class="muted-xs">${m.kcal} kcal · B ${m.protein}g · ${m.prepMinutes || 15} min</span>
                    </div>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <div class="detail-section">
            <div class="macro-big-grid">
              <div class="macro-big-card"><strong>${totalPortions}</strong><span>Pudełek łącznie</span></div>
              <div class="macro-big-card"><strong style="color:var(--brand-bright);">${dailyKcal}</strong><span>Kcal/dzień</span></div>
              <div class="macro-big-card"><strong style="color:var(--protein);">${dailyProt}g</strong><span>Białko/dzień</span></div>
              <div class="macro-big-card"><strong>${agg.length}</strong><span>Składników</span></div>
            </div>
          </div>

          ${rawNotes.length ? `
            <div class="detail-section">
              <h3>Kalkulacja garów (surowe przed ugotowaniem)</h3>
              <div class="recipe-steps">
                ${rawNotes.map((n) => `
                  <div class="step-item" style="flex-direction:column; gap:2px;">
                    <div style="display:flex; justify-content:space-between; width:100%;">
                      <strong>${n.title}</strong>
                      <span style="color:var(--emerald); font-weight:800;">${n.rawKg} kg surowe -> ~${n.cookedG}g po</span>
                    </div>
                    <span class="muted-xs">${n.tip}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="form-row two-col" style="margin-top:12px;">
            <button id="mpAddShopBtn" type="button" class="btn-secondary">${FitIcons.svg('cart', 14)} <span>Lista zakupów (${agg.length})</span></button>
            <button id="mpInsertDaysBtn" type="button" class="btn-primary">${FitIcons.svg('calendar', 14)} <span>Rozpisz na ${daysCount} dni</span></button>
          </div>
        ` : `
          <div class="recipe-steps" style="margin-top:6px;">
            ${KNOWLEDGE_CARDS.map((card) => `
              <div class="card" style="padding:12px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <span class="badge sky">${card.tag}</span>
                </div>
                <strong style="font-size:13.5px; display:block; margin-bottom:4px;">${card.title}</strong>
                <p class="muted-small">${card.summary}</p>
              </div>
            `).join('')}
          </div>
        `}
      `);

      document.getElementById('mpTabBatch')?.addEventListener('click', () => {
        activeTab = 'batch';
        renderModal();
      });
      document.getElementById('mpTabGuide')?.addEventListener('click', () => {
        activeTab = 'guide';
        renderModal();
      });

      document.querySelectorAll('[data-prep-days]').forEach((btn) => {
        btn.addEventListener('click', () => {
          daysCount = Number(btn.dataset.prepDays);
          FitStorage.saveUiState({ prepDays: daysCount });
          renderModal();
        });
      });

      document.querySelectorAll('[data-prep-meal]').forEach((cb) => {
        cb.addEventListener('change', () => {
          const slug = cb.dataset.prepMeal;
          if (cb.checked) chosenSlugs.add(slug);
          else chosenSlugs.delete(slug);
          FitStorage.saveUiState({ prepSlugs: Array.from(chosenSlugs) });
          renderModal();
        });
      });

      document.getElementById('mpAddShopBtn')?.addEventListener('click', () => {
        if (!agg.length) {
          showToast('Wybierz co najmniej jeden posiłek do pudełek.');
          return;
        }
        FitStorage.addShoppingItems(agg);
        if (onShopUpdated) onShopUpdated();
        showToast(`Dodano ${agg.length} składników (na ${daysCount} dni) do zakupów!`);
      });

      document.getElementById('mpInsertDaysBtn')?.addEventListener('click', async () => {
        if (!selectedMeals.length) {
          showToast('Wybierz przynajmniej 1 przepis.');
          return;
        }
        const baseDate = selectedDate || new Date().toISOString().slice(0, 10);
        for (let dOffset = 0; dOffset < daysCount; dOffset++) {
          const targetDate = shiftIsoDate(baseDate, dOffset);
          for (const meal of selectedMeals) {
            const totalGrams = (meal.ingredients || []).reduce((s, x) => s + Number(x.grams || 0), 0) || 320;
            await FitAPI.addDiaryEntry({
              entry_date: targetDate,
              meal_slot: meal.category === 'breakfast' ? 'breakfast' : meal.category === 'dinner' ? 'dinner' : 'lunch',
              name: `${meal.title} (Prep)`,
              brand: 'Meal Prep FitBestia',
              grams: totalGrams,
              kcal: meal.kcal,
              protein_g: meal.protein,
              carbs_g: meal.carbs,
              sugar_g: Math.round(meal.carbs * 0.12),
              fat_g: meal.fat,
              fiber_g: meal.fiber || 5,
              salt_g: 0.8
            });
          }
        }
        if (onDiaryUpdated) await onDiaryUpdated();
        closeModal();
        showToast(`Rozpisano ${totalPortions} pudełek Meal Prep na kolejne ${daysCount} dni!`);
      });
    }

    renderModal();
  }

  return {
    KNOWLEDGE_CARDS,
    aggregateBatchIngredients,
    estimateRawCookingNotes,
    openMealPrepModal
  };
})();
