window.FitPlanner = (function () {
  const DAYS_PL = ['Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 'Piątek', 'Sobota', 'Niedziela'];

  function scaleMeal(meal, scale) {
    const s = Math.round(scale * 20) / 20;
    return {
      slug: meal.slug,
      title: meal.title,
      dish: meal.dish,
      category: meal.category,
      scale: s,
      kcal: Math.round(meal.kcal * s),
      protein: Math.round(meal.protein * s * 10) / 10,
      carbs: Math.round(meal.carbs * s * 10) / 10,
      fat: Math.round(meal.fat * s * 10) / 10,
      fiber: Math.round((meal.fiber || 0) * s * 10) / 10,
      ingredients: (meal.ingredients || []).map((ing) => ({
        name: ing.name,
        grams: Math.round(ing.grams * s * 10) / 10,
        unit: ing.unit || 'g'
      }))
    };
  }

  function buildDayMenu(allMeals, targetKcal, daySeed, mealsPerDay = 4, maxPrep = null) {
    const poolBase = maxPrep ? allMeals.filter((m) => Number(m.prepMinutes || 15) <= maxPrep) : allMeals;
    const breakfasts = poolBase.filter((m) => m.category === 'breakfast');
    const lunches = poolBase.filter((m) => m.category === 'lunch');
    const dinners = poolBase.filter((m) => m.category === 'dinner');
    const snacks = poolBase.filter((m) => m.category === 'snack');
    const shakes = poolBase.filter((m) => m.category === 'shake');

    const safeB = breakfasts.length ? breakfasts : allMeals.filter((m) => m.category === 'breakfast');
    const safeL = lunches.length ? lunches : allMeals.filter((m) => m.category === 'lunch');
    const safeD = dinners.length ? dinners : allMeals.filter((m) => m.category === 'dinner');
    const safeS = snacks.length ? snacks : allMeals.filter((m) => m.category === 'snack');
    const safeSh = shakes.length ? shakes : allMeals.filter((m) => m.category === 'shake' || m.category === 'snack');

    let best = null;
    let bestDiff = Infinity;

    for (let i = 0; i < 40; i++) {
      const b = safeB[(daySeed + i) % safeB.length] || allMeals[0];
      const l = safeL[(daySeed * 2 + i * 3) % safeL.length] || allMeals[0];
      const d = safeD[(daySeed * 3 + i * 5) % safeD.length] || allMeals[0];
      const s = safeS[(daySeed + i * 2) % safeS.length] || allMeals[0];
      const sh = mealsPerDay === 5 ? (safeSh[(daySeed * 2 + i) % safeSh.length] || s) : null;
      const rawSum = b.kcal + l.kcal + d.kcal + s.kcal + (sh ? sh.kcal : 0);
      const diff = Math.abs(rawSum - targetKcal);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = { b, l, d, s, sh, rawSum };
      }
    }

    let scale = targetKcal / Math.max(800, best.rawSum);
    scale = Math.max(0.75, Math.min(1.55, scale));

    const items = [
      { slot: 'breakfast', slotLabel: 'Śniadanie', ...scaleMeal(best.b, scale) },
      { slot: 'lunch', slotLabel: 'Obiad', ...scaleMeal(best.l, scale) },
      { slot: 'dinner', slotLabel: 'Kolacja', ...scaleMeal(best.d, scale) },
      { slot: 'snack', slotLabel: 'Przekąska', ...scaleMeal(best.s, scale) }
    ];

    if (best.sh) {
      items.push({ slot: 'snack', slotLabel: 'Koktajl / II Przekąska', ...scaleMeal(best.sh, scale) });
    }

    const totals = items.reduce(
      (acc, m) => {
        acc.kcal += m.kcal;
        acc.protein += m.protein;
        acc.carbs += m.carbs;
        acc.fat += m.fat;
        acc.fiber += m.fiber;
        return acc;
      },
      { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );

    return { items, totals };
  }

  function generateWeeklyPlan(profile, allMeals, options = {}) {
    const targetKcal = Math.max(1200, Number(options.targetKcal || profile.target_kcal || 2200));
    const mealsPerDay = Number(profile.meals_per_day || 4) === 5 ? 5 : 4;
    const maxPrep = options.maxPrep || null;
    const offset = Math.floor(Math.random() * 12);

    const days = DAYS_PL.map((dayName, idx) => {
      const menu = buildDayMenu(allMeals, targetKcal, idx + offset, mealsPerDay, maxPrep);
      return {
        dayIndex: idx,
        dayName,
        ...menu
      };
    });

    return {
      generatedAt: new Date().toISOString(),
      templateTitle: options.templateTitle || 'Plan osobisty',
      targetKcal,
      days
    };
  }

    function recommendForRemaining({ remainingKcal, remainingProtein, allMeals }) {
    const remK = Math.max(150, Number(remainingKcal || 400));
    const remP = Math.max(0, Number(remainingProtein || 30));

    return allMeals
      .map((meal) => {
        const kcalDiff = Math.abs(meal.kcal - remK);
        const fits = meal.kcal <= remK + 60;
        const proteinScore = Math.min(remP + 10, meal.protein) * 3;
        const score = (fits ? 120 : 0) + proteinScore - kcalDiff * 0.25;
        return { meal, score, fits };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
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

  return { generateWeeklyPlan, recommendForRemaining, calculateDayScore, calculateStreak };
})();
