window.FitCalculator = (function () {
  const STANDARD_PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];

  function calculate(params) {
    const gender = params.gender === 'female' ? 'female' : 'male';
    const age = Math.max(14, Math.min(95, Number(params.age || 25)));
    const height = Math.max(120, Math.min(230, Number(params.height_cm || 178)));
    const weight = Math.max(35, Math.min(250, Number(params.weight_kg || 78)));
    const targetWeight = Math.max(35, Math.min(250, Number(params.target_weight_kg || weight)));
    const activity = Math.max(1.2, Math.min(2.2, Number(params.activity_level || 1.55)));
    const goal = ['cut', 'recomp', 'maintain', 'bulk'].includes(params.goal_type) ? params.goal_type : 'cut';
    const weeklyRate = Math.max(0.1, Math.min(1.5, Number(params.weekly_rate_kg || 0.5)));
    const rawMeals = Number(params.meals_per_day || 4);
    const mealsPerDay = [3, 4, 5].includes(rawMeals) ? rawMeals : 4;
    const dietStyle = params.diet_style || 'balanced';
    const bodyFatPct = params.body_fat_pct ? Math.max(4, Math.min(55, Number(params.body_fat_pct))) : null;

    let defaultProtein = goal === 'cut' ? 2.1 : goal === 'bulk' ? 1.9 : 2.0;
    let defaultFatPct = 28;
    if (dietStyle === 'high_protein') {
      defaultProtein = 2.35;
      defaultFatPct = 25;
    } else if (dietStyle === 'athlete_carb') {
      defaultProtein = 2.0;
      defaultFatPct = 22;
    } else if (dietStyle === 'low_carb') {
      defaultProtein = 2.2;
      defaultFatPct = 40;
    } else if (dietStyle === 'keto') {
      defaultProtein = 1.9;
      defaultFatPct = 68;
    }

    const proteinPerKg = Math.max(1.2, Math.min(3.2, Number(params.protein_per_kg || defaultProtein)));
    const fatPercent = Math.max(15, Math.min(75, Number(params.fat_percent || defaultFatPct)));

    let bmr;
    let formulaUsed = 'Mifflin-St Jeor';
    if (bodyFatPct && bodyFatPct > 4) {
      const lbm = weight * (1 - bodyFatPct / 100);
      bmr = Math.round(370 + 21.6 * lbm);
      formulaUsed = 'Katch-McArdle (LBM)';
    } else {
      bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161));
    }

    const tdee = Math.round(bmr * activity);
    const dailyDeltaFromRate = Math.round((weeklyRate * 7700) / 7);
    let targetKcal = tdee;

    if (goal === 'cut') {
      targetKcal = Math.max(Math.round(bmr * 0.92), tdee - dailyDeltaFromRate);
    } else if (goal === 'recomp') {
      targetKcal = Math.max(1200, tdee - 180);
    } else if (goal === 'bulk') {
      targetKcal = tdee + Math.round(dailyDeltaFromRate * 0.65);
    } else {
      targetKcal = tdee;
    }

    const proteinG = Math.round(weight * proteinPerKg);
    const proteinKcal = proteinG * 4;
    let fatKcal = Math.round(targetKcal * (fatPercent / 100));
    const minFatG = Math.round(weight * 0.6);
    let fatG = Math.max(minFatG, Math.round(fatKcal / 9));

    if (dietStyle === 'keto') {
      const ketoCarbs = Math.min(45, Math.max(20, Math.round(targetKcal * 0.06 / 4)));
      const remainingForFat = Math.max(250, targetKcal - proteinKcal - ketoCarbs * 4);
      fatG = Math.round(remainingForFat / 9);
    }

    const remainingKcal = Math.max(80, targetKcal - proteinKcal - fatG * 9);
    const carbsG = Math.round(remainingKcal / 4);
    const fiberG = Math.max(20, Math.round((targetKcal / 1000) * 14));
    const activityBonus = activity >= 1.55 ? 350 : 0;
    const waterMl = Math.round((weight * 35 + activityBonus) / 50) * 50;

    return {
      gender,
      age,
      height_cm: height,
      weight_kg: weight,
      target_weight_kg: targetWeight,
      activity_level: activity,
      goal_type: goal,
      weekly_rate_kg: weeklyRate,
      meals_per_day: mealsPerDay,
      diet_style: dietStyle,
      body_fat_pct: bodyFatPct,
      formula_used: formulaUsed,
      protein_per_kg: proteinPerKg,
      fat_percent: fatPercent,
      bmr_kcal: bmr,
      tdee_kcal: tdee,
      target_kcal: targetKcal,
      target_protein_g: proteinG,
      target_carbs_g: carbsG,
      target_fat_g: fatG,
      target_fiber_g: fiberG,
      target_water_ml: waterMl
    };
  }

  function buildQuickBlueprint({ height_cm, age, weight_kg, gender = 'male', simpleGoal = 'lose', activity_level = 1.55, meals_per_day = 4, diet_style = 'balanced' }) {
    const w = Math.max(35, Math.min(250, Number(weight_kg || 78)));
    const h = Math.max(120, Math.min(230, Number(height_cm || 178)));

    let goalType = 'maintain';
    let targetWeight = w;
    let weeklyRate = 0.5;
    let goalTitle = 'Przytrzymać wagę (Utrzymanie)';
    let goalBadge = 'Utrzymanie';

    if (simpleGoal === 'lose') {
      goalType = 'cut';
      const healthyBmiWeight = Math.round(22.5 * Math.pow(h / 100, 2) * 10) / 10;
      targetWeight = w > healthyBmiWeight + 2 ? Math.max(healthyBmiWeight, Math.round((w * 0.92) * 10) / 10) : Math.round((w - 3) * 10) / 10;
      weeklyRate = 0.5;
      goalTitle = 'Schudnąć (Redukcja tkanki tłuszczowej)';
      goalBadge = 'Redukcja';
    } else if (simpleGoal === 'gain') {
      goalType = 'bulk';
      targetWeight = Math.round((w + 4) * 10) / 10;
      weeklyRate = 0.35;
      goalTitle = 'Przytyć (Budowa czystej masy)';
      goalBadge = 'Masa';
    }

    const profile = calculate({
      gender,
      age,
      height_cm: h,
      weight_kg: w,
      target_weight_kg: targetWeight,
      activity_level,
      goal_type: goalType,
      weekly_rate_kg: weeklyRate,
      meals_per_day,
      diet_style
    });

    const mealSplits = getMealSplits(profile);
    const weightDelta = Math.abs(targetWeight - w);
    const estimatedWeeks = goalType === 'maintain' ? 0 : Math.max(1, Math.round(weightDelta / weeklyRate));
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + estimatedWeeks * 7);

    return {
      profile,
      goalTitle,
      goalBadge,
      mealSplits,
      estimatedWeeks,
      estimatedDateIso: targetDate.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }),
      dailyDeltaKcal: profile.target_kcal - profile.tdee_kcal
    };
  }

  function getMealSplits(profile) {
    const count = Number(profile.meals_per_day || 4);
    let ratios;
    if (count === 3) {
      ratios = [
        { slot: 'breakfast', label: 'Śniadanie', pct: 0.30 },
        { slot: 'lunch', label: 'Obiad', pct: 0.42 },
        { slot: 'dinner', label: 'Kolacja', pct: 0.28 }
      ];
    } else if (count === 5) {
      ratios = [
        { slot: 'breakfast', label: 'Śniadanie', pct: 0.23 },
        { slot: 'snack2', label: 'II Śniadanie', pct: 0.14 },
        { slot: 'lunch', label: 'Obiad', pct: 0.32 },
        { slot: 'snack', label: 'Przekąska / Shake', pct: 0.11 },
        { slot: 'dinner', label: 'Kolacja', pct: 0.20 }
      ];
    } else {
      ratios = [
        { slot: 'breakfast', label: 'Śniadanie', pct: 0.25 },
        { slot: 'lunch', label: 'Obiad', pct: 0.36 },
        { slot: 'dinner', label: 'Kolacja', pct: 0.24 },
        { slot: 'snack', label: 'Przekąska', pct: 0.15 }
      ];
    }

    return ratios.map((r) => ({
      ...r,
      kcal: Math.round(profile.target_kcal * r.pct),
      protein: Math.round(profile.target_protein_g * r.pct),
      carbs: Math.round(profile.target_carbs_g * r.pct),
      fat: Math.round(profile.target_fat_g * r.pct)
    }));
  }

  function calculate1RM(weightKg, reps) {
    const w = Math.max(1, Number(weightKg || 0));
    const r = Math.max(1, Math.min(30, Number(reps || 1)));
    const epley = r === 1 ? w : w * (1 + r / 30);
    const brzycki = r === 1 ? w : (r < 12 ? w * (36 / (37 - r)) : epley);
    const oneRm = Math.round(((epley + brzycki) / 2) * 10) / 10;
    const roundHalf = (val) => Math.round(val * 2) / 2;

    return {
      oneRm,
      p95: roundHalf(oneRm * 0.95),
      p90: roundHalf(oneRm * 0.90),
      p85: roundHalf(oneRm * 0.85),
      p80: roundHalf(oneRm * 0.80),
      p75: roundHalf(oneRm * 0.75),
      p70: roundHalf(oneRm * 0.70),
      p65: roundHalf(oneRm * 0.65)
    };
  }

  function calculatePlates(totalWeightKg, barWeightKg = 20) {
    const target = Math.max(barWeightKg, Number(totalWeightKg || barWeightKg));
    const bar = Math.max(5, Number(barWeightKg || 20));
    let perSide = Math.max(0, (target - bar) / 2);
    const platesPerSide = [];

    STANDARD_PLATES.forEach((plate) => {
      while (perSide + 0.001 >= plate) {
        platesPerSide.push(plate);
        perSide -= plate;
      }
    });

    const loadedPerSide = platesPerSide.reduce((s, p) => s + p, 0);
    const actualTotal = Math.round((bar + loadedPerSide * 2) * 10) / 10;
    return {
      targetWeight: target,
      barWeight: bar,
      actualTotal,
      diffKg: Math.round((actualTotal - target) * 10) / 10,
      perSide: platesPerSide
    };
  }

  function evaluateStrengthLevel(liftKey, oneRmKg, bodyWeightKg) {
    const bw = Math.max(40, Number(bodyWeightKg || 78));
    const rm = Number(oneRmKg || 0);
    if (rm <= 0) return null;
    const ratio = rm / bw;

    const benchmarks = {
      bench: [0.65, 1.0, 1.35, 1.65],
      squat: [0.85, 1.3, 1.75, 2.15],
      deadlift: [1.0, 1.5, 2.0, 2.45],
      ohp: [0.45, 0.7, 0.95, 1.15],
      row: [0.6, 0.9, 1.2, 1.45],
      curl: [0.3, 0.5, 0.7, 0.85],
      default: [0.5, 0.85, 1.2, 1.5]
    };

    const k = String(liftKey || '').toLowerCase();
    let band = benchmarks.default;
    if (k.includes('ławk') || k.includes('klatk')) band = benchmarks.bench;
    else if (k.includes('przysiad')) band = benchmarks.squat;
    else if (k.includes('martwy')) band = benchmarks.deadlift;
    else if (k.includes('ohp') || k.includes('głow')) band = benchmarks.ohp;
    else if (k.includes('wiosł')) band = benchmarks.row;
    else if (k.includes('biceps') || k.includes('curl') || k.includes('młotk')) band = benchmarks.curl;

    let tier = 'Początkujący';
    let color = '#8e8e93';
    if (ratio >= band[3]) {
      tier = 'Elita Bestii';
      color = '#ff3b4e';
    } else if (ratio >= band[2]) {
      tier = 'Zaawansowany';
      color = '#22c55e';
    } else if (ratio >= band[1]) {
      tier = 'Średniozaawansowany';
      color = '#38bdf8';
    } else if (ratio >= band[0]) {
      tier = 'Aktywny';
      color = '#fbbf24';
    }

    return {
      ratio: Math.round(ratio * 100) / 100,
      tier,
      color,
      nextTargetKg: ratio < band[3] ? Math.round((band.find((b) => b > ratio) || band[3]) * bw) : null
    };
  }

  function calculateBodyFat({ gender, heightCm, weightKg, waistCm, neckCm, hipCm }) {
    const h = Math.max(120, Number(heightCm || 178));
    const w = Math.max(35, Number(weightKg || 78));
    const waist = Math.max(45, Number(waistCm || 82));
    const neck = Math.max(25, Number(neckCm || 39));
    const hip = Math.max(55, Number(hipCm || 96));

    const bmi = Math.round((w / Math.pow(h / 100, 2)) * 10) / 10;
    let bf = 15;
    if (gender === 'female') {
      const diff = Math.max(10, waist + hip - neck);
      bf = 495 / (1.29579 - 0.35004 * Math.log10(diff) + 0.221 * Math.log10(h)) - 450;
    } else {
      const diff = Math.max(8, waist - neck);
      bf = 495 / (1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(h)) - 450;
    }
    bf = Math.max(4, Math.min(55, Math.round(bf * 10) / 10));
    const leanMass = Math.round(w * (1 - bf / 100) * 10) / 10;
    const fatMass = Math.round((w - leanMass) * 10) / 10;
    return { bmi, bodyFatPct: bf, leanMass, fatMass };
  }

  return {
    calculate,
    buildQuickBlueprint,
    getMealSplits,
    calculate1RM,
    calculatePlates,
    evaluateStrengthLevel,
    calculateBodyFat
  };
})();
