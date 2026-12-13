window.FitCalculator = (function () {
  function calculate(params) {
    const gender = params.gender === 'female' ? 'female' : 'male';
    const age = Math.max(14, Math.min(95, Number(params.age || 25)));
    const height = Math.max(120, Math.min(230, Number(params.height_cm || 178)));
    const weight = Math.max(35, Math.min(250, Number(params.weight_kg || 78)));
    const targetWeight = Math.max(35, Math.min(250, Number(params.target_weight_kg || weight)));
    const activity = Math.max(1.2, Math.min(2.2, Number(params.activity_level || 1.55)));
    const goal = ['cut', 'recomp', 'maintain', 'bulk'].includes(params.goal_type) ? params.goal_type : 'cut';
    const weeklyRate = Math.max(0.1, Math.min(1.5, Number(params.weekly_rate_kg || 0.5)));
    const mealsPerDay = Number(params.meals_per_day || 4) === 5 ? 5 : 4;

    const defaultProtein = goal === 'cut' ? 2.1 : goal === 'bulk' ? 1.9 : 2.0;
    const proteinPerKg = Math.max(1.2, Math.min(3.0, Number(params.protein_per_kg || defaultProtein)));
    const fatPercent = Math.max(15, Math.min(45, Number(params.fat_percent || 28)));

    const baseBmr = 10 * weight + 6.25 * height - 5 * age + (gender === 'male' ? 5 : -161);
    const bmr = Math.round(baseBmr);
    const tdee = Math.round(bmr * activity);

    const dailyDeltaFromRate = Math.round((weeklyRate * 7700) / 7);
    let targetKcal = tdee;

    if (goal === 'cut') {
      targetKcal = Math.max(Math.round(bmr * 0.92), tdee - dailyDeltaFromRate);
    } else if (goal === 'recomp') {
      targetKcal = Math.max(1200, tdee - 200);
    } else if (goal === 'bulk') {
      targetKcal = tdee + Math.round(dailyDeltaFromRate * 0.65);
    } else {
      targetKcal = tdee;
    }

    const proteinG = Math.round(weight * proteinPerKg);
    const proteinKcal = proteinG * 4;
    const fatKcal = Math.round(targetKcal * (fatPercent / 100));
    const fatG = Math.round(fatKcal / 9);
    const remainingKcal = Math.max(160, targetKcal - proteinKcal - fatG * 9);
    const carbsG = Math.round(remainingKcal / 4);
    const fiberG = Math.max(20, Math.round((targetKcal / 1000) * 14));
    const activityBonus = activity >= 1.55 ? 300 : 0;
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

    function buildQuickBlueprint({ height_cm, age, weight_kg, gender = 'male', simpleGoal = 'lose', activity_level = 1.55, meals_per_day = 4 }) {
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
      meals_per_day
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
    const ratios = count === 5
      ? [
          { slot: 'breakfast', label: 'Śniadanie', pct: 0.24 },
          { slot: 'snack', label: 'II Śniadanie', pct: 0.14 },
          { slot: 'lunch', label: 'Obiad', pct: 0.32 },
          { slot: 'snack2', label: 'Przekąska / Shake', pct: 0.10 },
          { slot: 'dinner', label: 'Kolacja', pct: 0.20 }
        ]
      : [
          { slot: 'breakfast', label: 'Śniadanie', pct: 0.25 },
          { slot: 'lunch', label: 'Obiad', pct: 0.35 },
          { slot: 'dinner', label: 'Kolacja', pct: 0.25 },
          { slot: 'snack', label: 'Przekąska', pct: 0.15 }
        ];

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
    const oneRm = r === 1 ? w : Math.round(w * (1 + r / 30) * 10) / 10;
    return {
      oneRm,
      p90: Math.round(oneRm * 0.9 * 2) / 2,
      p80: Math.round(oneRm * 0.8 * 2) / 2,
      p70: Math.round(oneRm * 0.7 * 2) / 2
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
    return { bmi, bodyFatPct: bf, leanMass };
  }

  return { calculate, buildQuickBlueprint, getMealSplits, calculate1RM, calculateBodyFat };
})();
