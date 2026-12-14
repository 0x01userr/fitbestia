window.FitCoach = (function () {
  const DIET_STYLES = [
    { id: 'balanced', label: 'Zbilansowana', desc: 'Równy podział makro na redukcję, utrzymanie i masę', proteinPerKg: 2.0, fatPct: 28 },
    { id: 'high_protein', label: 'Wysokobiałkowa', desc: 'Maksymalna ochrona mięśni i sytość na redukcji', proteinPerKg: 2.4, fatPct: 25 },
    { id: 'athlete_carb', label: 'Sportowa (High-Carb)', desc: 'Więcej węglowodanów na ciężkie treningi siłowe', proteinPerKg: 2.0, fatPct: 22 },
    { id: 'low_carb', label: 'Niskowęglowodanowa', desc: 'Stabilny poziom energii bez skoków glukozy', proteinPerKg: 2.2, fatPct: 40 },
    { id: 'keto', label: 'Ketogeniczna (<50g W)', desc: 'Wysokie tłuszcze zdrowe i śladowe węglowodany', proteinPerKg: 1.9, fatPct: 68 }
  ];

  function getDietStyles() {
    return DIET_STYLES;
  }

  function calculateKatchMcArdleBmr(weightKg, bodyFatPct) {
    const w = Math.max(35, Number(weightKg || 78));
    const bf = Math.max(4, Math.min(55, Number(bodyFatPct || 16)));
    const lbm = w * (1 - bf / 100);
    return {
      bmr: Math.round(370 + 21.6 * lbm),
      lbm: Math.round(lbm * 10) / 10
    };
  }

  function buildCyclingProfile(profile, styleId = 'balanced') {
    const weight = Math.max(35, Number(profile.weight_kg || 78));
    const baseKcal = Math.max(1200, Number(profile.target_kcal || 2200));
    const goal = profile.goal_type || 'cut';
    const baseP = Math.max(40, Number(profile.target_protein_g || Math.round(weight * 2)));
    const baseF = Math.max(25, Number(profile.target_fat_g || 65));
    const baseC = Math.max(20, Number(profile.target_carbs_g || 220));

    let dtDeltaKcal = 140;
    let dntDeltaKcal = -105;
    if (goal === 'bulk') {
      dtDeltaKcal = 240;
      dntDeltaKcal = -180;
    } else if (goal === 'recomp') {
      dtDeltaKcal = 220;
      dntDeltaKcal = -220;
    } else if (goal === 'maintain') {
      dtDeltaKcal = 160;
      dntDeltaKcal = -160;
    }

    if (styleId === 'keto') {
      dtDeltaKcal = Math.round(dtDeltaKcal * 0.5);
      dntDeltaKcal = Math.round(dntDeltaKcal * 0.5);
    }

    const dtKcal = Math.max(1200, Math.round(baseKcal + dtDeltaKcal));
    const dntKcal = Math.max(1150, Math.round(baseKcal + dntDeltaKcal));

    const dtCarbs = styleId === 'keto' ? Math.min(45, baseC + 10) : Math.max(30, Math.round(baseC + dtDeltaKcal / 4));
    const dntCarbs = styleId === 'keto' ? Math.min(35, Math.max(15, baseC - 10)) : Math.max(20, Math.round(baseC + dntDeltaKcal / 4));
    const dtFat = styleId === 'keto' ? Math.round((dtKcal - baseP * 4 - dtCarbs * 4) / 9) : Math.max(30, baseF - 4);
    const dntFat = styleId === 'keto' ? Math.round((dntKcal - baseP * 4 - dntCarbs * 4) / 9) : Math.max(30, baseF + 6);

    return {
      styleId,
      trainingDay: {
        label: 'Dzień Treningowy (DT)',
        kcal: dtKcal,
        delta: dtKcal - baseKcal,
        protein: baseP,
        carbs: dtCarbs,
        fat: dtFat,
        waterMl: Math.round((Number(profile.target_water_ml || 2600) + 450) / 50) * 50
      },
      restDay: {
        label: 'Dzień Nietreningowy (DNT)',
        kcal: dntKcal,
        delta: dntKcal - baseKcal,
        protein: baseP,
        carbs: dntCarbs,
        fat: dntFat,
        waterMl: Number(profile.target_water_ml || 2600)
      }
    };
  }

  function getWorkoutNutritionWindows(profile) {
    const w = Math.max(35, Number(profile.weight_kg || 78));
    const targetP = Math.max(60, Number(profile.target_protein_g || Math.round(w * 2)));
    const meals = Number(profile.meals_per_day || 4);
    const perMealP = Math.round(targetP / Math.max(3, meals));
    const preCarb = Math.round(w * 0.65);
    const postCarb = Math.round(w * 0.85);
    const creatineG = Math.max(4, Math.min(8, Math.round(w * 0.06 * 2) / 2));
    const caffMin = Math.round(w * 3);
    const caffMax = Math.round(w * 4.5);

    return {
      perMealProtein: perMealP,
      creatineG,
      caffeineRange: `${caffMin}–${caffMax} mg`,
      windows: [
        {
          id: 'pre',
          time: '60–120 min przed treningiem',
          title: 'Paliwo przedtreningowe',
          macros: `B ${Math.round(perMealP * 0.85)}g · W ${preCarb}g · niski tłuszcz`,
          advice: 'Łatwostrawne węglowodany złożone i chude białko (np. płatki ryżowe + WPC + banan) maksymalizują pompę i stabilny poziom glukozy bez ciężkości na żołądku.'
        },
        {
          id: 'intra',
          time: 'W trakcie jednostki',
          title: 'Nawodnienie i elektrolity',
          macros: `500–800 ml wody · 400 mg sodu`,
          advice: 'Już 2% odwodnienia obniża siłę eksplozywną o 8–12%. Pij małymi łykami między seriami roboczymi.'
        },
        {
          id: 'post',
          time: '30–90 min po treningu',
          title: 'Okno odbudowy glikogenu i MPS',
          macros: `B ${perMealP}–${Math.round(perMealP * 1.15)}g · W ${postCarb}g · min. 3g leucyny`,
          advice: `Pełnowartościowe białko (${perMealP}g+) i ryż/makaron/ziemniaki uruchamiają syntezę białek mięśniowych oraz uzupełniają glikogen.`
        },
        {
          id: 'sleep',
          time: '60 min przed snem',
          title: 'Regeneracja nocna i sen',
          macros: `B ${Math.round(perMealP * 0.9)}g (wolnowchłanialne) · Magnez`,
          advice: 'Twaróg, serek wiejski lub kazeina dostarczają aminokwasy przez 6–7 godzin snu. Unikaj ciężkich tłustych dań tuż przed pójściem spać.'
        }
      ]
    };
  }

  function getSupplementProtocol(profile) {
    const w = Math.max(35, Number(profile.weight_kg || 78));
    const creatine = Math.max(3, Math.min(8, Math.round(w * 0.06 * 2) / 2));
    const leucineThreshold = Math.round(w * 0.38);
    return [
      {
        name: 'Monohydrat kreatyny',
        dose: `${creatine} g codziennie`,
        timing: 'O dowolnej porze z posiłkiem (nawet w DNT)',
        priority: 'Fundament A+'
      },
      {
        name: 'Witamina D3 + K2 (MK-7)',
        dose: w >= 85 ? '4000 IU + 100 mcg' : '2000–4000 IU + 100 mcg',
        timing: 'Do śniadania zawierającego tłuszcze',
        priority: 'Zdrowie & Testosteron'
      },
      {
        name: 'Kwasy Omega-3 (EPA + DHA)',
        dose: '1500–2500 mg EPA/DHA',
        timing: 'Z głównym posiłkiem (zmniejsza stany zapalne stawów)',
        priority: 'Regeneracja'
      },
      {
        name: 'Cytrynian / Diglicynian Magnezu + B6',
        dose: '300–400 mg jonów Mg',
        timing: '30–60 min przed snem',
        priority: 'Jakość snu'
      },
      {
        name: 'Kofeina bezwodna / Espresso',
        dose: `${Math.round(w * 3)}–${Math.round(w * 4.5)} mg`,
        timing: '30–40 min przed ciężkim treningiem (min. 8h przed snem)',
        priority: 'Wydolność doraźna'
      },
      {
        name: 'Próg leucynowy na posiłek',
        dose: `min. ${leucineThreshold} g pełnowartościowego białka`,
        timing: 'W każdym z 4–5 głównych posiłków dnia',
        priority: 'Hipertrofia'
      }
    ];
  }

  function computeMovingAverage(weights, windowSize = 7) {
    if (!Array.isArray(weights) || weights.length === 0) return [];
    const sorted = [...weights].sort((a, b) => String(a.log_date).localeCompare(String(b.log_date)));
    return sorted.map((item, idx) => {
      const start = Math.max(0, idx - windowSize + 1);
      const slice = sorted.slice(start, idx + 1);
      const avg = slice.reduce((s, x) => s + Number(x.weight_kg || 0), 0) / slice.length;
      return {
        ...item,
        avg_kg: Math.round(avg * 100) / 100
      };
    });
  }

  function computeWeightSlopePerWeek(weights) {
    if (!Array.isArray(weights) || weights.length < 2) return null;
    const sorted = [...weights].sort((a, b) => String(a.log_date).localeCompare(String(b.log_date)));
    const t0 = new Date(sorted[0].log_date + 'T12:00:00Z').getTime();
    const pts = sorted.map((w) => ({
      x: (new Date(w.log_date + 'T12:00:00Z').getTime() - t0) / 86400000,
      y: Number(w.weight_kg)
    }));
    const n = pts.length;
    const meanX = pts.reduce((s, p) => s + p.x, 0) / n;
    const meanY = pts.reduce((s, p) => s + p.y, 0) / n;
    let num = 0;
    let den = 0;
    pts.forEach((p) => {
      num += (p.x - meanX) * (p.y - meanY);
      den += (p.x - meanX) * (p.x - meanX);
    });
    if (den <= 0.01) return 0;
    const perDay = num / den;
    return Math.round(perDay * 7 * 100) / 100;
  }

  function computeBodyMetrics(profile, latestMeasurement, latestWeight) {
    const h = Math.max(120, Number(profile.height_cm || 178));
    const w = Math.max(35, Number(latestWeight || profile.weight_kg || 78));
    const bmi = Math.round((w / Math.pow(h / 100, 2)) * 10) / 10;

    let waist = latestMeasurement && Number(latestMeasurement.waist) > 0 ? Number(latestMeasurement.waist) : null;
    let whtr = waist ? Math.round((waist / h) * 100) / 100 : null;
    let whtrLabel = 'Brak obwodu pasa';
    if (whtr !== null) {
      if (whtr < 0.43) whtrLabel = 'Niska masa ciała';
      else if (whtr <= 0.50) whtrLabel = 'Strefa optymalna (Fit)';
      else if (whtr <= 0.55) whtrLabel = 'Lekki zapas w talii';
      else whtrLabel = 'Priorytet: redukcja pasa';
    }

    let ffmi = null;
    let ffmiTier = 'Dodaj pomiar pasa/BF%';
    if (waist && window.FitCalculator) {
      const bfRes = window.FitCalculator.calculateBodyFat({
        gender: profile.gender || 'male',
        heightCm: h,
        weightKg: w,
        waistCm: waist,
        neckCm: Math.max(30, Math.round(h * 0.22)),
        hipCm: latestMeasurement?.hips || 96
      });
      const hM = h / 100;
      const rawFfmi = bfRes.leanMass / (hM * hM);
      ffmi = Math.round((rawFfmi + 6.1 * (1.8 - hM)) * 10) / 10;
      if (ffmi < 18) ffmiTier = 'Baza początkowa';
      else if (ffmi < 20) ffmiTier = 'Sylwetka sportowa';
      else if (ffmi < 22) ffmiTier = 'Zaawansowany atleta';
      else if (ffmi < 24.5) ffmiTier = 'Poziom Elita Natural';
      else ffmiTier = 'Maksymalny potencjał';
    }

    return { bmi, waist, whtr, whtrLabel, ffmi, ffmiTier, weightKg: w, heightCm: h };
  }

  function analyzeProgress({ profile, calories, weights, measurements, checkins, workoutsCount }) {
    const targetKcal = Math.max(1200, Number(profile.target_kcal || 2200));
    const targetP = Math.max(40, Number(profile.target_protein_g || 150));
    const goal = profile.goal_type || 'cut';
    const plannedRate = Number(profile.weekly_rate_kg || 0.5);

    const loggedDays = (calories || []).filter((c) => Number(c.kcal || 0) > 0);
    const n = Math.max(1, loggedDays.length);
    const avgKcal = loggedDays.length ? Math.round(loggedDays.reduce((s, c) => s + Number(c.kcal || 0), 0) / n) : 0;
    const avgP = loggedDays.length ? Math.round(loggedDays.reduce((s, c) => s + Number(c.protein_g || 0), 0) / n) : 0;
    const avgC = loggedDays.length ? Math.round(loggedDays.reduce((s, c) => s + Number(c.carbs_g || 0), 0) / n) : 0;
    const avgF = loggedDays.length ? Math.round(loggedDays.reduce((s, c) => s + Number(c.fat_g || 0), 0) / n) : 0;

    const kcalHits = loggedDays.filter((c) => Math.abs(Number(c.kcal) - targetKcal) <= targetKcal * 0.1).length;
    const proteinHits = loggedDays.filter((c) => Number(c.protein_g) >= targetP * 0.88).length;
    const adherencePct = loggedDays.length ? Math.round(((kcalHits + proteinHits) / (loggedDays.length * 2)) * 100) : 0;

    const slopePerWeek = computeWeightSlopePerWeek(weights || []);
    const trendWeights = computeMovingAverage(weights || [], 7);
    const latestWeight = trendWeights.length ? trendWeights[trendWeights.length - 1].weight_kg : Number(profile.weight_kg || 78);
    const latestAvg = trendWeights.length ? trendWeights[trendWeights.length - 1].avg_kg : latestWeight;
    const targetWeight = Number(profile.target_weight_kg || latestWeight);

    let etaText = 'Zapisuj wagę regularnie (min. 2 pomiary), aby policzyć prognozę.';
    if (slopePerWeek !== null && Math.abs(targetWeight - latestAvg) > 0.3) {
      const movingTowardGoal = (targetWeight < latestAvg && slopePerWeek < -0.05) || (targetWeight > latestAvg && slopePerWeek > 0.05);
      if (movingTowardGoal) {
        const weeksLeft = Math.min(104, Math.max(1, Math.round(Math.abs(targetWeight - latestAvg) / Math.abs(slopePerWeek))));
        const d = new Date();
        d.setDate(d.getDate() + weeksLeft * 7);
        etaText = `Przy obecnym tempie (${slopePerWeek > 0 ? '+' : ''}${slopePerWeek} kg/tydz.) osiągniesz ${targetWeight} kg za ~${weeksLeft} tyg. (${d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })}).`;
      } else {
        etaText = `Trend wagi (${slopePerWeek > 0 ? '+' : ''}${slopePerWeek} kg/tydz.) chwilowo odbiega od celu ${targetWeight} kg.`;
      }
    }

    const latestMeas = measurements && measurements.length ? measurements[measurements.length - 1] : null;
    const bodyMetrics = computeBodyMetrics(profile, latestMeas, latestWeight);

    const checkinVals = Object.values(checkins || {});
    const avgSleep = checkinVals.length ? Math.round((checkinVals.reduce((s, c) => s + Number(c.sleep || 7), 0) / checkinVals.length) * 10) / 10 : null;
    const avgEnergy = checkinVals.length ? Math.round((checkinVals.reduce((s, c) => s + Number(c.energy || 4), 0) / checkinVals.length) * 10) / 10 : null;

    let coachVerdict = 'Stabilna forma — trzymaj obecne założenia!';
    let suggestedKcalDelta = 0;

    if (loggedDays.length < 3) {
      coachVerdict = 'Zbierz minimum 3 dni wpisów w Dzienniku oraz 2 pomiary wagi, aby Coach wyliczył precyzyjną korektę metabolizmu.';
    } else if (goal === 'cut') {
      if (slopePerWeek !== null && slopePerWeek > -0.1 && adherencePct >= 75) {
        coachVerdict = 'Waga stoi mimo wysokiej dyscypliny (adaptacja metaboliczna). Zastosuj lekkie cięcie -120 kcal lub dodaj +2000 kroków dziennie.';
        suggestedKcalDelta = -120;
      } else if (slopePerWeek !== null && slopePerWeek < -(plannedRate * 1.65)) {
        coachVerdict = `Chudniesz szybciej niż plan (${slopePerWeek} kg/tydz.). Aby chronić siłę i masę mięśniową, dołóż +120 kcal z węglowodanów.`;
        suggestedKcalDelta = 120;
      } else if (avgP < targetP * 0.85) {
        coachVerdict = `Średnie białko (${avgP} g) jest poniżej celu (${targetP} g). Podnieś udział chudego białka w śniadaniu lub dodaj szejk WPC.`;
      }
    } else if (goal === 'bulk') {
      if (slopePerWeek !== null && slopePerWeek < 0.1 && adherencePct >= 75) {
        coachVerdict = 'Masa stoi w miejscu mimo realizacji kalorii. Zwiększ dzienny budżet o +150 kcal (głównie z węglowodanów).';
        suggestedKcalDelta = 150;
      } else if (slopePerWeek !== null && slopePerWeek > plannedRate * 1.7) {
        coachVerdict = 'Przyrost wagi jest zbyt agresywny. Przytnij nadwyżkę o -120 kcal, aby budować czystą masę bez zbędnego tłuszczu.';
        suggestedKcalDelta = -120;
      }
    }

    if (avgSleep !== null && avgSleep < 6.4) {
      coachVerdict += ` Uwaga na sen (śr. ${avgSleep}h) — poniżej 6.5h rośnie kortyzol i retencja wody.`;
    }

    return {
      loggedDaysCount: loggedDays.length,
      avgKcal,
      avgP,
      avgC,
      avgF,
      adherencePct,
      slopePerWeek,
      latestAvg,
      etaText,
      bodyMetrics,
      avgSleep,
      avgEnergy,
      workoutsCount: workoutsCount || 0,
      coachVerdict,
      suggestedKcalDelta
    };
  }

  function findMicroBoosters({ gapKcal, gapProtein, gapCarbs, gapFat }) {
    const catalog = [
      { name: 'Izolat / WPC Whey (30g w wodzie)', grams: 30, unitLabel: '30g', kcal: 118, protein: 24, carbs: 2, fat: 1.5 },
      { name: 'Skyr naturalny (1 kubek)', grams: 150, unitLabel: '150g', kcal: 96, protein: 18, carbs: 6, fat: 0 },
      { name: 'Banan dojrzały (1 szt.)', grams: 120, unitLabel: '120g', kcal: 107, protein: 1.3, carbs: 27, fat: 0.4 },
      { name: 'Wafle ryżowe naturalne (3 szt.)', grams: 30, unitLabel: '30g', kcal: 116, protein: 2.4, carbs: 24, fat: 0.8 },
      { name: 'Masło orzechowe 100% (1 łyżka)', grams: 20, unitLabel: '20g', kcal: 120, protein: 5.2, carbs: 2.6, fat: 9.8 },
      { name: 'Garść migdałów (25g)', grams: 25, unitLabel: '25g', kcal: 145, protein: 5.3, carbs: 5.4, fat: 12.5 },
      { name: 'Oliwa Extra Virgin do obiadu (10g)', grams: 10, unitLabel: '10g', kcal: 88, protein: 0, carbs: 0, fat: 10 },
      { name: 'Płatki owsiane + miód (40g + 10g)', grams: 50, unitLabel: '50g', kcal: 178, protein: 5.2, carbs: 32, fat: 2.8 },
      { name: 'Twaróg chudy + owoc (150g + 80g)', grams: 230, unitLabel: '230g', kcal: 192, protein: 30, carbs: 16, fat: 1 },
      { name: 'Baton proteinowy (1 szt.)', grams: 60, unitLabel: '60g', kcal: 215, protein: 20, carbs: 18.5, fat: 7 }
    ];

    const gk = Number(gapKcal || 0);
    if (gk < 65) return [];

    return catalog
      .map((item) => {
        const kcalErr = Math.abs(gk - item.kcal);
        const protBonus = gapProtein > 12 ? item.protein * 2.5 : 0;
        const carbBonus = gapCarbs > 18 ? item.carbs * 1.4 : 0;
        const fatBonus = gapFat > 8 ? item.fat * 2.0 : 0;
        const score = 200 - kcalErr + protBonus + carbBonus + fatBonus;
        return { ...item, title: item.name, unit: item.unitLabel, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }

  function computeReadinessScore({ sleep = 7.5, energy = 4, adherencePct = 80, weeklySets = 45, targetSets = 70 }) {
    const sleepScore = Math.min(35, Math.max(8, Math.round((Number(sleep) / 8) * 35)));
    const energyScore = Math.min(30, Math.max(5, Math.round((Number(energy) / 5) * 30)));
    const nutritionScore = Math.min(20, Math.max(5, Math.round((Number(adherencePct) / 100) * 20)));
    const fatigueRatio = Number(weeklySets) / Math.max(1, Number(targetSets));
    const volumeScore = fatigueRatio > 1.25 ? 8 : fatigueRatio > 0.5 ? 15 : 12;
    const total = Math.min(100, sleepScore + energyScore + nutritionScore + volumeScore);

    let zone = 'Optymalna gotowość do PR';
    let recommendation = 'Warunki do bicia rekordów siłowych lub zwiększenia ciężaru roboczego.';
    if (total < 55) {
      zone = 'Niska regeneracja (Deload)';
      recommendation = 'Rozważ redukcję objętości o 30% lub dzień regeneracji aktywnej i dłuższego snu.';
    } else if (total < 75) {
      zone = 'Umiarkowana gotowość';
      recommendation = 'Wykonaj zaplanowany trening z kontrolą RIR 2 bez forsowania maksymalnych pojedynków.';
    }
    return { score: total, zone, recommendation };
  }

  function computeRefeedSchedule(profile, weeksOnCut = 4) {
    const tdee = Number(profile.tdee_kcal || 2600);
    const goal = profile.goal_type || 'cut';
    if (goal !== 'cut') {
      return {
        needed: false,
        title: 'Refeed nie jest wymagany poza redukcją',
        refeedKcal: tdee,
        advice: 'Utrzymuj stabilną nadwyżkę lub kalorie docelowe i obserwuj siłę.'
      };
    }
    const bf = Number(profile.body_fat_pct || 16);
    const intervalWeeks = bf < 12 ? 1 : bf < 18 ? 2 : 3;
    const refeedCarbs = Math.round((tdee - Number(profile.target_protein_g || 160) * 4 - Math.round(Number(profile.weight_kg || 75) * 0.65) * 9) / 4);
    return {
      needed: weeksOnCut >= intervalWeeks,
      intervalWeeks,
      refeedKcal: tdee,
      refeedCarbs: Math.max(220, refeedCarbs),
      title: `Okno Refeed co ${intervalWeeks} tyg. (${tdee} kcal)`,
      advice: `W dniu Refeed podbij kalorie do zera kalorycznego (${tdee} kcal) dokładając węglowodany (~${Math.max(220, refeedCarbs)}g) dla regeneracji glikogenu i leptyny.`
    };
  }

  return {
    getDietStyles,
    calculateKatchMcArdleBmr,
    buildCyclingProfile,
    getWorkoutNutritionWindows,
    getSupplementProtocol,
    computeMovingAverage,
    computeWeightSlopePerWeek,
    computeBodyMetrics,
    analyzeProgress,
    findMicroBoosters,
    computeReadinessScore,
    computeRefeedSchedule
  };
})();
