window.FitAPI = (function () {
  let phpAvailable = false;
  let dbConnected = false;

  async function request(url, options = {}) {
    const token = FitStorage.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    };
    if (token) {
      headers['Authorization'] = 'Bearer ' + token;
    }

    const res = await fetch(url, {
      ...options,
      headers
    });

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Serwer nie obsługuje PHP JSON (środowisko statyczne).');
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data.error || 'Błąd połączenia z serwerem.');
      err.status = res.status;
      err.payload = data;
      throw err;
    }
    return data;
  }

  function isCloudActive() {
    return phpAvailable && dbConnected && Boolean(FitStorage.getToken());
  }

  function mapCloudSlot(slot) {
    if (['breakfast', 'lunch', 'dinner', 'snack'].includes(slot)) return slot;
    if (slot === 'snack2') return 'snack';
    return 'snack';
  }

  return {
    async checkStatus() {
      try {
        const res = await request('api/auth.php?action=status');
        phpAvailable = typeof res.db_connected === 'boolean';
        dbConnected = Boolean(res.db_connected);
        return { online: true, phpAvailable, dbConnected };
      } catch {
        phpAvailable = false;
        dbConnected = false;
        return { online: false, phpAvailable: false, dbConnected: false };
      }
    },

    isPhpAvailable() {
      return phpAvailable;
    },

    isDbConnected() {
      return dbConnected;
    },

    isCloudActive,

    async register(payload) {
      const res = await request('api/auth.php?action=register', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      FitStorage.setAuth(res.token, res.user);
      return res;
    },

    async login(payload) {
      const res = await request('api/auth.php?action=login', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      FitStorage.setAuth(res.token, res.user);
      return res;
    },

    async logout() {
      try {
        if (phpAvailable && FitStorage.getToken()) {
          await request('api/auth.php?action=logout', { method: 'POST' });
        }
      } catch {
      }
      FitStorage.setAuth('', null);
    },

    async getProfile() {
      if (isCloudActive()) {
        try {
          const res = await request('api/profile.php');
          if (res.profile) {
            const p = {
              ...FitStorage.getProfile(),
              ...res.profile,
              age: Number(res.profile.age),
              height_cm: Number(res.profile.height_cm),
              weight_kg: Number(res.profile.weight_kg),
              target_weight_kg: Number(res.profile.target_weight_kg),
              activity_level: Number(res.profile.activity_level),
              weekly_rate_kg: Number(res.profile.weekly_rate_kg),
              bmr_kcal: Number(res.profile.bmr_kcal),
              tdee_kcal: Number(res.profile.tdee_kcal),
              target_kcal: Number(res.profile.target_kcal),
              target_protein_g: Number(res.profile.target_protein_g),
              target_carbs_g: Number(res.profile.target_carbs_g),
              target_fat_g: Number(res.profile.target_fat_g),
              target_fiber_g: Number(res.profile.target_fiber_g),
              target_water_ml: Number(res.profile.target_water_ml)
            };
            FitStorage.saveProfile(p);
            return p;
          }
        } catch {
        }
      }
      return FitStorage.getProfile();
    },

    async saveProfile(profile) {
      FitStorage.saveProfile(profile);
      if (isCloudActive()) {
        await request('api/profile.php', {
          method: 'PUT',
          body: JSON.stringify(profile)
        });
      }
      return profile;
    },

    async getDiary(date) {
      if (isCloudActive()) {
        try {
          const res = await request('api/diary.php?date=' + encodeURIComponent(date));
          const entries = (res.entries || []).map((e) => ({
            ...e,
            id: Number(e.id),
            grams: Number(e.grams),
            kcal: Number(e.kcal),
            protein_g: Number(e.protein_g),
            carbs_g: Number(e.carbs_g),
            sugar_g: Number(e.sugar_g),
            fat_g: Number(e.fat_g),
            fiber_g: Number(e.fiber_g),
            salt_g: Number(e.salt_g)
          }));
          FitStorage.saveDiaryByDate(date, entries);
          FitStorage.saveWaterByDate(date, Number(res.water_ml || 0));
          return { entries, water_ml: Number(res.water_ml || 0) };
        } catch {
        }
      }
      return {
        entries: FitStorage.getDiaryByDate(date),
        water_ml: FitStorage.getWaterByDate(date)
      };
    },

    async addDiaryEntry(entry) {
      const normalized = {
        ...entry,
        meal_slot: entry.meal_slot || 'lunch'
      };
      const localEntry = {
        ...normalized,
        id: Date.now() + Math.floor(Math.random() * 1000)
      };
      if (isCloudActive()) {
        const res = await request('api/diary.php', {
          method: 'POST',
          body: JSON.stringify({ ...normalized, meal_slot: mapCloudSlot(normalized.meal_slot) })
        });
        localEntry.id = res.id;
      }
      const current = FitStorage.getDiaryByDate(normalized.entry_date);
      current.push(localEntry);
      FitStorage.saveDiaryByDate(normalized.entry_date, current);
      FitStorage.addRecentFood(localEntry);
      return localEntry;
    },

    async updateDiaryEntryGrams(date, id, newGrams, newSlot = null) {
      const list = FitStorage.getDiaryByDate(date);
      const item = list.find((e) => String(e.id) === String(id));
      if (item) {
        const ratio = newGrams / Math.max(1, Number(item.grams));
        item.grams = Math.round(newGrams * 10) / 10;
        item.kcal = Math.round(item.kcal * ratio * 10) / 10;
        item.protein_g = Math.round(item.protein_g * ratio * 10) / 10;
        item.carbs_g = Math.round(item.carbs_g * ratio * 10) / 10;
        item.sugar_g = Math.round((item.sugar_g || 0) * ratio * 10) / 10;
        item.fat_g = Math.round(item.fat_g * ratio * 10) / 10;
        item.fiber_g = Math.round((item.fiber_g || 0) * ratio * 10) / 10;
        item.salt_g = Math.round((item.salt_g || 0) * ratio * 100) / 100;
        if (newSlot) item.meal_slot = newSlot;
        FitStorage.saveDiaryByDate(date, list);
      }
      if (isCloudActive()) {
        await request('api/diary.php', {
          method: 'PATCH',
          body: JSON.stringify({ id, grams: newGrams, meal_slot: newSlot ? mapCloudSlot(newSlot) : undefined })
        });
      }
    },

    async deleteDiaryEntry(date, id) {
      const list = FitStorage.getDiaryByDate(date);
      const removed = list.find((e) => String(e.id) === String(id)) || null;
      const next = list.filter((e) => String(e.id) !== String(id));
      FitStorage.saveDiaryByDate(date, next);
      if (isCloudActive()) {
        await request('api/diary.php?id=' + encodeURIComponent(id), {
          method: 'DELETE'
        });
      }
      return removed;
    },

    async clearDiaryDate(date) {
      const list = FitStorage.getDiaryByDate(date);
      FitStorage.saveDiaryByDate(date, []);
      if (isCloudActive()) {
        for (const item of list) {
          await request('api/diary.php?id=' + encodeURIComponent(item.id), { method: 'DELETE' }).catch(() => {});
        }
      }
      return list;
    },

    async copyDay(fromDate, toDate, onlySlot = null) {
      const source = FitStorage.getDiaryByDate(fromDate).filter((e) => !onlySlot || e.meal_slot === onlySlot);
      if (!source.length) return 0;
      if (isCloudActive() && !onlySlot) {
        const res = await request('api/diary.php', {
          method: 'POST',
          body: JSON.stringify({ action: 'copy_day', from_date: fromDate, to_date: toDate })
        });
        await this.getDiary(toDate);
        return res.copied || 0;
      }
      const target = FitStorage.getDiaryByDate(toDate);
      const cloned = source.map((e, idx) => ({
        ...e,
        id: Date.now() + idx + Math.floor(Math.random() * 100),
        entry_date: toDate
      }));
      FitStorage.saveDiaryByDate(toDate, [...target, ...cloned]);
      return cloned.length;
    },

    async addWater(date, amountMl) {
      const current = FitStorage.getWaterByDate(date);
      const next = FitStorage.saveWaterByDate(date, current + amountMl);
      if (isCloudActive()) {
        const res = await request('api/progress.php', {
          method: 'POST',
          body: JSON.stringify({ type: 'water', date, amount_ml: amountMl })
        });
        FitStorage.saveWaterByDate(date, res.water_ml);
        return res.water_ml;
      }
      return next;
    },

    async logWeight(date, weightKg, note = '') {
      const list = FitStorage.saveWeight(date, weightKg, note);
      if (isCloudActive()) {
        await request('api/progress.php', {
          method: 'POST',
          body: JSON.stringify({ type: 'weight', date, weight_kg: weightKg, note })
        });
      }
      return list;
    },

    async getProgress(days = 14) {
      if (isCloudActive()) {
        try {
          return await request('api/progress.php?days=' + encodeURIComponent(days));
        } catch {
        }
      }
      const today = new Date();
      const cutoff = new Date(today);
      cutoff.setDate(cutoff.getDate() - days);
      const cutoffStr = cutoff.toISOString().slice(0, 10);

      const weights = FitStorage.getWeights().filter((w) => w.log_date >= cutoffStr);
      const allDiary = FitStorage.getAllDiary();
      const calories = Object.keys(allDiary)
        .filter((d) => d >= cutoffStr)
        .sort()
        .map((d) => {
          const items = allDiary[d] || [];
          return {
            entry_date: d,
            kcal: Math.round(items.reduce((s, x) => s + Number(x.kcal || 0), 0)),
            protein_g: Math.round(items.reduce((s, x) => s + Number(x.protein_g || 0), 0) * 10) / 10,
            carbs_g: Math.round(items.reduce((s, x) => s + Number(x.carbs_g || 0), 0) * 10) / 10,
            fat_g: Math.round(items.reduce((s, x) => s + Number(x.fat_g || 0), 0) * 10) / 10
          };
        });
      return { weights, calories };
    },

    async getCustomMeals() {
      if (isCloudActive()) {
        try {
          const res = await request('api/meals.php');
          FitStorage.saveCustomMeals(res.meals || []);
          return res.meals || [];
        } catch {
        }
      }
      return FitStorage.getCustomMeals();
    },

    async saveCustomMeal(meal) {
      const list = FitStorage.getCustomMeals();
      const localMeal = {
        ...meal,
        id: 'custom-' + Date.now(),
        slug: meal.slug || 'custom-' + Date.now(),
        isCustom: true
      };
      if (isCloudActive()) {
        const res = await request('api/meals.php', {
          method: 'POST',
          body: JSON.stringify(meal)
        });
        localMeal.db_id = res.id;
        localMeal.id = 'custom-' + res.id;
        localMeal.slug = res.slug;
      }
      list.unshift(localMeal);
      FitStorage.saveCustomMeals(list);
      return localMeal;
    },

    async deleteCustomMeal(meal) {
      const next = FitStorage.deleteCustomMeal(meal.slug);
      if (isCloudActive() && meal.db_id) {
        await request('api/meals.php?id=' + encodeURIComponent(meal.db_id), { method: 'DELETE' }).catch(() => {});
      }
      return next;
    },

    async lookupBarcode(code) {
      const custom = FitStorage.getCustomFoods().find((f) => f.barcode === code);
      if (custom) {
        return custom;
      }

      if (phpAvailable) {
        try {
          const res = await request('api/barcode.php?code=' + encodeURIComponent(code));
          if (res.food) return res.food;
        } catch (err) {
          if (err.status === 404) {
            throw err;
          }
        }
      }

      const offRes = await fetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(code) + '.json');
      if (!offRes.ok) {
        throw new Error('Błąd połączenia z bazą produktów.');
      }
      const data = await offRes.json();
      if (data.status !== 1 || !data.product) {
        throw new Error('Nie znaleziono produktu o tym kodzie.');
      }
      const p = data.product;
      const n = p.nutriments || {};
      const kcal = Number(n['energy-kcal_100g'] ?? n['energy-kcal'] ?? (n['energy_100g'] ? n['energy_100g'] / 4.184 : 0));
      return {
        barcode: code,
        name: p.product_name_pl || p.product_name || p.generic_name || ('Produkt ' + code),
        brand: p.brands || '',
        kcal_100g: Math.round(kcal * 10) / 10,
        protein_100g: Math.round(Number(n.proteins_100g || 0) * 10) / 10,
        carbs_100g: Math.round(Number(n.carbohydrates_100g || 0) * 10) / 10,
        sugar_100g: Math.round(Number(n.sugars_100g || 0) * 10) / 10,
        fat_100g: Math.round(Number(n.fat_100g || 0) * 10) / 10,
        sat_fat_100g: Math.round(Number(n['saturated-fat_100g'] || 0) * 10) / 10,
        fiber_100g: Math.round(Number(n.fiber_100g || 0) * 10) / 10,
        salt_100g: Math.round(Number(n.salt_100g || 0) * 100) / 100,
        serving_g: Number(p.serving_quantity || 100) || 100
      };
    }
  };
})();
