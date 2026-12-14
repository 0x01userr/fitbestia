window.FitStorage = (function () {
  const KEYS = {
    TOKEN: 'fb_auth_token',
    USER: 'fb_auth_user',
    PROFILE: 'fb_profile',
    DIARY: 'fb_diary_v1',
    WATER: 'fb_water_v1',
    WEIGHT: 'fb_weight_v1',
    WORKOUTS: 'fb_workouts_v1',
    STRENGTH_LOGS: 'fb_strength_v1',
    STRENGTH_HISTORY: 'fb_strength_history_v1',
    PERSONAL_RECORDS: 'fb_prs_v1',
    WORKOUT_PROGRAMS: 'fb_workout_programs_v1',
    CHECKINS: 'fb_checkins_v1',
    COMBOS: 'fb_combos_v1',
    STEPS: 'fb_steps_v1',
    SUPPLEMENTS: 'fb_supplements_v1',
    SUPP_LIST: 'fb_supp_list_v1',
    MEASUREMENTS: 'fb_measurements_v1',
    WEEKLY_PLAN: 'fb_weekly_plan_v1',
    AUTO_PLAN_CONFIG: 'fb_auto_plan_cfg_v1',
    SCAN_HISTORY: 'fb_scan_history_v1',
    CUSTOM_MEALS: 'fb_custom_meals_v1',
    CUSTOM_FOODS: 'fb_custom_foods_v1',
    FAVORITE_MEALS: 'fb_fav_meals_v1',
    RECENT_FOODS: 'fb_recent_foods_v1',
    SHOPPING: 'fb_shopping_v1',
    ONBOARDED: 'fb_onboarded_v1',
    UI_STATE: 'fb_ui_state_v1'
  };

  const DEFAULT_PROFILE = {
    gender: 'male',
    age: 25,
    height_cm: 178,
    weight_kg: 78,
    target_weight_kg: 74,
    activity_level: 1.55,
    goal_type: 'cut',
    weekly_rate_kg: 0.5,
    diet_style: 'balanced',
    body_fat_pct: null,
    protein_per_kg: 2.0,
    fat_percent: 28,
    meals_per_day: 4,
    eat_back_workouts: true,
    steps_target: 8000,
    bmr_kcal: 1760,
    tdee_kcal: 2728,
    target_kcal: 2228,
    target_protein_g: 156,
    target_carbs_g: 245,
    target_fat_g: 69,
    target_fiber_g: 30,
    target_water_ml: 2730
  };

  const DEFAULT_SUPPLEMENTS = [
    { id: 'creatine', name: 'Kreatyna 5g' },
    { id: 'vitd', name: 'Witamina D3 + K2' },
    { id: 'omega3', name: 'Omega-3 (EPA/DHA)' },
    { id: 'magnesium', name: 'Magnez + B6' }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  return {
    isOnboarded() {
      return localStorage.getItem(KEYS.ONBOARDED) === '1';
    },
    setOnboarded() {
      localStorage.setItem(KEYS.ONBOARDED, '1');
    },
    getUiState() {
      return readJson(KEYS.UI_STATE, {});
    },
    saveUiState(patch) {
      const current = readJson(KEYS.UI_STATE, {});
      const next = { ...current, ...patch };
      writeJson(KEYS.UI_STATE, next);
      return next;
    },
    requestPersistence() {
      try {
        if (navigator.storage && navigator.storage.persist) {
          navigator.storage.persist().catch(() => {});
        }
      } catch {
      }
    },
    getToken() {
      return localStorage.getItem(KEYS.TOKEN) || '';
    },
    setAuth(token, user) {
      if (token) {
        localStorage.setItem(KEYS.TOKEN, token);
        writeJson(KEYS.USER, user);
      } else {
        localStorage.removeItem(KEYS.TOKEN);
        localStorage.removeItem(KEYS.USER);
      }
    },
    getUser() {
      return readJson(KEYS.USER, null);
    },
    getProfile() {
      return { ...DEFAULT_PROFILE, ...readJson(KEYS.PROFILE, {}) };
    },
    saveProfile(profile) {
      writeJson(KEYS.PROFILE, { ...DEFAULT_PROFILE, ...profile });
    },
    getDiaryByDate(date) {
      const all = readJson(KEYS.DIARY, {});
      return Array.isArray(all[date]) ? all[date] : [];
    },
    saveDiaryByDate(date, entries) {
      const all = readJson(KEYS.DIARY, {});
      all[date] = entries;
      writeJson(KEYS.DIARY, all);
    },
    getAllDiary() {
      return readJson(KEYS.DIARY, {});
    },
    updateDiaryEntry(date, id, updater) {
      const list = this.getDiaryByDate(date);
      const next = list.map((item) => (String(item.id) === String(id) ? updater(item) : item));
      this.saveDiaryByDate(date, next);
      return next;
    },
    getWaterByDate(date) {
      const all = readJson(KEYS.WATER, {});
      return Number(all[date] || 0);
    },
    saveWaterByDate(date, ml) {
      const all = readJson(KEYS.WATER, {});
      all[date] = Math.max(0, Math.round(ml));
      writeJson(KEYS.WATER, all);
      return all[date];
    },
    getWorkoutsByDate(date) {
      const all = readJson(KEYS.WORKOUTS, {});
      return Array.isArray(all[date]) ? all[date] : [];
    },
    saveWorkoutsByDate(date, list) {
      const all = readJson(KEYS.WORKOUTS, {});
      all[date] = list;
      writeJson(KEYS.WORKOUTS, all);
      return list;
    },
    getStrengthByDate(date) {
      const all = readJson(KEYS.STRENGTH_LOGS, {});
      return Array.isArray(all[date]) ? all[date] : [];
    },
    saveStrengthByDate(date, list) {
      const all = readJson(KEYS.STRENGTH_LOGS, {});
      all[date] = list;
      writeJson(KEYS.STRENGTH_LOGS, all);
      return list;
    },
    getPersonalRecords() {
      return readJson(KEYS.PERSONAL_RECORDS, {});
    },
    updatePersonalRecord(exerciseName, weightKg, reps) {
      const prs = readJson(KEYS.PERSONAL_RECORDS, {});
      const est1RM = reps === 1 ? weightKg : Math.round(weightKg * (1 + reps / 30) * 10) / 10;
      const prev = prs[exerciseName];
      let isNewPR = false;
      if (!prev || est1RM > Number(prev.est1RM || 0)) {
        prs[exerciseName] = {
          weightKg,
          reps,
          est1RM,
          date: new Date().toISOString().slice(0, 10)
        };
        writeJson(KEYS.PERSONAL_RECORDS, prs);
        isNewPR = true;
      }
      return { prs, isNewPR, est1RM };
    },
    getStrengthHistory() {
      return readJson(KEYS.STRENGTH_HISTORY, []);
    },
    logLiftProgress(entry) {
      const weightKg = Math.max(0.5, Number(entry.weightKg || 0));
      const reps = Math.max(1, Math.round(Number(entry.reps || 1)));
      const sets = Math.max(1, Math.round(Number(entry.sets || 1)));
      const date = entry.date || new Date().toISOString().slice(0, 10);
      const exercise = String(entry.exercise || '').trim();
      const est1RM = reps === 1 ? Math.round(weightKg * 10) / 10 : Math.round(weightKg * (1 + reps / 30) * 10) / 10;
      const history = readJson(KEYS.STRENGTH_HISTORY, []);
      const rec = {
        id: 'lift-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        exercise,
        muscle: entry.muscle || '',
        weightKg,
        reps,
        sets,
        est1RM,
        date
      };
      history.push(rec);
      history.sort((a, b) => a.date.localeCompare(b.date));
      writeJson(KEYS.STRENGTH_HISTORY, history.slice(-600));

      const prs = readJson(KEYS.PERSONAL_RECORDS, {});
      const prev = prs[exercise];
      let isNewPR = false;
      if (!prev || est1RM >= Number(prev.est1RM || 0)) {
        isNewPR = !prev || est1RM > Number(prev.est1RM || 0);
        prs[exercise] = { weightKg, reps, est1RM, date };
        writeJson(KEYS.PERSONAL_RECORDS, prs);
      }
      return { record: rec, history, prs, isNewPR, est1RM };
    },
    deleteLiftHistoryEntry(id) {
      const history = readJson(KEYS.STRENGTH_HISTORY, []);
      const target = history.find((x) => x.id === id);
      const next = history.filter((x) => x.id !== id);
      writeJson(KEYS.STRENGTH_HISTORY, next);
      if (target) {
        const prs = readJson(KEYS.PERSONAL_RECORDS, {});
        const same = next.filter((x) => x.exercise === target.exercise);
        if (same.length === 0) {
          delete prs[target.exercise];
        } else {
          const best = same.reduce((a, b) => (Number(b.est1RM) > Number(a.est1RM) ? b : a));
          prs[target.exercise] = {
            weightKg: best.weightKg,
            reps: best.reps,
            est1RM: best.est1RM,
            date: best.date
          };
        }
        writeJson(KEYS.PERSONAL_RECORDS, prs);
      }
      return next;
    },
    getWorkoutProgramsState() {
      return readJson(KEYS.WORKOUT_PROGRAMS, { activeSplit: 'ppl', dayIndex: 0, logs: [] });
    },
    saveWorkoutProgramsState(state) {
      writeJson(KEYS.WORKOUT_PROGRAMS, state);
      return state;
    },
    getActiveWorkoutSession() {
      const prog = this.getWorkoutProgramsState();
      return prog.activeSession || null;
    },
    saveActiveWorkoutSession(session) {
      const prog = this.getWorkoutProgramsState();
      prog.activeSession = session;
      writeJson(KEYS.WORKOUT_PROGRAMS, prog);
      return session;
    },
    clearActiveWorkoutSession() {
      const prog = this.getWorkoutProgramsState();
      delete prog.activeSession;
      writeJson(KEYS.WORKOUT_PROGRAMS, prog);
    },
    getCheckinByDate(date) {
      const all = readJson(KEYS.CHECKINS, {});
      return all[date] || null;
    },
    getAllCheckins() {
      return readJson(KEYS.CHECKINS, {});
    },
    saveCheckinByDate(date, checkin) {
      const all = readJson(KEYS.CHECKINS, {});
      all[date] = checkin;
      writeJson(KEYS.CHECKINS, all);
      return checkin;
    },
    getCombos() {
      return readJson(KEYS.COMBOS, []);
    },
    saveCombo(combo) {
      const list = readJson(KEYS.COMBOS, []);
      list.unshift({ ...combo, id: 'combo-' + Date.now() });
      writeJson(KEYS.COMBOS, list);
      return list;
    },
    deleteCombo(id) {
      const list = readJson(KEYS.COMBOS, []).filter((c) => c.id !== id);
      writeJson(KEYS.COMBOS, list);
      return list;
    },
    getStepsByDate(date) {
      const all = readJson(KEYS.STEPS, {});
      return Number(all[date] || 0);
    },
    saveStepsByDate(date, steps) {
      const all = readJson(KEYS.STEPS, {});
      all[date] = Math.max(0, Math.round(steps));
      writeJson(KEYS.STEPS, all);
      return all[date];
    },
    getSupplementCatalog() {
      return readJson(KEYS.SUPP_LIST, DEFAULT_SUPPLEMENTS);
    },
    saveSupplementCatalog(list) {
      writeJson(KEYS.SUPP_LIST, list);
    },
    getSupplementsByDate(date) {
      const all = readJson(KEYS.SUPPLEMENTS, {});
      return Array.isArray(all[date]) ? all[date] : [];
    },
    toggleSupplementForDate(date, id) {
      const all = readJson(KEYS.SUPPLEMENTS, {});
      const list = Array.isArray(all[date]) ? all[date] : [];
      const exists = list.includes(id);
      all[date] = exists ? list.filter((x) => x !== id) : [...list, id];
      writeJson(KEYS.SUPPLEMENTS, all);
      return all[date];
    },
    getWeights() {
      return readJson(KEYS.WEIGHT, []);
    },
    saveWeight(date, weightKg, note = '') {
      const list = readJson(KEYS.WEIGHT, []);
      const idx = list.findIndex((item) => item.log_date === date);
      const record = { log_date: date, weight_kg: Number(weightKg), note };
      if (idx >= 0) list[idx] = record;
      else list.push(record);
      list.sort((a, b) => a.log_date.localeCompare(b.log_date));
      writeJson(KEYS.WEIGHT, list);
      return list;
    },
    deleteWeight(date) {
      const list = readJson(KEYS.WEIGHT, []).filter((w) => w.log_date !== date);
      writeJson(KEYS.WEIGHT, list);
      return list;
    },
    getMeasurements() {
      return readJson(KEYS.MEASUREMENTS, []);
    },
    saveMeasurement(record) {
      const list = readJson(KEYS.MEASUREMENTS, []);
      const idx = list.findIndex((m) => m.date === record.date);
      if (idx >= 0) list[idx] = record;
      else list.push(record);
      list.sort((a, b) => a.date.localeCompare(b.date));
      writeJson(KEYS.MEASUREMENTS, list);
      return list;
    },
    deleteMeasurement(date) {
      const list = readJson(KEYS.MEASUREMENTS, []).filter((m) => m.date !== date);
      writeJson(KEYS.MEASUREMENTS, list);
      return list;
    },
    getWeeklyPlan() {
      return readJson(KEYS.WEEKLY_PLAN, null);
    },
    saveWeeklyPlan(plan) {
      writeJson(KEYS.WEEKLY_PLAN, plan);
    },
    getAutoPlanConfig() {
      return readJson(KEYS.AUTO_PLAN_CONFIG, { dietMode: 'balanced', exclusions: [], mealsPerDay: null });
    },
    saveAutoPlanConfig(cfg) {
      writeJson(KEYS.AUTO_PLAN_CONFIG, cfg);
      return cfg;
    },
    getScanHistory() {
      return readJson(KEYS.SCAN_HISTORY, []);
    },
    addScanHistory(food) {
      const list = readJson(KEYS.SCAN_HISTORY, []);
      const filtered = list.filter((x) => x.barcode !== food.barcode || x.name !== food.name);
      filtered.unshift({ ...food, scannedAt: new Date().toISOString() });
      writeJson(KEYS.SCAN_HISTORY, filtered.slice(0, 30));
    },
    clearScanHistory() {
      writeJson(KEYS.SCAN_HISTORY, []);
    },
    getCustomMeals() {
      return readJson(KEYS.CUSTOM_MEALS, []);
    },
    saveCustomMeals(meals) {
      writeJson(KEYS.CUSTOM_MEALS, meals);
    },
    deleteCustomMeal(slug) {
      const next = readJson(KEYS.CUSTOM_MEALS, []).filter((m) => m.slug !== slug);
      writeJson(KEYS.CUSTOM_MEALS, next);
      return next;
    },
    getCustomFoods() {
      return readJson(KEYS.CUSTOM_FOODS, []);
    },
    saveCustomFood(food) {
      const list = readJson(KEYS.CUSTOM_FOODS, []);
      const idx = list.findIndex((f) => (f.barcode && f.barcode === food.barcode) || f.name === food.name);
      if (idx >= 0) list[idx] = food;
      else list.unshift(food);
      writeJson(KEYS.CUSTOM_FOODS, list.slice(0, 200));
    },
    deleteCustomFood(idx) {
      const list = readJson(KEYS.CUSTOM_FOODS, []);
      list.splice(idx, 1);
      writeJson(KEYS.CUSTOM_FOODS, list);
      return list;
    },
    getFavoriteMeals() {
      return readJson(KEYS.FAVORITE_MEALS, []);
    },
    toggleFavoriteMeal(slug) {
      const favs = readJson(KEYS.FAVORITE_MEALS, []);
      const exists = favs.includes(slug);
      const next = exists ? favs.filter((s) => s !== slug) : [slug, ...favs];
      writeJson(KEYS.FAVORITE_MEALS, next);
      return !exists;
    },
    getRecentFoods() {
      return readJson(KEYS.RECENT_FOODS, []);
    },
    addRecentFood(entry) {
      const list = readJson(KEYS.RECENT_FOODS, []);
      const g = Math.max(1, Number(entry.grams || 100));
      const factor = 100 / g;
      const snapshot = {
        barcode: entry.barcode || '',
        name: entry.name,
        brand: entry.brand || '',
        kcal_100g: Math.round(Number(entry.kcal || 0) * factor * 10) / 10,
        protein_100g: Math.round(Number(entry.protein_g || 0) * factor * 10) / 10,
        carbs_100g: Math.round(Number(entry.carbs_g || 0) * factor * 10) / 10,
        sugar_100g: Math.round(Number(entry.sugar_g || 0) * factor * 10) / 10,
        fat_100g: Math.round(Number(entry.fat_g || 0) * factor * 10) / 10,
        fiber_100g: Math.round(Number(entry.fiber_g || 0) * factor * 10) / 10,
        salt_100g: Math.round(Number(entry.salt_g || 0) * factor * 100) / 100,
        serving_g: g
      };
      const filtered = list.filter((x) => x.name !== snapshot.name);
      filtered.unshift(snapshot);
      writeJson(KEYS.RECENT_FOODS, filtered.slice(0, 20));
    },
    getShoppingList() {
      return readJson(KEYS.SHOPPING, []);
    },
    saveShoppingList(items) {
      writeJson(KEYS.SHOPPING, items);
      return items;
    },
    addShoppingItems(newItems) {
      const list = readJson(KEYS.SHOPPING, []);
      newItems.forEach((item) => {
        const unit = item.unit || 'g';
        const aisle = item.aisle || (window.FitFoodsDB?.guessAisle ? FitFoodsDB.guessAisle(item.name) : 'Produkty suche i zboża');
        const existing = list.find(
          (x) => !x.done && x.name.toLowerCase() === item.name.toLowerCase() && x.unit === unit
        );
        if (existing) {
          existing.grams = Math.round((Number(existing.grams || 0) + Number(item.grams || 0)) * 10) / 10;
          if (!existing.aisle) existing.aisle = aisle;
        } else {
          list.push({
            id: Date.now() + Math.random(),
            name: item.name,
            grams: Number(item.grams || 0),
            unit,
            aisle,
            done: false
          });
        }
      });
      writeJson(KEYS.SHOPPING, list);
      return list;
    },
    exportAll() {
      return {
        app: 'FitBestia',
        version: '3.0',
        exportedAt: new Date().toISOString(),
        profile: this.getProfile(),
        diary: this.getAllDiary(),
        water: readJson(KEYS.WATER, {}),
        workouts: readJson(KEYS.WORKOUTS, {}),
        strengthLogs: readJson(KEYS.STRENGTH_LOGS, {}),
        strengthHistory: this.getStrengthHistory(),
        personalRecords: this.getPersonalRecords(),
        workoutPrograms: this.getWorkoutProgramsState(),
        checkins: readJson(KEYS.CHECKINS, {}),
        combos: this.getCombos(),
        steps: readJson(KEYS.STEPS, {}),
        supplements: readJson(KEYS.SUPPLEMENTS, {}),
        supplementCatalog: this.getSupplementCatalog(),
        weights: this.getWeights(),
        measurements: this.getMeasurements(),
        weeklyPlan: this.getWeeklyPlan(),
        autoPlanConfig: this.getAutoPlanConfig(),
        customMeals: this.getCustomMeals(),
        customFoods: this.getCustomFoods(),
        favorites: this.getFavoriteMeals(),
        shopping: this.getShoppingList(),
        scanHistory: this.getScanHistory(),
        recentFoods: this.getRecentFoods(),
        onboarded: this.isOnboarded(),
        uiState: this.getUiState()
      };
    },
    importAll(data) {
      if (!data || data.app !== 'FitBestia') {
        throw new Error('Nieprawidłowy plik kopii zapasowej FitBestia.');
      }
      if (data.profile) this.saveProfile(data.profile);
      if (data.diary) writeJson(KEYS.DIARY, data.diary);
      if (data.water) writeJson(KEYS.WATER, data.water);
      if (data.workouts) writeJson(KEYS.WORKOUTS, data.workouts);
      if (data.strengthLogs) writeJson(KEYS.STRENGTH_LOGS, data.strengthLogs);
      if (data.strengthHistory) writeJson(KEYS.STRENGTH_HISTORY, data.strengthHistory);
      if (data.personalRecords) writeJson(KEYS.PERSONAL_RECORDS, data.personalRecords);
      if (data.workoutPrograms) writeJson(KEYS.WORKOUT_PROGRAMS, data.workoutPrograms);
      if (data.checkins) writeJson(KEYS.CHECKINS, data.checkins);
      if (data.combos) writeJson(KEYS.COMBOS, data.combos);
      if (data.steps) writeJson(KEYS.STEPS, data.steps);
      if (data.supplements) writeJson(KEYS.SUPPLEMENTS, data.supplements);
      if (data.supplementCatalog) writeJson(KEYS.SUPP_LIST, data.supplementCatalog);
      if (data.weights) writeJson(KEYS.WEIGHT, data.weights);
      if (data.measurements) writeJson(KEYS.MEASUREMENTS, data.measurements);
      if (data.weeklyPlan) writeJson(KEYS.WEEKLY_PLAN, data.weeklyPlan);
      if (data.autoPlanConfig) writeJson(KEYS.AUTO_PLAN_CONFIG, data.autoPlanConfig);
      if (data.customMeals) writeJson(KEYS.CUSTOM_MEALS, data.customMeals);
      if (data.customFoods) writeJson(KEYS.CUSTOM_FOODS, data.customFoods);
      if (data.favorites) writeJson(KEYS.FAVORITE_MEALS, data.favorites);
      if (data.shopping) writeJson(KEYS.SHOPPING, data.shopping);
      if (data.scanHistory) writeJson(KEYS.SCAN_HISTORY, data.scanHistory);
      if (data.recentFoods) writeJson(KEYS.RECENT_FOODS, data.recentFoods);
      if (data.onboarded) this.setOnboarded();
      if (data.uiState) writeJson(KEYS.UI_STATE, data.uiState);
    }
  };
})();
