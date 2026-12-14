window.FitWorkouts = (function () {
  const TEMPLATES = {
    push: {
      title: 'Push (Klatka / Barki / Triceps)',
      exercises: ['Wyciskanie sztangi na ławce', 'Wyciskanie hantli skos górny', 'OHP / Wyciskanie nad głowę', 'Wznosy hantli bokiem', 'Prostowanie na wyciągu']
    },
    pull: {
      title: 'Pull (Plecy / Biceps)',
      exercises: ['Podciąganie na drążku', 'Wiosłowanie sztangą', 'Ściąganie wyciągu górnego', 'Face Pull', 'Uginanie ramion ze sztangą']
    },
    legs: {
      title: 'Legs (Nogi / Brzuch)',
      exercises: ['Przysiad ze sztangą', 'Rumuński martwy ciąg', 'Suwnica na nogi', 'Uginanie nóg (Dwugłowe)', 'Wspięcia na łydki']
    },
    fbw: {
      title: 'Full Body Workout',
      exercises: ['Przysiad ze sztangą', 'Wyciskanie sztangi na ławce', 'Wiosłowanie hantlem', 'OHP / Wyciskanie nad głowę', 'Martwy ciąg']
    }
  };

  const WORKOUT_SPLITS = {
    ppl: {
      id: 'ppl',
      title: 'Push / Pull / Legs (Hypertrophy PRO)',
      subtitle: 'Klasyczny 3–6 dniowy podział pod maksymalną objętość i progres siły',
      days: [
        {
          id: 'ppl-push',
          name: 'Dzień 1 · PUSH (Klatka, Barki, Triceps)',
          focus: 'Siła wyciskań + szerokość barków + długa głowa tricepsa',
          items: [
            { atlasId: 'bench-press', name: 'Wyciskanie sztangi na ławce poziomej', muscle: 'chest', sets: 4, reps: '5–8', rest: 150, rir: '1–2', trackLift: 'Wyciskanie sztangi na ławce' },
            { atlasId: 'incline-db-press', name: 'Wyciskanie hantli na skosie górnym 30°', muscle: 'chest', sets: 3, reps: '8–12', rest: 120, rir: '1–2', trackLift: 'Wyciskanie hantli skos górny' },
            { atlasId: 'ohp-barbell', name: 'Wyciskanie żołnierskie sztangi (OHP)', muscle: 'shoulders', sets: 3, reps: '6–10', rest: 120, rir: '2', trackLift: 'OHP / Wyciskanie nad głowę' },
            { atlasId: 'lateral-raise', name: 'Wznosy hantli bokiem', muscle: 'shoulders', sets: 4, reps: '12–18', rest: 75, rir: '0–1', trackLift: 'Wznosy hantli bokiem' },
            { atlasId: 'cable-fly', name: 'Rozpiętki na bramie / linkach wyciągu', muscle: 'chest', sets: 3, reps: '12–15', rest: 75, rir: '1', trackLift: 'Rozpiętki na bramie' },
            { atlasId: 'skull-crusher', name: 'Wyciskanie francuskie sztangą łamaną', muscle: 'triceps', sets: 3, reps: '8–12', rest: 90, rir: '1', trackLift: 'Wyciskanie francuskie' },
            { atlasId: 'triceps-pushdown', name: 'Prostowanie ramion z liną na wyciągu', muscle: 'triceps', sets: 3, reps: '12–15', rest: 75, rir: '0–1', trackLift: 'Prostowanie na wyciągu' }
          ]
        },
        {
          id: 'ppl-pull',
          name: 'Dzień 2 · PULL (Plecy, Tył Barku, Biceps)',
          focus: 'Szerokość V-taper + grubość grzbietu + pełne uginania ramion',
          items: [
            { atlasId: 'pull-up', name: 'Podciąganie na drążku szerokim chwytem', muscle: 'back', sets: 4, reps: '6–12', rest: 150, rir: '1–2', trackLift: 'Podciąganie na drążku' },
            { atlasId: 'barbell-row', name: 'Wiosłowanie sztangą w opadzie tułowia', muscle: 'back', sets: 4, reps: '6–10', rest: 120, rir: '1–2', trackLift: 'Wiosłowanie sztangą' },
            { atlasId: 'lat-pulldown', name: 'Ściąganie drążka wyciągu górnego', muscle: 'back', sets: 3, reps: '10–12', rest: 90, rir: '1', trackLift: 'Ściąganie wyciągu górnego' },
            { atlasId: 'face-pull', name: 'Face Pull na wyciągu (tył barków)', muscle: 'shoulders', sets: 4, reps: '14–18', rest: 75, rir: '1', trackLift: 'Face Pull' },
            { atlasId: 'incline-db-curl', name: 'Uginanie hantli na ławce skośnej 45°', muscle: 'biceps', sets: 3, reps: '10–12', rest: 90, rir: '1', trackLift: 'Uginanie na ławce skośnej' },
            { atlasId: 'hammer-curl', name: 'Uginanie hantli młotkowe', muscle: 'biceps', sets: 3, reps: '10–14', rest: 75, rir: '0–1', trackLift: 'Curl hantlami / młotkowy' }
          ]
        },
        {
          id: 'ppl-legs',
          name: 'Dzień 3 · LEGS (Nogi, Pośladki, Core)',
          focus: 'Siła przysiadu + dwugłowe RDL + pełny zakres łydek i brzucha',
          items: [
            { atlasId: 'back-squat', name: 'Przysiad ze sztangą na plecach', muscle: 'quads', sets: 4, reps: '5–8', rest: 180, rir: '1–2', trackLift: 'Przysiad ze sztangą' },
            { atlasId: 'rdl-barbell', name: 'Rumuński martwy ciąg (RDL)', muscle: 'hamstrings', sets: 4, reps: '6–10', rest: 150, rir: '1–2', trackLift: 'Rumuński martwy ciąg' },
            { atlasId: 'bulgarian-split-squat', name: 'Przysiad bułgarski z hantlami', muscle: 'quads', sets: 3, reps: '8–12', rest: 90, rir: '1', trackLift: 'Przysiad bułgarski' },
            { atlasId: 'seated-leg-curl', name: 'Uginanie nóg siedząc na maszynie', muscle: 'hamstrings', sets: 3, reps: '10–15', rest: 90, rir: '1', trackLift: 'Uginanie nóg (Dwugłowe)' },
            { atlasId: 'standing-calf-raise', name: 'Wspięcia na palce stojąc (2s pauzy)', muscle: 'calves', sets: 4, reps: '12–18', rest: 60, rir: '0–1', trackLift: 'Wspięcia na łydki' },
            { atlasId: 'cable-crunch', name: 'Allachy z liną na wyciągu', muscle: 'abs', sets: 3, reps: '12–16', rest: 60, rir: '1', trackLift: 'Allachy na wyciągu' }
          ]
        }
      ]
    },
    upper_lower: {
      id: 'upper_lower',
      title: 'Upper / Lower (4 dni · Siła & Masa)',
      subtitle: 'Optymalna częstotliwość 2x/tydz. na partię z balansem góra-dół',
      days: [
        {
          id: 'ul-upper-a',
          name: 'Góra A · Nacisk Poziomy + Siła',
          focus: 'Ławka pozioma, ciężkie wiosłowanie i izolacja ramion',
          items: [
            { atlasId: 'bench-press', name: 'Wyciskanie sztangi na ławce poziomej', muscle: 'chest', sets: 4, reps: '5–7', rest: 150, rir: '2', trackLift: 'Wyciskanie sztangi na ławce' },
            { atlasId: 'barbell-row', name: 'Wiosłowanie sztangą w opadzie', muscle: 'back', sets: 4, reps: '6–8', rest: 150, rir: '2', trackLift: 'Wiosłowanie sztangą' },
            { atlasId: 'seated-db-ohp', name: 'Wyciskanie hantli siedząc 75°', muscle: 'shoulders', sets: 3, reps: '8–12', rest: 120, rir: '1', trackLift: 'Wyciskanie hantli barki' },
            { atlasId: 'lat-pulldown', name: 'Ściąganie drążka wyciągu górnego', muscle: 'back', sets: 3, reps: '10–12', rest: 90, rir: '1', trackLift: 'Ściąganie wyciągu górnego' },
            { atlasId: 'barbell-curl', name: 'Uginanie ramion ze sztangą', muscle: 'biceps', sets: 3, reps: '8–12', rest: 90, rir: '1', trackLift: 'Uginanie ramion ze sztangą' },
            { atlasId: 'triceps-pushdown', name: 'Prostowanie ramion z liną', muscle: 'triceps', sets: 3, reps: '10–15', rest: 75, rir: '1', trackLift: 'Prostowanie na wyciągu' }
          ]
        },
        {
          id: 'ul-lower-a',
          name: 'Dół A · Przysiad & Czworogłowe',
          focus: 'Przysiad ze sztangą, suwnica i tylna taśma uzupełniająco',
          items: [
            { atlasId: 'back-squat', name: 'Przysiad ze sztangą na plecach', muscle: 'quads', sets: 4, reps: '5–8', rest: 180, rir: '2', trackLift: 'Przysiad ze sztangą' },
            { atlasId: 'rdl-barbell', name: 'Rumuński martwy ciąg', muscle: 'hamstrings', sets: 3, reps: '8–10', rest: 150, rir: '2', trackLift: 'Rumuński martwy ciąg' },
            { atlasId: 'leg-press', name: 'Wypychanie nóg na suwnicy', muscle: 'quads', sets: 3, reps: '10–15', rest: 120, rir: '1', trackLift: 'Suwnica na nogi' },
            { atlasId: 'leg-extension', name: 'Wyprosty nóg siedząc', muscle: 'quads', sets: 3, reps: '12–16', rest: 75, rir: '0–1', trackLift: 'Wyprosty nóg siedząc' },
            { atlasId: 'standing-calf-raise', name: 'Wspięcia na palce stojąc', muscle: 'calves', sets: 4, reps: '12–18', rest: 60, rir: '1', trackLift: 'Wspięcia na łydki' },
            { atlasId: 'hanging-leg-raise', name: 'Unoszenie nóg w zwisie', muscle: 'abs', sets: 3, reps: '10–15', rest: 75, rir: '1', trackLift: 'Unoszenie nóg w zwisie' }
          ]
        },
        {
          id: 'ul-upper-b',
          name: 'Góra B · Hipertrofia Skos + Szerokość',
          focus: 'Górna klatka, podciąganie, boczny i tylny akton barków',
          items: [
            { atlasId: 'incline-db-press', name: 'Wyciskanie hantli na skosie górnym 30°', muscle: 'chest', sets: 4, reps: '8–12', rest: 120, rir: '1', trackLift: 'Wyciskanie hantli skos górny' },
            { atlasId: 'pull-up', name: 'Podciąganie na drążku', muscle: 'back', sets: 4, reps: '6–12', rest: 150, rir: '1', trackLift: 'Podciąganie na drążku' },
            { atlasId: 'cable-fly', name: 'Rozpiętki na bramie / linkach', muscle: 'chest', sets: 3, reps: '12–15', rest: 75, rir: '1', trackLift: 'Rozpiętki na bramie' },
            { atlasId: 'cable-lateral-raise', name: 'Wznosy bokiem na wyciągu dolnym', muscle: 'shoulders', sets: 4, reps: '12–16', rest: 75, rir: '0–1', trackLift: 'Wznosy bokiem wyciąg' },
            { atlasId: 'face-pull', name: 'Face Pull na wyciągu', muscle: 'shoulders', sets: 3, reps: '14–18', rest: 75, rir: '1', trackLift: 'Face Pull' },
            { atlasId: 'overhead-cable-ext', name: 'Wyprosty triceps nad głową', muscle: 'triceps', sets: 3, reps: '10–15', rest: 75, rir: '1', trackLift: 'Wyprosty triceps nad głową' },
            { atlasId: 'preacher-curl', name: 'Uginanie na modlitewniku', muscle: 'biceps', sets: 3, reps: '10–12', rest: 75, rir: '1', trackLift: 'Modlitewnik biceps' }
          ]
        },
        {
          id: 'ul-lower-b',
          name: 'Dół B · Martwy Ciąg & Pośladki',
          focus: 'Tylny łańcuch + przysiad bułgarski + łydki siedząc',
          items: [
            { atlasId: 'deadlift-classic', name: 'Martwy ciąg klasyczny', muscle: 'hamstrings', sets: 3, reps: '3–6', rest: 180, rir: '2', trackLift: 'Martwy ciąg' },
            { atlasId: 'hip-thrust', name: 'Hip Thrust ze sztangą', muscle: 'hamstrings', sets: 4, reps: '8–12', rest: 120, rir: '1', trackLift: 'Hip Thrust' },
            { atlasId: 'bulgarian-split-squat', name: 'Przysiad bułgarski z hantlami', muscle: 'quads', sets: 3, reps: '8–12', rest: 90, rir: '1', trackLift: 'Przysiad bułgarski' },
            { atlasId: 'seated-leg-curl', name: 'Uginanie nóg na maszynie', muscle: 'hamstrings', sets: 3, reps: '12–15', rest: 90, rir: '1', trackLift: 'Uginanie nóg (Dwugłowe)' },
            { atlasId: 'seated-calf-raise', name: 'Wspięcia na palce siedząc', muscle: 'calves', sets: 4, reps: '15–20', rest: 60, rir: '0–1', trackLift: 'Łydki siedząc' },
            { atlasId: 'ab-wheel-rollout', name: 'Kółko na brzuch (Ab-Wheel)', muscle: 'abs', sets: 3, reps: '8–15', rest: 75, rir: '1', trackLift: 'Ab-Wheel Rollout' }
          ]
        }
      ]
    },
    fbw: {
      id: 'fbw',
      title: 'Full Body Workout (FBW · 3 dni)',
      subtitle: 'Kompleksowe wzmocnienie całego ciała w każdej jednostce',
      days: [
        {
          id: 'fbw-a',
          name: 'FBW A · Siła Bazowa',
          focus: 'Przysiad, ławka pozioma, wiosłowanie i core',
          items: [
            { atlasId: 'back-squat', name: 'Przysiad ze sztangą', muscle: 'quads', sets: 4, reps: '5–8', rest: 180, rir: '2', trackLift: 'Przysiad ze sztangą' },
            { atlasId: 'bench-press', name: 'Wyciskanie sztangi na ławce poziomej', muscle: 'chest', sets: 4, reps: '6–8', rest: 150, rir: '2', trackLift: 'Wyciskanie sztangi na ławce' },
            { atlasId: 'barbell-row', name: 'Wiosłowanie sztangą', muscle: 'back', sets: 3, reps: '8–10', rest: 120, rir: '1–2', trackLift: 'Wiosłowanie sztangą' },
            { atlasId: 'lateral-raise', name: 'Wznosy hantli bokiem', muscle: 'shoulders', sets: 3, reps: '12–16', rest: 75, rir: '1', trackLift: 'Wznosy hantli bokiem' },
            { atlasId: 'barbell-curl', name: 'Uginanie ramion ze sztangą', muscle: 'biceps', sets: 2, reps: '10–12', rest: 75, rir: '1', trackLift: 'Uginanie ramion ze sztangą' },
            { atlasId: 'plank-core', name: 'Deska RKC (Aktywny Plank)', muscle: 'abs', sets: 3, reps: '45s', rest: 60, rir: '1', trackLift: 'Plank' }
          ]
        },
        {
          id: 'fbw-b',
          name: 'FBW B · Dynamika & Tylny Łańcuch',
          focus: 'Martwy ciąg, OHP stojąc, podciąganie i dipsy',
          items: [
            { atlasId: 'deadlift-classic', name: 'Martwy ciąg klasyczny', muscle: 'hamstrings', sets: 3, reps: '4–6', rest: 180, rir: '2', trackLift: 'Martwy ciąg' },
            { atlasId: 'ohp-barbell', name: 'Wyciskanie żołnierskie sztangi (OHP)', muscle: 'shoulders', sets: 4, reps: '6–8', rest: 120, rir: '1–2', trackLift: 'OHP / Wyciskanie nad głowę' },
            { atlasId: 'pull-up', name: 'Podciąganie na drążku', muscle: 'back', sets: 3, reps: '6–10', rest: 120, rir: '1–2', trackLift: 'Podciąganie na drążku' },
            { atlasId: 'incline-db-press', name: 'Wyciskanie hantli skos górny', muscle: 'chest', sets: 3, reps: '8–12', rest: 120, rir: '1', trackLift: 'Wyciskanie hantli skos górny' },
            { atlasId: 'triceps-dips', name: 'Dipsy na poręczach', muscle: 'triceps', sets: 3, reps: '8–12', rest: 90, rir: '1', trackLift: 'Dipsy na poręczach' },
            { atlasId: 'standing-calf-raise', name: 'Wspięcia na palce stojąc', muscle: 'calves', sets: 3, reps: '15', rest: 60, rir: '1', trackLift: 'Wspięcia na łydki' }
          ]
        }
      ]
    },
    arnold: {
      id: 'arnold',
      title: 'Arnold Split (6 dni · Estetyka)',
      subtitle: 'Klatka+Plecy / Barki+Ramiona / Nogi — klasyczny schemat Złotej Ery',
      days: [
        {
          id: 'arn-chest-back',
          name: 'Dzień 1 · Klatka + Plecy (Antagoniści)',
          focus: 'Superserie antagonistyczne: maksymalna pompa klatki i grzbietu',
          items: [
            { atlasId: 'bench-press', name: 'Wyciskanie sztangi na ławce poziomej', muscle: 'chest', sets: 4, reps: '6–10', rest: 120, rir: '1–2', trackLift: 'Wyciskanie sztangi na ławce' },
            { atlasId: 'pull-up', name: 'Podciąganie na drążku szerokim chwytem', muscle: 'back', sets: 4, reps: '8–12', rest: 120, rir: '1', trackLift: 'Podciąganie na drążku' },
            { atlasId: 'incline-db-press', name: 'Wyciskanie hantli skos górny 30°', muscle: 'chest', sets: 4, reps: '8–12', rest: 90, rir: '1', trackLift: 'Wyciskanie hantli skos górny' },
            { atlasId: 'barbell-row', name: 'Wiosłowanie sztangą w opadzie', muscle: 'back', sets: 4, reps: '8–10', rest: 90, rir: '1', trackLift: 'Wiosłowanie sztangą' },
            { atlasId: 'cable-fly', name: 'Rozpiętki na bramie / linkach wyciągu', muscle: 'chest', sets: 3, reps: '12–15', rest: 60, rir: '0–1', trackLift: 'Rozpiętki na bramie' },
            { atlasId: 'seated-cable-row', name: 'Wiosłowanie siedząc na wyciągu dolnym', muscle: 'back', sets: 3, reps: '10–14', rest: 75, rir: '1', trackLift: 'Wiosłowanie wyciągiem' }
          ]
        },
        {
          id: 'arn-arms-delts',
          name: 'Dzień 2 · Barki + Biceps + Triceps',
          focus: 'Budowa obręczy barkowej 3D i objętości ramion',
          items: [
            { atlasId: 'ohp-barbell', name: 'Wyciskanie żołnierskie sztangi (OHP)', muscle: 'shoulders', sets: 4, reps: '6–10', rest: 120, rir: '1–2', trackLift: 'OHP / Wyciskanie nad głowę' },
            { atlasId: 'lateral-raise', name: 'Wznosy hantli bokiem', muscle: 'shoulders', sets: 4, reps: '12–18', rest: 60, rir: '0–1', trackLift: 'Wznosy hantli bokiem' },
            { atlasId: 'face-pull', name: 'Face Pull na wyciągu (tył barku)', muscle: 'shoulders', sets: 3, reps: '15', rest: 60, rir: '1', trackLift: 'Face Pull' },
            { atlasId: 'barbell-curl', name: 'Uginanie ramion ze sztangą', muscle: 'biceps', sets: 4, reps: '8–12', rest: 75, rir: '1', trackLift: 'Uginanie ramion ze sztangą' },
            { atlasId: 'skull-crusher', name: 'Wyciskanie francuskie łamanym gryfem', muscle: 'triceps', sets: 4, reps: '8–12', rest: 75, rir: '1', trackLift: 'Wyciskanie francuskie' },
            { atlasId: 'hammer-curl', name: 'Uginanie hantli młotkowe', muscle: 'biceps', sets: 3, reps: '10–14', rest: 60, rir: '1', trackLift: 'Curl hantlami / młotkowy' },
            { atlasId: 'triceps-pushdown', name: 'Prostowanie z liną na wyciągu', muscle: 'triceps', sets: 3, reps: '12–15', rest: 60, rir: '0–1', trackLift: 'Prostowanie na wyciągu' }
          ]
        },
        {
          id: 'arn-legs',
          name: 'Dzień 3 · Nogi + Brzuch',
          focus: 'Kompleksowe przysiady, RDL, łydki oraz core',
          items: [
            { atlasId: 'back-squat', name: 'Przysiad ze sztangą na plecach', muscle: 'quads', sets: 4, reps: '6–10', rest: 180, rir: '1–2', trackLift: 'Przysiad ze sztangą' },
            { atlasId: 'rdl-barbell', name: 'Rumuński martwy ciąg (RDL)', muscle: 'hamstrings', sets: 4, reps: '8–10', rest: 150, rir: '1–2', trackLift: 'Rumuński martwy ciąg' },
            { atlasId: 'leg-extension', name: 'Wyprosty nóg na maszynie', muscle: 'quads', sets: 3, reps: '12–15', rest: 75, rir: '0–1', trackLift: 'Wyprosty nóg siedząc' },
            { atlasId: 'seated-leg-curl', name: 'Uginanie nóg na maszynie', muscle: 'hamstrings', sets: 3, reps: '12–15', rest: 75, rir: '1', trackLift: 'Uginanie nóg (Dwugłowe)' },
            { atlasId: 'standing-calf-raise', name: 'Wspięcia na palce stojąc', muscle: 'calves', sets: 4, reps: '15–20', rest: 60, rir: '0–1', trackLift: 'Wspięcia na łydki' },
            { atlasId: 'hanging-leg-raise', name: 'Unoszenie nóg w zwisie', muscle: 'abs', sets: 3, reps: '12–15', rest: 60, rir: '1', trackLift: 'Unoszenie nóg w zwisie' }
          ]
        }
      ]
    },
    phul: {
      id: 'phul',
      title: 'PHUL (4 dni · Power + Hipertrofia)',
      subtitle: 'Dwa dni ciężkiej siły eksplozywnej + dwa dni hipertroficznego pompowania',
      days: [
        {
          id: 'phul-p-upper',
          name: 'Góra Power · Ciężkie Wyciskania i Wiosła',
          focus: 'Niskie powtórzenia 3–5 dla maksymalnego wzrostu siły 1RM',
          items: [
            { atlasId: 'bench-press', name: 'Wyciskanie sztangi poziomo (Ciężko)', muscle: 'chest', sets: 4, reps: '3–5', rest: 180, rir: '2', trackLift: 'Wyciskanie sztangi na ławce' },
            { atlasId: 'barbell-row', name: 'Wiosłowanie sztangą (Pendlay / opad)', muscle: 'back', sets: 4, reps: '3–5', rest: 150, rir: '2', trackLift: 'Wiosłowanie sztangą' },
            { atlasId: 'ohp-barbell', name: 'OHP stojąc', muscle: 'shoulders', sets: 3, reps: '5–8', rest: 120, rir: '2', trackLift: 'OHP / Wyciskanie nad głowę' },
            { atlasId: 'barbell-curl', name: 'Uginanie ze sztangą prostą', muscle: 'biceps', sets: 3, reps: '6–10', rest: 90, rir: '1', trackLift: 'Uginanie ramion ze sztangą' },
            { atlasId: 'skull-crusher', name: 'Wyciskanie francuskie', muscle: 'triceps', sets: 3, reps: '6–10', rest: 90, rir: '1', trackLift: 'Wyciskanie francuskie' }
          ]
        },
        {
          id: 'phul-p-lower',
          name: 'Dół Power · Przysiad & Martwy Ciąg',
          focus: 'Fundament siłowy dolnych partii ciała',
          items: [
            { atlasId: 'back-squat', name: 'Przysiad ze sztangą', muscle: 'quads', sets: 4, reps: '3–5', rest: 180, rir: '2', trackLift: 'Przysiad ze sztangą' },
            { atlasId: 'deadlift-classic', name: 'Martwy ciąg klasyczny', muscle: 'hamstrings', sets: 3, reps: '3–5', rest: 180, rir: '2', trackLift: 'Martwy ciąg' },
            { atlasId: 'leg-press', name: 'Wypychanie na suwnicy', muscle: 'quads', sets: 3, reps: '8–12', rest: 120, rir: '1', trackLift: 'Suwnica na nogi' },
            { atlasId: 'standing-calf-raise', name: 'Wspięcia na palce obciążone', muscle: 'calves', sets: 4, reps: '8–12', rest: 75, rir: '1', trackLift: 'Wspięcia na łydki' }
          ]
        },
        {
          id: 'phul-h-upper',
          name: 'Góra Hipertrofia · Objętość & Kąty',
          focus: 'Kontrolowane ekscentryki 8–15 powt. pod hipertrofię mięśniową',
          items: [
            { atlasId: 'incline-db-press', name: 'Skos górny hantlami 30°', muscle: 'chest', sets: 4, reps: '8–12', rest: 90, rir: '1', trackLift: 'Wyciskanie hantli skos górny' },
            { atlasId: 'cable-fly', name: 'Rozpiętki na linkach wyciągu', muscle: 'chest', sets: 3, reps: '12–15', rest: 60, rir: '0–1', trackLift: 'Rozpiętki na bramie' },
            { atlasId: 'lat-pulldown', name: 'Ściąganie drążka wyciągu górnego', muscle: 'back', sets: 4, reps: '10–12', rest: 90, rir: '1', trackLift: 'Ściąganie wyciągu górnego' },
            { atlasId: 'one-arm-db-row', name: 'Wiosłowanie jednorącz hantlem', muscle: 'back', sets: 3, reps: '10–12', rest: 75, rir: '1', trackLift: 'Wiosłowanie hantlem' },
            { atlasId: 'cable-lateral-raise', name: 'Wznosy bokiem na linkach', muscle: 'shoulders', sets: 4, reps: '12–18', rest: 60, rir: '0–1', trackLift: 'Wznosy bokiem wyciąg' },
            { atlasId: 'incline-db-curl', name: 'Uginanie na ławce skośnej', muscle: 'biceps', sets: 3, reps: '10–14', rest: 60, rir: '1', trackLift: 'Uginanie na ławce skośnej' },
            { atlasId: 'triceps-pushdown', name: 'Prostowanie z liną', muscle: 'triceps', sets: 3, reps: '12–15', rest: 60, rir: '0–1', trackLift: 'Prostowanie na wyciągu' }
          ]
        },
        {
          id: 'phul-h-lower',
          name: 'Dół Hipertrofia · Czwórki, Dwójki & Pośladki',
          focus: 'Izolacja i maksymalny stres metaboliczny nóg',
          items: [
            { atlasId: 'front-squat', name: 'Przysiad przedni / Hack Squat', muscle: 'quads', sets: 3, reps: '8–12', rest: 120, rir: '1–2', trackLift: 'Przysiad przedni' },
            { atlasId: 'hip-thrust', name: 'Hip Thrust ze sztangą', muscle: 'hamstrings', sets: 4, reps: '8–12', rest: 120, rir: '1', trackLift: 'Hip Thrust' },
            { atlasId: 'bulgarian-split-squat', name: 'Przysiad bułgarski z hantlami', muscle: 'quads', sets: 3, reps: '10–12', rest: 90, rir: '1', trackLift: 'Przysiad bułgarski' },
            { atlasId: 'seated-leg-curl', name: 'Uginanie nóg siedząc', muscle: 'hamstrings', sets: 3, reps: '12–15', rest: 75, rir: '0–1', trackLift: 'Uginanie nóg (Dwugłowe)' },
            { atlasId: 'seated-calf-raise', name: 'Wspięcia siedząc z pauzą', muscle: 'calves', sets: 4, reps: '15–20', rest: 60, rir: '0–1', trackLift: 'Łydki siedząc' },
            { atlasId: 'cable-crunch', name: 'Allachy na wyciągu', muscle: 'abs', sets: 3, reps: '12–18', rest: 60, rir: '1', trackLift: 'Allachy na wyciągu' }
          ]
        }
      ]
    }
  };

  const RAW_COOKED_ITEMS = [
    { id: 'rice', name: 'Ryż biały / basmati', ratio: 2.8, note: '100 g suchego = ok. 280 g ugotowanego' },
    { id: 'brown_rice', name: 'Ryż brązowy pełnoziarnisty', ratio: 2.5, note: '100 g suchego = ok. 250 g ugotowanego' },
    { id: 'pasta', name: 'Makaron pełnoziarnisty / durum', ratio: 2.3, note: '100 g suchego = ok. 230 g ugotowanego al dente' },
    { id: 'buckwheat', name: 'Kasza gryczana / jaglana', ratio: 2.6, note: '100 g suchej = ok. 260 g ugotowanej na sypko' },
    { id: 'quinoa', name: 'Komosa ryżowa (Quinoa)', ratio: 2.9, note: '100 g suchej = ok. 290 g ugotowanej' },
    { id: 'oats', name: 'Płatki owsiane na wodzie/mleku', ratio: 3.2, note: '100 g suchych = ok. 320 g gęstej owsianki' },
    { id: 'chicken', name: 'Pierś z kurczaka / indyka (smażona/pieczona)', ratio: 0.74, note: '100 g surowego = ok. 74 g po obróbce' },
    { id: 'beef', name: 'Wołowina chuda / mielona (smażona)', ratio: 0.72, note: '100 g surowej = ok. 72 g usmażonej' },
    { id: 'salmon', name: 'Łosoś atlantycki (pieczony)', ratio: 0.80, note: '100 g surowego = ok. 80 g po upieczeniu' },
    { id: 'cod', name: 'Dorsz / biała ryba (parowana/pieczona)', ratio: 0.76, note: '100 g surowego = ok. 76 g gotowej ryby' },
    { id: 'potato', name: 'Ziemniaki gotowane', ratio: 0.92, note: '100 g surowych obranych = ok. 92 g ugotowanych' },
    { id: 'sweetpotato', name: 'Bataty pieczone w piekarniku', ratio: 0.82, note: '100 g surowych = ok. 82 g upieczonych' },
    { id: 'lentils', name: 'Soczewica / ciecierzyca sucha', ratio: 2.4, note: '100 g suchej = ok. 240 g ugotowanej i odsączonej' }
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
      <p class="muted-small">Dokładnie przelicz wagę po obróbce termicznej na gramaturę surowego produktu z etykiety.</p>
      <div class="stack-form">
        <label class="field">
          <span>Produkt (${RAW_COOKED_ITEMS.length} wariantów)</span>
          <select id="rcItemSelect">
            ${RAW_COOKED_ITEMS.map((item) => `<option value="${item.id}">${item.name}</option>`).join('')}
          </select>
        </label>
        <div class="gender-switch">
          <button type="button" class="pill active" data-rc-dir="cookedToRaw">Mam ugotowane → ile surowego?</button>
          <button type="button" class="pill" data-rc-dir="rawToCooked">Mam surowe → ile wyjdzie?</button>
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
    if (rcSaved.item && RAW_COOKED_ITEMS.some((i) => i.id === rcSaved.item)) sel.value = rcSaved.item;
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

  function openPlateCalculatorModal(openModal, initialWeight = 100) {
    let barWeight = 20;
    let totalWeight = Math.max(20, Number(initialWeight || 100));

    function renderPlates() {
      const calc = window.FitCalculator?.calculatePlates
        ? FitCalculator.calculatePlates(totalWeight, barWeight)
        : { targetWeight: totalWeight, barWeight, actualTotal: totalWeight, diffKg: 0, perSide: [] };

      const countsMap = new Map();
      calc.perSide.forEach((p) => countsMap.set(p, (countsMap.get(p) || 0) + 1));

      openModal(`
        <h2>${FitIcons.svg('plate', 18, 'accent-brand')} <span>Kalkulator Talerzy na Sztangę</span></h2>
        <p class="muted-small">Oblicz dokładny zestaw krążków zakładanych na każdą stronę gryfu.</p>

        <div class="stack-form" style="margin-top:10px;">
          <label class="field">
            <span>Docelowy ciężar całkowity (kg)</span>
            <input id="plateTargetKg" type="number" step="2.5" min="10" max="450" value="${totalWeight}">
          </label>
          <div class="pills-scroll">
            ${[60, 80, 100, 120, 140, 160, 180].map((preset) => `
              <button type="button" class="pill ${totalWeight === preset ? 'active' : ''}" data-plate-preset="${preset}">${preset} kg</button>
            `).join('')}
          </div>
          <div class="gender-switch">
            <button type="button" class="pill ${barWeight === 20 ? 'active' : ''}" data-bar-kg="20">Gryf Olimpijski (20 kg)</button>
            <button type="button" class="pill ${barWeight === 15 ? 'active' : ''}" data-bar-kg="15">Gryf 15 kg</button>
            <button type="button" class="pill ${barWeight === 10 ? 'active' : ''}" data-bar-kg="10">Łamany (10 kg)</button>
          </div>
        </div>

        <div class="barbell-visual-card">
          <div class="barbell-schematic">
            <div class="bb-plates left">${calc.perSide.slice().reverse().map((p) => `<span class="bb-disc d-${String(p).replace('.', '_')}">${p}</span>`).join('')}</div>
            <div class="bb-sleeve"></div>
            <div class="bb-shaft">${calc.barWeight} kg</div>
            <div class="bb-sleeve"></div>
            <div class="bb-plates right">${calc.perSide.map((p) => `<span class="bb-disc d-${String(p).replace('.', '_')}">${p}</span>`).join('')}</div>
          </div>
          <div class="calc-preview-grid" style="margin-top:12px;">
            <div class="calc-kpi"><strong>${calc.actualTotal} kg</strong><span>Założono łącznie</span></div>
            <div class="calc-kpi"><strong>${((calc.actualTotal - calc.barWeight) / 2).toFixed(2)} kg</strong><span>Na jedną stronę</span></div>
            <div class="calc-kpi"><strong>${calc.perSide.length} szt.</strong><span>Krążków / stronę</span></div>
          </div>
          <div class="chips-row" style="margin-top:10px; justify-content:center;">
            ${countsMap.size === 0
              ? '<span class="muted-small">Sam gryf — brak talerzy na stronie.</span>'
              : Array.from(countsMap.entries()).map(([kg, cnt]) => `<span class="badge kcal">${cnt} × ${kg} kg na stronę</span>`).join('')}
          </div>
          ${Math.abs(calc.diffKg) > 0.1 ? `<p class="muted-xs" style="text-align:center; margin-top:6px;">Zaokrąglono do najbliższego talerza 1.25 kg (różnica ${calc.diffKg > 0 ? '+' : ''}${calc.diffKg} kg).</p>` : ''}
        </div>
      `);

      const inEl = document.getElementById('plateTargetKg');
      inEl?.addEventListener('change', () => {
        totalWeight = Math.max(barWeight, Number(inEl.value || barWeight));
        renderPlates();
      });
      document.querySelectorAll('[data-plate-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          totalWeight = Number(b.dataset.platePreset);
          renderPlates();
        });
      });
      document.querySelectorAll('[data-bar-kg]').forEach((b) => {
        b.addEventListener('click', () => {
          barWeight = Number(b.dataset.barKg);
          if (totalWeight < barWeight) totalWeight = barWeight;
          renderPlates();
        });
      });
    }

    renderPlates();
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
        const w = Math.max(0.5, Number(document.getElementById('stWeight').value || 1));
        const prRes = FitStorage.logLiftProgress({ exercise, weightKg: w, reps, sets, date });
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

  const FEATURED_LIFTS = [
    { key: 'Wyciskanie sztangi na ławce', short: 'Klatka (Ławka)', muscle: 'chest' },
    { key: 'Uginanie ramion ze sztangą', short: 'Biceps Curl', muscle: 'biceps' },
    { key: 'Wyciskanie francuskie', short: 'Triceps', muscle: 'triceps' },
    { key: 'Przysiad ze sztangą', short: 'Przysiad', muscle: 'quads' },
    { key: 'Martwy ciąg', short: 'Martwy ciąg', muscle: 'hamstrings' },
    { key: 'OHP / Wyciskanie nad głowę', short: 'Barki OHP', muscle: 'shoulders' },
    { key: 'Wiosłowanie sztangą', short: 'Plecy Wiosło', muscle: 'back' },
    { key: 'Curl hantlami / młotkowy', short: 'Młotki Curl', muscle: 'biceps' },
    { key: 'Prostowanie na wyciągu', short: 'Wyciąg Triceps', muscle: 'triceps' },
    { key: 'Uginanie nadgarstków', short: 'Przedramię', muscle: 'forearms' }
  ];

  let trainingDeps = null;

  function setTrainingSubTab(mode) {
    const valid = ['pr', 'plan', 'atlas'].includes(mode) ? mode : 'pr';
    FitStorage.saveUiState({ trainingSubTab: valid });
    document.getElementById('trainingSubTabPr')?.classList.toggle('active', valid === 'pr');
    document.getElementById('trainingSubTabPlan')?.classList.toggle('active', valid === 'plan');
    document.getElementById('trainingSubTabAtlas')?.classList.toggle('active', valid === 'atlas');
    document.getElementById('trainingPrPane')?.classList.toggle('hidden', valid !== 'pr');
    document.getElementById('trainingPlanPane')?.classList.toggle('hidden', valid !== 'plan');
    document.getElementById('trainingAtlasPane')?.classList.toggle('hidden', valid !== 'atlas');
    if (valid === 'pr') renderPrDashboard();
    else if (valid === 'plan') renderProgramPane();
    else renderAtlasView();
  }

  function computeWeeklyMuscleSets() {
    const history = FitStorage.getStrengthHistory();
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 7);
    const cutoffIso = cutoff.toISOString().slice(0, 10);

    const allEx = window.FitAtlas?.getAllExercises ? FitAtlas.getAllExercises() : [];
    const setsByMuscle = {};
    (window.FitAtlas?.MUSCLE_GROUPS || []).forEach((m) => {
      setsByMuscle[m.id] = 0;
    });

    history
      .filter((h) => String(h.date || '') >= cutoffIso)
      .forEach((h) => {
        let mId = h.muscle;
        if (!mId) {
          const exMatch = allEx.find((e) => e.trackLift === h.exercise || e.name === h.exercise);
          if (exMatch) mId = exMatch.muscle;
        }
        if (!mId) {
          const k = String(h.exercise || '').toLowerCase();
          if (k.includes('ławk') || k.includes('klatk') || k.includes('rozpiętk')) mId = 'chest';
          else if (k.includes('ohp') || k.includes('bark') || k.includes('wznos') || k.includes('face')) mId = 'shoulders';
          else if (k.includes('biceps') || k.includes('curl') || k.includes('młotk') || k.includes('uginanie ramion')) mId = 'biceps';
          else if (k.includes('triceps') || k.includes('francusk') || k.includes('prostowanie na wyciągu') || k.includes('dipsy')) mId = 'triceps';
          else if (k.includes('przysiad') || k.includes('suwnic') || k.includes('wyprosty nóg')) mId = 'quads';
          else if (k.includes('martwy') || k.includes('rdl') || k.includes('hip thrust') || k.includes('uginanie nóg')) mId = 'hamstrings';
          else if (k.includes('podciąg') || k.includes('wiosłow') || k.includes('ściąganie')) mId = 'back';
          else if (k.includes('łydk')) mId = 'calves';
          else if (k.includes('brzuch') || k.includes('allach') || k.includes('plank')) mId = 'abs';
          else if (k.includes('nadgarst') || k.includes('farmer')) mId = 'forearms';
        }
        if (mId && setsByMuscle[mId] !== undefined) {
          setsByMuscle[mId] += Number(h.sets || 1);
        }
      });

    return setsByMuscle;
  }

  let sessionTickInterval = null;

  function formatDurationMMSS(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function startWorkoutSession(day, splitTitle) {
    const history = FitStorage.getStrengthHistory();
    const prs = FitStorage.getPersonalRecords();
    const exercises = day.items.map((item) => {
      const allMatch = window.FitAtlas?.getAllExercises ? FitAtlas.getAllExercises().find((e) => e.id === item.atlasId) : null;
      const past = history.filter((h) => h.exercise === item.trackLift);
      const last = past.length ? past[past.length - 1] : null;
      const defaultKg = last ? Number(last.weightKg) : (prs[item.trackLift]?.weightKg || 50);
      const defaultReps = last ? Number(last.reps) : 10;
      const count = Math.max(1, Number(item.sets || 3));
      const sets = [];
      for (let i = 0; i < count; i++) {
        sets.push({ kg: defaultKg, reps: defaultReps, done: false, isPR: false });
      }
      return {
        atlasId: item.atlasId,
        name: item.name,
        muscle: item.muscle,
        trackLift: item.trackLift,
        repsTarget: item.reps,
        rir: item.rir,
        rest: Number(item.rest || 90),
        demo: allMatch?.demo || 'bench',
        equip: allMatch?.equip || 'Sztanga',
        lastLabel: last ? `${last.weightKg} kg × ${last.reps}` : 'Brak historii',
        showWarmup: false,
        sets
      };
    });

    const mobSet = [];
    const seenM = new Set();
    exercises.forEach((ex) => {
      if (!seenM.has(ex.muscle)) {
        seenM.add(ex.muscle);
        const mob = window.FitAtlas?.getMobility ? FitAtlas.getMobility(ex.muscle) : null;
        if (mob && mob.warmup) {
          mob.warmup.slice(0, 2).forEach((w) => mobSet.push(w));
        }
      }
    });

    const session = {
      id: 'sess-' + Date.now(),
      startedAt: Date.now(),
      dayId: day.id,
      dayName: day.name,
      splitTitle: splitTitle || 'Sesja Siłowa',
      warmupDone: false,
      warmupChecklist: ['3–5 min lekkie cardio (podniesienie temperatury mięśni)', ...mobSet.slice(0, 5)],
      checkedWarmups: [],
      exercises
    };
    FitStorage.saveActiveWorkoutSession(session);
    renderProgramPane();
    trainingDeps?.showToast?.('Rozpoczęto sesję treningową! Zacznij od rozgrzewki.');
  }

  function renderActiveSessionInto(dayHeaderEl, exListEl, session) {
    clearInterval(sessionTickInterval);
    let totalDone = 0;
    let totalSets = 0;
    let totalVolume = 0;
    session.exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        totalSets++;
        if (s.done) {
          totalDone++;
          totalVolume += Number(s.kg || 0) * Number(s.reps || 0);
        }
      });
    });
    const pctDone = Math.round((totalDone / Math.max(1, totalSets)) * 100);

    if (dayHeaderEl) {
      dayHeaderEl.innerHTML = `
        <div class="sess-hud-card">
          <div class="section-head">
            <div>
              <span class="badge emerald">AKTYWNA SESJA</span>
              <h3 style="margin-top:4px;">${session.dayName}</h3>
            </div>
            <div style="text-align:right;">
              <strong id="sessElapsedClock" style="font-size:20px; font-variant-numeric:tabular-nums;">${formatDurationMMSS(Date.now() - session.startedAt)}</strong>
              <div class="muted-xs">Czas trwania</div>
            </div>
          </div>

          <div class="sess-metrics-row">
            <div><span>Ukończone serie</span><strong>${totalDone} / ${totalSets}</strong></div>
            <div><span>Objętość</span><strong>${Math.round(totalVolume)} kg</strong></div>
            <div><span>Rozgrzewka</span><strong>${session.warmupDone ? 'Gotowa' : 'W toku'}</strong></div>
          </div>

          <div class="bar-track" style="margin-top:10px;"><div class="bar-fill emerald" style="width:${pctDone}%; background:#30d158;"></div></div>

          <div class="form-row two-col" style="margin-top:12px;">
            <button id="cancelSessBtn" type="button" class="btn-secondary">Anuluj sesję</button>
            <button id="finishSessBtn" type="button" class="btn-primary">Zakończ i zapisz</button>
          </div>
        </div>
      `;

      sessionTickInterval = setInterval(() => {
        const clk = document.getElementById('sessElapsedClock');
        if (!clk) {
          clearInterval(sessionTickInterval);
          return;
        }
        clk.textContent = formatDurationMMSS(Date.now() - session.startedAt);
      }, 1000);

      document.getElementById('cancelSessBtn')?.addEventListener('click', () => {
        clearInterval(sessionTickInterval);
        FitStorage.clearActiveWorkoutSession();
        renderProgramPane();
        trainingDeps?.showToast?.('Anulowano aktywną sesję.');
      });

      document.getElementById('finishSessBtn')?.addEventListener('click', () => {
        clearInterval(sessionTickInterval);
        const mins = Math.max(5, Math.round((Date.now() - session.startedAt) / 60000));
        const profile = FitStorage.getProfile();
        const bw = Number(profile.weight_kg || 78);
        const estKcal = Math.max(60, Math.round(mins * 6.2 * (bw / 75) + totalDone * 6));
        const todayIso = new Date().toISOString().slice(0, 10);
        const wkList = FitStorage.getWorkoutsByDate(todayIso);
        wkList.push({
          id: 'wk-str-' + Date.now(),
          name: `${session.dayName.split('·')[0].trim()} (${totalDone} serii · ${Math.round(totalVolume)} kg)`,
          minutes: mins,
          kcal: estKcal
        });
        FitStorage.saveWorkoutsByDate(todayIso, wkList);
        const prBroken = session.exercises.filter((ex) => ex.sets.some((s) => s.isPR)).map((ex) => ex.name);
        FitStorage.clearActiveWorkoutSession();
        window.dispatchEvent(new CustomEvent('fitbestia:refresh-diary'));
        renderProgramPane();

        trainingDeps?.openModal?.(`
          <h2>Trening Zakończony!</h2>
          <p class="muted-small">${session.dayName}</p>
          <div class="macro-big-grid" style="margin-top:14px;">
            <div class="macro-big-card"><strong>${mins} min</strong><span>Czas sesji</span></div>
            <div class="macro-big-card"><strong>${totalDone}</strong><span>Serii roboczych</span></div>
            <div class="macro-big-card"><strong>${Math.round(totalVolume)} kg</strong><span>Objętość</span></div>
            <div class="macro-big-card"><strong style="color:#30d158;">-${estKcal} kcal</strong><span>Dodano do Dziennika</span></div>
          </div>
          ${prBroken.length ? `
            <div class="detail-section">
              <h3>Nowe rekordy 1RM pobite dziś</h3>
              <div class="recipe-steps">
                ${prBroken.map((n) => `<div class="step-item">${FitIcons.svg('trophy', 14, 'accent-brand')} <strong>${n}</strong></div>`).join('')}
              </div>
            </div>
          ` : ''}
          <button id="closeSummarySessBtn" type="button" class="btn-primary full" style="margin-top:16px;">Świetnie, wracam do planu</button>
        `);
        document.getElementById('closeSummarySessBtn')?.addEventListener('click', () => trainingDeps.closeModal());
      });
    }

    if (exListEl) {
      const warmupCardHtml = `
        <div class="card sess-warmup-card">
          <div class="section-head">
            <div>
              <h3>Rozgrzewka przed sesją</h3>
              <p class="muted-small">Przygotuj stawy i układ nerwowy pod dzisiejszy plan.</p>
            </div>
            <button id="sessWarmupTimerBtn" type="button" class="mini-btn">${FitIcons.svg('clock', 12)} <span>60s</span></button>
          </div>
          ${!session.warmupDone ? `
            <div class="recipe-steps" style="margin-top:10px;">
              ${session.warmupChecklist.map((drill, dIdx) => {
                const chk = (session.checkedWarmups || []).includes(dIdx);
                return `
                  <label class="step-item" style="cursor:pointer; justify-content:space-between;">
                    <span style="flex:1;">${drill}</span>
                    <input type="checkbox" class="sess-wu-cb" data-wu-idx="${dIdx}" ${chk ? 'checked' : ''} style="width:18px; height:18px;">
                  </label>
                `;
              }).join('')}
            </div>
            <button id="completeWarmupBtn" type="button" class="btn-secondary full" style="margin-top:10px;">Odhacz rozgrzewkę & Zacznij serie</button>
          ` : `
            <div class="muted-small" style="margin-top:8px; color:#30d158;">
              Rozgrzewka ukończona. Przejdź do logowania serii poniżej.
              <button id="reopenWarmupBtn" type="button" class="ghost-link-btn" style="margin-left:8px;">Pokaż</button>
            </div>
          `}
        </div>
      `;

      const exCardsHtml = session.exercises.map((ex, eIdx) => {
        const thumbHtml = window.FitAtlas?.renderDemoThumb
          ? FitAtlas.renderDemoThumb(ex.demo, ex.muscle, ex.atlasId)
          : '';
        const warmupInfo = window.FitAtlas?.getWarmupProtocol
          ? FitAtlas.getWarmupProtocol(ex, ex.sets[0]?.kg || 60)
          : { ramp: [] };
        const doneCount = ex.sets.filter((s) => s.done).length;

        return `
          <div class="card prog-ex-card ${doneCount === ex.sets.length ? 'is-complete' : ''}">
            <div class="prog-ex-top">
              <div class="atlas-ex-thumb" data-sess-atlas="${ex.atlasId}" style="cursor:pointer;">${thumbHtml}</div>
              <div style="flex:1; min-width:0;">
                <div class="chips-row" style="margin-bottom:3px;">
                  <span class="badge">${ex.repsTarget} · RIR ${ex.rir}</span>
                  <span class="badge">${ex.rest}s</span>
                  ${doneCount > 0 ? `<span class="badge emerald">${doneCount}/${ex.sets.length}</span>` : ''}
                </div>
                <strong class="prog-ex-title" data-sess-atlas="${ex.atlasId}">${eIdx + 1}. ${ex.name}</strong>
                <div class="muted-xs">Ostatnio: ${ex.lastLabel}</div>
              </div>
              <button type="button" class="mini-btn" data-sess-wu-toggle="${eIdx}" title="Serie rozgrzewkowe">${ex.showWarmup ? 'Ukryj' : 'Rozgrz.'}</button>
            </div>

            ${ex.showWarmup && warmupInfo.ramp.length ? `
              <div class="sess-ex-ramp">
                <div class="muted-xs" style="font-weight:700; margin-bottom:4px;">SERIE WSTĘPNE PRZED CIĘŻAREM:</div>
                ${warmupInfo.ramp.map((r) => `<div class="sess-ramp-line"><strong>${r.set}:</strong> ${r.load} × ${r.reps} <span class="muted-xs">(${r.note})</span></div>`).join('')}
              </div>
            ` : ''}

            <div class="sess-sets-list">
              ${ex.sets.map((st, sIdx) => `
                <div class="sess-set-row ${st.done ? 'is-done' : ''}">
                  <span class="sess-set-num">S${sIdx + 1}</span>
                  <input type="number" step="0.5" min="0" max="500" class="sess-in" data-sess-kg="${eIdx}:${sIdx}" value="${st.kg}" aria-label="Ciężar kg">
                  <span class="muted-xs">kg ×</span>
                  <input type="number" step="1" min="1" max="100" class="sess-in" data-sess-reps="${eIdx}:${sIdx}" value="${st.reps}" aria-label="Powtórzenia">
                  <span class="muted-xs">powt.</span>
                  <button type="button" class="sess-check-btn ${st.done ? 'done' : ''}" data-sess-toggle="${eIdx}:${sIdx}" aria-label="Zapisz serię">
                    ${FitIcons.svg('check', 15)}
                  </button>
                </div>
              `).join('')}
            </div>

            <div class="chips-row" style="margin-top:8px; justify-content:space-between;">
              <button type="button" class="ghost-link-btn" data-sess-atlas="${ex.atlasId}">Technika & Zakres ruchu</button>
              <div class="chips-row">
                ${ex.sets.length > 1 ? `<button type="button" class="mini-btn" data-sess-delset="${eIdx}">- Seria</button>` : ''}
                <button type="button" class="mini-btn" data-sess-addset="${eIdx}">+ Seria</button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      exListEl.innerHTML = warmupCardHtml + exCardsHtml;

      document.getElementById('sessWarmupTimerBtn')?.addEventListener('click', () => {
        if (window.FitOverlay?.startFloatingTimer) {
          FitOverlay.startFloatingTimer(60, 'Rozgrzewka');
        }
      });

      exListEl.querySelectorAll('.sess-wu-cb').forEach((cb) => {
        cb.addEventListener('change', () => {
          const idx = Number(cb.dataset.wuIdx);
          const set = new Set(session.checkedWarmups || []);
          if (cb.checked) set.add(idx);
          else set.delete(idx);
          session.checkedWarmups = Array.from(set);
          FitStorage.saveActiveWorkoutSession(session);
        });
      });

      document.getElementById('completeWarmupBtn')?.addEventListener('click', () => {
        session.warmupDone = true;
        FitStorage.saveActiveWorkoutSession(session);
        renderProgramPane();
        trainingDeps?.showToast?.('Rozgrzewka gotowa! Czas na ciężary.');
      });

      document.getElementById('reopenWarmupBtn')?.addEventListener('click', () => {
        session.warmupDone = false;
        FitStorage.saveActiveWorkoutSession(session);
        renderProgramPane();
      });

      exListEl.querySelectorAll('[data-sess-atlas]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = el.dataset.sessAtlas;
          const found = window.FitAtlas?.getAllExercises ? FitAtlas.getAllExercises().find((x) => x.id === id) : null;
          if (found) openExerciseDetailModal(found);
        });
      });

      exListEl.querySelectorAll('[data-sess-wu-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.sessWuToggle);
          session.exercises[idx].showWarmup = !session.exercises[idx].showWarmup;
          FitStorage.saveActiveWorkoutSession(session);
          renderProgramPane();
        });
      });

      exListEl.querySelectorAll('[data-sess-kg]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const [ei, si] = inp.dataset.sessKg.split(':').map(Number);
          session.exercises[ei].sets[si].kg = Number(inp.value || 0);
          FitStorage.saveActiveWorkoutSession(session);
        });
      });

      exListEl.querySelectorAll('[data-sess-reps]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const [ei, si] = inp.dataset.sessReps.split(':').map(Number);
          session.exercises[ei].sets[si].reps = Number(inp.value || 1);
          FitStorage.saveActiveWorkoutSession(session);
        });
      });

      exListEl.querySelectorAll('[data-sess-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [ei, si] = btn.dataset.sessToggle.split(':').map(Number);
          const ex = session.exercises[ei];
          const setObj = ex.sets[si];
          const kgInput = exListEl.querySelector(`[data-sess-kg="${ei}:${si}"]`);
          const repInput = exListEl.querySelector(`[data-sess-reps="${ei}:${si}"]`);
          if (kgInput) setObj.kg = Number(kgInput.value || 0);
          if (repInput) setObj.reps = Number(repInput.value || 1);

          setObj.done = !setObj.done;
          if (setObj.done && setObj.kg > 0) {
            const todayIso = new Date().toISOString().slice(0, 10);
            const res = FitStorage.logLiftProgress({
              exercise: ex.trackLift,
              muscle: ex.muscle,
              weightKg: setObj.kg,
              reps: setObj.reps,
              sets: 1,
              date: todayIso
            });
            setObj.isPR = Boolean(res.isNewPR);
            trainingDeps?.showToast?.(
              res.isNewPR
                ? `Nowy rekord 1RM w ${ex.name}: ${res.est1RM} kg!`
                : `Zaliczono S${si + 1}: ${setObj.kg} kg × ${setObj.reps}`
            );
            if (window.FitOverlay?.startFloatingTimer && ex.rest) {
              FitOverlay.startFloatingTimer(ex.rest, `${ex.name.split(' ')[0]} · Przerwa`);
            }
          }
          FitStorage.saveActiveWorkoutSession(session);
          renderProgramPane();
        });
      });

      exListEl.querySelectorAll('[data-sess-addset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ei = Number(btn.dataset.sessAddset);
          const sets = session.exercises[ei].sets;
          const last = sets[sets.length - 1] || { kg: 50, reps: 10 };
          sets.push({ kg: last.kg, reps: last.reps, done: false, isPR: false });
          FitStorage.saveActiveWorkoutSession(session);
          renderProgramPane();
        });
      });

      exListEl.querySelectorAll('[data-sess-delset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ei = Number(btn.dataset.sessDelset);
          if (session.exercises[ei].sets.length > 1) {
            session.exercises[ei].sets.pop();
            FitStorage.saveActiveWorkoutSession(session);
            renderProgramPane();
          }
        });
      });
    }
  }

  function renderProgramPane() {
    clearInterval(sessionTickInterval);
    const progState = FitStorage.getWorkoutProgramsState();
    const activeSplitId = WORKOUT_SPLITS[progState.activeSplit] ? progState.activeSplit : 'ppl';
    const split = WORKOUT_SPLITS[activeSplitId];
    const dayIdx = Math.min(split.days.length - 1, Math.max(0, Number(progState.dayIndex || 0)));
    const day = split.days[dayIdx];
    const history = FitStorage.getStrengthHistory();
    const prs = FitStorage.getPersonalRecords();
    const todayIso = new Date().toISOString().slice(0, 10);
    const todayLogs = history.filter((h) => h.date === todayIso);
    const weeklySets = computeWeeklyMuscleSets();

    const activeSess = FitStorage.getActiveWorkoutSession();
    const splitSelEl = document.getElementById('programSplitPills');
    if (splitSelEl) {
      splitSelEl.classList.toggle('hidden', Boolean(activeSess));
      splitSelEl.innerHTML = Object.values(WORKOUT_SPLITS).map((sp) => `
        <button type="button" class="pill ${sp.id === activeSplitId ? 'active' : ''}" data-prog-split="${sp.id}">${sp.title.split('(')[0].trim()}</button>
      `).join('');
      splitSelEl.querySelectorAll('[data-prog-split]').forEach((b) => {
        b.addEventListener('click', () => {
          FitStorage.saveWorkoutProgramsState({ ...progState, activeSplit: b.dataset.progSplit, dayIndex: 0 });
          renderProgramPane();
        });
      });
    }

    const dayTabsEl = document.getElementById('programDayPills');
    if (dayTabsEl) {
      dayTabsEl.classList.toggle('hidden', Boolean(activeSess));
      dayTabsEl.innerHTML = split.days.map((d, idx) => `
        <button type="button" class="tag-chip ${idx === dayIdx ? 'active' : ''}" data-prog-day="${idx}">${d.name.split('·')[0].trim()}</button>
      `).join('');
      dayTabsEl.querySelectorAll('[data-prog-day]').forEach((b) => {
        b.addEventListener('click', () => {
          FitStorage.saveWorkoutProgramsState({ ...progState, activeSplit: activeSplitId, dayIndex: Number(b.dataset.progDay) });
          renderProgramPane();
        });
      });
    }

    const dayHeaderEl = document.getElementById('programDayHeader');
    const exListEl = document.getElementById('programExercisesList');

    if (activeSess) {
      renderActiveSessionInto(dayHeaderEl, exListEl, activeSess);
    } else {
      if (dayHeaderEl) {
        dayHeaderEl.innerHTML = `
          <div class="section-head">
            <div>
              <h3>${day.name}</h3>
              <p class="muted-small">${day.focus}</p>
            </div>
            <button id="openIntervalTimerBtn" type="button" class="mini-btn">${FitIcons.svg('clock', 12)} <span>HIIT</span></button>
          </div>
          <button id="startLiveSessionBtn" type="button" class="btn-primary full" style="margin-top:12px;">
            ${FitIcons.svg('play', 15)}
            <span>Rozpocznij Sesję (Rozgrzewka + Trening)</span>
          </button>
        `;
        document.getElementById('openIntervalTimerBtn')?.addEventListener('click', openIntervalTimerModal);
        document.getElementById('startLiveSessionBtn')?.addEventListener('click', () => {
          startWorkoutSession(day, split.title);
        });
      }

      if (exListEl) {
      exListEl.innerHTML = day.items.map((item, idx) => {
        const allMatch = window.FitAtlas?.getAllExercises ? FitAtlas.getAllExercises().find((e) => e.id === item.atlasId) : null;
        const past = history.filter((h) => h.exercise === item.trackLift && h.date !== todayIso);
        const lastPerf = past.length ? past[past.length - 1] : null;
        const doneToday = todayLogs.filter((h) => h.exercise === item.trackLift);
        const todaySetsCount = doneToday.reduce((s, x) => s + Number(x.sets || 1), 0);
        const pr = prs[item.trackLift];
        const suggestedKg = lastPerf ? Math.round((Number(lastPerf.weightKg) + 2.5) * 2) / 2 : 60;
        const thumbHtml = allMatch && window.FitAtlas?.renderDemoThumb
          ? FitAtlas.renderDemoThumb(allMatch.demo, allMatch.muscle, allMatch.id)
          : '';

        const doneFull = todaySetsCount >= Number(item.sets || 3);
        return `
          <div class="card prog-ex-card ${doneFull ? 'is-complete' : ''}">
            <div class="prog-ex-top">
              <div class="atlas-ex-thumb" data-open-atlas-id="${item.atlasId}" style="cursor:pointer;">${thumbHtml}</div>
              <div style="flex:1; min-width:0;">
                <div class="chips-row" style="margin-bottom:3px;">
                  <span class="badge kcal">${item.sets} s × ${item.reps}</span>
                  <span class="badge">RIR ${item.rir}</span>
                  <span class="badge">${item.rest}s</span>
                  ${todaySetsCount > 0 ? `<span class="badge emerald">Dziś: ${todaySetsCount} s</span>` : ''}
                </div>
                <strong class="prog-ex-title" data-open-atlas-id="${item.atlasId}">${idx + 1}. ${item.name}</strong>
                <div class="muted-small">
                  ${lastPerf ? `Ostatnio: ${lastPerf.weightKg} kg × ${lastPerf.reps} · Sugestia: ${suggestedKg} kg` : 'Brak wcześniejszych wpisów'}
                  ${pr ? ` · 1RM ${pr.est1RM} kg` : ''}
                </div>
              </div>
              <button type="button" class="mini-btn" data-open-atlas-id="${item.atlasId}" title="Zobacz technikę 1:1">${FitIcons.svg('info', 14)}</button>
            </div>

            <form class="prog-quick-log" data-prog-log-form="${idx}">
              <input type="number" step="0.5" min="1" max="500" class="prog-w-in" value="${lastPerf ? lastPerf.weightKg : 60}" aria-label="Ciężar kg" required>
              <span class="muted-xs">kg ×</span>
              <input type="number" step="1" min="1" max="50" class="prog-r-in" value="${lastPerf ? lastPerf.reps : 8}" aria-label="Powtórzenia" required>
              <span class="muted-xs">powt.</span>
              <input type="number" step="1" min="1" max="10" class="prog-s-in" value="1" aria-label="Serie" required>
              <span class="muted-xs">s</span>
              <button type="submit" class="mini-btn primary">+ Seria</button>
            </form>
          </div>
        `;
      }).join('');

      exListEl.querySelectorAll('[data-open-atlas-id]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = el.dataset.openAtlasId;
          const found = window.FitAtlas?.getAllExercises ? FitAtlas.getAllExercises().find((e) => e.id === id) : null;
          if (found) openExerciseDetailModal(found);
        });
      });

      exListEl.querySelectorAll('[data-prog-log-form]').forEach((form) => {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const item = day.items[Number(form.dataset.progLogForm)];
          const w = Number(form.querySelector('.prog-w-in').value || 60);
          const r = Number(form.querySelector('.prog-r-in').value || 8);
          const s = Number(form.querySelector('.prog-s-in').value || 1);
          const res = FitStorage.logLiftProgress({
            exercise: item.trackLift,
            muscle: item.muscle,
            weightKg: w,
            reps: r,
            sets: s,
            date: todayIso
          });
          trainingDeps?.showToast?.(
            res.isNewPR
              ? `Nowy rekord 1RM w ${item.trackLift}: ${res.est1RM} kg!`
              : `Zapisano ${s} × ${w} kg (${item.reps} powt.)`
          );
          if (window.FitOverlay?.startFloatingTimer && item.rest) {
            FitOverlay.startFloatingTimer(item.rest, `${item.name.split(' ')[0]} · Przerwa`);
          }
          renderProgramPane();
        });
      });
    }
    }

    const volEl = document.getElementById('weeklyVolumeBars');
    if (volEl) {
      const muscles = window.FitAtlas?.MUSCLE_GROUPS || [];
      volEl.innerHTML = muscles.map((m) => {
        const sets = weeklySets[m.id] || 0;
        const pct = Math.min(100, Math.round((sets / 20) * 100));
        const status = sets >= 10 ? 'Optimum' : sets >= 5 ? 'W toku' : 'Niska';
        return `
          <div class="vol-row">
            <div class="vol-row-head">
              <span>${m.name}</span>
              <strong>${sets} <span class="muted-xs">/ 10–20 serii · ${status}</span></strong>
            </div>
            <div class="bar-track"><div class="bar-fill ${sets >= 10 ? 'protein' : 'carbs'}" style="width:${pct}%;"></div></div>
          </div>
        `;
      }).join('');
    }
  }

  function renderPrDashboard() {
    const ui = FitStorage.getUiState();
    const prs = FitStorage.getPersonalRecords();
    const history = FitStorage.getStrengthHistory();
    const profile = FitStorage.getProfile();
    const selectedLift = ui.selectedLift || FEATURED_LIFTS[0].key;

    const allKnownLifts = Array.from(new Set([
      ...FEATURED_LIFTS.map((l) => l.key),
      ...Object.keys(prs),
      ...history.map((h) => h.exercise)
    ]));

    const cardsEl = document.getElementById('prFeaturedGrid');
    if (cardsEl) {
      cardsEl.innerHTML = FEATURED_LIFTS.map((lift) => {
        const pr = prs[lift.key];
        const active = selectedLift === lift.key;
        return `
          <button type="button" class="pill ${active ? 'active' : ''}" data-select-lift="${lift.key}">
            <span>${lift.short}</span>
            ${pr ? `<strong style="color:#fafafa;">${pr.est1RM}</strong>` : ''}
          </button>
        `;
      }).join('');
      cardsEl.querySelectorAll('[data-select-lift]').forEach((b) => {
        b.addEventListener('click', () => {
          FitStorage.saveUiState({ selectedLift: b.dataset.selectLift });
          renderPrDashboard();
        });
      });
    }

    const selEl = document.getElementById('prExerciseSelect');
    if (selEl) {
      selEl.innerHTML = allKnownLifts.map((name) => `<option value="${name.replace(/"/g, '&quot;')}">${name}</option>`).join('') +
        '<option value="__custom__">+ Wpisz własne ćwiczenie...</option>';
      if (allKnownLifts.includes(selectedLift)) selEl.value = selectedLift;
    }

    const customWrap = document.getElementById('prCustomLiftWrap');
    if (customWrap) customWrap.classList.toggle('hidden', selEl?.value !== '__custom__');

    const liftLogs = history.filter((h) => h.exercise === selectedLift);
    const pr = prs[selectedLift];
    const latest = liftLogs.length ? liftLogs[liftLogs.length - 1] : null;
    const first = liftLogs.length ? liftLogs[0] : null;
    const peak1RM = pr ? Number(pr.est1RM) : (liftLogs.length ? Math.max(...liftLogs.map((x) => Number(x.est1RM))) : 0);
    const progDelta = latest && first ? Math.round((Number(latest.est1RM) - Number(first.est1RM)) * 10) / 10 : 0;
    const level = window.FitCalculator?.evaluateStrengthLevel ? FitCalculator.evaluateStrengthLevel(selectedLift, peak1RM, profile.weight_kg) : null;

    const heroValEl = document.getElementById('prHeroVal');
    const heroDeltaEl = document.getElementById('prHeroDelta');
    const heroMetaEl = document.getElementById('prHeroMeta');
    const levelEl = document.getElementById('prStrengthLevel');
    if (heroValEl) heroValEl.textContent = peak1RM ? `${peak1RM} kg` : '—';
    if (heroDeltaEl) {
      heroDeltaEl.textContent = progDelta > 0 ? `+${progDelta} kg` : progDelta < 0 ? `${progDelta} kg` : '';
      heroDeltaEl.className = `pr-hero-delta ${progDelta > 0 ? 'emerald' : ''}`;
    }
    if (heroMetaEl) {
      heroMetaEl.textContent = latest
        ? `Ostatnio: ${latest.weightKg} kg x ${latest.reps} · ${latest.date}`
        : `Wpisz ciężar i powtórzenia poniżej, aby policzyć Max 1RM`;
    }
    if (levelEl) {
      const sq = Number(prs['Przysiad ze sztangą']?.est1RM || 0);
      const bp = Number(prs['Wyciskanie sztangi na ławce']?.est1RM || 0);
      const dl = Number(prs['Martwy ciąg']?.est1RM || 0);
      const totalBig3 = Math.round((sq + bp + dl) * 10) / 10;
      const bw = Math.max(40, Number(profile.weight_kg || 78));
      let dotsStr = '';
      if (sq > 0 && bp > 0 && dl > 0) {
        const coeff = profile.gender === 'female'
          ? 500 / (-57.96288 + 13.6175032 * bw - 0.1126655495 * bw * bw + 0.0003885 * bw * bw * bw)
          : 500 / (-307.75076 + 24.0900756 * bw - 0.1918759221 * bw * bw + 0.0007391293 * bw * bw * bw - 0.000001093 * Math.pow(bw, 4));
        const dots = Math.max(0, Math.round(totalBig3 * Math.max(0.45, Math.min(1.4, coeff))));
        dotsStr = `<span class="badge sky">Total Big 3: ${totalBig3} kg · DOTS ${dots}</span>`;
      }
      if (level || dotsStr) {
        levelEl.classList.remove('hidden');
        levelEl.innerHTML = `<div class="chips-row">${level ? `<span class="badge" style="border-color:${level.color}; color:${level.color};">${level.tier} · ${level.ratio}x masy ciała</span>` : ''}${dotsStr}</div>${level?.nextTargetKg ? `<div class="muted-xs" style="margin-top:3px;">Następny próg siły: ${level.nextTargetKg} kg</div>` : ''}`;
      } else {
        levelEl.classList.add('hidden');
      }
    }

    const zonesEl = document.getElementById('prWorkZones');
    if (zonesEl) {
      if (peak1RM > 0) {
        const pcts = [90, 85, 80, 75, 70];
        zonesEl.innerHTML = pcts.map((pct) => {
          const kg = Math.round((peak1RM * (pct / 100)) * 2) / 2;
          return `<button type="button" class="pr-zone-chip" data-open-plate-kg="${kg}"><strong>${pct}%</strong> ${kg} kg</button>`;
        }).join('');
        zonesEl.classList.remove('hidden');
        zonesEl.querySelectorAll('[data-open-plate-kg]').forEach((b) => {
          b.addEventListener('click', () => {
            if (trainingDeps?.openModal) openPlateCalculatorModal(trainingDeps.openModal, Number(b.dataset.openPlateKg));
          });
        });
      } else {
        zonesEl.innerHTML = '';
        zonesEl.classList.add('hidden');
      }
    }

    const chartEl = document.getElementById('strengthChartContainer');
    if (chartEl && window.FitCharts?.renderStrengthChart) {
      FitCharts.renderStrengthChart(chartEl, liftLogs);
    }

    const histEl = document.getElementById('prHistoryList');
    if (histEl) {
      if (liftLogs.length === 0) {
        histEl.innerHTML = '<p class="muted-small">Brak zapisanych serii dla tego ćwiczenia.</p>';
      } else {
        histEl.innerHTML = [...liftLogs].reverse().slice(0, 12).map((item) => `
          <div class="meal-split-row">
            <div>
              <strong>${item.weightKg} kg x ${item.reps} (${item.sets || 1} s.)</strong>
              <div class="muted-small">${item.date} · Max 1RM: ${item.est1RM} kg</div>
            </div>
            <button type="button" class="icon-mini-btn" data-del-pr-id="${item.id}" title="Usuń wpis">${FitIcons.svg('trash', 13)}</button>
          </div>
        `).join('');
        histEl.querySelectorAll('[data-del-pr-id]').forEach((b) => {
          b.addEventListener('click', () => {
            FitStorage.deleteLiftHistoryEntry(b.dataset.delPrId);
            renderPrDashboard();
            trainingDeps?.showToast?.('Usunięto wpis');
          });
        });
      }
    }
  }

  function openExerciseDetailModal(ex) {
    if (!trainingDeps) return;
    const muscle = FitAtlas.getMuscle(ex.muscle || FitStorage.getUiState().selectedMuscle || 'chest');
    const prs = FitStorage.getPersonalRecords();
    const curPr = ex.trackLift ? prs[ex.trackLift] : null;
    const allExercises = FitAtlas.getAllExercises();
    const alts = (ex.alternatives || [])
      .map((altId) => allExercises.find((e) => e.id === altId))
      .filter(Boolean);

    trainingDeps.openModal(`
      <div class="section-head" style="margin-bottom:6px;">
        <div class="chips-row">
          <span class="badge kcal">${muscle.name} · ${ex.tier}</span>
          ${ex.equip ? `<span class="badge">${ex.equip}</span>` : ''}
          ${ex.mechanics ? `<span class="badge">${ex.mechanics}</span>` : ''}
        </div>
        <span class="muted-small">Tempo ${ex.tempo} · ${ex.reps}</span>
      </div>
      <h2>${FitIcons.svg('dumbbell', 18, 'accent-brand')} <span>${ex.name}</span></h2>
      <div class="atlas-muscle-pills">
        <span class="atlas-target-tag"><strong>Główny:</strong> ${ex.target}</span>
        ${ex.synergists ? `<span class="atlas-target-tag muted"><strong>Pomocnicze:</strong> ${ex.synergists}</span>` : ''}
      </div>

      <div class="demo-stage">
        <div id="demoSvgWrap" class="demo-svg-wrap">${FitAtlas.renderDemoStage(ex.demo, { mode: 'play1', dur: '2.3s', muscle: muscle.id, exId: ex.id })}</div>
        <div id="demoPhaseTrack" class="demo-phase-track">
          <div class="demo-phase-fill"></div>
        </div>
        <div class="demo-phase-labels">
          <span>Start</span>
          <span class="accent-brand">Szczyt skurczu</span>
          <span>Powrót</span>
        </div>
        <div class="demo-controls-bar">
          <button type="button" class="chip-btn active" data-demo-mode="play1">Ruch 1x</button>
          <button type="button" class="chip-btn" data-demo-mode="slow">Slow-Mo</button>
          <button type="button" class="chip-btn" data-demo-mode="start">Start</button>
          <button type="button" class="chip-btn" data-demo-mode="peak">Szczyt</button>
        </div>
        <div class="rom-scrubber-box">
          <div class="rom-scrub-head">
            <span>Zakres ruchu (Suwak 1:1)</span>
            <strong id="romScrubStatus">Pełna pętla</strong>
          </div>
          <input id="romScrubRange" type="range" min="0" max="100" value="0" aria-label="Zakres ruchu">
        </div>
      </div>

      ${(() => {
        const rom = window.FitAtlas?.getRangeOfMotion ? FitAtlas.getRangeOfMotion(ex) : null;
        if (!rom) return '';
        return `
          <div class="detail-section">
            <h3>Zakres Ruchu (ROM) & Biomechanika</h3>
            <div class="rom-cards-stack">
              <div class="rom-row-item"><strong>Pozycja Start (0%):</strong> <span>${rom.startPos}</span></div>
              <div class="rom-row-item"><strong>Szczyt Skurczu (100%):</strong> <span>${rom.peakPos}</span></div>
              <div class="rom-row-item"><strong>Zakres i kąty:</strong> <span>${rom.angles}</span></div>
              <div class="rom-row-item"><strong>Kontrola tempa:</strong> <span>${rom.tempo}</span></div>
            </div>
          </div>
        `;
      })()}

      ${(() => {
        const initKg = curPr ? curPr.weightKg : 60;
        const wu = window.FitAtlas?.getWarmupProtocol ? FitAtlas.getWarmupProtocol(ex, initKg) : null;
        if (!wu) return '';
        return `
          <div class="detail-section">
            <div class="section-head">
              <h3>Rozgrzewka przed ćwiczeniem</h3>
              <button id="exWarmupTimerBtn" type="button" class="mini-btn">${FitIcons.svg('clock', 12)} <span>60s</span></button>
            </div>
            ${ex.equip !== 'Ciało' ? `
              <div class="wu-calc-row">
                <label class="muted-small" for="exWarmupKgIn">Twój ciężar roboczy (kg):</label>
                <input id="exWarmupKgIn" type="number" step="2.5" min="10" max="500" value="${initKg}" style="width:92px;">
              </div>
            ` : ''}
            <div id="exWarmupRampList" class="recipe-steps" style="margin-top:8px;">
              ${wu.ramp.map((r) => `<div class="step-item"><strong>${r.set}:</strong> ${r.load} × ${r.reps} <span class="muted-xs">(${r.note})</span></div>`).join('')}
            </div>
            <div class="muted-xs" style="font-weight:700; margin:10px 0 6px;">MOBILNOŚĆ (${muscle.name.toUpperCase()}):</div>
            <div class="recipe-steps">
              ${wu.drills.map((d) => `
                <label class="step-item" style="cursor:pointer; justify-content:space-between;">
                  <span style="flex:1;">${d}</span>
                  <input type="checkbox" style="width:17px; height:17px;">
                </label>
              `).join('')}
            </div>
          </div>
        `;
      })()}

      ${ex.difficulty || ex.stimulus || ex.breathing ? `
        <div class="micro-strip" style="margin-top:10px;">
          ${ex.difficulty ? `<span>Poziom: <strong>${ex.difficulty}</strong></span>` : ''}
          ${ex.stimulus ? `<span>Bodziec: <strong>${ex.stimulus}</strong></span>` : ''}
          ${ex.restSec ? `<span>Przerwa: <strong>${ex.restSec}s</strong></span>` : ''}
        </div>
      ` : ''}

      <div class="detail-section">
        <h3>Pozycja startowa 1:1</h3>
        <p class="muted-small" style="margin-top:4px; line-height:1.5;">${ex.setup}</p>
        ${ex.breathing ? `<p class="muted-small" style="margin-top:6px;"><strong>Oddech:</strong> ${ex.breathing}</p>` : ''}
      </div>

      <div class="detail-section">
        <h3>Wykonanie krok po kroku</h3>
        <div class="recipe-steps">
          ${ex.steps.map((s, idx) => `<div class="step-item"><strong>Krok ${idx + 1}:</strong> ${s}</div>`).join('')}
        </div>
      </div>

      ${(ex.cues && ex.cues.length) ? `
        <div class="detail-section">
          <h3>Kluczowe check-punkty techniki</h3>
          <div class="recipe-steps">
            ${ex.cues.map((c) => `<div class="step-item">${FitIcons.svg('check', 13, 'accent-brand')} <span>${c}</span></div>`).join('')}
          </div>
        </div>
      ` : ''}

      ${ex.warmup ? `
        <div class="detail-section">
          <h3>Protokół rozgrzewki wstępnej</h3>
          <p class="muted-small" style="margin-top:4px; line-height:1.5;">${ex.warmup}</p>
        </div>
      ` : ''}

      <div class="detail-section">
        <h3>Czego unikać</h3>
        <p class="muted-small" style="margin-top:4px; line-height:1.5;">${ex.mistakes}</p>
      </div>

      ${alts.length ? `
        <div class="detail-section">
          <h3>Alternatywy (gdy maszyna zajęta)</h3>
          <div class="chips-row" style="margin-top:8px;">
            ${alts.map((alt) => `<button type="button" class="chip-btn" data-open-alt="${alt.id}">${alt.name}</button>`).join('')}
          </div>
        </div>
      ` : ''}

      ${ex.trackLift ? `
        <div class="detail-section">
          <div class="stat-row" style="margin-bottom:10px;">
            <span>Twój aktualny Max PR:</span>
            <strong class="accent-brand">${curPr ? curPr.est1RM + ' kg (' + curPr.weightKg + 'x' + curPr.reps + ')' : 'Brak wpisu'}</strong>
          </div>
          <div class="form-row two-col">
            <button id="jumpToPrBtn" class="btn-primary" type="button">
              ${FitIcons.svg('trend', 16)} <span>Policz Max PR</span>
            </button>
            <button id="openPlatesFromExBtn" class="btn-secondary" type="button">
              ${FitIcons.svg('plate', 16)} <span>Talerze</span>
            </button>
          </div>
        </div>
      ` : ''}
    `);

    const demoWrap = document.getElementById('demoSvgWrap');
    const phaseTrack = document.getElementById('demoPhaseTrack');
    const phaseFill = phaseTrack?.querySelector('.demo-phase-fill');
    const romSlider = document.getElementById('romScrubRange');
    const romStatus = document.getElementById('romScrubStatus');
    let currentHalfDur = 1.15;

    document.querySelectorAll('[data-demo-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.demoMode;
        document.querySelectorAll('[data-demo-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        if (!demoWrap) return;
        const dur = mode === 'slow' ? '4.6s' : '2.3s';
        currentHalfDur = mode === 'slow' ? 2.3 : 1.15;
        demoWrap.innerHTML = FitAtlas.renderDemoStage(ex.demo, { mode, dur, muscle: muscle.id, exId: ex.id });
        const svg = demoWrap.querySelector('svg');
        if (phaseFill) {
          phaseFill.style.animation = 'none';
          void phaseFill.offsetWidth;
          phaseFill.style.animation = `phaseSweep ${dur} ease-in-out infinite`;
          phaseFill.style.animationPlayState = (mode === 'start' || mode === 'peak') ? 'paused' : 'running';
          if (mode === 'start') {
            phaseFill.style.animation = 'none';
            phaseFill.style.width = '6%';
          } else if (mode === 'peak') {
            phaseFill.style.animation = 'none';
            phaseFill.style.width = '100%';
          }
        }
        if (romSlider) romSlider.value = mode === 'peak' ? '100' : '0';
        if (romStatus) {
          romStatus.textContent = mode === 'start'
            ? 'Start · Rozciągnięcie (0%)'
            : mode === 'peak'
              ? 'Szczyt skurczu (100%)'
              : mode === 'slow'
                ? 'Slow-Mo (0.5x)'
                : 'Pełna pętla';
        }
        if (!svg) return;
        if (mode === 'start' && svg.pauseAnimations) {
          svg.pauseAnimations();
          svg.setCurrentTime(0);
        } else if (mode === 'peak' && svg.pauseAnimations) {
          svg.pauseAnimations();
          svg.setCurrentTime(currentHalfDur);
        } else if (svg.unpauseAnimations) {
          svg.unpauseAnimations();
        }
      });
    });

    document.querySelectorAll('[data-open-alt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = allExercises.find((e) => e.id === btn.dataset.openAlt);
        if (found) openExerciseDetailModal(found);
      });
    });

    document.getElementById('openPlatesFromExBtn')?.addEventListener('click', () => {
      openPlateCalculatorModal(trainingDeps.openModal, curPr ? curPr.weightKg : 80);
    });

    document.getElementById('jumpToPrBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ selectedLift: ex.trackLift, trainingSubTab: 'pr' });
      trainingDeps.closeModal();
      setTrainingSubTab('pr');
      const wIn = document.getElementById('prWeightInput');
      if (wIn) wIn.focus();
    });

    romSlider?.addEventListener('input', () => {
      const pct = Number(romSlider.value);
      const svg = demoWrap?.querySelector('svg');
      const photoStage = demoWrap?.querySelector('.demo-photo-stage');
      document.querySelectorAll('[data-demo-mode]').forEach((b) => b.classList.remove('active'));
      if (romStatus) {
        romStatus.textContent = pct < 25 ? `Start · Rozciągnięcie (${pct}%)` : pct > 75 ? `Szczyt skurczu (${pct}%)` : `Faza ruchu (${pct}%)`;
      }
      if (phaseFill) {
        phaseFill.style.animation = 'none';
        phaseFill.style.width = `${Math.max(4, pct)}%`;
      }
      if (svg && svg.pauseAnimations) {
        svg.pauseAnimations();
        svg.setCurrentTime((pct / 100) * currentHalfDur);
      } else if (photoStage) {
        photoStage.className = `demo-photo-stage mode-${pct >= 50 ? 'peak' : 'start'}`;
      }
    });

    document.getElementById('exWarmupTimerBtn')?.addEventListener('click', () => {
      if (window.FitOverlay?.startFloatingTimer) {
        FitOverlay.startFloatingTimer(60, `Rozgrzewka · ${ex.name.split(' ')[0]}`);
      }
    });

    document.getElementById('exWarmupKgIn')?.addEventListener('input', (e) => {
      const val = Number(e.target.value || 60);
      const listBox = document.getElementById('exWarmupRampList');
      if (listBox && window.FitAtlas?.getWarmupProtocol) {
        const wu = FitAtlas.getWarmupProtocol(ex, val);
        listBox.innerHTML = wu.ramp.map((r) => `<div class="step-item"><strong>${r.set}:</strong> ${r.load} × ${r.reps} <span class="muted-xs">(${r.note})</span></div>`).join('');
      }
    });
  }

  function renderAtlasView() {
    const ui = FitStorage.getUiState();
    const selectedMuscleId = ui.selectedMuscle || 'chest';
    const muscle = FitAtlas.getMuscle(selectedMuscleId);
    const side = ui.mannequinSide || muscle.side || 'front';
    const equipFilter = ui.atlasEquip || 'all';
    const searchQuery = String(ui.atlasSearch || '').trim().toLowerCase();

    document.getElementById('mqFrontBtn')?.classList.toggle('active', side === 'front');
    document.getElementById('mqBackBtn')?.classList.toggle('active', side === 'back');
    document.querySelectorAll('[data-atlas-equip]').forEach((b) => b.classList.toggle('active', b.dataset.atlasEquip === equipFilter));

    const stage = document.getElementById('mannequinStage');
    if (stage) {
      stage.innerHTML = FitAtlas.renderMannequin(side, selectedMuscleId);
      stage.querySelectorAll('[data-muscle]').forEach((zone) => {
        zone.addEventListener('click', () => {
          const mId = zone.dataset.muscle;
          FitStorage.saveUiState({ selectedMuscle: mId });
          renderAtlasView();
        });
      });
    }

    const pillsEl = document.getElementById('atlasMusclePills');
    if (pillsEl) {
      pillsEl.innerHTML = FitAtlas.MUSCLE_GROUPS.map((m) => {
        const cnt = (FitAtlas.EXERCISES[m.id] || []).length;
        return `<button type="button" class="pill ${m.id === selectedMuscleId ? 'active' : ''}" data-atlas-muscle="${m.id}">${m.name} <span class="muted-xs">${cnt}</span></button>`;
      }).join('');
      pillsEl.querySelectorAll('[data-atlas-muscle]').forEach((b) => {
        b.addEventListener('click', () => {
          const m = FitAtlas.getMuscle(b.dataset.atlasMuscle);
          FitStorage.saveUiState({ selectedMuscle: m.id, mannequinSide: m.side });
          renderAtlasView();
        });
      });
    }

    const titleEl = document.getElementById('atlasSelectedTitle');
    const descEl = document.getElementById('atlasSelectedDesc');
    const countEl = document.getElementById('atlasCountBadge');
    if (titleEl) titleEl.textContent = searchQuery ? 'Wyniki wyszukiwania' : muscle.fullName;
    if (descEl) descEl.textContent = searchQuery ? `Filtr: "${ui.atlasSearch}" we wszystkich partiach` : muscle.focus;

    const listEl = document.getElementById('atlasExercisesList');
    if (listEl) {
      const baseList = searchQuery ? FitAtlas.getAllExercises() : FitAtlas.getExercises(selectedMuscleId).map((x) => ({ ...x, muscle: selectedMuscleId }));
      const exs = baseList.filter((ex) => {
        const matchEquip = equipFilter === 'all' || ex.equip === equipFilter;
        const matchSearch = !searchQuery || ex.name.toLowerCase().includes(searchQuery) || ex.target.toLowerCase().includes(searchQuery) || (ex.equip || '').toLowerCase().includes(searchQuery);
        return matchEquip && matchSearch;
      });
      if (countEl) countEl.textContent = `${exs.length} ćw.`;

      const prs = FitStorage.getPersonalRecords();
      if (exs.length === 0) {
        listEl.innerHTML = '<div class="card"><p class="muted-small">Brak ćwiczeń dla wybranego filtra sprzętu lub frazy.</p></div>';
      } else {
        listEl.innerHTML = exs.map((ex) => {
          const pr = ex.trackLift ? prs[ex.trackLift] : null;
          return `
            <div class="card atlas-ex-card" data-open-ex="${ex.id}" data-open-muscle="${ex.muscle || selectedMuscleId}" role="button" tabindex="0">
              <div class="atlas-ex-thumb">${FitAtlas.renderDemoThumb(ex.demo, ex.muscle || selectedMuscleId, ex.id)}</div>
              <div class="atlas-ex-info">
                <div class="atlas-ex-top">
                  <span class="badge kcal">${ex.tier}</span>
                  ${ex.equip ? `<span class="muted-xs">${ex.equip}</span>` : ''}
                  <span class="muted-xs">· ${ex.reps}</span>
                </div>
                <strong class="atlas-ex-name">${ex.name}</strong>
                <span class="muted-small">${pr ? 'PR: ' + pr.est1RM + ' kg' : ex.target}</span>
              </div>
              <span class="muted-small">${FitIcons.svg('chevRight', 16)}</span>
            </div>
          `;
        }).join('');

        listEl.querySelectorAll('[data-open-ex]').forEach((card) => {
          card.addEventListener('click', () => {
            const found = exs.find((x) => x.id === card.dataset.openEx);
            if (found) openExerciseDetailModal({ ...found, muscle: card.dataset.openMuscle || selectedMuscleId });
          });
        });
      }

      if (!searchQuery && window.FitAtlas?.getMobility) {
        const mob = FitAtlas.getMobility(selectedMuscleId);
        listEl.insertAdjacentHTML('beforeend', `
          <div class="card" style="margin-top:4px;">
            <div class="section-head">
              <h3>Rozgrzewka & Mobilność (${muscle.name})</h3>
              <span class="badge emerald">Prewencja kontuzji</span>
            </div>
            <ul class="ingredient-list" style="margin-top:8px;">
              ${mob.warmup.map((w, i) => `<li><span><strong>${i + 1}.</strong> ${w}</span></li>`).join('')}
            </ul>
            <div class="tip-box"><strong>Regeneracja po serii:</strong> ${mob.recovery}</div>
          </div>
        `);
      }
    }
  }

  function openIntervalTimerModal() {
    if (!trainingDeps) return;
    stopRestTimer();
    let mode = 'tabata';
    let workSec = 20;
    let restSec = 10;
    let rounds = 8;
    let currRound = 1;
    let isWork = true;
    let secLeft = workSec;
    let timerId = null;

    function stopLocal() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function renderTimerUi() {
      const disp = document.getElementById('intClockDisp');
      const phaseEl = document.getElementById('intPhaseLbl');
      const rndEl = document.getElementById('intRoundLbl');
      if (disp) disp.textContent = `00:${String(Math.max(0, secLeft)).padStart(2, '0')}`;
      if (phaseEl) {
        phaseEl.textContent = isWork ? 'PRACA / MAX MOC' : 'PRZERWA / ODDECH';
        phaseEl.style.color = isWork ? '#ff3b4e' : '#34d399';
      }
      if (rndEl) rndEl.textContent = `Runda ${currRound} / ${rounds}`;
    }

    trainingDeps.openModal(`
      <h2>Timer Interwałowy (Tabata / EMOM / HIIT)</h2>
      <p class="muted-small">Sygnał dźwiękowy oraz wibracja przy każdej zmianie fazy.</p>

      <div class="pills-scroll" style="margin-top:10px;">
        <button type="button" class="pill active" data-int-preset="tabata">Tabata (20s / 10s × 8)</button>
        <button type="button" class="pill" data-int-preset="hiit">HIIT 40/20 (× 10)</button>
        <button type="button" class="pill" data-int-preset="emom">EMOM (50s / 10s × 10)</button>
      </div>

      <div class="card" style="margin-top:12px; text-align:center; padding:22px 14px;">
        <div id="intPhaseLbl" style="font-size:12px; font-weight:800; letter-spacing:0.08em; color:#ff3b4e;">PRACA / MAX MOC</div>
        <div id="intClockDisp" style="font-family:var(--font-display); font-size:58px; font-weight:900; line-height:1.05; margin:6px 0;">00:20</div>
        <div id="intRoundLbl" class="muted-small">Runda 1 / 8</div>
      </div>

      <div class="form-row two-col" style="margin-top:12px;">
        <button id="intResetBtn" class="btn-secondary" type="button">Resetuj</button>
        <button id="intStartBtn" class="btn-primary" type="button">Start / Wznów</button>
      </div>
    `);

    const applyPreset = (p) => {
      stopLocal();
      mode = p;
      if (p === 'tabata') { workSec = 20; restSec = 10; rounds = 8; }
      else if (p === 'hiit') { workSec = 40; restSec = 20; rounds = 10; }
      else { workSec = 50; restSec = 10; rounds = 10; }
      currRound = 1;
      isWork = true;
      secLeft = workSec;
      renderTimerUi();
    };

    document.querySelectorAll('[data-int-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-int-preset]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyPreset(btn.dataset.intPreset);
        document.getElementById('intStartBtn').textContent = 'Start / Wznów';
      });
    });

    document.getElementById('intResetBtn').addEventListener('click', () => {
      applyPreset(mode);
      document.getElementById('intStartBtn').textContent = 'Start / Wznów';
    });

    document.getElementById('intStartBtn').addEventListener('click', (e) => {
      if (timerId) {
        stopLocal();
        e.target.textContent = 'Wznów';
        return;
      }
      e.target.textContent = 'Pauza';
      timerId = setInterval(() => {
        if (!document.getElementById('intClockDisp')) {
          stopLocal();
          return;
        }
        secLeft--;
        if (secLeft < 0) {
          beep();
          if (isWork) {
            isWork = false;
            secLeft = restSec;
          } else {
            if (currRound >= rounds) {
              stopLocal();
              trainingDeps.showToast('Trening interwałowy zakończony!');
              e.target.textContent = 'Start / Wznów';
              applyPreset(mode);
              return;
            }
            currRound++;
            isWork = true;
            secLeft = workSec;
          }
        }
        renderTimerUi();
      }, 1000);
    });
  }

  function initTrainingTab(deps) {
    trainingDeps = deps;
    const ui = FitStorage.getUiState();
    const prDraft = ui.prDraft || {};

    document.getElementById('trainingSubTabPr')?.addEventListener('click', () => setTrainingSubTab('pr'));
    document.getElementById('trainingSubTabPlan')?.addEventListener('click', () => setTrainingSubTab('plan'));
    document.getElementById('trainingSubTabAtlas')?.addEventListener('click', () => setTrainingSubTab('atlas'));

    document.getElementById('openPlateCalcBtn')?.addEventListener('click', () => {
      const wVal = Number(document.getElementById('prWeightInput')?.value || 100);
      openPlateCalculatorModal(trainingDeps.openModal, wVal);
    });

    document.getElementById('mqFrontBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ mannequinSide: 'front' });
      renderAtlasView();
    });
    document.getElementById('mqBackBtn')?.addEventListener('click', () => {
      FitStorage.saveUiState({ mannequinSide: 'back' });
      renderAtlasView();
    });

    const atlasSearchEl = document.getElementById('atlasSearchInput');
    if (atlasSearchEl) {
      if (ui.atlasSearch) atlasSearchEl.value = ui.atlasSearch;
      atlasSearchEl.addEventListener('input', (e) => {
        FitStorage.saveUiState({ atlasSearch: e.target.value });
        renderAtlasView();
      });
    }
    document.querySelectorAll('[data-atlas-equip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        FitStorage.saveUiState({ atlasEquip: chip.dataset.atlasEquip });
        renderAtlasView();
      });
    });

    const selEl = document.getElementById('prExerciseSelect');
    const customWrap = document.getElementById('prCustomLiftWrap');
    const customIn = document.getElementById('prCustomExerciseInput');
    const wIn = document.getElementById('prWeightInput');
    const rIn = document.getElementById('prRepsInput');
    const sIn = document.getElementById('prSetsInput');
    const dIn = document.getElementById('prDateInput');

    if (dIn) dIn.value = prDraft.date || new Date().toISOString().slice(0, 10);
    if (wIn && prDraft.weight) wIn.value = prDraft.weight;
    if (rIn && prDraft.reps) rIn.value = prDraft.reps;
    if (sIn && prDraft.sets) sIn.value = prDraft.sets;
    if (customIn && prDraft.customExercise) customIn.value = prDraft.customExercise;

    const savePrDraft = () => {
      FitStorage.saveUiState({
        prDraft: {
          weight: wIn?.value || '',
          reps: rIn?.value || '5',
          sets: sIn?.value || '3',
          date: dIn?.value || '',
          customExercise: customIn?.value || ''
        }
      });
    };

    [wIn, rIn, sIn, dIn, customIn].forEach((el) => el?.addEventListener('input', savePrDraft));

    if (selEl) {
      selEl.addEventListener('change', () => {
        if (selEl.value === '__custom__') {
          customWrap?.classList.remove('hidden');
          customIn?.focus();
        } else {
          customWrap?.classList.add('hidden');
          FitStorage.saveUiState({ selectedLift: selEl.value });
          renderPrDashboard();
        }
      });
    }

    document.getElementById('prLogForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const chosen = selEl?.value === '__custom__' ? (customIn?.value.trim() || 'Własne ćwiczenie') : selEl?.value;
      const w = Number(wIn?.value || 0);
      const r = Number(rIn?.value || 1);
      const s = Number(sIn?.value || 3);
      const dt = dIn?.value || new Date().toISOString().slice(0, 10);
      if (!chosen || w <= 0) return;

      const res = FitStorage.logLiftProgress({
        exercise: chosen,
        weightKg: w,
        reps: r,
        sets: s,
        date: dt
      });
      FitStorage.saveUiState({ selectedLift: chosen, prDraft: { ...FitStorage.getUiState().prDraft, weight: String(w) } });
      if (customIn) customIn.value = '';
      renderPrDashboard();
      deps.showToast(res.isNewPR ? `Nowy rekord 1RM w ${chosen}: ${res.est1RM} kg!` : `Zapisano wynik 1RM: ${res.est1RM} kg`);
    });

    setTrainingSubTab(ui.trainingSubTab || 'pr');
  }

  function renderTrainingTab() {
    const ui = FitStorage.getUiState();
    setTrainingSubTab(ui.trainingSubTab || 'pr');
  }

  return {
    TEMPLATES,
    WORKOUT_SPLITS,
    openRawCookedModal,
    openPlateCalculatorModal,
    openStrengthModal,
    stopRestTimer,
    initTrainingTab,
    renderTrainingTab,
    setTrainingSubTab,
    renderPrDashboard,
    renderProgramPane,
    renderAtlasView,
    openExerciseDetailModal
  };
})();
