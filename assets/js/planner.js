window.FitPlanner = (function () {
  const DAYS_PL = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

  const ALLERGEN_KEYWORDS = {
    lactose: ['skyr', 'mleko', 'ser', 'twarog', 'twaróg', 'jogurt', 'feta', 'mozzarella', 'parmezan', 'maslo', 'masło', 'kefir', 'bieluch', 'whey', 'kvarg', 'ricotta', 'halloumi', 'mascarpone', 'serek'],
    gluten: ['makaron', 'chleb', 'bulka', 'bułka', 'tortilla', 'płatki owsiane', 'platki owsiane', 'pszen', 'gnocchi', 'maka', 'mąka', 'kuskus', 'bulgur', 'bajgiel', 'bagietka', 'tost'],
    eggs: ['jajk', 'jajeczn', 'omlet', 'białko jaja', 'szakszuka'],
    nuts: ['orzech', 'migdał', 'migdal', 'pistacj', 'nerkow', 'pekan', 'laskow', 'maslo orzechowe', 'masło orzechowe'],
    fish: ['łosoś', 'losos', 'dorsz', 'tuńczyk', 'tunczyk', 'krewetk', 'makrela', 'śledź', 'pstrąg', 'sardyn'],
    meat: ['kurczak', 'indyk', 'wołow', 'wolow', 'wieprz', 'polędwic', 'poledwic', 'szynk', 'kabanos', 'boczek', 'schab', 'mięs']
  };

  function norm(s) {
    if (window.FitFoodsDB?.normalizeText) return window.FitFoodsDB.normalizeText(s);
    return String(s || '').toLowerCase().trim();
  }

  function getSlotSchema(mealsPerDay) {
    const count = Number(mealsPerDay || 4);
    if (count === 3) {
      return [
        { slot: 'breakfast', diarySlot: 'breakfast', label: 'Śniadanie', categories: ['breakfast'], pct: 0.30 },
        { slot: 'lunch', diarySlot: 'lunch', label: 'Obiad', categories: ['lunch'], pct: 0.42 },
        { slot: 'dinner', diarySlot: 'dinner', label: 'Kolacja', categories: ['dinner'], pct: 0.28 }
      ];
    }
    if (count === 5) {
      return [
        { slot: 'breakfast', diarySlot: 'breakfast', label: 'Śniadanie', categories: ['breakfast'], pct: 0.23 },
        { slot: 'snack2', diarySlot: 'snack', label: 'II Śniadanie', categories: ['snack', 'breakfast', 'shake'], pct: 0.14 },
        { slot: 'lunch', diarySlot: 'lunch', label: 'Obiad', categories: ['lunch'], pct: 0.32 },
        { slot: 'snack', diarySlot: 'snack', label: 'Przekąska / Shake', categories: ['shake', 'snack'], pct: 0.11 },
        { slot: 'dinner', diarySlot: 'dinner', label: 'Kolacja', categories: ['dinner'], pct: 0.20 }
      ];
    }
    return [
      { slot: 'breakfast', diarySlot: 'breakfast', label: 'Śniadanie', categories: ['breakfast'], pct: 0.25 },
      { slot: 'lunch', diarySlot: 'lunch', label: 'Obiad', categories: ['lunch'], pct: 0.36 },
      { slot: 'dinner', diarySlot: 'dinner', label: 'Kolacja', categories: ['dinner'], pct: 0.24 },
      { slot: 'snack', diarySlot: 'snack', label: 'Przekąska / Shake', categories: ['snack', 'shake'], pct: 0.15 }
    ];
  }

  function hasAllergen(meal, exclusions) {
    if (!exclusions || exclusions.length === 0) return false;
    const explicit = meal.allergens || [];
    const blob = norm(
      meal.title + ' ' +
      (meal.ingredients || []).map((i) => i.name).join(' ') + ' ' +
      (meal.tags || []).join(' ')
    );

    return exclusions.some((exKey) => {
      if (explicit.includes(exKey)) return true;
      const keys = ALLERGEN_KEYWORDS[exKey] || [];
      return keys.some((k) => blob.includes(norm(k)));
    });
  }

  function filterMealsPool(allMeals, options = {}) {
    const exclusions = [...(options.exclusions || [])];
    const mode = options.dietMode || 'balanced';
    const maxPrep = Number(options.maxPrep || 0) || (mode === 'quick' ? 15 : 0);

    if (mode === 'vegetarian' && !exclusions.includes('meat')) exclusions.push('meat');
    if (mode === 'vegan') {
      if (!exclusions.includes('meat')) exclusions.push('meat');
      if (!exclusions.includes('fish')) exclusions.push('fish');
      if (!exclusions.includes('lactose')) exclusions.push('lactose');
      if (!exclusions.includes('eggs')) exclusions.push('eggs');
    }

    const noAllergens = (allMeals || []).filter((m) => !hasAllergen(m, exclusions));
    const base = noAllergens.length >= 6 ? noAllergens : (allMeals || []);

    const filtered = base.filter((m) => {
      if (maxPrep > 0 && Number(m.prepMinutes || 15) > maxPrep) return false;
      if (mode === 'high_protein') {
        const pRatio = (Number(m.protein || 0) * 4) / Math.max(1, Number(m.kcal || 1));
        return pRatio >= 0.25 || Number(m.protein || 0) >= 32;
      }
      if (mode === 'low_carb') {
        const cRatio = (Number(m.carbs || 0) * 4) / Math.max(1, Number(m.kcal || 1));
        return cRatio <= 0.30 || Number(m.carbs || 0) <= 28;
      }
      if (mode === 'meal_prep') {
        return (m.tags || []).some((t) => norm(t).includes('prep')) || ['lunch', 'dinner'].includes(m.category);
      }
      if (mode === 'cut') {
        return Number(m.kcal || 0) <= 560 || (Number(m.protein || 0) * 4) / Math.max(1, Number(m.kcal || 1)) >= 0.26;
      }
      if (mode === 'bulk') {
        return Number(m.kcal || 0) >= 420 || m.category === 'shake';
      }
      return true;
    });

    return {
      preferred: filtered.length >= 8 ? filtered : base,
      fallback: base
    };
  }

  function scaleMeal(meal, scale, slotMeta = {}) {
    const s = Math.max(0.5, Math.min(2.4, Math.round(scale * 20) / 20));
    return {
      slot: slotMeta.slot || meal.category,
      diarySlot: slotMeta.diarySlot || (['breakfast', 'lunch', 'dinner', 'snack'].includes(meal.category) ? meal.category : 'snack'),
      slotLabel: slotMeta.label || meal.category,
      targetPct: slotMeta.pct || 0.25,
      locked: Boolean(slotMeta.locked),
      slug: meal.slug,
      title: meal.title,
      dish: meal.dish,
      category: meal.category,
      prepMinutes: meal.prepMinutes || 15,
      scale: s,
      baseMeal: meal,
      kcal: Math.round(Number(meal.kcal || 0) * s),
      protein: Math.round(Number(meal.protein || 0) * s * 10) / 10,
      carbs: Math.round(Number(meal.carbs || 0) * s * 10) / 10,
      fat: Math.round(Number(meal.fat || 0) * s * 10) / 10,
      fiber: Math.round(Number(meal.fiber || 0) * s * 10) / 10,
      ingredients: (meal.ingredients || []).map((ing) => ({
        name: ing.name,
        grams: Math.round(Number(ing.grams || 0) * s * 10) / 10,
        unit: ing.unit || 'g'
      }))
    };
  }

  function computeTotals(items, targets = {}) {
    const sums = items.reduce(
      (acc, m) => {
        acc.kcal += Number(m.kcal || 0);
        acc.protein += Number(m.protein || 0);
        acc.carbs += Number(m.carbs || 0);
        acc.fat += Number(m.fat || 0);
        acc.fiber += Number(m.fiber || 0);
        acc.prepMinutes += Number(m.prepMinutes || 10);
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, prepMinutes: 0 }
    );

    sums.kcal = Math.round(sums.kcal);
    sums.protein = Math.round(sums.protein);
    sums.carbs = Math.round(sums.carbs);
    sums.fat = Math.round(sums.fat);
    sums.fiber = Math.round(sums.fiber);

    const tKcal = Math.max(800, Number(targets.kcal || 2200));
    const tProt = Math.max(40, Number(targets.protein || 150));
    const kcalDelta = sums.kcal - tKcal;
    const kcalErrPct = Math.abs(kcalDelta) / tKcal;
    const protCoverage = Math.min(1.2, sums.protein / tProt);
    const protScore = Math.max(0, 1 - Math.abs(1 - protCoverage));
    const accuracyPct = Math.max(0, Math.min(100, Math.round((1 - kcalErrPct * 0.85 - (1 - protScore) * 0.15) * 100)));

    return {
      ...sums,
      kcalDelta,
      proteinDelta: sums.protein - Math.round(targets.protein || sums.protein),
      carbsDelta: sums.carbs - Math.round(targets.carbs || sums.carbs),
      fatDelta: sums.fat - Math.round(targets.fat || sums.fat),
      accuracyPct
    };
  }

  function optimizeScalesForPlan(rawSlots, targets) {
    const tKcal = Math.max(1200, Number(targets.kcal || 2200));
    const tProt = Math.max(40, Number(targets.protein || Math.round((tKcal * 0.27) / 4)));
    const scales = rawSlots.map((slot) => {
      if (slot.locked) return Number(slot.scale || 1);
      const desiredSlotKcal = tKcal * (slot.pct || 0.25);
      const rawKcal = Math.max(120, Number(slot.meal.kcal || 400));
      return Math.max(0.65, Math.min(2.15, desiredSlotKcal / rawKcal));
    });

    const unlockedIdx = rawSlots.map((s, idx) => (!s.locked ? idx : -1)).filter((i) => i >= 0);

    for (let pass = 0; pass < 3; pass++) {
      const lockedKcal = rawSlots.reduce((sum, s, i) => (s.locked ? sum + s.meal.kcal * scales[i] : sum), 0);
      const unlockedRawKcal = unlockedIdx.reduce((sum, i) => sum + rawSlots[i].meal.kcal * scales[i], 0);
      if (unlockedIdx.length > 0 && unlockedRawKcal > 50) {
        const needed = Math.max(200, tKcal - lockedKcal);
        const factor = needed / unlockedRawKcal;
        unlockedIdx.forEach((i) => {
          scales[i] = Math.max(0.65, Math.min(2.25, scales[i] * factor));
        });
      }
    }

    const snapped = scales.map((s, i) => (rawSlots[i].locked ? s : Math.round(s * 20) / 20));

    function currentKcal(arr) {
      return Math.round(rawSlots.reduce((sum, s, i) => sum + Number(s.meal.kcal || 0) * arr[i], 0));
    }

    function currentProtein(arr) {
      return rawSlots.reduce((sum, s, i) => sum + Number(s.meal.protein || 0) * arr[i], 0);
    }

    for (let iter = 0; iter < 18 && unlockedIdx.length > 0; iter++) {
      const curK = currentKcal(snapped);
      const gap = tKcal - curK;
      if (Math.abs(gap) <= 18) break;

      const step = gap > 0 ? 0.05 : -0.05;
      let bestIdx = -1;
      let bestLoss = Infinity;

      unlockedIdx.forEach((i) => {
        const cand = Math.round((snapped[i] + step) * 20) / 20;
        if (cand < 0.65 || cand > 2.25) return;
        const copy = [...snapped];
        copy[i] = cand;
        const kErr = Math.abs(tKcal - currentKcal(copy));
        const pErr = Math.abs(tProt - currentProtein(copy)) * 3.2;
        const devPenalty = Math.abs(cand - 1.0) * 18;
        const loss = kErr + pErr + devPenalty;
        if (loss < bestLoss) {
          bestLoss = loss;
          bestIdx = i;
        }
      });

      if (bestIdx >= 0) snapped[bestIdx] = Math.round((snapped[bestIdx] + step) * 20) / 20;
      else break;
    }

    return rawSlots.map((slot, idx) => scaleMeal(slot.meal, snapped[idx], slot));
  }

  function primaryProteinSignature(meal) {
    const t = norm(meal.title);
    if (t.includes('kurczak')) return 'chicken';
    if (t.includes('losos') || t.includes('łosoś')) return 'salmon';
    if (t.includes('tunczyk') || t.includes('tuńczyk')) return 'tuna';
    if (t.includes('wolow') || t.includes('wołow') || t.includes('burger')) return 'beef';
    if (t.includes('indyk')) return 'turkey';
    if (t.includes('jaj')) return 'eggs';
    if (t.includes('skyr') || t.includes('twarog') || t.includes('twaróg')) return 'dairy';
    if (t.includes('tofu')) return 'tofu';
    return meal.slug;
  }

  function buildOptimizedDayPlan(profile, allMeals, options = {}) {
    const targetKcal = Math.max(1200, Number(options.targetKcal || profile.target_kcal || 2200));
    const targetProtein = Math.max(50, Number(options.targetProtein || profile.target_protein_g || Math.round(targetKcal * 0.27 / 4)));
    const targetCarbs = Math.max(30, Number(options.targetCarbs || profile.target_carbs_g || Math.round(targetKcal * 0.43 / 4)));
    const targetFat = Math.max(25, Number(options.targetFat || profile.target_fat_g || Math.round(targetKcal * 0.28 / 9)));
    const mealsPerDay = Number(options.mealsPerDay || profile.meals_per_day || 4);

    const targets = { kcal: targetKcal, protein: targetProtein, carbs: targetCarbs, fat: targetFat };
    const schema = getSlotSchema(mealsPerDay);
    const { preferred, fallback } = filterMealsPool(allMeals, options);
    const avoidSlugs = new Set(options.avoidSlugs || []);
    const lockedItems = options.lockedItems || {};

    function poolForCategories(cats) {
      let matches = preferred.filter((m) => cats.includes(m.category) && !avoidSlugs.has(m.slug));
      if (matches.length < 3) matches = preferred.filter((m) => cats.includes(m.category));
      if (matches.length === 0) matches = fallback.filter((m) => cats.includes(m.category));
      if (matches.length === 0) matches = fallback;
      return matches;
    }

    const pools = schema.map((s) => poolForCategories(s.categories));
    const seed = Number(options.seed ?? Math.floor(Math.random() * 1000));

    let bestItems = null;
    let bestScore = Infinity;

    for (let attempt = 0; attempt < 64; attempt++) {
      const usedSlugs = new Set();
      const usedProteins = {};
      const chosenRaw = [];

      schema.forEach((slotDef, idx) => {
        const locked = lockedItems[slotDef.slot];
        if (locked && locked.baseMeal) {
          usedSlugs.add(locked.baseMeal.slug);
          const sig = primaryProteinSignature(locked.baseMeal);
          usedProteins[sig] = (usedProteins[sig] || 0) + 1;
          chosenRaw.push({
            ...slotDef,
            locked: true,
            scale: locked.scale || 1,
            meal: locked.baseMeal
          });
          return;
        }

        const pool = pools[idx];
        const freshPool = pool.filter((m) => !usedSlugs.has(m.slug));
        const usable = freshPool.length ? freshPool : pool;
        const pickIdx = (seed + attempt * (idx * 7 + 3) + idx * 13 + Math.floor(Math.random() * usable.length)) % usable.length;
        const meal = usable[pickIdx];
        usedSlugs.add(meal.slug);
        const sig = primaryProteinSignature(meal);
        usedProteins[sig] = (usedProteins[sig] || 0) + 1;
        chosenRaw.push({
          ...slotDef,
          locked: false,
          scale: 1,
          meal
        });
      });

      const scaledItems = optimizeScalesForPlan(chosenRaw, targets);
      const totals = computeTotals(scaledItems, targets);

      const kcalRatioErr = Math.abs(totals.kcal - targetKcal) / targetKcal;
      const protRatioErr = Math.abs(totals.protein - targetProtein) / targetProtein;
      const carbsRatioErr = Math.abs(totals.carbs - targetCarbs) / targetCarbs;
      const fatRatioErr = Math.abs(totals.fat - targetFat) / targetFat;
      const scaleSpread = scaledItems.reduce((s, x) => s + Math.abs(x.scale - 1.05), 0);
      const proteinRepeats = Object.values(usedProteins).reduce((s, cnt) => s + Math.max(0, cnt - 1), 0);

      const loss = kcalRatioErr * 140 + protRatioErr * 80 + carbsRatioErr * 24 + fatRatioErr * 24 + scaleSpread * 4 + proteinRepeats * 18;
      if (loss < bestScore) {
        bestScore = loss;
        bestItems = scaledItems;
      }
    }

    const items = bestItems || schema.map((s, idx) => scaleMeal(pools[idx][0], 1, s));
    const totals = computeTotals(items, targets);
    return { items, totals, targets, mealsPerDay, dietMode: options.dietMode || 'balanced', exclusions: options.exclusions || [] };
  }

  function rebalancePlanItems(items, targets) {
    const rawSlots = items.map((it) => ({
      slot: it.slot,
      diarySlot: it.diarySlot,
      label: it.slotLabel,
      pct: it.targetPct || 0.25,
      locked: Boolean(it.locked),
      scale: it.scale,
      meal: it.baseMeal || it
    }));
    const rebalanced = optimizeScalesForPlan(rawSlots, targets);
    return {
      items: rebalanced,
      totals: computeTotals(rebalanced, targets)
    };
  }

  function getReplacementCandidates(currentItem, allMeals, existingItems, options = {}) {
    const targetSlotKcal = Math.max(180, currentItem.kcal);
    const { preferred } = filterMealsPool(allMeals, options);
    const used = new Set((existingItems || []).map((x) => x.slug).filter((s) => s !== currentItem.slug));
    const sameCat = preferred.filter((m) => m.category === currentItem.category && m.slug !== currentItem.slug);
    const pool = sameCat.length >= 4 ? sameCat : preferred.filter((m) => m.slug !== currentItem.slug);

    return pool
      .map((meal) => {
        const optimalScale = Math.max(0.65, Math.min(2.15, Math.round((targetSlotKcal / Math.max(100, meal.kcal)) * 20) / 20));
        const preview = scaleMeal(meal, optimalScale, {
          slot: currentItem.slot,
          diarySlot: currentItem.diarySlot,
          label: currentItem.slotLabel,
          pct: currentItem.targetPct
        });
        const repeatPenalty = used.has(meal.slug) ? 200 : 0;
        const scaleDist = Math.abs(optimalScale - 1) * 40;
        const kcalDiff = Math.abs(preview.kcal - targetSlotKcal);
        return {
          meal,
          preview,
          score: repeatPenalty + scaleDist + kcalDiff * 0.3
        };
      })
      .sort((a, b) => a.score - b.score)
      .slice(0, 8);
  }

  function generateWeeklyPlan(profile, allMeals, options = {}) {
    const targetKcal = Math.max(1200, Number(options.targetKcal || profile.target_kcal || 2200));
    const mealsPerDay = Number(options.mealsPerDay || profile.meals_per_day || 4);
    const targetProtein = Math.max(50, Number(options.targetProtein || profile.target_protein_g || Math.round(targetKcal * 0.27 / 4)));
    const targetCarbs = Math.max(30, Number(options.targetCarbs || profile.target_carbs_g || Math.round(targetKcal * 0.43 / 4)));
    const targetFat = Math.max(25, Number(options.targetFat || profile.target_fat_g || Math.round(targetKcal * 0.28 / 9)));
    const offset = Math.floor(Math.random() * 50);

    let prevSlugs = [];
    const days = DAYS_PL.map((dayName, idx) => {
      const plan = buildOptimizedDayPlan(profile, allMeals, {
        ...options,
        targetKcal,
        targetProtein,
        targetCarbs,
        targetFat,
        mealsPerDay,
        seed: idx * 31 + offset,
        avoidSlugs: prevSlugs
      });
      prevSlugs = plan.items.filter((x) => ['lunch', 'dinner'].includes(x.slot)).map((x) => x.slug);
      return {
        dayIndex: idx,
        dayName,
        items: plan.items,
        totals: plan.totals,
        targets: plan.targets
      };
    });

    return {
      generatedAt: new Date().toISOString(),
      templateTitle: options.templateTitle || 'Plan osobisty PRO',
      dietMode: options.dietMode || 'balanced',
      exclusions: options.exclusions || [],
      mealsPerDay,
      targetKcal,
      targetProtein,
      targetCarbs,
      targetFat,
      days
    };
  }

  function rerollSingleDay(weeklyPlan, dayIndex, profile, allMeals) {
    if (!weeklyPlan || !weeklyPlan.days || !weeklyPlan.days[dayIndex]) return weeklyPlan;
    const prevIdx = dayIndex > 0 ? dayIndex - 1 : -1;
    const avoidSlugs = prevIdx >= 0
      ? weeklyPlan.days[prevIdx].items.filter((x) => ['lunch', 'dinner'].includes(x.slot)).map((x) => x.slug)
      : [];

    const nextDay = buildOptimizedDayPlan(profile, allMeals, {
      targetKcal: weeklyPlan.targetKcal,
      targetProtein: weeklyPlan.targetProtein,
      targetCarbs: weeklyPlan.targetCarbs,
      targetFat: weeklyPlan.targetFat,
      mealsPerDay: weeklyPlan.mealsPerDay || profile.meals_per_day || 4,
      dietMode: weeklyPlan.dietMode || 'balanced',
      exclusions: weeklyPlan.exclusions || [],
      avoidSlugs,
      seed: Math.floor(Math.random() * 999)
    });

    const days = [...weeklyPlan.days];
    days[dayIndex] = {
      dayIndex,
      dayName: days[dayIndex].dayName,
      items: nextDay.items,
      totals: nextDay.totals,
      targets: nextDay.targets
    };
    return { ...weeklyPlan, days };
  }

  function recommendForRemaining({ remainingKcal, remainingProtein, allMeals }) {
    const remK = Math.max(150, Number(remainingKcal || 400));
    const remP = Math.max(0, Number(remainingProtein || 30));

    return (allMeals || [])
      .map((meal) => {
        const kcalDiff = Math.abs(meal.kcal - remK);
        const fits = meal.kcal <= remK + 60;
        const proteinScore = Math.min(remP + 10, meal.protein) * 3;
        const score = (fits ? 120 : 0) + proteinScore - kcalDiff * 0.25;
        return { meal, score, fits };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((x) => x.meal);
  }

  function calculateDayScore({ eatenKcal, targetKcal, proteinG, targetProteinG, fiberG, targetFiberG, waterMl, targetWaterMl, workoutsCount, steps }) {
    if (eatenKcal <= 0 && waterMl <= 0 && workoutsCount <= 0 && steps <= 0) {
      return { score: 0, label: 'Rozpocznij dzień', color: '#8490a7' };
    }

    let kcalPts = 0;
    if (eatenKcal > 0) {
      const ratio = eatenKcal / Math.max(1, targetKcal);
      const dev = Math.abs(1 - ratio);
      kcalPts = Math.max(0, Math.round(40 * (1 - dev * 2.2)));
    }

    const protPts = Math.min(25, Math.round((proteinG / Math.max(1, targetProteinG)) * 25));
    const waterPts = Math.min(15, Math.round((waterMl / Math.max(500, targetWaterMl)) * 15));
    const fiberPts = Math.min(10, Math.round((fiberG / Math.max(10, targetFiberG)) * 10));
    const actPts = workoutsCount > 0 || steps >= 7000 ? 10 : Math.min(8, Math.round((steps / 7000) * 8));

    const score = Math.min(100, kcalPts + protPts + waterPts + fiberPts + actPts);
    let label = 'Dobry start';
    let color = '#fbbf24';
    if (score >= 85) {
      label = 'Forma Bestii';
      color = '#22c55e';
    } else if (score >= 65) {
      label = 'Solidny dzień';
      color = '#38bdf8';
    } else if (score < 40) {
      label = 'Uzupełnij cele';
      color = '#ff2e42';
    }
    return { score, label, color };
  }

  function calculateStreak(allDiary) {
    let streak = 0;
    const cursor = new Date();
    const todayKey = new Date(cursor.getTime() - cursor.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (!Array.isArray(allDiary[todayKey]) || allDiary[todayKey].length === 0) {
      cursor.setDate(cursor.getDate() - 1);
    }
    for (let i = 0; i < 90; i++) {
      const key = new Date(cursor.getTime() - cursor.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      if (Array.isArray(allDiary[key]) && allDiary[key].length > 0) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  return {
    DAYS_PL,
    getSlotSchema,
    filterMealsPool,
    scaleMeal,
    computeTotals,
    buildOptimizedDayPlan,
    rebalancePlanItems,
    getReplacementCandidates,
    generateWeeklyPlan,
    rerollSingleDay,
    recommendForRemaining,
    calculateDayScore,
    calculateStreak
  };
})();
