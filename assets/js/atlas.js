window.FitAtlas = (function () {
  const MUSCLE_GROUPS = [
    { id: 'chest', name: 'Klatka', fullName: 'Klatka piersiowa', side: 'front', focus: 'Wyciskania poziome, skos górny oraz pełne rozciąganie w rozpiętkach.' },
    { id: 'shoulders', name: 'Barki', fullName: 'Mięśnie naramienne', side: 'front', focus: 'Akton przedni, środkowy (szerokość obręczy) i tylny dla stabilności stawów.' },
    { id: 'biceps', name: 'Biceps', fullName: 'Dwugłowy ramienia', side: 'front', focus: 'Pełne zgięcie łokcia ze stabilnym barkiem i kontrolowanym opuszczaniem.' },
    { id: 'triceps', name: 'Triceps', fullName: 'Trójgłowy ramienia', side: 'back', focus: 'Głowa długa w rozciągnięciu za głową oraz pełny wyprost przy tułowiu.' },
    { id: 'forearms', name: 'Przedramiona', fullName: 'Przedramiona i chwyt', side: 'front', focus: 'Zginacze, prostowniki nadgarstka oraz mięsień ramienno-promieniowy.' },
    { id: 'back', name: 'Plecy', fullName: 'Grzbiet i najszerszy', side: 'back', focus: 'Ściąganie pionowe (szerokość V) oraz wiosłowanie poziome (grubość).' },
    { id: 'abs', name: 'Brzuch', fullName: 'Brzuch i Core', side: 'front', focus: 'Zwijanie kręgosłupa pod obciążeniem i izometryczna stabilizacja core.' },
    { id: 'quads', name: 'Uda przód', fullName: 'Czworogłowe uda', side: 'front', focus: 'Głębokie zgięcie kolana pod pełną kontrolą i stabilną stopą.' },
    { id: 'hamstrings', name: 'Uda tył', fullName: 'Dwugłowe i pośladki', side: 'back', focus: 'Mocny zawias biodrowy (hip hinge) i dopięcie pośladka bez przeprostu.' },
    { id: 'calves', name: 'Łydki', fullName: 'Łydki', side: 'back', focus: 'Pełna pauza na dole w rozciągnięciu (2s) bez odbijania ze ścięgna.' }
  ];

  const RAW_EXERCISES = {
    chest: [
      {
        id: 'bench-press',
        name: 'Wyciskanie sztangi na ławce poziomej',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 150,
        trackLift: 'Wyciskanie sztangi na ławce',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Środek klatki piersiowej',
        synergists: 'Przedni bark, Triceps',
        breathing: 'Wdech głęboko do przepony przed opuszczeniem, wydech po przejściu martwego punktu w górę.',
        setup: 'Oczy pod gryfem, łopatki ściągnięte w dół i do siebie, lekki mostek piersiowy, stopy mocno wbite w podłogę.',
        steps: [
          'Zdejmij sztangę nad linię barków i ustabilizuj nadgarstki pionowo nad przedramionami.',
          'Opuszczaj gryf przez 3 sekundy na dolną część mostka — łokcie pod kątem ok. 45° do tułowia.',
          'Zatrzymaj krótko na klatce bez odbijania i wypchnij dynamicznie w górę lekko w stronę stojaków.'
        ],
        cues: ['Łopatki wklejone w ławkę przez całą serię', 'Łokcie pod kątem 45° bez rozkładania do 90°', 'Przedramiona pionowo do podłoża na dole', 'Pośladki stale dotykają siedziska'],
        warmup: '20 kg × 15 powt. → 40% × 8 → 65% × 5 → 82% × 2 przed serią roboczą.',
        mistakes: 'Odbijanie sztangi od mostka, łokcie szeroko pod kątem 90° oraz odrywanie pośladków od ławki.',
        alternatives: ['incline-machine-press', 'weighted-pushups']
      },
      {
        id: 'incline-db-press',
        name: 'Wyciskanie hantli na skosie górnym 30°',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 120,
        trackLift: 'Wyciskanie hantli skos górny',
        demo: 'incline',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Górna część klatki (obojczykowa)',
        synergists: 'Przedni bark, Triceps',
        breathing: 'Wdech przy powolnym opuszczaniu hantli do mostka, wydech przy wyciskaniu po łuku.',
        setup: 'Ustaw oparcie ławki na 30°. Łopatki dociśnięte do oparcia, łokcie pod kątem 45° od tułowia.',
        steps: [
          'Opuść hantle głęboko po bokach górnej klatki, utrzymując przedramiona pionowo do podłogi.',
          'Poczuj pełne rozciągnięcie górnych włókien na dole i zatrzymaj na pół sekundy.',
          'Wypchnij hantle w górę i lekko do środka, nie obijając ich o siebie na szczycie.'
        ],
        cues: ['Kąt ławki dokładnie 30°, nie 45°+', 'Klatka uniesiona dumnie do góry', 'Neutralny lub lekko skręcony chwyt', 'Pełna kontrola zejścia 3 sekundy'],
        warmup: '2 lekkie serie rozgrzewkowe hantlami po 12 i 8 powtórzeń.',
        mistakes: 'Zbyt stromy skos oparcia (45–60° przejmuje bark), płytkie zejście oraz wypychanie barkami.',
        alternatives: ['incline-machine-press', 'bench-press']
      },
      {
        id: 'incline-machine-press',
        name: 'Wyciskanie na maszynie Hammer / Smith skos',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 120,
        trackLift: 'Wyciskanie na maszynie klatka',
        demo: 'incline',
        tempo: '3-1-1-1',
        reps: '8–12 powt.',
        target: 'Górna i środkowa klatka (maksymalna stabilność)',
        synergists: 'Przedni akton barków, Triceps',
        breathing: 'Kontrolowany wdech przy zejściu, wydech w fazie wypychania ramion maszyny.',
        setup: 'Dobierz wysokość siedziska tak, aby uchwyty były na poziomie górnej/środkowej części klatki.',
        steps: [
          'Dociśnij plecy i łopatki do oparcia przez cały czas trwania serii.',
          'Wypychaj ciężar skupiając się na zbliżaniu bicepsów do siebie, bez zamykania barków do przodu.',
          'Wracaj powoli przez 3 sekundy do głębokiego rozciągnięcia klatki bez odkładania stosu.'
        ],
        cues: ['Wysokość siedzenia na linii sutków/mostka', 'Nie zamykaj barków w przód na szczycie', 'Płynne zbieżne wypychanie ramion', 'Stałe napięcie bez odpoczynku stosu'],
        warmup: '1–2 serie po 12 powtórzeń z lekkim ciężarem dla wyczucia toru maszyny.',
        mistakes: 'Odrywanie łopatek od oparcia na końcu wyprostu i zbyt wysokie ustawienie siedziska.',
        alternatives: ['incline-db-press', 'bench-press']
      },
      {
        id: 'cable-fly',
        name: 'Rozpiętki na bramie / linkach wyciągu',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Rozpiętki na bramie',
        demo: 'fly',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Przywodzenie ramion, środek klatki',
        synergists: 'Przedni bark',
        breathing: 'Wdech przy otwarciu ramion w tył, mocny wydech na skurczu dłoni z przodu.',
        setup: 'Bloczki na wysokości barków, pół kroku w przód, lekkie ugięcie w kolanach i zablokowane łokcie (~15°).',
        steps: [
          'Otwórz ramiona szeroko w tył po dużym łuku, utrzymując klatkę wysoko.',
          'Przyciągaj dłonie do przodu tak, jakbyś chciał zbliżyć do siebie wewnętrzne części łokci.',
          'Przytrzymaj 1 sekundę silnego dopięcia na środku i wróć wolno do rozciągnięcia.'
        ],
        cues: ['Kąt w łokciach zamrożony (~15°)', 'Kieruj łokcie do siebie, nie same dłonie', 'Klatka wypięta do przodu przy otwarciu', '1s szczytowego skurczu na środku'],
        warmup: '15 lekkich powtórzeń na otwarcie stawu barkowego.',
        mistakes: 'Zginanie rąk w łokciach przy zbyt dużym ciężarze zamiast czystego ruchu łukowego.',
        alternatives: ['db-fly-flat', 'incline-machine-press']
      },
      {
        id: 'db-fly-flat',
        name: 'Rozpiętki z hantlami na ławce poziomej',
        tier: 'A-Tier',
        equip: 'Hantle',
        difficulty: 'Średni',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 75,
        trackLift: 'Rozpiętki z hantlami',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Rozciągnięcie mięśnia piersiowego większego',
        synergists: 'Przedni akton barku',
        breathing: 'Głęboki wdech podczas rozkładania ramion na boki, wydech w powrocie.',
        setup: 'Łopatki ściągnięte, hantle nad klatką, dłonie skierowane do siebie, łokcie miękko ugięte na stałym kącie.',
        steps: [
          'Rozkładaj hantle powoli na boki w dół po szerokim łuku, aż poczujesz głębokie rozciągnięcie klatki.',
          'Zatrzymaj na 1 sekundę w dolnej pozycji (dłonie na wysokości klatki, nie niżej niż barki).',
          'Wróć po tym samym łuku do góry, zatrzymując ruch zanim napięcie zniknie nad samą klatką.'
        ],
        cues: ['Lekko ugięte łokcie przez cały ruch', 'Szeroki łuk jak obejmowanie dużego drzewa', 'Pauza w rozciągnięciu równolegle do tułowia', 'Zatrzymaj tuż przed złączeniem hantli u góry'],
        warmup: '12 powtórzeń z bardzo lekkimi hantlami.',
        mistakes: 'Opuszczanie prostych rąk w stawie łokciowym i za niski zjazd obciążający torebkę stawową barku.',
        alternatives: ['cable-fly', 'weighted-pushups']
      },
      {
        id: 'weighted-pushups',
        name: 'Pompki klasyczne / z obciążeniem na plecach',
        tier: 'A-Tier',
        equip: 'Ciało',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 90,
        trackLift: 'Pompki z obciążeniem',
        demo: 'plank',
        tempo: '2-1-1-0',
        reps: '10–20 powt.',
        target: 'Klatka piersiowa i stabilizacja obręczy',
        synergists: 'Triceps, Przedni bark, Core',
        breathing: 'Wdech w drodze w dół do podłogi, dynamiczny wydech w górę.',
        setup: 'Dłonie nieco szerzej niż barki, ciało sztywne w linii prostej (napięte pośladki i brzuch).',
        steps: [
          'Zejdź kontrolowanie klatką aż prawie dotknie podłoża — łokcie pod kątem 45° do tułowia.',
          'Utrzymaj napięcie brzucha bez zapadania bioder w dół.',
          'Odepchnij się dynamicznie do pełnego wyprostu i lekkiego wypchnięcia łopatek (protrakcji).'
        ],
        cues: ['Ciało jak sztywna deska od pięt do głowy', 'Łokcie skierowane w tył pod 45°', 'Klatka schodzi do podłogi przed brodą', 'Łopatki pracują naturalnie w protrakcji'],
        warmup: '10 spokojnych pompek bez ciężaru lub na podwyższeniu.',
        mistakes: 'Opadające biodra, łokcie na 90° oraz niepełne zejścia w dół.',
        alternatives: ['bench-press', 'cable-fly']
      }
    ],
    shoulders: [
      {
        id: 'ohp-barbell',
        name: 'Wyciskanie żołnierskie sztangi stojąc (OHP)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 150,
        trackLift: 'OHP / Wyciskanie nad głowę',
        demo: 'ohp',
        tempo: '2-1-1-0',
        reps: '5–8 powt.',
        target: 'Przedni i boczny akton barków',
        synergists: 'Górna klatka, Triceps, Core',
        breathing: 'Pełny wdech przed wyciśnięciem, wydech po minięciu czubka głowy.',
        setup: 'Chwyt nieco szerzej niż barki, przedramiona pionowo. Napnij mocno pośladki i brzuch jak do deski.',
        steps: [
          'Cofnij lekko głowę, aby gryf przeszedł pionowo tuż przy nosie.',
          'Wypchnij sztangę nad środek głowy i po minięciu czoła wejdź minimalnie tułowiem pod ciężar.',
          'Opuść pod kontrolą na obojczyki z łokciami lekko przed linią gryfu.'
        ],
        cues: ['Pośladki i brzuch zablokowane na 100%', 'Przedramiona pionowo pod gryfem', 'Łokcie lekko przed sztangą na dole', 'Głowa wraca pod sztangę u góry'],
        warmup: '20 kg × 12 powt. → 50% × 6 → 75% × 3.',
        mistakes: 'Przeprost w odcinku lędźwiowym oraz wypychanie sztangi daleko przed siebie.',
        alternatives: ['seated-db-ohp', 'lateral-raise']
      },
      {
        id: 'seated-db-ohp',
        name: 'Wyciskanie hantli siedząc (ławka 75°)',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 120,
        trackLift: 'Wyciskanie hantli barki',
        demo: 'ohp',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Przedni i boczny akton naramiennego',
        synergists: 'Triceps, Czworoboczny górny',
        breathing: 'Wdech w drodze do poziomu uszu, wydech przy wyciskaniu nad głowę.',
        setup: 'Oparcie ustawione o jeden ząbek poniżej pionu (ok. 75°), łokcie ustawione w płaszczyźnie łopatki (~30° w przód).',
        steps: [
          'Opuść hantle nisko aż do poziomu uszu/barków z przedramionami idealnie pionowo.',
          'Wypchnij oba hantle płynnie nad głowę bez wyginania pleców od oparcia.',
          'Zatrzymaj tuż przed zderzeniem hantli u góry i zejdź wolno przez 3 sekundy.'
        ],
        cues: ['Ławka lekko odchylona (~75°), nie 90°', 'Łokcie lekko w przód w płaszczyźnie łopatki', 'Plecy dociśnięte do poduszki', 'Zejście minimum na wysokość uszu'],
        warmup: '2 serie lekkimi hantlami z pełną kontrolą toru.',
        mistakes: 'Odbijanie się plecami od ławki i kierowanie łokci idealnie na boki w jednej linii.',
        alternatives: ['ohp-barbell', 'lateral-raise']
      },
      {
        id: 'lateral-raise',
        name: 'Wznosy hantli bokiem (szerokość barków)',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Wznosy hantli bokiem',
        demo: 'lateral',
        tempo: '2-0-1-1',
        reps: '12–20 powt.',
        target: 'Środkowy akton mięśnia naramiennego',
        synergists: 'Czworoboczny, Nadgrzebieniowy',
        breathing: 'Wydech w fazie unoszenia na boki, kontrolowany wdech przy opuszczaniu.',
        setup: 'Lekkie pochylenie tułowia (~10°), hantle przed udami, barki opuszczone w dół.',
        steps: [
          'Unoś ramiona na boki w płaszczyźnie łopatki (25° przed ciałem), prowadząc łokcie w górę i na zewnątrz.',
          'Zatrzymaj dłonie tuż poniżej linii barków bez podciągania kapturów do uszu.',
          'Opuszczaj wolno przez 2 sekundy i zatrzymaj hantle kilka centymetrów przed udami.'
        ],
        cues: ['Prowadź ruch łokciem, nie nadgarstkiem', 'Wynoszenie w lekkim skosie 25° w przód', 'Barki nisko z dala od uszu', 'Zero zamachu z bioder'],
        warmup: '15 powtórzeń z lekkim ciężarem dla ukrwienia stożka rotatorów.',
        mistakes: 'Bujanie całym tułowiem i unoszenie barków w stronę uszu.',
        alternatives: ['cable-lateral-raise', 'ohp-barbell']
      },
      {
        id: 'cable-lateral-raise',
        name: 'Wznosy bokiem jednorącz na wyciągu dolnym',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 60,
        trackLift: 'Wznosy bokiem wyciąg',
        demo: 'lateral',
        tempo: '2-1-1-1',
        reps: '12–16 / strona',
        target: 'Środkowy akton barku (stałe napięcie od samego dołu)',
        synergists: 'Czworoboczny',
        breathing: 'Wydech przy wyjściu w bok, wdech w kontrolowanym opuszczaniu.',
        setup: 'Ustaw bloczek na wysokości nadgarstka lub kolana, stań bokiem i złap uchwyt z linką przed lub za biodrem.',
        steps: [
          'Wyciągnij rękę daleko w bok na zewnątrz, jakbyś chciał sięgnąć ściany.',
          'Zatrzymaj na wysokości barku na 1 sekundę bez przechylania tułowia.',
          'Wróć kontrolowanie w dół, nie pozwalając ciężarowi odpocząć na stosie.'
        ],
        cues: ['Wolna ręka trzyma słupek bramy stabilnie', 'Odciągaj rączkę po szerokim łuku', 'Brak odkładania stosu na dole', 'Nadgarstek w jednej linii z przedramieniem'],
        warmup: '12 lekkich powtórzeń przed serią roboczą.',
        mistakes: 'Przeciąganie linki szarpnięciem tułowia i uciekanie łokciem w tył.',
        alternatives: ['lateral-raise', 'seated-db-ohp']
      },
      {
        id: 'face-pull',
        name: 'Face Pull na wyciągu (tył barków)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Face Pull',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Tylny akton barków, stożek rotatorów',
        synergists: 'Równoległoboczny, Czworoboczny środek',
        breathing: 'Wydech przy przyciąganiu liny do skroni i rotacji zewnętrznej.',
        setup: 'Lina na wysokości oczu, chwyt z kciukami skierowanymi w tył.',
        steps: [
          'Przyciągaj linę w stronę czoła, jednocześnie rozrywając końce liny na boki.',
          'W końcowej fazie przedramiona ustawiają się pionowo obok uszu.',
          'Przytrzymaj 1 sekundę spięcia tyłu barków i wróć wolno w przód.'
        ],
        cues: ['Kciuki prowadzą ruch w tył', 'Pozycja podwójnego bicepsa na końcu', 'Łokcie wysoko na wysokości barków', 'Powolny powrót bez odpuszczania napięcia'],
        warmup: '15 lekkich powtórzeń jako obowiązkowy element rozgrzewki każdego Push/Pull.',
        mistakes: 'Ciągnięcie do klatki zamiast twarzy oraz odchylanie tułowia.',
        alternatives: ['rear-delt-fly', 'seated-cable-row']
      },
      {
        id: 'rear-delt-fly',
        name: 'Odwrotne rozpiętki na maszynie / w opadzie',
        tier: 'A-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Środek zakresu',
        restSec: 75,
        trackLift: 'Odwrotne rozpiętki',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–18 powt.',
        target: 'Izolacja tylnego aktonu barków',
        synergists: 'Równoległoboczny, Czworoboczny',
        breathing: 'Wydech przy rozkładaniu ramion w tył, wdech przy kontrolowanym powrocie.',
        setup: 'Usiądź przodem do oparcia maszyny, ramiona wyciągnięte w przód z lekkim ugięciem łokci.',
        steps: [
          'Rozprowadzaj ramiona szeroko w tył po łuku, nie ściskając łopatek zbyt wcześnie na starcie.',
          'Skup się na odpychaniu dłoni jak najdalej w bok od tułowia.',
          'Zatrzymaj w linii ciała i wróć kontrolowanie w przód.'
        ],
        cues: ['Klatka cały czas przyklejona do oparcia', 'Odpychaj uchwyty po najszerszym kole', 'Nie zderzaj łopatek na siłę', 'Zatrzymaj na sekundę w tylnej linii'],
        warmup: '12 lekkich powtórzeń na maszynie.',
        mistakes: 'Zbyt mocne zginanie łokci i przejmowanie pracy przez sam środek pleców.',
        alternatives: ['face-pull', 'one-arm-db-row']
      }
    ],
    biceps: [
      {
        id: 'barbell-curl',
        name: 'Uginanie ramion ze sztangą stojąc',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Środek zakresu',
        restSec: 90,
        trackLift: 'Uginanie ramion ze sztangą',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '8–12 powt.',
        target: 'Obie głowy bicepsa',
        synergists: 'Ramienny, Przedramię',
        breathing: 'Wydech przy uginaniu sztangi w górę, kontrolowany wdech przy 3-sekundowym zejściu.',
        setup: 'Sylwetka sztywna (napięty brzuch i pośladki), chwyt podchwytem na szerokość barków, łokcie przy żebrach.',
        steps: [
          'Zegnij przedramiona płynnie w górę, trzymając łokcie nieruchomo przy tułowiu.',
          'Dopinaj mocno biceps na szczycie ruchu przez 1 sekundę.',
          'Opuszczaj sztangę wolno (3 sekundy) prawie do pełnego wyprostu.'
        ],
        cues: ['Łokcie wklejone po bokach żeber', 'Brak bujania biodrami w przód', 'Nadgarstki sztywno w linii przedramion', 'Pełne wyprostowanie łokci w dole'],
        warmup: '15 powtórzeń pustym gryfem przed seriami roboczymi.',
        mistakes: 'Zarzucanie ciężaru biodrami i skracanie dolnej fazy rozciągnięcia.',
        alternatives: ['cable-curl', 'supinated-db-curl']
      },
      {
        id: 'supinated-db-curl',
        name: 'Uginanie hantli z supinacją stojąc',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 90,
        trackLift: 'Uginanie hantli z supinacją',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '8–12 powt.',
        target: 'Szczyt bicepsa i pełna supinacja przedramienia',
        synergists: 'Ramienny, Ramienno-promieniowy',
        breathing: 'Wydech w fazie supinacji i skurczu, wdech przy powrocie do chwytu neutralnego.',
        setup: 'Hantle wzdłuż boków chwytem neutralnym, łokcie przy tułowiu.',
        steps: [
          'Zaczynając zgięcie łokcia, obracaj płynnie nadgarstek dłonią w górę (mały palec wyżej od kciuka).',
          'Napnij szczytowo biceps u góry na 1 sekundę.',
          'Opuść powoli przez 3 sekundy wracając do neutralnego chwytu na dole.'
        ],
        cues: ['Obrót małego palca mocno na zewnątrz u góry', 'Brak skrętu w odcinku piersiowym', 'Stała pozycja łokcia przy ciele', 'Kontrola fazy opuszczania 3s'],
        warmup: '12 naprzemiennych ugięć lekkimi hantlami.',
        mistakes: 'Skręcanie barków i zbyt wczesne wysuwanie łokci do przodu.',
        alternatives: ['incline-db-curl', 'barbell-curl']
      },
      {
        id: 'hammer-curl',
        name: 'Uginanie hantli młotkowe (Hammer Curl)',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Środek zakresu',
        restSec: 75,
        trackLift: 'Curl hantlami / młotkowy',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '10–14 powt.',
        target: 'Mięsień ramienny (grubość), ramienno-promieniowy',
        synergists: 'Biceps, Zginacze przedramion',
        breathing: 'Wydech podczas unoszenia kciukiem w górę, wdech w opuszczeniu.',
        setup: 'Chwyt neutralny (kciuki skierowane w przód/górę), łokcie stabilnie przy bokach.',
        steps: [
          'Unieś hantle równolegle do tułowia bez wykręcania nadgarstka.',
          'Mocno napnij ramię i przedramię w szczytowym punkcie.',
          'Wróć wolno w dół pod pełną kontrolą.'
        ],
        cues: ['Kciuk zawsze prowadzi ruch pionowo w górę', 'Brak rotacji nadgarstków', 'Kaptury rozluźnione w dół', 'Łokieć stabilny jak zawias'],
        warmup: '12 powtórzeń lekkimi hantlami chwytem młotkowym.',
        mistakes: 'Rotowanie dłoni w trakcie ruchu oraz kołysanie plecami.',
        alternatives: ['reverse-curl', 'barbell-curl']
      },
      {
        id: 'incline-db-curl',
        name: 'Uginanie hantli na ławce skośnej 45°',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Średni',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Uginanie na ławce skośnej',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Głowa długa bicepsa w pełnym rozciągnięciu',
        synergists: 'Ramienny',
        breathing: 'Wdech w pełnym zwisie na dole, wydech podczas uginania przedramion.',
        setup: 'Oparcie pod kątem 45–60°, ramiona zwisają pionowo lekko za linią tułowia.',
        steps: [
          'Utrzymując łokcie cofnięte za tułów, zegnij przedramiona płynnie w górę.',
          'Zatrzymaj u góry z pełnym spięciem bez przesuwania łokcia do przodu.',
          'Opuść powoli do maksymalnego rozciągnięcia głowy długiej na dole.'
        ],
        cues: ['Głowa i łopatki dociśnięte do ławki', 'Łokieć wycelowany w podłogę przez cały ruch', '1s pauza w pełnym rozciągnięciu na dole', 'Ostatnie powtórzenia bez pomagania barkiem'],
        warmup: '12 powtórzeń bardzo lekkimi hantlami dla adaptacji ścięgna głowy długiej.',
        mistakes: 'Przesuwanie łokci do przodu w trakcie ruchu.',
        alternatives: ['cable-curl', 'supinated-db-curl']
      },
      {
        id: 'preacher-curl',
        name: 'Uginanie na modlitewniku (Preacher Curl)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Modlitewnik biceps',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa krótka i dół bicepsa (zero oszukiwania)',
        synergists: 'Ramienny',
        breathing: 'Wdech na 3-sekundowym zejściu, wydech w drodze do góry.',
        setup: 'Pachy dociśnięte do górnej krawędzi poduszki modlitewnika, tylne ramiona oparte całą powierzchnią.',
        steps: [
          'Opuszczaj ciężar bardzo powoli (3s) w dół do prawie pełnego wyprostu (zostaw 5° bezpieczeństwa dla stawu).',
          'Zatrzymaj na dole na ułamek sekundy bez odbijania.',
          'Podnieś płynnie w górę aż do ok. 110° zgięcia, zanim napięcie spadnie.'
        ],
        cues: ['Tylne ramiona wklejone w poduszkę', 'Zero wyrywania klatką w górę', 'Powolne wyjście z dołu bez szarpnięcia', 'Chwyt na szerokość barków na gryfie łamanym'],
        warmup: '12 powtórzeń z lekkim ciężarem przed docelową serią.',
        mistakes: 'Odrywanie łokci od poduszki lub prostowanie stawu z gwałtownym szarpnięciem na dole.',
        alternatives: ['cable-curl', 'barbell-curl']
      },
      {
        id: 'cable-curl',
        name: 'Uginanie ramion na wyciągu dolnym',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Curl na wyciągu',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '12–15 powt.',
        target: 'Biceps (stałe napięcie w całym zakresie)',
        synergists: 'Ramienny, Przedramiona',
        breathing: 'Wydech przy skurczu u góry, powolny wdech w zejściu.',
        setup: 'Zrób krok w tył od dolnego bloczka, aby linka ciągnęła dłonie lekko w przód już na starcie.',
        steps: [
          'Zegnij przedramiona w górę, utrzymując łokcie nieruchomo.',
          'Zatrzymaj na 1 sekundę przy pełnym zgięciu pod ciągłym oporem linki.',
          'Wróć wolno do wyprostu bez odkładania stosu.'
        ],
        cues: ['Stos nie dotyka podstawy między powtórzeniami', 'Łokcie lekko z przodu lub przy żebrach', 'Pełne napięcie od pierwszego centymetra', 'Klatka wysoko, stabilny tułów'],
        warmup: '15 lekkich powtórzeń na wyciągu dolnym.',
        mistakes: 'Podchodzenie zbyt blisko wyciągu (brak oporu w dole) i wysuwanie łokci.',
        alternatives: ['incline-db-curl', 'preacher-curl']
      }
    ],
    triceps: [
      {
        id: 'triceps-pushdown',
        name: 'Prostowanie ramion z liną na wyciągu górnym',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Prostowanie na wyciągu',
        demo: 'pushdown',
        tempo: '2-1-1-1',
        reps: '10–15 powt.',
        target: 'Głowa boczna i przyśrodkowa tricepsa',
        synergists: 'Łokciowy',
        breathing: 'Wydech przy pełnym wyproście i rozerwaniu liny na dole.',
        setup: 'Lekkie pochylenie tułowia, łokcie zablokowane sztywno przy bokach żeber.',
        steps: [
          'Wyprostuj przedramiona w dół i lekko rozchyl końce liny na boki na dole ruchu.',
          'Przytrzymaj 1 sekundę maksymalnego skurczu.',
          'Wróć powoli tylko trochę powyżej kąta 90° bez odrywania łokci od tułowia.'
        ],
        cues: ['Łokcie przyspawane do żeber', 'Rozrywaj końcówki liny na zewnątrz na dole', 'Pełny wyprost przedramion', 'Powrót trochę powyżej kąta 90°'],
        warmup: '15–20 lekkich powtórzeń na rozgrzanie stawów łokciowych.',
        mistakes: 'Wędrówka łokci w górę i pchanie ciężaru klatką oraz barkami.',
        alternatives: ['single-arm-pushdown', 'triceps-dips']
      },
      {
        id: 'skull-crusher',
        name: 'Wyciskanie francuskie sztangą łamaną',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Wyciskanie francuskie',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa długa tricepsa (buduje objętość ramienia)',
        synergists: 'Głowa boczna i przyśrodkowa',
        breathing: 'Wdech podczas opuszczania gryfu za głowę, mocny wydech w górę.',
        setup: 'Połóż się na ławce i ustaw ramiona lekko za głowę (~15° za pion) dla stałego napięcia.',
        steps: [
          'Utrzymując ramiona nieruchomo za głową, zegnij łokcie i opuść gryf tuż za czubek głowy.',
          'Poczuj głębokie rozciągnięcie tricepsa na dole.',
          'Wyprostuj łokcie z powrotem nad linię za oczami.'
        ],
        cues: ['Ramiona odchylone 15° za linię pionu', 'Łokcie skierowane do sufitu, nie na boki', 'Gryf schodzi za czubek głowy, nie na nos', 'Stałe napięcie w pełnym wyproście'],
        warmup: '15 lekkich wyprostów lub pushdownów z liną przed cięższym francuzem.',
        mistakes: 'Rozkładanie łokci na boki i opuszczanie gryfu na czoło przy pionowych ramionach.',
        alternatives: ['overhead-cable-ext', 'close-grip-bench']
      },
      {
        id: 'overhead-cable-ext',
        name: 'Wyprosty ramion z liną nad głową (wyciąg)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 75,
        trackLift: 'Wyprosty triceps nad głową',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Głowa długa tricepsa w maksymalnym rozciągnięciu',
        synergists: 'Głowa boczna, Core',
        breathing: 'Głęboki wdech w pełnym zgięciu za głową, wydech podczas wyprostu.',
        setup: 'Stań tyłem do wyciągu w wykroku, pochyl tułów do przodu (~30°), łokcie uniesione obok głowy.',
        steps: [
          'Zegnij mocno łokcie za głowę, pozwalając ciężarowi maksymalnie rozciągnąć tricepsy.',
          'Zrób krótką pauzę w rozciągnięciu.',
          'Wyprostuj przedramiona dynamicznie przed siebie i lekko w górę.'
        ],
        cues: ['Pozycja w stabilnym wykroku', 'Łokcie blisko głowy skierowane w przód', 'Maksymalne rozciągnięcie za karkiem', 'Brzuch napięty przeciw przeprostowi pleców'],
        warmup: '15 powtórzeń z małym ciężarem dla przygotowania ścięgna tricepsa.',
        mistakes: 'Rozchodzenie się łokci szeroko oraz falowanie całym tułowiem.',
        alternatives: ['skull-crusher', 'triceps-pushdown']
      },
      {
        id: 'triceps-dips',
        name: 'Pompki na poręczach (Dipsy w pionie)',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 120,
        trackLift: 'Dipsy na poręczach',
        demo: 'dip',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Wszystkie trzy głowy tricepsa',
        synergists: 'Dolna klatka, Przedni bark',
        breathing: 'Wdech w drodze w dół do kąta 90°, wydech podczas wypchnięcia w górę.',
        setup: 'Tułów niemal pionowo, łokcie blisko ciała skierowane w tył, barki opuszczone.',
        steps: [
          'Zejdź powoli do kąta ok. 90° w łokciach.',
          'Utrzymuj barki daleko od uszu w dolnej pozycji.',
          'Wypchnij ciało mocno w górę wyprostem tricepsa.'
        ],
        cues: ['Pionowa sylwetka pod triceps', 'Łokcie kierowane prosto do tyłu', 'Barki aktywnie spychane w dół', 'Pełny wyprost na górze'],
        warmup: '10 łatwych dipsów na ławce lub serii pushdownów.',
        mistakes: 'Płytkie pół-ruchy i zapadanie się w barkach na dole.',
        alternatives: ['close-grip-bench', 'triceps-pushdown']
      },
      {
        id: 'close-grip-bench',
        name: 'Wyciskanie sztangi wąskim chwytem',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 120,
        trackLift: 'Wyciskanie wąskim chwytem',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Siła i masa całego tricepsa',
        synergists: 'Środek klatki, Przedni bark',
        breathing: 'Wdech na ławce podczas zejścia łokciami przy żebrach, wydech w wyproście.',
        setup: 'Chwyt na szerokość barków (nie węższy niż barki, żeby nie wykręcać nadgarstków), łokcie przy ciele.',
        steps: [
          'Opuszczaj gryf wolno na dolną granicę klatki / splot słoneczny z łokciami przy żebrach.',
          'Zrób krótką pauzę na dole.',
          'Wypchnij mocno w górę prostując tricepsy.'
        ],
        cues: ['Dłonie na szerokość barków', 'Łokcie ślizgają się blisko tułowia', 'Gryf dotyka dolnej linii mostka', 'Łopatki stabilnie na ławce'],
        warmup: '20 kg × 12 → 50% × 6 przed serią roboczą.',
        mistakes: 'Zbyt wąskie złączenie dłoni (ból nadgarstków) i rozchodzenie się łokci.',
        alternatives: ['triceps-dips', 'skull-crusher']
      },
      {
        id: 'single-arm-pushdown',
        name: 'Prostowanie jednorącz na wyciągu (podchwyt/neutral)',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 60,
        trackLift: 'Prostowanie jednorącz',
        demo: 'pushdown',
        tempo: '2-1-1-1',
        reps: '12–15 / strona',
        target: 'Wyrównanie dysproporcji i głowa przyśrodkowa',
        synergists: 'Łokciowy',
        breathing: 'Wydech w pełnym wyproście w dół, wdech w powrocie.',
        setup: 'Złap pojedynczą rączkę wyciągu górnego, łokieć wklejony przy biodrze.',
        steps: [
          'Wyprostuj ramię całkowicie w dół do zablokowania stawu.',
          'Przytrzymaj 1 sekundę silnego spięcia.',
          'Wróć kontrolowanie w górę bez ruchu barku.'
        ],
        cues: ['Równy nacisk lewej i prawej ręki', 'Zero rotacji w tułowiu', 'Łokieć przyklejony do tułowia', '1s zatrzymanie na pełnym wyproście'],
        warmup: '12 powtórzeń z najlżejszą sztabką.',
        mistakes: 'Skręcanie tułowia w stronę pracującej ręki.',
        alternatives: ['triceps-pushdown', 'overhead-cable-ext']
      }
    ],
    forearms: [
      {
        id: 'wrist-curl',
        name: 'Uginanie nadgarstków ze sztangą (podchwyt)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 60,
        trackLift: 'Uginanie nadgarstków',
        demo: 'wrist',
        tempo: '2-1-1-1',
        reps: '15–25 powt.',
        target: 'Zginacze przedramion (wewnętrzna część)',
        synergists: 'Mięśnie dłoni i chwytu',
        breathing: 'Spokojny wydech przy zwijaniu dłoni w górę.',
        setup: 'Przedramiona oparte płasko na ławce, same dłonie wystają poza krawędź.',
        steps: [
          'Opuść gryf w dół w stronę palców, w pełni otwierając nadgarstek.',
          'Zaciśnij dłoń i zegnij nadgarstki maksymalnie w górę bez odrywania przedramion.',
          'Przytrzymaj 1 sekundę u góry i opuść pod kontrolą.'
        ],
        cues: ['Przedramiona całkowicie przyklejone do ławki', 'Rozwijaj dłoń w palce dla pełnego zakresu', 'Ściskaj gryf na szczycie przez 1s', 'Brak szarpania z łokci'],
        warmup: '15 powtórzeń bez ciężaru lub z bardzo lekkim gryfem.',
        mistakes: 'Podnoszenie przedramion z ławki i szarpanie ciężaru.',
        alternatives: ['wrist-roller', 'wrist-extension']
      },
      {
        id: 'reverse-curl',
        name: 'Odwrócone uginanie ze sztangą nachwytem',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Środek zakresu',
        restSec: 75,
        trackLift: 'Uginanie nachwytem',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '10–15 powt.',
        target: 'Mięsień ramienno-promieniowy i prostowniki',
        synergists: 'Ramienny, Biceps',
        breathing: 'Wydech w fazie unoszenia sztangi nachwytem.',
        setup: 'Chwyt nachwytem (grzbiety dłoni w górę) na szerokość barków.',
        steps: [
          'Zegnij łokcie, utrzymując nadgarstki idealnie prosto w przedłużeniu przedramion.',
          'Dopinaj górę przedramienia przez 1 sekundę u góry.',
          'Opuść wolno przez 3 sekundy.'
        ],
        cues: ['Nadgarstki sztywno proste, bez zginania', 'Łokcie blisko boków ciała', 'Gryf łamany oszczędza nadgarstki', 'Pełna kontrola zejścia'],
        warmup: '15 lekkich powtórzeń gryfem łamanym.',
        mistakes: 'Zbyt duży ciężar wymuszający zginanie nadgarstków w dół.',
        alternatives: ['hammer-curl', 'wrist-extension']
      },
      {
        id: 'wrist-extension',
        name: 'Prostowanie nadgarstków nachwytem',
        tier: 'A-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 60,
        trackLift: 'Prostowanie nadgarstków',
        demo: 'wrist',
        tempo: '2-1-1-1',
        reps: '15–25 powt.',
        target: 'Prostowniki przedramion (zewnętrzna część)',
        synergists: 'Ramienno-promieniowy',
        breathing: 'Wydech przy podciąganiu grzbietów dłoni ku górze.',
        setup: 'Przedramiona na ławce grzbietem dłoni w górę, lekkie hantle lub gryf.',
        steps: [
          'Opuść nadgarstki w dół w kontrolowany sposób.',
          'Podciągnij grzbiety dłoni jak najwyżej w górę.',
          'Zatrzymaj na 1 sekundę i opuść.'
        ],
        cues: ['Lekki ciężar, wysokie powtórzenia 15–25', 'Ruch wyłącznie w samym nadgarstku', 'Płynne tempo bez rwania', 'Utrzymuj stały kontakt łokcia z podparciem'],
        warmup: 'Krążenia nadgarstkami przez 30 sekund.',
        mistakes: 'Zbyt duży ciężar powodujący ból ścięgien łokcia.',
        alternatives: ['reverse-curl', 'wrist-curl']
      },
      {
        id: 'farmer-walk',
        name: 'Spacer farmera z ciężkimi hantlami',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Izometria',
        restSec: 90,
        trackLift: 'Spacer farmera',
        demo: 'deadlift',
        tempo: 'Izometria',
        reps: '30–45 sek.',
        target: 'Siła chwytu, przedramiona',
        synergists: 'Kaptury, Core, Łydki',
        breathing: 'Krótkie, kontrolowane oddechy brzuszne podczas chodu.',
        setup: 'Podnieś ciężar prostymi plecami, ściągnij łopatki i napnij brzuch.',
        steps: [
          'Maszeruj pewnym, równym krokiem bez kołysania hantlami.',
          'Ściskaj rączki z pełną siłą przez cały dystans.',
          'Odłóż ciężar kontrolując kolana i plecy.'
        ],
        cues: ['Sylwetka wyprostowana jak struna', 'Barki mocno ściągnięte w dół i tył', 'Brak obijania ciężarów o biodra', 'Szybki, kontrolowany drobny krok'],
        warmup: '20 sekund marszu z umiarkowanymi hantlami.',
        mistakes: 'Garbienie się i obijanie hantli o uda.',
        alternatives: ['dead-hang', 'tiptoe-farmer-walk']
      },
      {
        id: 'dead-hang',
        name: 'Zwis na drążku (Chwyt i dekompresja)',
        tier: 'A-Tier',
        equip: 'Ciało',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Izometria',
        restSec: 75,
        trackLift: 'Zwis na drążku',
        demo: 'pullup',
        tempo: 'Izometria',
        reps: '40–60 sek.',
        target: 'Wytrzymałość zginaczy palców i przedramion',
        synergists: 'Najszerszy grzbietu, Barki',
        breathing: 'Głęboki, spokojny wydech rozluźniający kręgosłup lędźwiowy.',
        setup: 'Chwyć drążek pewnie pełną dłonią z kciukiem zamkniętym od dołu.',
        steps: [
          'Rozluźnij nogi w zwisie z lekko aktywnymi łopatkami.',
          'Oddychaj spokojnie i trzymaj pełny ścisk na drążku.',
          'Dla progresji przejdź do zwisu na ręczniku lub z ciężarem.'
        ],
        cues: ['Kciuk owinięty wokół drążka od spodu', 'Brak huśtania nogami', 'Wersja aktywna: barki lekko w dół', 'Regularnie zwiększaj czas o 5s'],
        warmup: '10-sekundowe lekkie rozciągnięcie zwisem.',
        mistakes: 'Puszczanie chwytu na same opuszki palców.',
        alternatives: ['farmer-walk', 'wrist-curl']
      },
      {
        id: 'wrist-roller',
        name: 'Zwijanie ciężarka drążkiem (Wrist Roller)',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Wrist Roller',
        demo: 'wrist',
        tempo: 'Ciągłe',
        reps: '2–3 pełne cykle',
        target: 'Ekstremalne ukrwienie zginaczy i prostowników przedramion',
        synergists: 'Przedni bark',
        breathing: 'Równy rytmiczny oddech mimo narastającego palenia przedramion.',
        setup: 'Stań wyprostowany, ramiona wyciągnięte przed siebie na wysokości barków (lub z łokciami przy ciele pod odciążenie barków).',
        steps: [
          'Zwijaj linkę naprzemiennymi obrotami nadgarstków aż talerz dotknie wałka.',
          'Kontroluj odwijanie w dół ruchem wstecznym — nie puszczaj linki grawitacyjnie!',
          'Wróć do góry tym samym kontrolowanym ruchem.'
        ],
        cues: ['Równe obroty obiema dłońmi', 'Kontrola fazy opuszczania krążka w dół', 'Barki utrzymane stabilnie na wysokości klatki', 'Użyj 2.5–5 kg, ciężar szybko rośnie w paleniu'],
        warmup: '1 lekka runda bez ciężaru lub z 1.25 kg.',
        mistakes: 'Zbyt szybkie puszczanie ciężaru w dół zamiast kontrolowanego odwijania.',
        alternatives: ['wrist-curl', 'wrist-extension']
      }
    ],
    back: [
      {
        id: 'pull-up',
        name: 'Podciąganie na drążku szerokim chwytem',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 150,
        trackLift: 'Podciąganie na drążku',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Najszerszy grzbietu (szerokość pleców)',
        synergists: 'Biceps, Tylny bark, Czworoboczny dół',
        breathing: 'Wydech przy podciąganiu mostka do drążka, pełny wdech przy zejściu do zwisu.',
        setup: 'Chwyt nachwytem nieco szerzej niż barki. Pełny zwis na starcie bez machania nogami.',
        steps: [
          'Ściągnij najpierw łopatki w dół, a następnie ciągnij łokcie w dół w stronę bioder.',
          'Wyciągnij górę klatki w kierunku drążka ponad linię dłoni.',
          'Opuszczaj powoli przez 3 sekundy do pełnego rozciągnięcia.'
        ],
        cues: ['Inicjuj ruch depresją łopatek w dół', 'Ciągnij łokcie do kieszeni spodni', 'Mostek patrzy w sufit na szczycie', 'Pełny prosty zwis na dole każdego powtórzenia'],
        warmup: '2 lekkie serie po 12 powtórzeń na wyciągu górnym lub 20s aktywnego zwisu.',
        mistakes: 'Pół-ruchy bez pełnego zejścia na dół i kopanie nogami.',
        alternatives: ['lat-pulldown', 'straight-arm-pulldown']
      },
      {
        id: 'barbell-row',
        name: 'Wiosłowanie sztangą w opadzie tułowia',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 120,
        trackLift: 'Wiosłowanie sztangą',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '6–10 powt.',
        target: 'Grubość środka pleców i czworoboczny',
        synergists: 'Najszerszy, Tylny bark, Biceps, Prostowniki',
        breathing: 'Wdech w pełnym zawiasie i spięcie brzucha, wydech przy przyciągnięciu sztangi.',
        setup: 'Pochylenie tułowia ok. 45°, kolana lekko ugięte, proste plecy i napięty brzuch.',
        steps: [
          'Prowadź łokcie w tył i w górę, przyciągając gryf w stronę pępka/dolnych żeber.',
          'Ściśnij mocno łopatki u góry przez 1 sekundę.',
          'Opuść sztangę płynnie w dół do pełnego rozciągnięcia pleców.'
        ],
        cues: ['Kąt pochylenia tułowia zamrożony na 45°', 'Neutralna, płaska linia kręgosłupa', 'Gryf wędruje w stronę bioder, nie szyi', 'Łokcie blisko tułowia w górze'],
        warmup: '20–40 kg × 12 → 60% × 8 przed serią roboczą.',
        mistakes: 'Prostowanie pleców w trakcie serii (zarzucanie) oraz zaokrąglanie lędźwi.',
        alternatives: ['one-arm-db-row', 'seated-cable-row']
      },
      {
        id: 'one-arm-db-row',
        name: 'Wiosłowanie hantlem jednorącz w oparciu o ławkę',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Wiosłowanie hantlem',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '8–12 / strona',
        target: 'Najszerszy grzbietu i mięśnie równoległoboczne',
        synergists: 'Tylny bark, Biceps',
        breathing: 'Wdech w dolnym rozciągnięciu łopatki, wydech podczas łuku do biodra.',
        setup: 'Jedna ręka i kolano oparte stabilnie na ławce, kręgosłup poziomo w neutralnej linii.',
        steps: [
          'Rozciągnij bark lekko w dół na starcie bez skręcania tułowia.',
          'Ciągnij hantel po lekkim łuku w stronę kieszeni/biodra (nie pionowo w bark!).',
          'Przytrzymaj 1 sekundę u góry i opuść powoli.'
        ],
        cues: ['Łukowy tor ruchu hantla do biodra', 'Płaskie plecy równolegle do podłogi', 'Pozwól łopatce zejść w dół na dole', 'Zero rotowania klatki na szczycie'],
        warmup: '10 lekkich powtórzeń na każdą stronę.',
        mistakes: 'Ciągnięcie łokcia w pionie do barku (pracuje wtedy sam biceps/kaptur) i rotacja kręgosłupa.',
        alternatives: ['barbell-row', 'seated-cable-row']
      },
      {
        id: 'lat-pulldown',
        name: 'Ściąganie drążka wyciągu górnego',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 90,
        trackLift: 'Ściąganie wyciągu górnego',
        demo: 'pulldown',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Najszerszy grzbietu i obły większy',
        synergists: 'Biceps, Dolny czworoboczny',
        breathing: 'Wydech przy ściąganiu drążka do obojczyków, wdech w kontrolowanym powrocie.',
        setup: 'Uda zablokowane pod wałkami, lekki odchyl tułowia 10–15°.',
        steps: [
          'Obniż barki i ciągnij łokcie w dół w stronę bioder do dotknięcia górnej klatki.',
          'Przytrzymaj sekundę spięcia na dole.',
          'Wróć wolno do pełnego wyprostu rąk u góry.'
        ],
        cues: ['Lekki stały odchyl ~15° w tył', 'Ciągnij łokciami pionowo w dół', 'Przedramiona pozostają w linii linki', 'Pełne rozciągnięcie u góry'],
        warmup: '15 lekkich powtórzeń na pobudzenie łopatek.',
        mistakes: 'Ciągnięcie za kark i mocne bujanie tułowiem do poziomu.',
        alternatives: ['pull-up', 'straight-arm-pulldown']
      },
      {
        id: 'seated-cable-row',
        name: 'Przyciąganie wąskiego uchwytu siedząc (Wyciąg)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Szczyt skurczu',
        restSec: 90,
        trackLift: 'Wiosłowanie na wyciągu',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '10–12 powt.',
        target: 'Środkowa część pleców i najszerszy',
        synergists: 'Tylny bark, Biceps',
        breathing: 'Wydech podczas przyciągnięcia uchwytu do pępka, wdech przy otwieraniu łopatek.',
        setup: 'Kolana lekko ugięte, klatka wypchnięta dumnie, tułów pionowo.',
        steps: [
          'Pozwól łopatkom lekko rozciągnąć się w przód bez garbienia dołu pleców.',
          'Ściągnij łopatki i przyciągnij trójkąt do dolnej części brzucha.',
          'Przytrzymaj sekundę mocnego spięcia i wróć wolno.'
        ],
        cues: ['Tułów niemal nieruchomy podczas całej serii', 'Łopatki pracują w pełnym zakresie przód-tył', 'Klatka wypchnięta w stronę uchwytu', 'Łokcie ślizgają się blisko żeber'],
        warmup: '12 powtórzeń z małym ciężarem na rozruch odcinka piersiowego.',
        mistakes: 'Huśtanie tułowiem przód-tył przy dużym ciężarze.',
        alternatives: ['barbell-row', 'one-arm-db-row']
      },
      {
        id: 'straight-arm-pulldown',
        name: 'Narciarz — ściąganie prostych ramion na wyciągu',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 75,
        trackLift: 'Narciarz plecy',
        demo: 'pushdown',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Izolacja najszerszego grzbietu (bez udziału bicepsa)',
        synergists: 'Głowa długa tricepsa, Core',
        breathing: 'Wdech u góry nad głową, wydech podczas ściągnięcia drążka do ud.',
        setup: 'Pochyl tułów ok. 35°, ramiona wyciągnięte przed siebie z minimalnym ugięciem łokci.',
        steps: [
          'Ściągnij drążek/linę po dużym łuku w dół prosto w stronę ud siłą samych pleców.',
          'Dopinaj najszerszy na dole przy udach przez 1 sekundę.',
          'Wróć powoli w górę powyżej linii głowy do pełnego rozciągnięcia.'
        ],
        cues: ['Kąt w łokciach zamrożony (~10–15°)', 'Wyobraź sobie popychanie powietrza pod pachy', 'Zejście głową między ramiona na górze', 'Silne dopięcie najszerszego przy udach'],
        warmup: '15 lekkich powtórzeń przed cięższymi ćwiczeniami na plecy.',
        mistakes: 'Zginanie łokci w trakcie ruchu (zamiana na pushdown tricepsa).',
        alternatives: ['pull-up', 'lat-pulldown']
      }
    ],
    abs: [
      {
        id: 'cable-crunch',
        name: 'Allachy — brzuszki z liną na wyciągu',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 60,
        trackLift: 'Allachy na wyciągu',
        demo: 'crunch',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Mięsień prosty brzucha',
        synergists: 'Skośne brzucha',
        breathing: 'Pełny, głośny wydech przy zwinięciu żeber w stronę spojenia łonowego.',
        setup: 'Klęk przed wyciągiem, lina przy skroniach, biodra zablokowane nieruchomo.',
        steps: [
          'Zwijaj kręgosłup kręg po kręgu w dół, kierując żebra do miednicy.',
          'Zrób pełny wydech i przytrzymaj spięcie brzucha przez 1 sekundę.',
          'Wróć kontrolowanie w górę bez utraty napięcia.'
        ],
        cues: ['Biodra zablokowane nieruchomo nad kolanami', 'Zwijasz plecy w literę C, nie kłaniasz się z bioder', 'Dłonie z liną przyklejone przy skroniach', 'Pełne opróżnienie płuc na dole skurczu'],
        warmup: '15 powtórzeń z niewielkim oporem.',
        mistakes: 'Zginanie się w samych biodrach z prostymi plecami.',
        alternatives: ['hanging-leg-raise', 'ab-wheel-rollout']
      },
      {
        id: 'hanging-leg-raise',
        name: 'Unoszenie nóg w zwisie na drążku',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Średni',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Unoszenie nóg w zwisie',
        demo: 'legraise',
        tempo: '2-1-1-0',
        reps: '10–15 powt.',
        target: 'Dolna i środkowa część brzucha',
        synergists: 'Zginacze bioder, Przedramiona',
        breathing: 'Wydech podczas podwijania miednicy i kolan pod klatkę.',
        setup: 'Spokojny zwis na drążku bez rozbujania ciała.',
        steps: [
          'Unieś nogi wyżej poziomu, podwijając na końcu miednicę do przodu i w górę.',
          'Zatrzymaj bez zamachu na górze.',
          'Opuść powoli w dół, wyhamowując kołysanie.'
        ],
        cues: ['Klucz: podwiń ogon (miednicę) w stronę pępka', 'Zero kołysania tułowiem', 'Wyhamuj każde opuszczenie do zera', 'Możesz zacząć od ugiętych kolan'],
        warmup: '10 uniesień kolan w zwisie.',
        mistakes: 'Machanie samymi nogami bez podwinięcia miednicy.',
        alternatives: ['cable-crunch', 'plank-core']
      },
      {
        id: 'ab-wheel-rollout',
        name: 'Kółko na brzuch (Ab-Wheel Rollout)',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Zaawansowany',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Ab-Wheel Rollout',
        demo: 'plank',
        tempo: '3-1-1-0',
        reps: '8–15 powt.',
        target: 'Cały prosty brzucha i anty-wyprost lędźwi',
        synergists: 'Najszerszy grzbietu, Barki',
        breathing: 'Wdech przez brzuch podczas wyjazdu, wydech po powrocie pod kolana.',
        setup: 'Klęk z podwiniętą miednicą pod siebie (koci grzbiet w lędźwiach), ramiona proste na kółku.',
        steps: [
          'Wyjedź płynnie kółkiem do przodu tak daleko, jak pozwala na to napięty brzuch (bez zapadania lędźwi!).',
          'Zatrzymaj przez sekundę z maksymalnie napiętym brzuchem.',
          'Wróć ciągnąc biodra w tył siłą brzucha i najszerszego.'
        ],
        cues: ['Zacznij od lekkiego kociego grzbietu i pośladków na 100%', 'Jedź biodrami razem z ramionami', 'Zatrzymaj przed pierwszym załamaniem w lędźwiach', 'Ciągnij z powrotem z brzucha, nie samych bioder'],
        warmup: '30 sekund deski RKC przed pierwszą serią.',
        mistakes: 'Wyginanie dolnego odcinka pleców w dół podczas wyjazdu.',
        alternatives: ['plank-core', 'hanging-leg-raise']
      },
      {
        id: 'cable-woodchopper',
        name: 'Drwal na wyciągu (Skośne brzucha)',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 60,
        trackLift: 'Woodchopper wyciąg',
        demo: 'crunch',
        tempo: '2-0-1-1',
        reps: '12–15 / strona',
        target: 'Mięśnie skośne brzucha i rotacja core',
        synergists: 'Prosty brzucha, Barki',
        breathing: 'Mocny wydech w skręcie przez korpus, spokojny wdech w powrocie.',
        setup: 'Stań bokiem do wyciągu, ramiona niemal proste, stopy szerzej niż barki.',
        steps: [
          'Obracaj klatkę piersiową i tułów po skosie (od góry do przeciwnego biodra lub poziomo).',
          'Pracuj rotacją samego tułowia, nie samymi rękami.',
          'Wróć wolno pod pełną kontrolą oporu.'
        ],
        cues: ['Ramiona proste jak długi drążek', 'Rotuj klatkę w odcinku piersiowym', 'Tylna stopa naturalnie odrywa piętę przy skręcie', 'Wyhamuj powrót bez szarpnięcia stosu'],
        warmup: '12 rotacji z bardzo lekką linką na stronę.',
        mistakes: 'Ciągnięcie samymi ramionami ze sztywnym kręgosłupem.',
        alternatives: ['pallof-press', 'cable-crunch']
      },
      {
        id: 'plank-core',
        name: 'Deska RKC (Aktywny Plank)',
        tier: 'A-Tier',
        equip: 'Ciało',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Izometria',
        restSec: 60,
        trackLift: 'Plank',
        demo: 'plank',
        tempo: 'Izometria',
        reps: '30–60 sek.',
        target: 'Poprzeczny brzucha i głęboki core',
        synergists: 'Pośladki, Czworogłowe, Barki',
        breathing: 'Krótkie, silne wydechy przez zaciśnięty core bez rozluźniania brzucha.',
        setup: 'Przedramiona pod barkami, podwiń miednicę pod siebie, zepnij pośladki i uda.',
        steps: [
          'Przyciągaj izometrycznie łokcie do stóp, a stopy do łokci — daje to 2x mocniejsze napięcie.',
          'Oddychaj równo i utrzymuj głowę w linii kręgosłupa.',
          'Zakończ serię, zanim zapadną się lędźwie.'
        ],
        cues: ['Łokcie nieco przed linią barków', 'Ściśnij pośladki i uda jak skała', 'Aktywnie ściągaj łokcie w stronę palców stóp', 'Ogon podwinięty pod siebie (zero wygięcia lędźwi)'],
        warmup: '15-sekundowe wejście w napięcie całego ciała.',
        mistakes: 'Zapadanie bioder w dół i zadzieranie głowy.',
        alternatives: ['ab-wheel-rollout', 'pallof-press']
      },
      {
        id: 'pallof-press',
        name: 'Pallof Press na wyciągu (Anty-rotacja)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Izometria',
        restSec: 60,
        trackLift: 'Pallof Press',
        demo: 'crunch',
        tempo: '2-2-1-0',
        reps: '10–14 / strona',
        target: 'Poprzeczny brzucha, skośne (stabilność przeciw rotacji)',
        synergists: 'Pośladki, Barki',
        breathing: 'Pełny wydech przy wypchnięciu uchwytu prosto przed mostek.',
        setup: 'Stań bokiem do wyciągu ustawionego na wysokości mostka. Przyciągnij uchwyt obiema rękami do klatki.',
        steps: [
          'Napnij pośladki i brzuch, wypchnij ręce prosto przed klatkę — wyciąg próbuje skręcić Cię w bok.',
          'Przytrzymaj wyprostowane ramiona idealnie w linii środka przez 2 sekundy bez żadnego obrotu tułowia.',
          'Przyciągnij ręce powoli do klatki.'
        ],
        cues: ['Rączka cały czas dokładnie przed środkiem klatki', 'Zero skrętu barków ani bioder', 'Kolana miękkie, stopy szeroko', '2s pauza na wyproście'],
        warmup: '10 lekkich wypchnięć na stronę.',
        mistakes: 'Poddanie się napięciu linki i skręcenie klatki w stronę stosu.',
        alternatives: ['cable-woodchopper', 'plank-core']
      }
    ],
    quads: [
      {
        id: 'back-squat',
        name: 'Przysiad ze sztangą na plecach',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 180,
        trackLift: 'Przysiad ze sztangą',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Czworogłowe uda, pośladki',
        synergists: 'Prostowniki, Core, Przywodziciele',
        breathing: 'Duży wdech 360° do pasa brzusznego przed zejściem (bracing), wydech po wyjściu z dołu.',
        setup: 'Sztanga na kapturach, stopy na szerokość barków, palce lekko na zewnątrz. Pełny wdech do przepony.',
        steps: [
          'Ugnij jednocześnie kolana i biodra, prowadząc kolana dokładnie nad linię stóp.',
          'Zejdź poniżej linii równoległej z ciężarem na środku stopy.',
          'Wypchnij podłogę mocno nogami w górę przy stałym kącie pleców.'
        ],
        cues: ['Ciężar równo na trójkącie stopy', 'Kolana rozpychane nad 2–3 palec stopy', 'Głębokość minimum do załamania bioder', 'Klatka i biodra wstają w tym samym tempie'],
        warmup: '20 kg × 10 → 40% × 6 → 65% × 4 → 82% × 2.',
        mistakes: 'Schodzenie kolan do środka, odrywanie pięt oraz zaokrąglanie dołu pleców.',
        alternatives: ['front-squat', 'hack-squat']
      },
      {
        id: 'front-squat',
        name: 'Przysiad przedni / Front Squat',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Zaawansowany',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 150,
        trackLift: 'Przysiad przedni',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Głównie czworogłowe uda (pionowy tułów)',
        synergists: 'Górne plecy, Core, Pośladki',
        breathing: 'Mocny wdech z wysokimi łokciami przed każdym zejściem.',
        setup: 'Sztanga spoczywa na przednich barkach, łokcie wysoko w przód, stopy nieco węziej.',
        steps: [
          'Schodź maksymalnie pionowo w dół, pozwalając kolanom wyjść daleko przed palce.',
          'Utrzymuj łokcie wysoko przez cały dół ruchu.',
          'Wypchnij się dynamicznie prostując kolana.'
        ],
        cues: ['Łokcie celują w sufit w dolnej fazie', 'Pionowy korpus niemal bez pochylenia', 'Pięty wbite w podłogę (podkładki pomagają)', 'Pełna głębokość ATG'],
        warmup: '2 serie po 8 powtórzeń z samym gryfem i na 50% ciężaru.',
        mistakes: 'Opuszczanie łokci w dół, przez co sztanga spada z barków i plecy się garbią.',
        alternatives: ['hack-squat', 'leg-press']
      },
      {
        id: 'bulgarian-split-squat',
        name: 'Przysiad bułgarski z hantlami',
        tier: 'S-Tier',
        equip: 'Hantle',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Przysiad bułgarski',
        demo: 'lunge',
        tempo: '3-1-1-0',
        reps: '8–12 / noga',
        target: 'Czworogłowe uda i pośladki (jednonóż)',
        synergists: 'Przywodziciele, Core',
        breathing: 'Wdech podczas zejścia w dół, wydech przy wyjściu z przedniej stopy.',
        setup: 'Tylna stopa na ławce, rozstaw szeroko na boki jak szyny kolejowe dla stabilności.',
        steps: [
          'Schodź kontrolowanie w dół i lekko w przód na przednią nogę.',
          'Zatrzymaj nisko w pełnym rozciągnięciu uda.',
          'Wypchnij się mocno całą przednią stopą bez pracy z tylnej nogi.'
        ],
        cues: ['Stopy na szerokości bioder, nie na jednej linie', '90% ciężaru spoczywa na przedniej nodze', 'Pionowy tułów bije czworogłowe, pochylony pośladki', 'Tylne kolano schodzi w kierunku podłoża'],
        warmup: '8 powtórzeń bez ciężaru na nogę dla wyczucia dystansu.',
        mistakes: 'Stawianie stóp w jednej linii (brak balansu).',
        alternatives: ['hack-squat', 'leg-press']
      },
      {
        id: 'leg-press',
        name: 'Wypychanie nóg na suwnicy (Leg Press)',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 120,
        trackLift: 'Suwnica na nogi',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Izolowane czworogłowe uda',
        synergists: 'Pośladki, Przywodziciele',
        breathing: 'Wdech na 3-sekundowym opuszczaniu wózka, wydech bez blokowania kolan u góry.',
        setup: 'Stopy nisko na platformie, miednica i dolne plecy przyklejone do oparcia.',
        steps: [
          'Opuszczaj platformę maksymalnie głęboko bez podwijania miednicy.',
          'Krótka pauza na dole.',
          'Wypychaj do prawie pełnego wyprostu bez blokowania kolan.'
        ],
        cues: ['Pośladki wklejone w fotel przez 100% ruchu', 'Stopy w dolnej 1/3 platformy pod czworogłowe', 'Nie przeprostowuj kolan u góry', 'Trzymaj mocno uchwyty boczne'],
        warmup: '15 lekkich powtórzeń dla rozgrzania stawów kolanowych i biodrowych.',
        mistakes: 'Odrywanie pośladków od siedzenia i przeprost kolan u góry.',
        alternatives: ['hack-squat', 'back-squat']
      },
      {
        id: 'leg-extension',
        name: 'Wyprosty nóg siedząc na maszynie',
        tier: 'A-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Wyprosty nóg siedząc',
        demo: 'lunge',
        tempo: '2-1-1-1',
        reps: '12–18 powt.',
        target: 'Prosty uda (jedyne ćwiczenie trenujące go w pełni)',
        synergists: 'Obszerny przyśrodkowy i boczny',
        breathing: 'Wydech przy wyproście kolan, kontrolowany wdech przy zejściu 2–3s.',
        setup: 'Oś obrotu maszyny idealnie w linii kolan, wałek tuż nad kostkami, uchwyty mocno trzymane.',
        steps: [
          'Wyprostuj nogi w pełni do końca zakresu.',
          'Zatrzymaj i mocno dopnij czworogłowe na 1 sekundę u góry.',
          'Opuść powoli do maksymalnego zgięcia kolan pod siedzisko.'
        ],
        cues: ['Oś kolana w linii punktu obrotu maszyny', 'Wałek na dole goleni tuż nad stawem skokowym', '1s zatrzymanie na wyproście', 'Pupa wklejona w siedzenie'],
        warmup: '15 powtórzeń z lekką sztabką.',
        mistakes: 'Odbijanie ciężaru z samego dołu i unoszenie bioder z siedziska.',
        alternatives: ['bulgarian-split-squat', 'hack-squat']
      },
      {
        id: 'hack-squat',
        name: 'Hack Squat na maszynie (Pełne zgięcie kolan)',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 150,
        trackLift: 'Hack Squat',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Maksymalny rozwój wszystkich głów czworogłowych uda',
        synergists: 'Pośladki, Core',
        breathing: 'Pełny wdech przed zejściem, stabilizacja brzucha i mocny wydech na górze.',
        setup: 'Plecy i miednica mocno dociśnięte do oparcia wózka, stopy nieco niżej na platformie na szerokość barków.',
        steps: [
          'Schodź płynnie w dół przez 3 sekundy aż tylna część uda dotknie łydki (pełne zgięcie kolana).',
          'Utrzymuj całe stopy płasko na platformie i zrób krótką pauzę na dole.',
          'Wypchnij platformę aż tuż przed zablokowaniem kolan.'
        ],
        cues: ['Całe stopy i pięty stale na platformie', 'Schodź jak najniżej przy pełnym kontakcie lędźwi', 'Mocny chwyt na rączkach barkowych', 'Kontroluj kolana dokładnie nad stopami'],
        warmup: '12 powtórzeń samym pustym wózkiem maszyny.',
        mistakes: 'Odrywanie pięt od platformy oraz odrywanie dolnych pleców od oparcia.',
        alternatives: ['front-squat', 'leg-press']
      }
    ],
    hamstrings: [
      {
        id: 'rdl-barbell',
        name: 'Rumuński martwy ciąg (RDL)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Średni',
        mechanics: 'Złożone',
        stimulus: 'Rozciągnięcie',
        restSec: 150,
        trackLift: 'Rumuński martwy ciąg',
        demo: 'rdl',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Dwugłowe uda i pośladki',
        synergists: 'Prostowniki grzbietu, Chwyt',
        breathing: 'Wdech u góry i bracing, wydech po powrocie do pełnego wyprostu bioder.',
        setup: 'Kolana lekko ugięte na stałym kącie (~15°), łopatki ściągnięte, gryf przy udach.',
        steps: [
          'Cofaj same biodra jak najdalej do tyłu (zawias biodrowy), ślizgając gryf po nogach.',
          'Zatrzymaj zejście na wysokości połowy piszczeli, gdy biodra kończą ruch w tył.',
          'Wróć do pionu, dopinając pośladki w przód.'
        ],
        cues: ['Wyobraź sobie zamykanie drzwi auta pośladkami z tyłu', 'Gryf ociera się o uda i piszczele', 'Stały kąt zgięcia kolan ~15°', 'Koniec zejścia gdy biodra przestają iść w tył'],
        warmup: '20 kg × 12 → 50% × 8 na rozciągnięcie dwugłowych.',
        mistakes: 'Zginanie pleców zamiast cofania bioder i odsuwanie sztangi od nóg.',
        alternatives: ['deadlift-classic', 'back-extension']
      },
      {
        id: 'deadlift-classic',
        name: 'Martwy ciąg klasyczny',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Zaawansowany',
        mechanics: 'Złożone',
        stimulus: 'Środek zakresu',
        restSec: 180,
        trackLift: 'Martwy ciąg',
        demo: 'deadlift',
        tempo: '1-1-1-0',
        reps: '3–6 powt.',
        target: 'Cały łańcuch tylny, dwugłowe, pośladki, plecy',
        synergists: 'Czworogłowe, Przedramiona, Core',
        breathing: 'Głęboki wdech w pas, napięcie jak przed ciosem i zdjęcie luzu przed oderwaniem.',
        setup: 'Sztanga nad środkiem stopy. Złap tuż obok kolan, napnij najszerszy i wybierz luz z gryfu.',
        steps: [
          'Wbij nogi w podłogę, wypchnij klatkę i oderwij płynnie sztangę blisko piszczeli.',
          'Przeprowadź gryf po udach i zablokuj biodra pionowo u góry.',
          'Odłóż ciężar z pełną kontrolą po tym samym torze.'
        ],
        cues: ['Sztanga nad sznurówkami buta', 'Włącz najszersze ("pomarańcze pod pachami")', 'Wciśnij nogi w podłogę zamiast rwać lędźwiami', 'Zero odchylania w tył na szczycie'],
        warmup: '60 kg × 6 → 60% × 4 → 80% × 2.',
        mistakes: 'Szarpanie z zaokrąglonymi plecami i zbyt niskie siadanie biodrami.',
        alternatives: ['rdl-barbell', 'hip-thrust']
      },
      {
        id: 'hip-thrust',
        name: 'Hip Thrust ze sztangą',
        tier: 'S-Tier',
        equip: 'Sztanga',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Szczyt skurczu',
        restSec: 120,
        trackLift: 'Hip Thrust',
        demo: 'hipthrust',
        tempo: '2-1-1-1',
        reps: '8–12 powt.',
        target: 'Mięsień pośladkowy wielki',
        synergists: 'Dwugłowe uda, Przywodziciel wielki',
        breathing: 'Wydech i podwinięcie miednicy przy wyjściu w górę.',
        setup: 'Dolny brzeg łopatek na ławce, piszczele w górnej pozycji pod kątem 90°.',
        steps: [
          'Wypchnij biodra do poziomu z jednoczesnym podwinięciem miednicy.',
          'Przytrzymaj 1 sekundę silnego skurczu pośladków u góry.',
          'Opuść biodra razem z tułowiem w jednej linii.'
        ],
        cues: ['Wzrok skierowany w przód (broda lekko do klatki)', 'Piszczele pionowo w górnej fazie 90°', 'Obracaj się w zawiasie na krawędzi ławki', '1s zatrzymanie spięcia na szczycie'],
        warmup: '15 mostów biodrowych bez obciążenia.',
        mistakes: 'Wyginanie dolnych pleców w górze i odchylanie głowy do tyłu.',
        alternatives: ['back-extension', 'rdl-barbell']
      },
      {
        id: 'seated-leg-curl',
        name: 'Uginanie nóg siedząc / leżąc na maszynie',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 90,
        trackLift: 'Uginanie nóg (Dwugłowe)',
        demo: 'hipthrust',
        tempo: '3-1-1-1',
        reps: '10–15 powt.',
        target: 'Izolacja dwugłowych ud (głowa krótka i długa)',
        synergists: 'Łydki (brzuchaty)',
        breathing: 'Wydech podczas pełnego zgięcia kolan pod siedzisko.',
        setup: 'Wersja siedząca zapewnia lepsze rozciągnięcie w stawie biodrowym. Zablokuj mocno wałek nad udami.',
        steps: [
          'Zegnij kolana maksymalnie mocno do końca zakresu ruchu.',
          'Przytrzymaj 1 sekundę skurczu z palcami stóp skierowanymi na siebie.',
          'Wracaj bardzo wolno przez 3 sekundy do pełnego wyprostu kolan.'
        ],
        cues: ['Mocno dociśnięty wałek na udach przy siedzącym wariancie', 'Wałek dolny powyżej pięty, nie na ścięgnie Achillesa', 'Pełne rozprostowanie kolana na górze', 'Kontrolowane 3s powrotu'],
        warmup: '15 lekkich ugięć na maszynie.',
        mistakes: 'Odrywanie bioder na maszynie leżącej i skracanie wyprostu.',
        alternatives: ['nordic-hamstring-curl', 'rdl-barbell']
      },
      {
        id: 'back-extension',
        name: 'Wyprosty tułowia na ławce rzymskiej (45°)',
        tier: 'A-Tier',
        equip: 'Ciało',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Ławka rzymska',
        demo: 'rdl',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Pośladki, dwugłowe, prostowniki grzbietu',
        synergists: 'Łydki',
        breathing: 'Wdech na zejściu w dół, wydech przy dopięciu pośladków w linii nóg.',
        setup: 'Górna krawędź poduszki tuż poniżej kości biodrowych, stopy lekko na zewnątrz.',
        steps: [
          'Opuść tułów nisko w dół (możesz lekko zaokrąglić górę pleców, żeby wyłączyć lędźwie i skupić się na pośladkach).',
          'Wróć do góry wypychając biodra w poduszkę siłą pośladków i dwugłowych.',
          'Zatrzymaj dokładnie w linii ciała bez wyginania się w tył.'
        ],
        cues: ['Poduszka poniżej kolców biodrowych', 'Lekko zaokrąglona góra pleców zwiększa pracę pośladków', 'Pchaj biodra w poduszkę zamiast wyginać lędźwia', 'Koniec ruchu w linii prostej ciała'],
        warmup: '12 lekkich wyprostów masą ciała.',
        mistakes: 'Przeprost pleców wysoko w górę ponad linię nóg.',
        alternatives: ['hip-thrust', 'rdl-barbell']
      },
      {
        id: 'nordic-hamstring-curl',
        name: 'Opuszczanie skandynawskie (Nordic Hamstring Curl)',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Zaawansowany',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 120,
        trackLift: 'Nordic Curl',
        demo: 'hipthrust',
        tempo: '4-0-1-0',
        reps: '5–8 powt.',
        target: 'Maksymalna siła ekscentryczna dwugłowych i prewencja urazów',
        synergists: 'Łydki, Pośladki',
        breathing: 'Stałe ciśnienie w brzuchu, spokojny wydech przy wychodzeniu z dołu.',
        setup: 'Klęk na miękkiej macie z zablokowanymi kostkami pod wałkiem lub u partnera, biodra wyprostowane w jednej linii.',
        steps: [
          'Utrzymując całkowicie proste biodra, opuszczaj tułów powoli w przód hamując wyłącznie siłą tylnych ud (4 sekundy).',
          'Gdy stracisz siłę w dolnej fazie, zamortyzuj lądowanie dłońmi o podłogę.',
          'Odepchnij się lekko dłońmi i wciągnij z powrotem dwugłowymi do klęku.'
        ],
        cues: ['Biodra stale wyprostowane bez zginania w pasie', 'Najdłuższy kontrolowany czas zejścia 3–5s', 'Łagodna amortyzacja rękami przy ziemi', 'Progresuj od samego zejścia ekscentrycznego'],
        warmup: '15 powtórzeń na maszynie do uginania nóg.',
        mistakes: 'Łamanie sylwetki w biodrach w przód i gwałtowne padanie bez kontroli.',
        alternatives: ['seated-leg-curl', 'rdl-barbell']
      }
    ],
    calves: [
      {
        id: 'standing-calf-raise',
        name: 'Wspięcia na palce stojąc',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 60,
        trackLift: 'Wspięcia na łydki',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Mięsień brzuchaty łydki',
        synergists: 'Płaszczkowaty',
        breathing: 'Wdech w 2-sekundowej pauzie na dole, wydech w pełnym wspięciu.',
        setup: 'Przednia część stopy na stopniu, kolana prawie wyprostowane.',
        steps: [
          'Opuść pięty jak najniżej i ZATRZYMAJ na pełne 2 sekundy w rozciągnięciu.',
          'Wypchnij się wysoko na palce i zatrzymaj na 1 sekundę.',
          'Schodź powoli przez 3 sekundy do kolejnej pauzy.'
        ],
        cues: ['2 sekundy martwej pauzy na dole niszczą odbicie ze ścięgna', 'Kolana niemal proste bez uginania', 'Nacisk przez poduszkę dużego palca', '1s zatrzymanie na samym szczycie'],
        warmup: '15 lekkich wspięć na stopniu.',
        mistakes: 'Odbijanie się z dołu jak na sprężynie bez pauzy.',
        alternatives: ['leg-press-calf', 'single-leg-calf']
      },
      {
        id: 'seated-calf-raise',
        name: 'Wspięcia na palce siedząc',
        tier: 'A-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Środek zakresu',
        restSec: 60,
        trackLift: 'Łydki siedząc',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '15–20 powt.',
        target: 'Mięsień płaszczkowaty łydki',
        synergists: 'Brzuchaty łydki',
        breathing: 'Spokojny wydech na górze wspięcia.',
        setup: 'Kolana ugięte 90°, ciężar stabilnie tuż nad kolanami.',
        steps: [
          'Zejdź piętami maksymalnie w dół i wytrzymaj 2 sekundy.',
          'Unieś ciężar do pełnego spięcia łydki na 1 sekundę.',
          'Kontroluj każde zejście.'
        ],
        cues: ['Ugięte kolano 90° celuje prosto w płaszczkowaty', 'Maksymalna głębia opadu pięt', 'Zero podbijania tułowiem', 'Powolny powrót'],
        warmup: '15 wspięć z lekkim obciążeniem.',
        mistakes: 'Szybkie szarpane ruchy o krótkim zakresie.',
        alternatives: ['standing-calf-raise', 'donkey-calf-raise']
      },
      {
        id: 'leg-press-calf',
        name: 'Wspięcia na palce na suwnicy',
        tier: 'S-Tier',
        equip: 'Maszyna',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 60,
        trackLift: 'Łydki na suwnicy',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Brzuchaty łydki (brak nacisku na kręgosłup)',
        synergists: 'Płaszczkowaty',
        breathing: 'Wydech podczas wypychania platformy samymi stopami.',
        setup: 'Nogi niemal wyprostowane (minimalnie odblokowane kolana), palce na samym dole platformy.',
        steps: [
          'Pozwól platformie cofnąć stopy maksymalnie do siebie i wytrzymaj 2 sekundy.',
          'Wypchnij ciężar samymi stawami skokowymi aż do końca zakresu.',
          'Przytrzymaj 1 sekundę i wróć powoli.'
        ],
        cues: ['Bezpieczne śródstopie pewne na dole platformy', 'Kolana zablokowane na lekkim ugięciu (~5°)', 'Pełna 2s pauza w rozciągnięciu', 'Zero wyprostu kolan do tyłu'],
        warmup: '15 lekkich wspięć na suwnicy przed dołożeniem talerzy.',
        mistakes: 'Pomaganie sobie uginaniem kolan w trakcie wspięć.',
        alternatives: ['standing-calf-raise', 'single-leg-calf']
      },
      {
        id: 'single-leg-calf',
        name: 'Wspięcia jednonóż na stopniu z hantlem',
        tier: 'A-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 45,
        trackLift: 'Łydki jednonóż',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '10–15 / noga',
        target: 'Wyrównanie dysproporcji łydek',
        synergists: 'Stabilizatory kostki',
        breathing: 'Wdech w dolnej pauzie, wydech w pełnym wspięciu jednonóż.',
        setup: 'Jedna dłoń przytrzymuje się poręczy, w drugiej hantel, jedna noga na stopniu.',
        steps: [
          'Zejdź piętą maksymalnie nisko i zatrzymaj na 2 pełne sekundy.',
          'Wypchnij ciało wysoko w górę przez duży palec stopy.',
          'Wróć wolno w dół pod pełną kontrolą.'
        ],
        cues: ['Hantel po tej samej stronie co pracująca łydka', 'Wolna ręka służy tylko do stabilizacji', 'Pięta schodzi poniżej poziomu stopnia', 'Zero bujania ciałem'],
        warmup: '10 powtórzeń bez hantla na każdą nogę.',
        mistakes: 'Przekrzywianie kostki na zewnętrzną krawędź stopy.',
        alternatives: ['standing-calf-raise', 'tiptoe-farmer-walk']
      },
      {
        id: 'donkey-calf-raise',
        name: 'Ośle wspięcia na palce w pochyleniu',
        tier: 'S-Tier',
        equip: 'Ciało',
        difficulty: 'Średni',
        mechanics: 'Izolowane',
        stimulus: 'Rozciągnięcie',
        restSec: 60,
        trackLift: 'Ośle wspięcia',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '15–20 powt.',
        target: 'Maksymalny stretch brzuchatego łydki w pochyleniu bioder',
        synergists: 'Płaszczkowaty',
        breathing: 'Wdech przy zejściu pięt, wydech na szczycie wspięcia.',
        setup: 'Oprzyj przedramiona na oparciu ławki przed sobą z tułowiem w pochyleniu 70–90°, kolana proste, śródstopie na podwyższeniu.',
        steps: [
          'Pochylenie w biodrach dodatkowo napina łydkę z góry — zejdź piętami nisko i zatrzymaj na 2 sekundy.',
          'Wypnij się wysoko na palce, czując bardzo silne rozciągnięcie i skurcz.',
          'Schodź powoli przez 3 sekundy.'
        ],
        cues: ['Kąt 90° w biodrze zwiększa rozciągnięcie', 'Proste kolana bez uciekania w ugięcie', 'Możesz założyć pas z ciężarem na biodra', 'Pełny zakres bez szarpania'],
        warmup: '15 wspięć własną masą ciała.',
        mistakes: 'Zbyt wysoki kąt tułowia lub skracanie pauzy na dole.',
        alternatives: ['standing-calf-raise', 'leg-press-calf']
      },
      {
        id: 'tiptoe-farmer-walk',
        name: 'Marsz na palcach z hantlami (Tiptoe Walk)',
        tier: 'A-Tier',
        equip: 'Hantle',
        difficulty: 'Początkujący',
        mechanics: 'Złożone',
        stimulus: 'Szczyt skurczu',
        restSec: 75,
        trackLift: 'Marsz na palcach',
        demo: 'calf',
        tempo: 'Izometria',
        reps: '25–40 m',
        target: 'Wytrzymałość izometryczna łydek i mięśnia piszczelowego',
        synergists: 'Przedramiona, Core',
        breathing: 'Równy, spokojny oddech podczas wysokiego chodu na palcach.',
        setup: 'Chwyć dwa średnie hantle, wspinij się maksymalnie wysoko na palce obu stóp.',
        steps: [
          'Maszeruj równym, kontrolowanym krokiem, utrzymując pięty cały czas wysoko nad ziemią.',
          'Nie pozwól piętom opadać między krokami.',
          'Po przejściu dystansu zejdź spokojnie i odłóż ciężar.'
        ],
        cues: ['Pięty nigdy nie dotykają podłogi', 'Maksymalna wysokość przez cały dystans', 'Tułów prosty, wzrok przed siebie', 'Krótkie, sprężyste kroki'],
        warmup: '15 klasycznych wspięć stojąc.',
        mistakes: 'Chodzenie na pół-gwizdka z piętami tuż nad podłożem.',
        alternatives: ['standing-calf-raise', 'farmer-walk']
      }
    ]
  };

  function isActive(activeMuscle, id) {
    return activeMuscle === id ? 'is-active' : '';
  }

  function renderMannequin(side, activeMuscle) {
    if (side === 'back') {
      return `
        <div class="mannequin-photo-wrap">
          <img class="mannequin-photo" src="assets/img/mannequin-back.jpg" alt="Anatomia tył ciała" loading="eager">
          <svg class="mannequin-overlay" viewBox="0 0 200 300" role="img" aria-label="Anatomia tył ciała">
            <g class="mq-zone ${isActive(activeMuscle, 'back')}" data-muscle="back">
              <path d="M89 58 Q100 54 111 58 L127 72 Q125 104 115 130 Q100 136 85 130 Q75 104 73 72 Z"/>
            </g>
            <g class="mq-zone ${isActive(activeMuscle, 'shoulders')}" data-muscle="shoulders">
              <path d="M60 72 C57 81 59 91 66 91 Q74 84 74 69 Z"/>
              <path d="M140 72 C143 81 141 91 134 91 Q126 84 126 69 Z"/>
            </g>
            <g class="mq-zone ${isActive(activeMuscle, 'triceps')}" data-muscle="triceps">
              <path d="M57 90 Q66 90 68 99 L62 118 Q54 116 54 107 Z"/>
              <path d="M143 90 Q134 90 132 99 L138 118 Q146 116 146 107 Z"/>
            </g>
            <g class="mq-zone ${isActive(activeMuscle, 'forearms')}" data-muscle="forearms">
              <path d="M53 119 Q60 119 61 127 L52 151 Q46 150 47 141 Z"/>
              <path d="M147 119 Q140 119 139 127 L148 151 Q154 150 153 141 Z"/>
            </g>
            <g class="mq-zone ${isActive(activeMuscle, 'hamstrings')}" data-muscle="hamstrings">
              <path d="M75 140 Q88 145 99 142 L95 204 Q82 206 74 198 Q71 168 75 140 Z"/>
              <path d="M125 140 Q112 145 101 142 L105 204 Q118 206 126 198 Q129 168 125 140 Z"/>
            </g>
            <g class="mq-zone ${isActive(activeMuscle, 'calves')}" data-muscle="calves">
              <path d="M73 215 Q84 212 91 220 L86 266 L76 266 Q70 240 73 215 Z"/>
              <path d="M127 215 Q116 212 109 220 L114 266 L124 266 Q130 240 127 215 Z"/>
            </g>
          </svg>
        </div>
      `;
    }

    return `
      <div class="mannequin-photo-wrap">
        <img class="mannequin-photo" src="assets/img/mannequin-front.jpg" alt="Anatomia przód ciała" loading="eager">
        <svg class="mannequin-overlay" viewBox="0 0 200 300" role="img" aria-label="Anatomia przód ciała">
          <g class="mq-zone ${isActive(activeMuscle, 'shoulders')}" data-muscle="shoulders">
            <path d="M60 72 C57 81 59 90 66 91 Q73 84 74 68 C67 66 62 68 60 72 Z"/>
            <path d="M140 72 C143 81 141 90 134 91 Q127 84 126 68 C133 66 138 68 140 72 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'chest')}" data-muscle="chest">
            <path d="M74 68 Q87 67 99 74 L99 95 Q85 98 73 89 Q72 78 74 68 Z"/>
            <path d="M126 68 Q113 67 101 74 L101 95 Q115 98 127 89 Q128 78 126 68 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'biceps')}" data-muscle="biceps">
            <path d="M58 91 Q66 90 68 98 L61 117 Q54 116 54 108 Z"/>
            <path d="M142 91 Q134 90 132 98 L139 117 Q146 116 146 108 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'forearms')}" data-muscle="forearms">
            <path d="M53 118 Q60 118 61 126 L49 149 Q43 148 43 140 Z"/>
            <path d="M147 118 Q140 118 139 126 L151 149 Q157 148 157 140 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'abs')}" data-muscle="abs">
            <path d="M84 99 H116 V146 Q100 153 84 146 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'quads')}" data-muscle="quads">
            <path d="M73 151 Q88 154 97 167 L91 209 Q80 212 73 203 Q70 176 73 151 Z"/>
            <path d="M127 151 Q112 154 103 167 L109 209 Q120 212 127 203 Q130 176 127 151 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'calves')}" data-muscle="calves">
            <path d="M74 222 Q85 219 91 227 L86 268 L76 268 Q71 244 74 222 Z"/>
            <path d="M126 222 Q115 219 109 227 L114 268 L124 268 Q129 244 126 222 Z"/>
          </g>
        </svg>
      </div>
    `;
  }

  const EXERCISE_PLATES = {
    'bench-press': 'assets/img/exercises/bench.jpg',
    'incline-db-press': 'assets/img/exercises/incline-db-press.jpg',
    'cable-fly': 'assets/img/exercises/fly.jpg',
    'ohp-barbell': 'assets/img/exercises/ohp-barbell.jpg',
    'barbell-curl': 'assets/img/exercises/curl.jpg',
    'skull-crusher': 'assets/img/exercises/skullcrusher.jpg',
    'barbell-row': 'assets/img/exercises/barbell-row.jpg',
    'lat-pulldown': 'assets/img/exercises/lat-pulldown.jpg',
    'back-squat': 'assets/img/exercises/squat.jpg',
    'deadlift-classic': 'assets/img/exercises/deadlift-classic.jpg'
  };

  const PHOTO_PLATES = {};

  function resolvePhotoPlate(demo, exId) {
    if (exId && EXERCISE_PLATES[exId]) return EXERCISE_PLATES[exId];
    return PHOTO_PLATES[demo] || null;
  }

  function animAttr(attr, vals, dur = '2.3s') {
    return `<animate attributeName="${attr}" values="${vals}" keyTimes="0;0.44;0.56;1" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" dur="${dur}" repeatCount="indefinite"/>`;
  }

  function musclePathD(ax, ay, bx, by, rA, rMid, rB, bulge = 1) {
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    const tx = dx / len;
    const ty = dy / len;
    const nx = -ty;
    const ny = tx;

    const sx1 = (ax + nx * rA).toFixed(1);
    const sy1 = (ay + ny * rA).toFixed(1);
    const sx2 = (ax - nx * rA).toFixed(1);
    const sy2 = (ay - ny * rA).toFixed(1);

    const ex1 = (bx + nx * rB).toFixed(1);
    const ey1 = (by + ny * rB).toFixed(1);
    const ex2 = (bx - nx * rB).toFixed(1);
    const ey2 = (by - ny * rB).toFixed(1);

    const mX = ax + dx * 0.44;
    const mY = ay + dy * 0.44;
    const m1 = rMid * (bulge >= 0 ? 1.18 : 0.92);
    const m2 = rMid * (bulge <= 0 ? 1.18 : 0.92);
    const mx1 = (mX + nx * m1).toFixed(1);
    const my1 = (mY + ny * m1).toFixed(1);
    const mx2 = (mX - nx * m2).toFixed(1);
    const my2 = (mY - ny * m2).toFixed(1);

    const c1x = (bx + tx * rB * 0.9).toFixed(1);
    const c1y = (by + ty * rB * 0.9).toFixed(1);
    const c0x = (ax - tx * rA * 0.9).toFixed(1);
    const c0y = (ay - ty * rA * 0.9).toFixed(1);

    return `M${sx1},${sy1} Q${mx1},${my1} ${ex1},${ey1} Q${c1x},${c1y} ${ex2},${ey2} Q${mx2},${my2} ${sx2},${sy2} Q${c0x},${c0y} ${sx1},${sy1} Z`;
  }

  function rigMuscle(p0, p1, rA, rMid, rB, bulge, mode = 'body', dur = '2.3s') {
    const d0 = musclePathD(p0[0][0], p0[0][1], p1[0][0], p1[0][1], rA, rMid, rB, bulge);
    const d1 = musclePathD(p0[1][0], p0[1][1], p1[1][0], p1[1][1], rA, rMid, rB, bulge);
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    const isHot = mode === 'hot' || String(mode).includes('fbMuscle');
    const isMuted = mode === '#52525b';
    const fill = isHot ? 'rgba(255, 46, 66, 0.36)' : isMuted ? 'rgba(255, 255, 255, 0.025)' : 'rgba(255, 255, 255, 0.06)';
    const stroke = isHot ? '#ff3b4e' : isMuted ? 'rgba(255, 255, 255, 0.14)' : 'rgba(255, 255, 255, 0.36)';
    const sw = isHot ? '1.5' : '1.2';
    return `<path d="${d0}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round">${anim}</path>`;
  }

  function headPathD(cx, cy, dir = 1) {
    return `M${(cx - 5.5 * dir).toFixed(1)},${(cy + 8).toFixed(1)} L${(cx - 5 * dir).toFixed(1)},${(cy + 14).toFixed(1)} L${(cx + 3 * dir).toFixed(1)},${(cy + 14).toFixed(1)} L${(cx + 3 * dir).toFixed(1)},${(cy + 9).toFixed(1)} Q${(cx + 8 * dir).toFixed(1)},${(cy + 7).toFixed(1)} ${(cx + 7.5 * dir).toFixed(1)},${(cy - 1).toFixed(1)} C${(cx + 7.5 * dir).toFixed(1)},${(cy - 10).toFixed(1)} ${(cx - 8 * dir).toFixed(1)},${(cy - 10).toFixed(1)} ${(cx - 7.5 * dir).toFixed(1)},${(cy + 1).toFixed(1)} Z`;
  }

  function rigHead(p, fill, dir = 1, dur = '2.3s') {
    const d0 = headPathD(p[0][0], p[0][1], dir);
    const d1 = headPathD(p[1][0], p[1][1], dir);
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    return `<path d="${d0}" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.36)" stroke-width="1.2">${anim}</path>`;
  }

  function frontStandingBody(cx, uid, hotPart = '', dur = '2.3s') {
    return `
      ${rigHead([[cx, 25], [cx, 25]], 'body', 1, dur)}
      <path d="M${cx - 21},46 Q${cx},41 ${cx + 21},46 Q${cx + 18},72 ${cx + 12},88 L${cx - 12},88 Q${cx - 18},72 ${cx - 21},46 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.35)" stroke-width="1.2"/>
      <path d="M${cx - 13},88 L${cx + 13},88 L${cx + 16},110 L${cx + 3},110 L${cx},99 L${cx - 3},110 L${cx - 16},110 Z" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.28)" stroke-width="1.05"/>
      ${rigMuscle([[cx - 9, 110], [cx - 9, 110]], [[cx - 12, 140], [cx - 12, 140]], 7.2, 7, 4.4, 0, 'body', dur)}
      ${rigMuscle([[cx - 12, 140], [cx - 12, 140]], [[cx - 14, 169], [cx - 14, 169]], 4.4, 5.4, 3.2, 0, 'body', dur)}
      ${rigMuscle([[cx + 9, 110], [cx + 9, 110]], [[cx + 12, 140], [cx + 12, 140]], 7.2, 7, 4.4, 0, 'body', dur)}
      ${rigMuscle([[cx + 12, 140], [cx + 12, 140]], [[cx + 14, 169], [cx + 14, 169]], 4.4, 5.4, 3.2, 0, 'body', dur)}
      ${rigShoe([[cx - 14, 169], [cx - 14, 169]], -1, dur)}
      ${rigShoe([[cx + 14, 169], [cx + 14, 169]], 1, dur)}
      ${hotPart === 'shoulders' ? `
        <path d="M${cx - 22},46 Q${cx - 25},54 ${cx - 18},60 Q${cx - 13},53 ${cx - 14},45 Z" fill="rgba(255,46,66,0.38)" stroke="#ff3b4e" stroke-width="1.35"/>
        <path d="M${cx + 22},46 Q${cx + 25},54 ${cx + 18},60 Q${cx + 13},53 ${cx + 14},45 Z" fill="rgba(255,46,66,0.38)" stroke="#ff3b4e" stroke-width="1.35"/>
      ` : ''}
    `;
  }

  function rigShoe(p, dir = 1, dur = '2.3s') {
    const [xa, ya] = p[0];
    const [xb, yb] = p[1];
    const d0 = `M${xa - 4 * dir},${ya - 2} L${xa + 11 * dir},${ya + 1} Q${xa + 13 * dir},${ya + 4} ${xa + 9 * dir},${ya + 5} L${xa - 5 * dir},${ya + 5} Z`;
    const d1 = `M${xb - 4 * dir},${yb - 2} L${xb + 11 * dir},${yb + 1} Q${xb + 13 * dir},${yb + 4} ${xb + 9 * dir},${yb + 5} L${xb - 5 * dir},${yb + 5} Z`;
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    return `<path d="${d0}" fill="#222229" stroke="#3f3f46" stroke-width="0.9">${anim}</path>`;
  }

  function rigLine(p0, p1, stroke, width, dur = '2.3s') {
    const [x1a, y1a] = p0[0];
    const [x1b, y1b] = p0[1];
    const [x2a, y2a] = p1[0];
    const [x2b, y2b] = p1[1];
    return `
      <line x1="${x1a}" y1="${y1a}" x2="${x2a}" y2="${y2a}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round">
        ${x1a !== x1b ? animAttr('x1', `${x1a};${x1b};${x1b};${x1a}`, dur) : ''}
        ${y1a !== y1b ? animAttr('y1', `${y1a};${y1b};${y1b};${y1a}`, dur) : ''}
        ${x2a !== x2b ? animAttr('x2', `${x2a};${x2b};${x2b};${x2a}`, dur) : ''}
        ${y2a !== y2b ? animAttr('y2', `${y2a};${y2b};${y2b};${y2a}`, dur) : ''}
      </line>
    `;
  }

  function rigJoint(p, r, fill, dur = '2.3s') {
    const [xa, ya] = p[0];
    const [xb, yb] = p[1];
    return `
      <circle cx="${xa}" cy="${ya}" r="${r}" fill="${fill}">
        ${xa !== xb ? animAttr('cx', `${xa};${xb};${xb};${xa}`, dur) : ''}
        ${ya !== yb ? animAttr('cy', `${ya};${yb};${yb};${ya}`, dur) : ''}
      </circle>
    `;
  }

  function rigPlate(p, r, dur = '2.3s') {
    const [xa, ya] = p[0];
    const [xb, yb] = p[1];
    const xy = `
      ${xa !== xb ? animAttr('cx', `${xa};${xb};${xb};${xa}`, dur) : ''}
      ${ya !== yb ? animAttr('cy', `${ya};${yb};${yb};${ya}`, dur) : ''}
    `;
    return `
      <circle cx="${xa}" cy="${ya}" r="${r}" fill="url(#fbPlateGrad)" stroke="#ff3b4e" stroke-width="2">${xy}</circle>
      <circle cx="${xa}" cy="${ya}" r="${(r * 0.62).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="0.9">${xy}</circle>
      <circle cx="${xa}" cy="${ya}" r="${Math.max(2.4, Math.round(r * 0.28))}" fill="#e4e4e7" stroke="#52525b" stroke-width="0.9">${xy}</circle>
    `;
  }

  function studioDefs(uid) {
    return `
      <defs>
        <linearGradient id="fbBody3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#585863"/>
          <stop offset="55%" stop-color="#303038"/>
          <stop offset="100%" stop-color="#17171c"/>
        </linearGradient>
        <linearGradient id="fbLimb3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#90909c"/>
          <stop offset="55%" stop-color="#52525d"/>
          <stop offset="100%" stop-color="#292930"/>
        </linearGradient>
        <linearGradient id="fbMuscle3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff6b78"/>
          <stop offset="50%" stop-color="#e82235"/>
          <stop offset="100%" stop-color="#870e1b"/>
        </linearGradient>
        <linearGradient id="fbBench3d_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2e2e36"/>
          <stop offset="100%" stop-color="#141418"/>
        </linearGradient>
        <radialGradient id="fbPlateGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#45454e"/>
          <stop offset="100%" stop-color="#121216"/>
        </radialGradient>
        <radialGradient id="fbGlow_${uid}" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#ff3b4e" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#0a0a0d" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="280" height="184" fill="url(#fbGlow_${uid})"/>
      <line x1="16" y1="174" x2="264" y2="174" stroke="#24242c" stroke-width="1.8" stroke-linecap="round"/>
    `;
  }

  function renderDemoSvg(demo, opts = {}) {
    const dur = opts.dur || '2.3s';
    const uid = demo + (opts.uidSuffix || '');
    const body = `url(#fbBody3d_${uid})`;
    const limb = `url(#fbLimb3d_${uid})`;
    const hot = `url(#fbMuscle3d_${uid})`;
    const bench = `url(#fbBench3d_${uid})`;
    const steel = '#e4e4e7';
    const frame = '#1f1f26';

    if (opts.exId === 'incline-machine-press') {
      const sh = [[102, 74], [102, 74]];
      const el = [[104, 96], [134, 72]];
      const wr = [[124, 74], [176, 48]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="56" y1="22" x2="56" y2="174" stroke="${frame}" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="56" y1="30" x2="112" y2="30" stroke="${frame}" stroke-width="5" stroke-linecap="round"/>
          <polyline points="80,58 104,120 154,120" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="92" y1="92" x2="92" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="146" y1="120" x2="146" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[90, 44], [90, 44]], body, 1, dur)}
          ${rigMuscle([[94, 62], [94, 62]], [[108, 112], [108, 112]], 9.5, 9.5, 8, 1, body, dur)}
          <path d="M96 64 Q110 62 118 82 L100 88 Z" fill="rgba(255,46,66,0.42)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigMuscle([[110, 112], [110, 112]], [[152, 120], [152, 120]], 7.6, 7.4, 5, 1, body, dur)}
          ${rigMuscle([[152, 120], [152, 120]], [[158, 169], [158, 169]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[158, 169], [158, 169]], 1, dur)}
          <line x1="124" y1="74" x2="176" y2="48" stroke="rgba(255,59,78,0.34)" stroke-width="1.8" stroke-dasharray="3 4"/>
          ${rigLine([[108, 30], [108, 30]], wr, '#4a4a55', 4.5, dur)}
          ${rigMuscle(sh, el, 5.2, 5.8, 4, 1, limb, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigJoint(wr, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'db-fly-flat') {
      const shL = [[124, 82], [124, 82]];
      const shR = [[156, 82], [156, 82]];
      const elL = [[86, 98], [116, 60]];
      const elR = [[194, 98], [164, 60]];
      const wrL = [[50, 88], [128, 38]];
      const wrR = [[230, 88], [152, 38]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="120" y="64" width="40" height="86" rx="7" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="130" y1="150" x2="124" y2="174" stroke="${frame}" stroke-width="5" stroke-linecap="round"/>
          <line x1="150" y1="150" x2="156" y2="174" stroke="${frame}" stroke-width="5" stroke-linecap="round"/>
          ${rigHead([[140, 56], [140, 56]], body, 1, dur)}
          ${rigMuscle([[140, 72], [140, 72]], [[140, 126], [140, 126]], 16, 13.5, 11.5, 0, body, dur)}
          <path d="M122,74 Q140,82 158,74 L156,98 Q140,104 124,98 Z" fill="rgba(255,46,66,0.44)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigMuscle([[130, 126], [130, 126]], [[114, 144], [114, 144]], 7.4, 7.2, 4.8, 1, body, dur)}
          ${rigMuscle([[114, 144], [114, 144]], [[110, 169], [110, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigMuscle([[150, 126], [150, 126]], [[166, 144], [166, 144]], 7.4, 7.2, 4.8, -1, body, dur)}
          ${rigMuscle([[166, 144], [166, 144]], [[170, 169], [170, 169]], 4.8, 5.4, 3.6, -1, body, dur)}
          ${rigShoe([[110, 169], [110, 169]], -1, dur)}
          ${rigShoe([[170, 169], [170, 169]], 1, dur)}
          <path d="M50,88 Q68,46 128,38" fill="none" stroke="rgba(255,59,78,0.3)" stroke-width="1.6" stroke-dasharray="3 4"/>
          <path d="M230,88 Q212,46 152,38" fill="none" stroke="rgba(255,59,78,0.3)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(shL, elL, 4.8, 5.4, 3.8, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 3.8, 4.2, 3, 1, limb, dur)}
          ${rigMuscle(shR, elR, 4.8, 5.4, 3.8, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 3.8, 4.2, 3, -1, limb, dur)}
          ${rigPlate(wrL, 8.5, dur)}
          ${rigPlate(wrR, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'weighted-pushups') {
      const hd = [[72, 108], [72, 136]];
      const sh = [[86, 114], [86, 140]];
      const el = [[86, 140], [108, 144]];
      const wr = [[86, 168], [86, 168]];
      const hp = [[154, 128], [154, 148]];
      const an = [[212, 166], [212, 166]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="36" y1="170" x2="244" y2="170" stroke="${frame}" stroke-width="3"/>
          ${rigMuscle(sh, hp, 9.5, 9.2, 8.2, 1, hot, dur)}
          ${rigLine([[98, 102], [98, 130]], [[132, 108], [132, 136]], '#383846', 9, dur)}
          ${rigLine([[98, 102], [98, 130]], [[132, 108], [132, 136]], '#ff3b4e', 2, dur)}
          ${rigMuscle(hp, an, 7.6, 7, 4.4, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, el, 4.6, 5, 3.6, 1, limb, dur)}
          ${rigMuscle(el, wr, 3.8, 4.2, 3, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
        </svg>`;
    }

    if (opts.exId === 'seated-db-ohp') {
      const shF = [[112, 66], [112, 66]];
      const elF = [[126, 78], [122, 38]];
      const wrF = [[126, 50], [120, 14]];
      const wrB = [[94, 48], [98, 14]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <polyline points="84,48 104,120 156,120" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="94" y1="88" x2="94" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="148" y1="120" x2="148" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[102, 42], [102, 42]], body, 1, dur)}
          ${rigMuscle([[102, 58], [102, 58]], [[110, 112], [110, 112]], 9.8, 9.6, 8.2, 0, body, dur)}
          ${rigMuscle([[110, 112], [110, 112]], [[152, 120], [152, 120]], 7.6, 7.4, 5, 1, body, dur)}
          ${rigMuscle([[152, 120], [152, 120]], [[156, 169], [156, 169]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[156, 169], [156, 169]], 1, dur)}
          ${rigMuscle([[96, 62], [96, 62]], wrB, 4.2, 4.6, 3.2, -1, '#52525b', dur)}
          ${rigPlate(wrB, 8, dur)}
          <circle cx="112" cy="66" r="8" fill="rgba(255,46,66,0.44)" stroke="#ff3b4e" stroke-width="1.35"/>
          <line x1="126" y1="50" x2="120" y2="14" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(shF, elF, 5.2, 5.6, 4, 1, limb, dur)}
          ${rigMuscle(elF, wrF, 4, 4.4, 3, 1, limb, dur)}
          ${rigPlate(wrF, 9.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'cable-lateral-raise') {
      const shL = [[124, 48], [124, 48]];
      const shR = [[166, 48], [166, 48]];
      const wrR = [[118, 100], [224, 50]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="48" y1="12" x2="48" y2="174" stroke="${frame}" stroke-width="6"/>
          <rect x="40" y="96" width="16" height="36" rx="2" fill="#2d2d36"/>
          <circle cx="48" cy="154" r="5" fill="#4f4f5c" stroke="#8e8e98" stroke-width="1.2"/>
          ${frontStandingBody(145, uid, '', dur)}
          <circle cx="166" cy="48" r="8" fill="rgba(255,46,66,0.45)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigMuscle(shL, [[52, 66], [52, 66]], 4.4, 4.6, 3.2, -1, '#52525b', dur)}
          <path d="M118,100 Q174,98 224,50" fill="none" stroke="rgba(255,59,78,0.3)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigLine([[48, 154], [48, 154]], wrR, '#686875', 1.8, dur)}
          ${rigMuscle(shR, wrR, 5, 5.2, 3.4, -1, limb, dur)}
          ${rigJoint(wrR, 5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'rear-delt-fly') {
      const shF = [[132, 62], [132, 62]];
      const elF = [[164, 62], [116, 48]];
      const wrF = [[192, 62], [86, 56]];
      const wrB = [[188, 54], [108, 42]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="168" y1="36" x2="168" y2="106" stroke="${bench}" stroke-width="9" stroke-linecap="round"/>
          <line x1="168" y1="106" x2="168" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="94" y1="122" x2="168" y2="122" stroke="${bench}" stroke-width="10" stroke-linecap="round"/>
          <line x1="104" y1="122" x2="104" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="198" y1="20" x2="198" y2="174" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[148, 42], [148, 42]], body, 1, dur)}
          ${rigMuscle([[136, 58], [136, 58]], [[118, 114], [118, 114]], 9.8, 9.6, 8.2, 0, body, dur)}
          ${rigMuscle([[118, 114], [118, 114]], [[158, 126], [158, 126]], 7.6, 7.4, 5, 1, body, dur)}
          ${rigMuscle([[158, 126], [158, 126]], [[154, 169], [154, 169]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[154, 169], [154, 169]], 1, dur)}
          ${rigMuscle(shF, wrB, 4.4, 4.6, 3.2, -1, '#52525b', dur)}
          <path d="M192,62 Q142,36 86,56" fill="none" stroke="rgba(255,59,78,0.3)" stroke-width="1.6" stroke-dasharray="3 4"/>
          <circle cx="126" cy="62" r="8" fill="rgba(255,46,66,0.46)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigMuscle(shF, elF, 5, 5.4, 4, -1, limb, dur)}
          ${rigMuscle(elF, wrF, 4, 4.4, 3, 1, limb, dur)}
          ${rigJoint(wrF, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'supinated-db-curl') {
      const sh = [[116, 52], [116, 52]];
      const el = [[120, 86], [124, 86]];
      const wr = [[124, 120], [152, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[114, 26], [114, 26]], body, 1, dur)}
          ${rigMuscle([[114, 44], [114, 44]], [[114, 96], [114, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[112, 96], [112, 96]], [[104, 134], [104, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], [[102, 169], [102, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[118, 96], [118, 96]], [[128, 134], [128, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[128, 134], [128, 134]], [[130, 169], [130, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[102, 169], [102, 169]], 1, dur)}
          ${rigShoe([[130, 169], [130, 169]], 1, dur)}
          ${rigMuscle([[106, 54], [106, 54]], [[98, 118], [98, 118]], 4.6, 5, 3.2, -1, '#52525b', dur)}
          ${rigPlate([[98, 118], [98, 118]], 7.5, dur)}
          <path d="M124,120 Q154,96 152,62" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.8, 7.6, 4.4, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigPlate(wr, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'hammer-curl') {
      const sh = [[116, 52], [116, 52]];
      const el = [[120, 86], [124, 86]];
      const wr = [[124, 120], [150, 62]];
      const pTop = [[124, 111], [150, 53]];
      const pBot = [[124, 129], [150, 71]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[114, 26], [114, 26]], body, 1, dur)}
          ${rigMuscle([[114, 44], [114, 44]], [[114, 96], [114, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[112, 96], [112, 96]], [[104, 134], [104, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], [[102, 169], [102, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[118, 96], [118, 96]], [[128, 134], [128, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[128, 134], [128, 134]], [[130, 169], [130, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[102, 169], [102, 169]], 1, dur)}
          ${rigShoe([[130, 169], [130, 169]], 1, dur)}
          <path d="M124,120 Q152,94 150,62" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.6, 7.2, 4.2, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.4, 5.6, 3.4, 1, hot, dur)}
          ${rigLine(pTop, pBot, steel, 3.5, dur)}
          ${rigPlate(pTop, 6, dur)}
          ${rigPlate(pBot, 6, dur)}
        </svg>`;
    }

    if (opts.exId === 'incline-db-curl') {
      const sh = [[86, 68], [86, 68]];
      const el = [[84, 104], [90, 102]];
      const wr = [[86, 138], [116, 74]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <polyline points="56,52 122,120 182,120" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="78" y1="84" x2="78" y2="174" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="172" y1="120" x2="172" y2="174" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          ${rigHead([[68, 40], [68, 40]], body, 1, dur)}
          ${rigMuscle([[78, 56], [78, 56]], [[124, 112], [124, 112]], 9.5, 9.2, 7.8, 1, body, dur)}
          ${rigMuscle([[124, 112], [124, 112]], [[166, 128], [166, 128]], 7.6, 7.4, 5, 1, body, dur)}
          ${rigMuscle([[166, 128], [166, 128]], [[174, 169], [174, 169]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[174, 169], [174, 169]], 1, dur)}
          <path d="M86,138 Q112,116 116,74" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.8, 7.6, 4.4, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigPlate(wr, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'preacher-curl') {
      const sh = [[132, 66], [132, 66]];
      const el = [[164, 102], [164, 102]];
      const wr = [[198, 122], [156, 64]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="76" y1="122" x2="122" y2="122" stroke="${bench}" stroke-width="10" stroke-linecap="round"/>
          <line x1="92" y1="122" x2="92" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="158" y1="98" x2="158" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="138" y1="68" x2="172" y2="108" stroke="${bench}" stroke-width="13" stroke-linecap="round"/>
          ${rigHead([[124, 46], [124, 46]], body, 1, dur)}
          ${rigMuscle([[122, 62], [122, 62]], [[98, 114], [98, 114]], 9.6, 9.4, 8, 1, body, dur)}
          ${rigMuscle([[98, 114], [98, 114]], [[136, 128], [136, 128]], 7.6, 7.4, 5, 1, body, dur)}
          ${rigMuscle([[136, 128], [136, 128]], [[138, 169], [138, 169]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[138, 169], [138, 169]], 1, dur)}
          <path d="M198,122 Q192,84 156,64" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.8, 7.8, 4.4, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigPlate(wr, 9.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'cable-curl') {
      const sh = [[112, 52], [112, 52]];
      const el = [[118, 86], [122, 86]];
      const wr = [[138, 120], [150, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="218" y1="12" x2="218" y2="174" stroke="${frame}" stroke-width="6"/>
          <rect x="211" y="96" width="14" height="36" rx="2" fill="#2d2d36"/>
          <circle cx="218" cy="158" r="5" fill="#4f4f5c" stroke="#8e8e98" stroke-width="1.2"/>
          ${rigHead([[108, 26], [108, 26]], body, 1, dur)}
          ${rigMuscle([[108, 44], [108, 44]], [[108, 96], [108, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[106, 96], [106, 96]], [[98, 134], [98, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[98, 134], [98, 134]], [[96, 169], [96, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[112, 96], [112, 96]], [[122, 134], [122, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[122, 134], [122, 134]], [[124, 169], [124, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[96, 169], [96, 169]], 1, dur)}
          ${rigShoe([[124, 169], [124, 169]], 1, dur)}
          ${rigLine([[218, 158], [218, 158]], wr, '#686875', 1.8, dur)}
          ${rigMuscle(sh, el, 5.8, 7.6, 4.4, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'overhead-cable-ext') {
      const sh = [[124, 52], [124, 52]];
      const el = [[128, 22], [128, 22]];
      const wr = [[102, 42], [156, 18]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="56" y1="12" x2="56" y2="174" stroke="${frame}" stroke-width="6"/>
          ${rigHead([[124, 30], [124, 30]], body, 1, dur)}
          ${rigMuscle([[124, 48], [124, 48]], [[124, 98], [124, 98]], 10.5, 9.8, 8.5, 0, body, dur)}
          ${rigMuscle([[120, 98], [120, 98]], [[116, 168], [116, 168]], 6.8, 6, 3.8, 1, body, dur)}
          ${rigMuscle([[130, 98], [130, 98]], [[136, 168], [136, 168]], 6.8, 6, 3.8, 1, body, dur)}
          ${rigShoe([[116, 169], [116, 169]], 1, dur)}
          ${rigShoe([[136, 169], [136, 169]], 1, dur)}
          ${rigLine([[58, 128], [58, 128]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, el, 5.6, 6.8, 4.2, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'close-grip-bench') {
      const sh = [[116, 112], [116, 112]];
      const el = [[114, 130], [118, 90]];
      const wr = [[116, 102], [116, 54]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="68" y1="126" x2="188" y2="126" stroke="${bench}" stroke-width="11" stroke-linecap="round"/>
          <line x1="88" y1="126" x2="88" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="172" y1="126" x2="172" y2="174" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[64, 114], [64, 114]], body, 1, dur)}
          ${rigMuscle([[82, 116], [82, 116]], [[144, 116], [144, 116]], 9.5, 9.5, 8, 1, body, dur)}
          <path d="M98,108 Q114,104 126,114 L104,116 Z" fill="rgba(255,46,66,0.22)" stroke="rgba(255,59,78,0.45)" stroke-width="1"/>
          ${rigMuscle([[144, 116], [144, 116]], [[182, 134], [182, 134]], 7.2, 7, 4.8, 1, body, dur)}
          ${rigMuscle([[182, 134], [182, 134]], [[188, 169], [188, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigShoe([[188, 169], [188, 169]], 1, dur)}
          <line x1="116" y1="102" x2="116" y2="54" stroke="rgba(255,59,78,0.34)" stroke-width="1.8" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.8, 7.2, 4.4, -1, hot, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigPlate(wr, 11.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'single-arm-pushdown') {
      const sh = [[118, 52], [118, 52]];
      const el = [[126, 86], [124, 86]];
      const wr = [[154, 68], [130, 128]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="184" y1="10" x2="184" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="184" y1="10" x2="152" y2="10" stroke="${frame}" stroke-width="5"/>
          <rect x="177" y="64" width="14" height="36" rx="2" fill="#2d2d36"/>
          ${rigHead([[112, 26], [112, 26]], body, 1, dur)}
          ${rigMuscle([[112, 44], [112, 44]], [[112, 96], [112, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[110, 96], [110, 96]], [[102, 134], [102, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[102, 134], [102, 134]], [[99, 169], [99, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[115, 96], [115, 96]], [[124, 134], [124, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[124, 134], [124, 134]], [[126, 169], [126, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[99, 169], [99, 169]], 1, dur)}
          ${rigShoe([[126, 169], [126, 169]], 1, dur)}
          ${rigMuscle([[106, 54], [106, 54]], [[98, 96], [98, 96]], 4.4, 4.6, 3.2, -1, '#52525b', dur)}
          ${rigLine([[154, 12], [154, 12]], wr, '#62626d', 1.8, dur)}
          ${rigMuscle(sh, el, 5.8, 7.2, 4.4, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigJoint(wr, 5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'wrist-curl') {
      const wr = [[154, 96], [154, 96]];
      const hd = [[186, 114], [176, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="44" y="106" width="118" height="12" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="66" y1="118" x2="66" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="146" y1="118" x2="146" y2="174" stroke="${frame}" stroke-width="6"/>
          <path d="M186,114 Q192,92 176,72" fill="none" stroke="rgba(255,59,78,0.38)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle([[64, 95], [64, 95]], [[154, 96], [154, 96]], 8.5, 9, 5.2, 1, body, dur)}
          <path d="M74,97 Q114,109 148,100 L146,94 L76,94 Z" fill="rgba(255,46,66,0.48)" stroke="#ff3b4e" stroke-width="1.2"/>
          ${rigMuscle(wr, hd, 4.5, 5, 3.8, 1, limb, dur)}
          ${rigPlate(hd, 11.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'wrist-extension') {
      const wr = [[154, 98], [154, 98]];
      const hd = [[186, 116], [174, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="44" y="108" width="118" height="12" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="66" y1="120" x2="66" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="146" y1="120" x2="146" y2="174" stroke="${frame}" stroke-width="6"/>
          <path d="M186,116 Q192,94 174,72" fill="none" stroke="rgba(255,59,78,0.38)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle([[64, 97], [64, 97]], [[154, 98], [154, 98]], 8.5, 9, 5.2, 1, body, dur)}
          <path d="M76,88 Q112,81 148,92 L146,97 L76,96 Z" fill="rgba(255,46,66,0.48)" stroke="#ff3b4e" stroke-width="1.2"/>
          ${rigMuscle(wr, hd, 4.5, 5, 3.8, -1, limb, dur)}
          ${rigPlate(hd, 9.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'reverse-curl') {
      const sh = [[114, 52], [114, 52]];
      const el = [[118, 86], [122, 86]];
      const wr = [[120, 122], [150, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[112, 26], [112, 26]], body, 1, dur)}
          ${rigMuscle([[112, 44], [112, 44]], [[112, 96], [112, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[110, 96], [110, 96]], [[104, 134], [104, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], [[102, 169], [102, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[116, 96], [116, 96]], [[124, 134], [124, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[124, 134], [124, 134]], [[126, 169], [126, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[102, 169], [102, 169]], 1, dur)}
          ${rigShoe([[126, 169], [126, 169]], 1, dur)}
          <path d="M120,122 Q152,96 150,62" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.2, 5.8, 4, 1, limb, dur)}
          ${rigMuscle(el, wr, 5.2, 6, 3.4, 1, hot, dur)}
          ${rigPlate(wr, 9.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'farmer-walk') {
      const shL = [[119, 48], [119, 46]];
      const shR = [[161, 48], [161, 46]];
      const elL = [[112, 82], [112, 80]];
      const elR = [[168, 82], [168, 80]];
      const wrL = [[106, 118], [106, 116]];
      const wrR = [[174, 118], [174, 116]];
      const knL = [[129, 132], [133, 130]];
      const anL = [[120, 169], [134, 167]];
      const knR = [[151, 130], [147, 132]];
      const anR = [[160, 167], [146, 169]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[140, 24], [140, 22]], body, 1, dur)}
          ${rigMuscle([[140, 44], [140, 42]], [[140, 96], [140, 94]], 18, 14, 10.5, 0, body, dur)}
          ${rigMuscle([[132, 96], [132, 94]], knL, 7.2, 7, 4.6, 1, body, dur)}
          ${rigMuscle(knL, anL, 4.6, 5.4, 3.4, 1, body, dur)}
          ${rigMuscle([[148, 96], [148, 94]], knR, 7.2, 7, 4.6, -1, body, dur)}
          ${rigMuscle(knR, anR, 4.6, 5.4, 3.4, -1, body, dur)}
          ${rigShoe(anL, -1, dur)}
          ${rigShoe(anR, 1, dur)}
          ${rigMuscle(shL, elL, 4.8, 5.2, 3.8, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 4.6, 5.4, 3.2, 1, hot, dur)}
          ${rigMuscle(shR, elR, 4.8, 5.2, 3.8, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 4.6, 5.4, 3.2, -1, hot, dur)}
          ${rigPlate(wrL, 10, dur)}
          ${rigPlate(wrR, 10, dur)}
        </svg>`;
    }

    if (opts.exId === 'dead-hang') {
      const shL = [[122, 68], [122, 76]];
      const shR = [[158, 68], [158, 76]];
      const elL = [[113, 44], [113, 48]];
      const elR = [[167, 44], [167, 48]];
      const wrL = [[106, 20], [106, 20]];
      const wrR = [[174, 20], [174, 20]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="68" y1="20" x2="212" y2="20" stroke="${steel}" stroke-width="4.5" stroke-linecap="round"/>
          ${rigMuscle(wrL, elL, 4.6, 5.4, 3.6, 1, hot, dur)}
          ${rigMuscle(elL, shL, 4.2, 4.8, 4.2, 1, limb, dur)}
          ${rigMuscle(wrR, elR, 4.6, 5.4, 3.6, -1, hot, dur)}
          ${rigMuscle(elR, shR, 4.2, 4.8, 4.2, -1, limb, dur)}
          ${rigHead([[140, 50], [140, 58]], body, 1, dur)}
          ${rigMuscle([[140, 66], [140, 74]], [[140, 114], [140, 122]], 18, 14, 10.5, 0, body, dur)}
          ${rigMuscle([[132, 114], [132, 122]], [[132, 158], [132, 166]], 7, 6.6, 4.2, 0, body, dur)}
          ${rigMuscle([[148, 114], [148, 122]], [[148, 158], [148, 166]], 7, 6.6, 4.2, 0, body, dur)}
        </svg>`;
    }

    if (opts.exId === 'wrist-roller') {
      const sh = [[98, 52], [98, 52]];
      const el = [[126, 56], [126, 56]];
      const wr = [[158, 54], [158, 54]];
      const wt = [[158, 152], [158, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[92, 26], [92, 26]], body, 1, dur)}
          ${rigMuscle([[92, 44], [92, 44]], [[92, 96], [92, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[90, 96], [90, 96]], [[84, 134], [84, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[84, 134], [84, 134]], [[82, 169], [82, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[96, 96], [96, 96]], [[104, 134], [104, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], [[106, 169], [106, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[82, 169], [82, 169]], 1, dur)}
          ${rigShoe([[106, 169], [106, 169]], 1, dur)}
          ${rigLine([[158, 54], [158, 54]], wt, '#8a8a96', 2, dur)}
          ${rigMuscle(sh, el, 4.8, 5.2, 3.8, 1, limb, dur)}
          ${rigMuscle(el, wr, 4.8, 5.8, 3.4, 1, hot, dur)}
          ${rigJoint([[158, 54], [158, 54]], 5, steel, dur)}
          ${rigPlate(wt, 12, dur)}
        </svg>`;
    }

    if (opts.exId === 'one-arm-db-row') {
      const sh = [[164, 72], [164, 72]];
      const el = [[162, 104], [136, 56]];
      const wr = [[164, 136], [140, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="82" y="106" width="118" height="12" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="98" y1="118" x2="98" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="184" y1="118" x2="184" y2="174" stroke="${frame}" stroke-width="5.5"/>
          ${rigMuscle([[154, 72], [154, 72]], [[174, 106], [174, 106]], 4.4, 4.6, 3.4, 1, '#52525b', dur)}
          ${rigMuscle([[96, 86], [96, 86]], [[118, 104], [118, 104]], 7.2, 7, 4.8, 1, '#52525b', dur)}
          ${rigMuscle([[92, 86], [92, 86]], [[80, 128], [80, 128]], 7.4, 7.2, 4.8, 1, body, dur)}
          ${rigMuscle([[80, 128], [80, 128]], [[74, 169], [74, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigShoe([[74, 169], [74, 169]], 1, dur)}
          ${rigHead([[184, 62], [184, 62]], body, 1, dur)}
          ${rigMuscle([[166, 70], [166, 70]], [[96, 86], [96, 86]], 10, 10.6, 8.2, 1, hot, dur)}
          <line x1="164" y1="136" x2="140" y2="92" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.2, 6, 4.2, -1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 9.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'seated-cable-row') {
      const hd = [[86, 52], [82, 54]];
      const sh = [[92, 68], [86, 70]];
      const hp = [[94, 118], [94, 118]];
      const el = [[126, 88], [64, 96]];
      const wr = [[166, 94], [108, 102]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="64" y="124" width="124" height="12" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="78" y1="136" x2="78" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="176" y1="136" x2="176" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="196" y1="98" x2="212" y2="132" stroke="${bench}" stroke-width="8" stroke-linecap="round"/>
          <line x1="226" y1="16" x2="226" y2="174" stroke="${frame}" stroke-width="6"/>
          <rect x="219" y="54" width="14" height="34" rx="2" fill="#2d2d36"/>
          ${rigMuscle(hp, [[146, 110], [146, 110]], 7.8, 7.6, 5, 1, body, dur)}
          ${rigMuscle([[146, 110], [146, 110]], [[196, 114], [196, 114]], 5, 5.6, 3.6, 1, body, dur)}
          ${rigShoe([[198, 114], [198, 114]], 1, dur)}
          ${rigMuscle(sh, hp, 10.5, 11, 8.4, 1, hot, dur)}
          ${rigHead(hd, body, 1, dur)}
          ${rigLine([[224, 104], [224, 104]], wr, '#686875', 1.8, dur)}
          <line x1="166" y1="94" x2="108" y2="102" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.2, 5.8, 4, -1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'straight-arm-pulldown') {
      const sh = [[112, 62], [112, 62]];
      const wr = [[176, 36], [108, 114]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="208" y1="10" x2="208" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="208" y1="10" x2="180" y2="10" stroke="${frame}" stroke-width="5"/>
          <rect x="201" y="64" width="14" height="36" rx="2" fill="#2d2d36"/>
          ${rigHead([[102, 44], [102, 44]], body, 1, dur)}
          ${rigMuscle([[108, 60], [108, 60]], [[86, 108], [86, 108]], 10.5, 11, 8.2, 1, hot, dur)}
          ${rigMuscle([[86, 108], [86, 108]], [[92, 138], [92, 138]], 7.6, 7.2, 4.8, 1, body, dur)}
          ${rigMuscle([[92, 138], [92, 138]], [[86, 169], [86, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigShoe([[86, 169], [86, 169]], 1, dur)}
          <path d="M176,36 Q168,94 108,114" fill="none" stroke="rgba(255,59,78,0.32)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigLine([[182, 12], [182, 12]], wr, '#686875', 1.8, dur)}
          ${rigMuscle(sh, wr, 5, 5.2, 3.4, 1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'ab-wheel-rollout') {
      const sh = [[116, 108], [62, 146]];
      const hd = [[104, 92], [50, 134]];
      const hp = [[164, 116], [134, 148]];
      const wr = [[114, 162], [44, 162]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="28" y1="170" x2="246" y2="170" stroke="${frame}" stroke-width="3"/>
          ${rigMuscle(hp, [[164, 164], [164, 164]], 7.5, 7, 4.8, 1, body, dur)}
          ${rigMuscle([[164, 164], [164, 164]], [[212, 166], [212, 166]], 4.8, 5.2, 3.4, 1, body, dur)}
          ${rigMuscle(sh, hp, 9.2, 9.6, 8, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.6, 4.8, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 9, dur)}
        </svg>`;
    }

    if (opts.exId === 'cable-woodchopper') {
      const shL = [[124, 48], [132, 52]];
      const shR = [[164, 48], [166, 52]];
      const wr = [[82, 42], [184, 110]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="44" y1="12" x2="44" y2="174" stroke="${frame}" stroke-width="6"/>
          <rect x="37" y="64" width="14" height="36" rx="2" fill="#2d2d36"/>
          ${frontStandingBody(144, uid, '', dur)}
          <path d="M126,74 Q144,80 162,74 L158,98 Q144,102 130,98 Z" fill="rgba(255,46,66,0.44)" stroke="#ff3b4e" stroke-width="1.35"/>
          <line x1="82" y1="42" x2="184" y2="110" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigLine([[46, 22], [46, 22]], wr, '#686875', 1.8, dur)}
          ${rigMuscle(shL, wr, 4.6, 4.8, 3.2, 1, limb, dur)}
          ${rigMuscle(shR, wr, 4.6, 4.8, 3.2, -1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'pallof-press') {
      const shL = [[124, 48], [124, 48]];
      const shR = [[164, 48], [164, 48]];
      const wr = [[144, 72], [182, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="48" y1="12" x2="48" y2="174" stroke="${frame}" stroke-width="6"/>
          <rect x="41" y="92" width="14" height="34" rx="2" fill="#2d2d36"/>
          ${frontStandingBody(144, uid, '', dur)}
          <rect x="128" y="72" width="32" height="24" rx="5" fill="rgba(255,46,66,0.44)" stroke="#ff3b4e" stroke-width="1.35" class="anim-pulse"/>
          <line x1="144" y1="72" x2="182" y2="72" stroke="rgba(255,59,78,0.36)" stroke-width="1.8" stroke-dasharray="3 4"/>
          ${rigLine([[50, 72], [50, 72]], wr, '#686875', 1.8, dur)}
          ${rigMuscle(shL, wr, 4.6, 4.8, 3.2, 1, limb, dur)}
          ${rigMuscle(shR, wr, 4.6, 4.8, 3.2, -1, limb, dur)}
          ${rigJoint(wr, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'front-squat') {
      const hd = [[136, 30], [134, 72]];
      const sh = [[134, 46], [130, 88]];
      const hp = [[138, 96], [148, 126]];
      const kn = [[132, 134], [100, 126]];
      const an = [[134, 169], [134, 169]];
      const el = [[104, 52], [100, 92]];
      const wr = [[124, 48], [122, 90]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigMuscle(hp, kn, 8.2, 9.2, 5.4, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 10, 9.4, 8.2, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, el, 4.6, 5, 3.6, 1, limb, dur)}
          ${rigMuscle(el, wr, 3.8, 4.2, 3, 1, limb, dur)}
          ${rigPlate(wr, 13, dur)}
        </svg>`;
    }

    if (opts.exId === 'bulgarian-split-squat') {
      const hd = [[134, 30], [134, 62]];
      const sh = [[134, 46], [134, 78]];
      const hp = [[136, 94], [136, 122]];
      const knF = [[110, 130], [88, 126]];
      const anF = [[98, 169], [94, 169]];
      const knB = [[164, 134], [160, 158]];
      const anB = [[182, 148], [190, 148]];
      const wr = [[134, 114], [134, 142]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="176" y="146" width="46" height="28" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, knB, 7, 7, 4.8, 1, '#52525b', dur)}
          ${rigMuscle(knB, anB, 4.8, 5.2, 3.6, 1, '#52525b', dur)}
          ${rigMuscle(hp, knF, 7.8, 8.6, 5.2, 1, hot, dur)}
          ${rigMuscle(knF, anF, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(anF, -1, dur)}
          ${rigMuscle(sh, hp, 9.5, 8.8, 7.8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.4, 4.6, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'leg-press') {
      const kn = [[130, 88], [164, 92]];
      const an = [[180, 68], [216, 48]];
      const pTop = [[178, 44], [214, 24]];
      const pBot = [[192, 86], [228, 66]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="110" y1="142" x2="246" y2="38" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <polyline points="62,92 94,142 134,142" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="90" y1="142" x2="90" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="212" y1="68" x2="212" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[62, 74], [62, 74]], body, 1, dur)}
          ${rigMuscle([[74, 92], [74, 92]], [[104, 134], [104, 134]], 10, 9.5, 8.5, 0, body, dur)}
          <line x1="180" y1="68" x2="216" y2="48" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle([[104, 134], [104, 134]], kn, 8.4, 9.2, 5.4, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigLine(pTop, pBot, '#6d6d7b', 6.5, dur)}
          ${rigPlate(pTop, 9, dur)}
        </svg>`;
    }

    if (opts.exId === 'leg-extension') {
      const kn = [[144, 116], [144, 116]];
      const an = [[144, 164], [198, 118]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <polyline points="80,66 96,122 150,122" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="100" y1="122" x2="100" y2="172" stroke="${frame}" stroke-width="5.5"/>
          <line x1="144" y1="122" x2="144" y2="172" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[98, 48], [98, 48]], body, 1, dur)}
          ${rigMuscle([[98, 66], [98, 66]], [[102, 114], [102, 114]], 10, 9.5, 8.5, 0, body, dur)}
          ${rigMuscle([[102, 114], [102, 114]], kn, 8.2, 8.8, 5.4, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigJoint(an, 6, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'hack-squat') {
      const hd = [[116, 44], [90, 92]];
      const sh = [[112, 60], [86, 108]];
      const hp = [[86, 104], [60, 146]];
      const kn = [[126, 128], [106, 126]];
      const an = [[118, 165], [118, 165]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="134" y1="24" x2="54" y2="168" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="94" y1="168" x2="144" y2="154" stroke="${bench}" stroke-width="9" stroke-linecap="round"/>
          <line x1="136" y1="158" x2="136" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigLine([[108, 42], [82, 90]], [[74, 104], [48, 152]], bench, 10, dur)}
          ${rigPlate([[120, 44], [94, 92]], 10, dur)}
          ${rigMuscle(hp, kn, 8.4, 9.2, 5.4, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigMuscle(sh, hp, 9.8, 9.2, 8.2, 1, body, dur)}
          ${rigHead(hd, body, 1, dur)}
        </svg>`;
    }

    if (opts.exId === 'seated-leg-curl') {
      const kn = [[152, 118], [152, 118]];
      const an = [[206, 118], [156, 164]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <polyline points="86,68 102,122 154,122" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="122" x2="106" y2="172" stroke="${frame}" stroke-width="5.5"/>
          <line x1="154" y1="122" x2="154" y2="172" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[102, 50], [102, 50]], body, 1, dur)}
          ${rigMuscle([[104, 68], [104, 68]], [[106, 114], [106, 114]], 10, 9.5, 8.5, 0, body, dur)}
          ${rigMuscle([[106, 114], [106, 114]], kn, 8.2, 9, 5.4, -1, hot, dur)}
          <circle cx="144" cy="105" r="7" fill="#32323d" stroke="#525260" stroke-width="1.2"/>
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, -1, limb, dur)}
          ${rigJoint(an, 6, '#ff3b4e', dur)}
        </svg>`;
    }

    if (opts.exId === 'back-extension') {
      const hd = [[72, 140], [72, 62]];
      const sh = [[82, 128], [84, 76]];
      const hp = [[124, 102], [124, 102]];
      const kn = [[148, 128], [148, 128]];
      const an = [[172, 154], [172, 154]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="108" y1="174" x2="132" y2="108" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="108" y1="174" x2="188" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="138" y1="174" x2="168" y2="148" stroke="${frame}" stroke-width="5"/>
          <circle cx="124" cy="108" r="8" fill="${bench}" stroke="#3a3a44" stroke-width="1.2"/>
          <circle cx="168" cy="148" r="6" fill="#32323d" stroke="#525260" stroke-width="1.2"/>
          ${rigMuscle(hp, kn, 8, 8.6, 5.2, -1, hot, dur)}
          ${rigMuscle(kn, an, 5, 5.6, 3.6, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          <path d="M72,140 Q62,100 72,62" fill="none" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, hp, 9.8, 9.4, 8, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
        </svg>`;
    }

    if (opts.exId === 'nordic-hamstring-curl') {
      const hd = [[154, 42], [44, 134]];
      const sh = [[154, 58], [60, 138]];
      const hp = [[158, 110], [110, 148]];
      const kn = [[162, 162], [162, 162]];
      const an = [[212, 162], [212, 162]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="36" y1="170" x2="236" y2="170" stroke="${frame}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="212" cy="154" r="7.5" fill="#32323d" stroke="#525260" stroke-width="1.2"/>
          <path d="M154,42 Q88,58 44,134" fill="none" stroke="rgba(255,59,78,0.32)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, -1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(hp, kn, 8.2, 9, 5.4, -1, hot, dur)}
          ${rigMuscle(sh, hp, 9.8, 9.2, 8.2, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
        </svg>`;
    }

    if (opts.exId === 'standing-calf-raise') {
      const hd = [[140, 38], [140, 22]];
      const sh = [[140, 56], [140, 40]];
      const hp = [[140, 104], [140, 88]];
      const kn = [[140, 134], [140, 118]];
      const an = [[140, 162], [140, 144]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="88" y1="14" x2="88" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="192" y1="14" x2="192" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="88" y1="18" x2="192" y2="18" stroke="${frame}" stroke-width="5"/>
          <rect x="108" y="158" width="64" height="16" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigLine([[118, 48], [118, 32]], [[162, 48], [162, 32]], '#32323d', 8, dur)}
          ${rigMuscle(hp, kn, 7.8, 8.2, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.6, 3.6, -1, hot, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigMuscle(sh, hp, 10, 9.5, 8.5, 0, body, dur)}
          ${rigHead(hd, body, 1, dur)}
        </svg>`;
    }

    if (opts.exId === 'seated-calf-raise') {
      const kn = [[154, 118], [154, 104]];
      const an = [[156, 164], [156, 144]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="74" y="122" width="52" height="12" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="94" y1="134" x2="94" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <rect x="136" y="158" width="44" height="16" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="156" y1="174" x2="210" y2="174" stroke="${frame}" stroke-width="4.5"/>
          <line x1="204" y1="100" x2="204" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[94, 52], [94, 52]], body, 1, dur)}
          ${rigMuscle([[94, 68], [94, 68]], [[98, 114], [98, 114]], 10, 9.5, 8.5, 0, body, dur)}
          ${rigMuscle([[98, 114], [98, 114]], kn, 8, 8.4, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.6, 3.6, -1, hot, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigLine([[138, 106], [138, 92]], [[206, 114], [206, 104]], '#52525f', 6, dur)}
          ${rigPlate([[198, 116], [198, 106]], 10, dur)}
        </svg>`;
    }

    if (opts.exId === 'leg-press-calf') {
      const kn = [[154, 98], [156, 96]];
      const an = [[198, 66], [210, 56]];
      const pTop = [[194, 42], [206, 32]];
      const pBot = [[208, 82], [220, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="110" y1="142" x2="246" y2="38" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <polyline points="62,92 94,142 134,142" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="90" y1="142" x2="90" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[62, 74], [62, 74]], body, 1, dur)}
          ${rigMuscle([[74, 92], [74, 92]], [[104, 134], [104, 134]], 10, 9.5, 8.5, 0, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], kn, 8, 8.4, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.6, 3.6, -1, hot, dur)}
          ${rigLine(pTop, pBot, '#6d6d7b', 6.5, dur)}
          ${rigPlate(pTop, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'single-leg-calf') {
      const hd = [[136, 38], [136, 22]];
      const sh = [[136, 56], [136, 40]];
      const hp = [[136, 104], [136, 88]];
      const kn = [[136, 134], [136, 118]];
      const an = [[136, 162], [136, 144]];
      const knB = [[148, 126], [148, 110]];
      const anB = [[166, 112], [166, 96]];
      const wrR = [[154, 102], [154, 86]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="88" y1="54" x2="88" y2="174" stroke="${frame}" stroke-width="5"/>
          <rect x="110" y="156" width="52" height="18" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, knB, 6.8, 6.8, 4.6, 1, '#52525b', dur)}
          ${rigMuscle(knB, anB, 4.6, 5.2, 3.4, -1, '#52525b', dur)}
          ${rigMuscle(hp, kn, 7.8, 8.2, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.6, 3.6, -1, hot, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigMuscle(sh, hp, 10, 9.5, 8.5, 0, body, dur)}
          ${rigHead(hd, body, 1, dur)}
          ${rigMuscle([[124, 58], [124, 42]], [[90, 74], [90, 68]], 4.4, 4.6, 3.2, -1, '#52525b', dur)}
          ${rigMuscle([[148, 58], [148, 42]], wrR, 4.6, 4.8, 3.4, 1, limb, dur)}
          ${rigPlate(wrR, 8.5, dur)}
        </svg>`;
    }

    if (opts.exId === 'donkey-calf-raise') {
      const hd = [[74, 72], [74, 62]];
      const sh = [[92, 82], [92, 72]];
      const hp = [[158, 86], [158, 72]];
      const kn = [[158, 126], [158, 112]];
      const an = [[158, 162], [158, 144]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="52" y="96" width="44" height="78" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <rect x="136" y="156" width="46" height="18" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, kn, 8, 8.4, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.6, 3.6, -1, hot, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 10, 9.5, 8.2, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, [[82, 98], [82, 94]], 4.4, 4.6, 3.4, 1, limb, dur)}
        </svg>`;
    }

    if (opts.exId === 'tiptoe-farmer-walk') {
      const shL = [[119, 36], [119, 34]];
      const shR = [[161, 36], [161, 34]];
      const wrL = [[106, 106], [106, 104]];
      const wrR = [[174, 106], [174, 104]];
      const knL = [[129, 118], [133, 116]];
      const anL = [[120, 154], [132, 152]];
      const knR = [[151, 116], [147, 118]];
      const anR = [[160, 152], [148, 154]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[140, 18], [140, 16]], body, 1, dur)}
          ${rigMuscle([[140, 34], [140, 32]], [[140, 84], [140, 82]], 18, 14, 10.5, 0, body, dur)}
          ${rigMuscle([[132, 84], [132, 82]], knL, 7.2, 7, 4.6, 1, body, dur)}
          ${rigMuscle(knL, anL, 5.2, 7.4, 3.6, -1, hot, dur)}
          ${rigMuscle([[148, 84], [148, 82]], knR, 7.2, 7, 4.6, -1, body, dur)}
          ${rigMuscle(knR, anR, 5.2, 7.4, 3.6, 1, hot, dur)}
          ${rigShoe(anL, -1, dur)}
          ${rigShoe(anR, 1, dur)}
          ${rigMuscle(shL, wrL, 4.6, 4.8, 3.4, 1, limb, dur)}
          ${rigMuscle(shR, wrR, 4.6, 4.8, 3.4, -1, limb, dur)}
          ${rigPlate(wrL, 9.5, dur)}
          ${rigPlate(wrR, 9.5, dur)}
        </svg>`;
    }

    if (demo === 'incline') {
      const sh = [[98, 86], [98, 86]];
      const el = [[100, 56], [82, 92]];
      const wr = [[102, 26], [98, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <polyline points="56,74 128,124 188,124" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="82" y1="94" x2="82" y2="174" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="176" y1="124" x2="176" y2="174" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          ${rigHead([[69, 60], [69, 60]], body, 1, dur)}
          ${rigMuscle([[80, 74], [80, 74]], [[128, 114], [128, 114]], 8.5, 9, 6.8, 1, body, dur)}
          <path d="M84 72 Q103 70 115 92 L91 92 Z" fill="rgba(255,46,66,0.36)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigMuscle([[129, 115], [129, 115]], [[166, 134], [166, 134]], 7.4, 7.2, 5, 1, body, dur)}
          ${rigMuscle([[166, 134], [166, 134]], [[178, 169], [178, 169]], 5, 5.8, 3.6, 1, body, dur)}
          ${rigShoe([[178, 169], [178, 169]], 1, dur)}
          <line x1="102" y1="26" x2="98" y2="62" stroke="rgba(255,59,78,0.35)" stroke-width="1.8" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.2, 6, 4, 1, limb, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigPlate(wr, 10.5, dur)}
        </svg>`;
    }

    if (demo === 'pushdown') {
      const sh = [[112, 52], [112, 52]];
      const el = [[126, 86], [126, 86]];
      const wr = [[158, 62], [134, 128]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="184" y1="10" x2="184" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="184" y1="10" x2="148" y2="10" stroke="${frame}" stroke-width="5"/>
          <rect x="177" y="64" width="14" height="36" rx="2" fill="#2d2d36"/>
          ${rigHead([[110, 26], [110, 26]], body, 1, dur)}
          ${rigMuscle([[110, 44], [110, 44]], [[110, 96], [110, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[108, 96], [108, 96]], [[102, 134], [102, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[102, 134], [102, 134]], [[99, 169], [99, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[113, 96], [113, 96]], [[122, 134], [122, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[122, 134], [122, 134]], [[124, 169], [124, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[99, 169], [99, 169]], 1, dur)}
          ${rigShoe([[124, 169], [124, 169]], 1, dur)}
          ${rigLine([[152, 12], [152, 12]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, el, 5.8, 7, 4.4, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.4, 4.8, 3.1, 1, limb, dur)}
          ${rigJoint(wr, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'dip') {
      const hd = [[140, 24], [140, 48]];
      const sh = [[140, 44], [140, 68]];
      const hp = [[140, 94], [140, 118]];
      const kn = [[140, 134], [140, 156]];
      const el = [[116, 66], [106, 68]];
      const wr = [[114, 92], [114, 92]];
      const elR = [[164, 66], [174, 68]];
      const wrR = [[166, 92], [166, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="78" y1="92" x2="202" y2="92" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="90" y1="92" x2="90" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="190" y1="92" x2="190" y2="174" stroke="${frame}" stroke-width="5"/>
          ${rigHead(hd, body, 1, dur)}
          ${rigMuscle(sh, hp, 16, 13, 10.5, 0, body, dur)}
          ${rigMuscle(hp, kn, 8.5, 7.5, 4.8, 0, body, dur)}
          ${rigMuscle(sh, el, 5.2, 6.2, 4.2, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigMuscle(sh, elR, 5.2, 6.2, 4.2, 1, hot, dur)}
          ${rigMuscle(elR, wrR, 4.2, 4.6, 3.2, -1, limb, dur)}
        </svg>`;
    }

    if (demo === 'ohp') {
      const shL = [[119, 48], [119, 48]];
      const shR = [[161, 48], [161, 48]];
      const elL = [[111, 74], [111, 32]];
      const elR = [[169, 74], [169, 32]];
      const wrL = [[110, 46], [110, 12]];
      const wrR = [[170, 46], [170, 12]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${frontStandingBody(140, uid, 'shoulders', dur)}
          ${rigMuscle(shL, elL, 4.8, 5.2, 3.8, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 3.8, 4.2, 3, 1, limb, dur)}
          ${rigMuscle(shR, elR, 4.8, 5.2, 3.8, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 3.8, 4.2, 3, -1, limb, dur)}
          ${rigLine([[82, 46], [82, 12]], [[198, 46], [198, 12]], steel, 3.5, dur)}
          ${rigPlate([[80, 46], [80, 12]], 10, dur)}
          ${rigPlate([[200, 46], [200, 12]], 10, dur)}
        </svg>`;
    }

    if (demo === 'lateral') {
      const shL = [[119, 48], [119, 48]];
      const shR = [[161, 48], [161, 48]];
      const wrL = [[109, 98], [64, 52]];
      const wrR = [[171, 98], [216, 52]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${frontStandingBody(140, uid, 'shoulders', dur)}
          <path d="M108,98 Q74,84 64,52" fill="none" stroke="rgba(255,59,78,0.28)" stroke-width="1.5" stroke-dasharray="3 4"/>
          <path d="M172,98 Q206,84 216,52" fill="none" stroke="rgba(255,59,78,0.28)" stroke-width="1.5" stroke-dasharray="3 4"/>
          ${rigMuscle(shL, wrL, 4.8, 5, 3.2, 1, limb, dur)}
          ${rigMuscle(shR, wrR, 4.8, 5, 3.2, -1, limb, dur)}
          ${rigPlate(wrL, 7.5, dur)}
          ${rigPlate(wrR, 7.5, dur)}
        </svg>`;
    }

    if (demo === 'facepull') {
      const sh = [[168, 48], [168, 48]];
      const el = [[126, 52], [176, 40]];
      const wr = [[90, 40], [154, 24]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="34" y1="10" x2="34" y2="174" stroke="${frame}" stroke-width="6"/>
          ${rigHead([[174, 25], [174, 25]], body, -1, dur)}
          ${rigMuscle([[170, 44], [170, 44]], [[170, 96], [170, 96]], 11.5, 10.5, 9, 0, body, dur)}
          ${rigMuscle([[166, 96], [166, 96]], [[152, 134], [152, 134]], 7.4, 7, 4.6, -1, body, dur)}
          ${rigMuscle([[152, 134], [152, 134]], [[150, 169], [150, 169]], 4.6, 5.4, 3.4, -1, body, dur)}
          ${rigMuscle([[176, 96], [176, 96]], [[188, 134], [188, 134]], 7.4, 7, 4.6, 1, body, dur)}
          ${rigMuscle([[188, 134], [188, 134]], [[194, 169], [194, 169]], 4.6, 5.4, 3.4, 1, body, dur)}
          ${rigShoe([[150, 169], [150, 169]], -1, dur)}
          ${rigShoe([[194, 169], [194, 169]], -1, dur)}
          <circle cx="168" cy="48" r="7.5" fill="rgba(255,46,66,0.36)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigLine([[36, 38], [36, 38]], wr, '#62626d', 1.8, dur)}
          ${rigMuscle(sh, el, 5, 5.5, 4, -1, limb, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigJoint(wr, 5.2, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'wrist') {
      const wr = [[154, 96], [154, 96]];
      const hd = [[186, 114], [182, 72]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="44" y="106" width="118" height="12" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="66" y1="118" x2="66" y2="174" stroke="${frame}" stroke-width="6"/>
          <line x1="146" y1="118" x2="146" y2="174" stroke="${frame}" stroke-width="6"/>
          ${rigMuscle([[64, 95], [64, 95]], [[154, 96], [154, 96]], 8.5, 9, 5.2, 1, hot, dur)}
          ${rigMuscle(wr, hd, 4.5, 5, 3.8, 1, limb, dur)}
          ${rigPlate(hd, 12, dur)}
        </svg>`;
    }

    if (demo === 'pullup') {
      const shL = [[120, 74], [120, 42]];
      const shR = [[160, 74], [160, 42]];
      const elL = [[104, 48], [94, 62]];
      const elR = [[176, 48], [186, 62]];
      const wrL = [[98, 20], [98, 20]];
      const wrR = [[182, 20], [182, 20]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="68" y1="20" x2="212" y2="20" stroke="${steel}" stroke-width="4.5" stroke-linecap="round"/>
          ${rigMuscle(wrL, elL, 3.8, 4.6, 4.2, 1, limb, dur)}
          ${rigMuscle(elL, shL, 4.2, 5.4, 5, 1, limb, dur)}
          ${rigMuscle(wrR, elR, 3.8, 4.6, 4.2, -1, limb, dur)}
          ${rigMuscle(elR, shR, 4.2, 5.4, 5, -1, limb, dur)}
          ${rigHead([[140, 56], [140, 24]], body, 1, dur)}
          ${rigMuscle([[140, 72], [140, 40]], [[140, 122], [140, 90]], 19, 15, 11, 0, hot, dur)}
          ${rigMuscle([[132, 122], [132, 90]], [[130, 166], [130, 134]], 7, 6.8, 4.2, 0, body, dur)}
          ${rigMuscle([[148, 122], [148, 90]], [[150, 166], [150, 134]], 7, 6.8, 4.2, 0, body, dur)}
        </svg>`;
    }

    if (demo === 'row') {
      const sh = [[104, 76], [104, 76]];
      const el = [[102, 108], [128, 72]];
      const wr = [[104, 140], [124, 104]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[84, 62], [84, 62]], body, -1, dur)}
          ${rigMuscle([[94, 74], [94, 74]], [[156, 102], [156, 102]], 10, 11, 8.5, 1, hot, dur)}
          ${rigMuscle([[154, 102], [154, 102]], [[146, 136], [146, 136]], 7.8, 7.6, 5, 1, body, dur)}
          ${rigMuscle([[146, 136], [146, 136]], [[156, 169], [156, 169]], 5, 5.8, 3.8, 1, body, dur)}
          ${rigShoe([[156, 169], [156, 169]], -1, dur)}
          ${rigMuscle(sh, el, 5.2, 6, 4.2, -1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 12.5, dur)}
        </svg>`;
    }

    if (demo === 'crunch') {
      const hd = [[108, 48], [104, 96]];
      const sh = [[116, 66], [116, 106]];
      const hp = [[134, 124], [134, 124]];
      const wr = [[104, 52], [102, 102]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="82" y1="10" x2="82" y2="174" stroke="${frame}" stroke-width="6"/>
          ${rigMuscle([[134, 124], [134, 124]], [[166, 158], [166, 158]], 8, 7.5, 5.2, 1, body, dur)}
          ${rigMuscle([[166, 158], [166, 158]], [[198, 168], [198, 168]], 5.2, 5.8, 3.8, 1, body, dur)}
          ${rigLine([[84, 14], [84, 14]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, hp, 9.5, 10.5, 8.5, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.5, 5, 3.4, 1, limb, dur)}
        </svg>`;
    }

    if (demo === 'legraise') {
      const hp = [[134, 98], [134, 90]];
      const kn = [[134, 132], [96, 84]];
      const an = [[134, 166], [68, 80]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="92" y1="14" x2="176" y2="14" stroke="${steel}" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M134,164 Q82,140 68,80" fill="none" stroke="rgba(255,59,78,0.28)" stroke-width="1.5" stroke-dasharray="3 4"/>
          ${rigMuscle([[134, 14], [134, 14]], [[134, 48], [134, 48]], 4, 4.6, 4.2, 1, limb, dur)}
          ${rigHead([[134, 34], [134, 34]], body, -1, dur)}
          ${rigMuscle([[134, 48], [134, 48]], [[134, 96], [134, 96]], 10, 9.5, 8.5, 0, hot, dur)}
          ${rigMuscle(hp, kn, 7.5, 7.4, 4.8, 1, limb, dur)}
          ${rigMuscle(kn, an, 4.8, 5.4, 3.4, 1, limb, dur)}
        </svg>`;
    }

    if (demo === 'plank') {
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[62, 108], [62, 108]], body, -1, dur)}
          ${rigMuscle([[74, 114], [74, 114]], [[158, 124], [158, 124]], 9.5, 9, 8, 0, body, dur)}
          ${rigMuscle([[158, 124], [158, 124]], [[218, 146], [218, 146]], 7.5, 7, 4.4, 0, body, dur)}
          <rect x="96" y="114" width="46" height="12" rx="6" fill="rgba(255,46,66,0.36)" stroke="#ff3b4e" stroke-width="1.35" class="anim-pulse"/>
          <polyline points="78,118 76,144 98,144" fill="none" stroke="${limb}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigShoe([[218, 169], [218, 169]], -1, dur)}
        </svg>`;
    }

    if (demo === 'lunge') {
      const hd = [[136, 30], [136, 62]];
      const sh = [[136, 46], [136, 78]];
      const hp = [[136, 94], [136, 122]];
      const knF = [[110, 130], [88, 126]];
      const anF = [[98, 169], [94, 169]];
      const knB = [[164, 134], [160, 158]];
      const anB = [[182, 148], [190, 148]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="176" y="146" width="46" height="28" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, knB, 7, 7, 4.8, 1, '#52525b', dur)}
          ${rigMuscle(knB, anB, 4.8, 5.2, 3.6, 1, '#52525b', dur)}
          ${rigMuscle(hp, knF, 7.8, 8.6, 5.2, 1, hot, dur)}
          ${rigMuscle(knF, anF, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(anF, -1, dur)}
          ${rigMuscle(sh, hp, 9.5, 8.8, 7.8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
        </svg>`;
    }

    if (demo === 'rdl') {
      const hd = [[132, 32], [78, 66]];
      const sh = [[132, 50], [92, 74]];
      const hp = [[138, 98], [158, 100]];
      const kn = [[136, 134], [138, 134]];
      const an = [[134, 169], [134, 169]];
      const wr = [[126, 108], [108, 134]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="126" y1="108" x2="108" y2="134" stroke="rgba(255,59,78,0.32)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(hp, kn, 8, 8.8, 5.2, -1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 9.8, 9, 8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.6, 5, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 12.5, dur)}
        </svg>`;
    }

    if (demo === 'deadlift') {
      const hd = [[132, 76], [134, 32]];
      const sh = [[130, 88], [134, 48]];
      const hp = [[158, 112], [136, 98]];
      const kn = [[120, 128], [134, 134]];
      const an = [[134, 169], [134, 169]];
      const wr = [[126, 154], [132, 108]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigMuscle(hp, kn, 8, 8.6, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 10, 9.2, 8.2, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.8, 5, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 14, dur)}
        </svg>`;
    }

    if (demo === 'hipthrust') {
      const hd = [[72, 78], [74, 82]];
      const sh = [[82, 96], [84, 96]];
      const hp = [[136, 142], [140, 100]];
      const kn = [[180, 114], [184, 100]];
      const an = [[184, 169], [184, 169]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="42" y="98" width="44" height="76" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="136" y1="142" x2="140" y2="100" stroke="rgba(255,59,78,0.34)" stroke-width="1.6" stroke-dasharray="3 4"/>
          ${rigMuscle(hp, kn, 7.8, 8.4, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigMuscle(sh, hp, 9.8, 9, 8.2, 1, hot, dur)}
          ${rigHead(hd, body, 1, dur)}
          ${rigPlate(hp, 12.5, dur)}
        </svg>`;
    }

    if (demo === 'calf') {
      const hd = [[140, 38], [140, 22]];
      const sh = [[140, 56], [140, 40]];
      const hp = [[140, 104], [140, 88]];
      const kn = [[140, 134], [140, 118]];
      const an = [[140, 162], [140, 144]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <rect x="92" y="156" width="96" height="18" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, kn, 7.8, 8.2, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 7.4, 3.6, -1, hot, dur)}
          ${rigMuscle(sh, hp, 10, 9.5, 8.5, 0, body, dur)}
          ${rigHead(hd, body, 1, dur)}
        </svg>`;
    }

    if (demo === 'bench') {
      const sh = [[116, 112], [116, 112]];
      const el = [[116, 134], [116, 90]];
      const wr = [[116, 102], [116, 54]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="68" y1="126" x2="188" y2="126" stroke="${bench}" stroke-width="11" stroke-linecap="round"/>
          <line x1="88" y1="126" x2="88" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="172" y1="126" x2="172" y2="174" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[64, 114], [64, 114]], body, 1, dur)}
          ${rigMuscle([[82, 116], [82, 116]], [[144, 116], [144, 116]], 9.5, 9.5, 8, 1, hot, dur)}
          ${rigMuscle([[144, 116], [144, 116]], [[182, 134], [182, 134]], 7.2, 7, 4.8, 1, body, dur)}
          ${rigMuscle([[182, 134], [182, 134]], [[188, 169], [188, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigShoe([[188, 169], [188, 169]], 1, dur)}
          <line x1="116" y1="102" x2="116" y2="54" stroke="rgba(255,59,78,0.34)" stroke-width="1.8" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5, 5.6, 3.8, 1, limb, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigPlate(wr, 12, dur)}
        </svg>`;
    }

    if (demo === 'fly') {
      const shL = [[118, 52], [118, 52]];
      const shR = [[162, 52], [162, 52]];
      const wrL = [[58, 54], [130, 88]];
      const wrR = [[222, 54], [150, 88]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="36" y1="14" x2="36" y2="174" stroke="${frame}" stroke-width="5"/>
          <line x1="244" y1="14" x2="244" y2="174" stroke="${frame}" stroke-width="5"/>
          ${frontStandingBody(140, uid, '', dur)}
          <path d="M116,56 Q140,66 164,56 L160,82 Q140,86 120,82 Z" fill="rgba(255,46,66,0.36)" stroke="#ff3b4e" stroke-width="1.35"/>
          ${rigLine([[38, 42], [38, 42]], wrL, '#62626d', 1.7, dur)}
          ${rigLine([[242, 42], [242, 42]], wrR, '#62626d', 1.7, dur)}
          ${rigMuscle(shL, wrL, 4.8, 5.2, 3.4, 1, limb, dur)}
          ${rigMuscle(shR, wrR, 4.8, 5.2, 3.4, -1, limb, dur)}
          ${rigJoint(wrL, 5, '#ff3b4e', dur)}
          ${rigJoint(wrR, 5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'curl') {
      const sh = [[114, 52], [114, 52]];
      const el = [[118, 86], [122, 86]];
      const wr = [[120, 122], [152, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigHead([[112, 26], [112, 26]], body, 1, dur)}
          ${rigMuscle([[112, 44], [112, 44]], [[112, 96], [112, 96]], 11, 10, 8.5, 0, body, dur)}
          ${rigMuscle([[110, 96], [110, 96]], [[104, 134], [104, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[104, 134], [104, 134]], [[102, 169], [102, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigMuscle([[116, 96], [116, 96]], [[124, 134], [124, 134]], 7.5, 7.2, 4.6, 1, body, dur)}
          ${rigMuscle([[124, 134], [124, 134]], [[126, 169], [126, 169]], 4.6, 5.6, 3.4, 1, body, dur)}
          ${rigShoe([[102, 169], [102, 169]], 1, dur)}
          ${rigShoe([[126, 169], [126, 169]], 1, dur)}
          ${rigMuscle(sh, el, 5.8, 7.4, 4.4, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.1, 1, limb, dur)}
          ${rigPlate(wr, 9.5, dur)}
        </svg>`;
    }

    if (demo === 'skullcrusher') {
      const sh = [[102, 112], [102, 112]];
      const el = [[102, 78], [102, 74]];
      const wr = [[74, 96], [102, 38]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="72" y1="126" x2="188" y2="126" stroke="${bench}" stroke-width="11" stroke-linecap="round"/>
          <line x1="90" y1="126" x2="90" y2="174" stroke="${frame}" stroke-width="5.5"/>
          <line x1="172" y1="126" x2="172" y2="174" stroke="${frame}" stroke-width="5.5"/>
          ${rigHead([[64, 114], [64, 114]], body, 1, dur)}
          ${rigMuscle([[82, 116], [82, 116]], [[144, 116], [144, 116]], 9.2, 9.2, 8, 1, body, dur)}
          ${rigMuscle([[144, 116], [144, 116]], [[182, 134], [182, 134]], 7.2, 7, 4.8, 1, body, dur)}
          ${rigMuscle([[182, 134], [182, 134]], [[188, 169], [188, 169]], 4.8, 5.4, 3.6, 1, body, dur)}
          ${rigShoe([[188, 169], [188, 169]], 1, dur)}
          ${rigMuscle(sh, el, 5.6, 7, 4.2, -1, hot, dur)}
          ${rigMuscle(el, wr, 4, 4.4, 3, 1, limb, dur)}
          ${rigPlate(wr, 10, dur)}
        </svg>`;
    }

    if (demo === 'pulldown') {
      const shL = [[120, 68], [120, 68]];
      const shR = [[160, 68], [160, 68]];
      const elL = [[94, 34], [96, 86]];
      const elR = [[186, 34], [184, 86]];
      const wrL = [[98, 16], [98, 60]];
      const wrR = [[182, 16], [182, 60]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          <line x1="88" y1="130" x2="192" y2="130" stroke="${bench}" stroke-width="10" stroke-linecap="round"/>
          ${rigHead([[140, 44], [140, 44]], body, 1, dur)}
          ${rigMuscle([[140, 62], [140, 62]], [[140, 120], [140, 120]], 18, 14, 10.5, 0, hot, dur)}
          ${rigMuscle(shL, elL, 4.6, 5.4, 4, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 3.8, 4.2, 3, 1, limb, dur)}
          ${rigMuscle(shR, elR, 4.6, 5.4, 4, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 3.8, 4.2, 3, -1, limb, dur)}
          ${rigLine(wrL, wrR, steel, 3.8, dur)}
        </svg>`;
    }

    if (demo === 'squat') {
      const hd = [[134, 30], [132, 76]];
      const sh = [[134, 46], [130, 90]];
      const hp = [[138, 96], [156, 126]];
      const kn = [[134, 134], [108, 126]];
      const an = [[134, 169], [134, 169]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 184">
          ${studioDefs(uid)}
          ${rigMuscle(hp, kn, 8.2, 9.2, 5.4, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 3.8, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 10, 9.4, 8.2, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigPlate(sh, 13.5, dur)}
        </svg>`;
    }

    return renderDemoSvg('incline', opts);
  }

  function hasPhotoPlate(demo, exId) {
    return Boolean(resolvePhotoPlate(demo, exId));
  }

  function registerExercisePlate(exId, path) {
    if (exId && path) EXERCISE_PLATES[exId] = path;
  }

  function renderDemoStage(demo, opts = {}) {
    const photo = resolvePhotoPlate(demo, opts.exId);
    if (photo) {
      const mode = opts.mode || 'play1';
      const dur = opts.dur || '2.3s';
      return `
        <div class="demo-photo-stage mode-${mode}" style="--phase-dur:${dur};">
          <img class="demo-photo-img" src="${photo}" alt="Technika wykonania 1:1">
          <div class="demo-photo-veil left"></div>
          <div class="demo-photo-veil right"></div>
          <span class="demo-photo-tag left">01 START</span>
          <span class="demo-photo-tag right">02 SZCZYT</span>
        </div>
      `;
    }
    const muscleId = opts.muscle || 'chest';
    const muscle = getMuscle(muscleId);
    const side = muscle.side || 'front';
    return `
      <div class="demo-blueprint-stage">
        ${renderDemoSvg(demo, opts)}
        <div class="demo-3d-inset zoom-${muscleId}" title="${muscle.fullName}">
          ${renderMannequin(side, muscleId)}
        </div>
      </div>
    `;
  }

  function renderDemoThumb(demo, muscleId = 'chest', exId = '') {
    const photo = resolvePhotoPlate(demo, exId);
    if (photo) {
      return `<img class="atlas-thumb-img" src="${photo}" alt="" loading="lazy">`;
    }
    const muscle = getMuscle(muscleId);
    return `<div class="atlas-thumb-3d zoom-${muscleId}">${renderMannequin(muscle.side || 'front', muscleId)}</div>`;
  }

  const MUSCLE_MOBILITY = {
    chest: {
      warmup: ['Krążenia ramion z gumą oporową (Band Dislocations) × 15', 'Rotacje zewnętrzne przedramienia przy ścianie × 12 / str.', '2 lekkie serie rozgrzewkowe wyciskania z pauzą 2s'],
      recovery: 'Rozciąganie piersiowego przy futrynie drzwi (łokieć 90° i 120°) przez 45 s na stronę po treningu.'
    },
    shoulders: {
      warmup: ['Face Pull lekką gumą z rotacją zewnętrzną × 18', 'Y-T-W Raises leżąc na ławce skośnej bez obciążenia × 10', 'Unoszenia rąk przy ścianie (Wall Slides) × 12'],
      recovery: 'Rozciąganie tylnej torebki stawowej (Cross-body stretch) oraz delikatny zwis na drążku przez 30 s.'
    },
    biceps: {
      warmup: ['Lekkie zgięcia ramion chwytem młotkowym × 20', 'Krążenia nadgarstków i łokci × 15', 'Rozciągnięcie przedniej taśmy ramienia z dłonią na ścianie'],
      recovery: 'Rozciąganie bicepsa przy wyprostowanym łokciu i odwiedzionej dłoni do tyłu po 30 s.'
    },
    triceps: {
      warmup: ['Wyprosty z lekką gumą (Rope Band Pushdown) × 25', 'Rotacje stawów łokciowych bez obciążenia', 'Delikatne zejście w podporze przed dipsami'],
      recovery: 'Rozciąganie głowy długiej tricepsa za głową z chwytem łokcia drugą ręką po 40 s.'
    },
    forearms: {
      warmup: ['Otwieranie i zamykanie pięści dynamiczne × 30', 'Uginanie i prostowanie nadgarstka lekkim drążkiem × 15', 'Dociskanie dłoni w podporze na kolanach'],
      recovery: 'Rozciąganie zginaczy i prostowników nadgarstka na wyprostowanej ręce po 30 s na każdą stronę.'
    },
    back: {
      warmup: ['Zwis pasywny na drążku z retrakcją łopatek (Scapular Pull-Ups) × 12', 'Koci grzbiet (Cat-Cow) dla odcinka piersiowego × 10', 'Wiosłowanie gumą w opadzie × 15'],
      recovery: 'Dead Hang (zwis na drążku 45 s) + Pozycja dziecka z rękami wyciągniętymi na bok po 30 s.'
    },
    abs: {
      warmup: ['Dead Bug z powolnym wydechem × 10 na stronę', 'Koci grzbiet + rotacje kręgosłupa leżąc × 8', 'Aktywacja miednicy w podporze (Hollow Body hold) 20 s'],
      recovery: 'Rozciąganie mięśnia prostego w pozycji Kobry na łokciach przez 40 s ze spokojnym oddychaniem.'
    },
    quads: {
      warmup: ['90/90 przejścia biodrowe (Hip Switches) × 10', 'Przysiad bez ciężaru z wypchnięciem kolan na boki (Prying Goblet) 30 s', 'Mobilizacja stawu skokowego przy ścianie × 12 na nogę'],
      recovery: 'Rozciąganie zginaczy bioder i czworogłowego (Couch Stretch przy ścianie) po 45 s na nogę.'
    },
    hamstrings: {
      warmup: ['Ruch zawiasu biodrowego z kijem przy plecach × 12', 'Wymachy nóg przód-tył przy podporze × 12', 'Glute Bridge z dopięciem pośladka u góry × 15'],
      recovery: 'Pochylenie do prostej nogi opartej o podwyższenie (z prostymi plecami!) po 40 s na stronę.'
    },
    calves: {
      warmup: ['Naprzemienne wspięcia i zejścia piętą w podporze (Calf Pumps) × 20', 'Krążenia stawów skokowych × 15', 'Chód na piętach i palcach 20 metrów'],
      recovery: 'Zwis pięty ze stopnia ze zgiętym i wyprostowanym kolanem (płaszczkowaty + brzuchaty) po 45 s.'
    }
  };

  function getMobility(muscleId) {
    return MUSCLE_MOBILITY[muscleId] || MUSCLE_MOBILITY.chest;
  }

  function getMuscle(id) {
    return MUSCLE_GROUPS.find((m) => m.id === id) || MUSCLE_GROUPS[0];
  }

  function getExercises(muscleId) {
    return RAW_EXERCISES[muscleId] || RAW_EXERCISES.chest;
  }

  function getAllExercises() {
    return Object.entries(RAW_EXERCISES).flatMap(([muscle, list]) => list.map((ex) => ({ ...ex, muscle })));
  }

  function getRangeOfMotion(ex) {
    const id = ex?.id || '';
    const demo = ex?.demo || 'bench';
    const customMap = {
      'bench-press': { startPos: 'Gryf 1 cm nad dolną częścią mostka, łokcie ~45° przy żebrach', peakPos: 'Wyprost ramion nad linią barków bez odrywania łopatek', angles: '95°–110° zgięcia łokcia · Tor lekko ukośny (J-curve)' },
      'incline-db-press': { startPos: 'Hantle głęboko na zewnątrz górnej klatki, pełne rozciągnięcie obojczykowej części', peakPos: 'Zbliżenie hantli nad górnym mostkiem bez zderzania', angles: 'Kąt oparcia 30° · Pełne zejście poniżej linii barków' },
      'cable-fly': { startPos: 'Ramiona szeroko rozłożone w linii barków z lekkim ugięciem łokci (15°)', peakPos: 'Zbliżenie dłoni przed mostkiem, 1 s mocnego dopięcia', angles: 'Łuk poziomy ok. 120° w stawie ramiennym' },
      'ohp-barbell': { startPos: 'Sztanga na wysokości obojczyków, przedramiona pionowo, brzuch i pośladki spięte', peakPos: 'Gryf pionowo nad środkiem stopy i uchem, lekkie uniesienie łopatek', angles: 'Pełny wyprost 180° w stawie ramiennym bez przeprostu lędźwi' },
      'lateral-raise': { startPos: 'Hantle lekko z przodu przed biodrami (płaszczyzna łopatki ~30°)', peakPos: 'Ramiona równolegle do podłogi (90° odwiedzenia), kciuki neutralnie', angles: '0° → 90° odwiedzenia ramienia w płaszczyźnie łopatkowej' },
      'pull-up': { startPos: 'Pełny zwis pasywny z wyprostem łokci i uniesionymi łopatkami', peakPos: 'Klatka piersiowa zbliża się do drążka, łokcie ściągnięte w dół do bioder', angles: 'Pełne ~170° zakresu w łopatce i stawie ramiennym' },
      'barbell-row': { startPos: 'Ramiona wyciągnięte w dół w pełnym rozciągnięciu łopatek przy zachowaniu prostych pleców', peakPos: 'Sztanga dotyka pępka / dolnych żeber, łopatki ściągnięte razem', angles: 'Pochylenie tułowia 30°–45° · Pełna retrakcja i protrakcja łopatek' },
      'lat-pulldown': { startPos: 'Ramiona wysoko w górze z pełnym rozciągnięciem mięśnia najszerszego', peakPos: 'Drążek schodzi do górnej linii mostka, łokcie przed tułowiem', angles: 'Pełne otwarcie kąta ramienno-tułowiowego (175° → 35°)' },
      'back-squat': { startPos: 'Biodra powyżej linii kolan w pełnej stabilności stóp (tripod)', peakPos: 'Głębokość poniżej linii równoległej (biodro pod kolanem), pełne odbicie w górę', angles: 'Zgięcie kolana ~125°–135° bez podwijania miednicy (butt wink)' },
      'deadlift-classic': { startPos: 'Gryf dokładnie nad środkiem stopy, biodra zaklinowane, plecy neutralne', peakPos: 'Wyprost bioder i kolan z zablokowanymi barkami — bez odchylania w tył', angles: 'Pełny zawias biodrowy (hip hinge) ok. 85° → 180°' },
      'rdl-barbell': { startPos: 'Stanie wyprostowane, kolana lekko ugięte (~15°) i zablokowane', peakPos: 'Gryf schodzi do połowy piszczeli przy maksymalnym cofnięciu bioder i neutralnych lędźwiach', angles: 'Zakres wyznaczony elastycznością dwugłowych — zatrzymaj, gdy biodra przestają iść w tył' },
      'incline-db-curl': { startPos: 'Siedząc w odchyleniu 45° na ławce — ramiona zwisają pionowo za linią tułowia (pełne rozciągnięcie głowy długiej)', peakPos: 'Ugięcie przedramion w górę z utrzymaniem łokcia cofniętego za żebrami', angles: 'Staw ramienny rozciągnięty ~35° w tył · Zgięcie łokcia 10° → 140°' },
      'preacher-curl': { startPos: 'Ramiona dociśnięte do poduszki modlitewnika pod kątem 45°, prawie pełny wyprost łokcia (bez przeprostu)', peakPos: 'Gryf łamany uniesiony do wysokości brody — łokcie ani na milimetr nie odrywają się od podkładki', angles: 'Pełna izolacja bicepsa przy zablokowanej kości ramiennej (~135° łuku)' },
      'seated-db-ohp': { startPos: 'Siedząc na oparciu 75°, łokcie lekko z przodu w płaszczyźnie łopatki (~30°), hantle na wysokości uszu', peakPos: 'Wyciśnięcie hantli nad głowę w jednej linii nad środkiem barku i tułowia', angles: 'Pełny zakres wyprostu nad głową 75°–180° bez wyginania lędźwi' },
      'cable-lateral-raise': { startPos: 'Linka z dolnego bloczka napięta zza biodra lub sprzed uda (ciągłe napięcie już od 0°)', peakPos: 'Ramię uniesione po dużym łuku do poziomu barku (90° odwiedzenia)', angles: '0° → 90° odwiedzenia w płaszczyźnie łopatki z równomiernym profilem siły' },
      'rear-delt-fly': { startPos: 'Klatka wsparta o przednie oparcie Reverse Pec-Deck, ramiona wyprostowane z przodu przed barkami', peakPos: 'Szerokie rozłożenie rąk w tył w linii barków z mocnym dopięciem tylnego aktonu', angles: 'Poziome odwodzenie ramion ~110°–135° bez ściągania łopatek w dół na początku ruchu' },
      'seated-cable-row': { startPos: 'Siedząc pionowo ze stopami na platformie, ramiona maksymalnie wyciągnięte w przód w rozciągnięciu łopatek', peakPos: 'Ściągnięcie łokci wzdłuż żeber do linii pępka z dumnie wypchniętą klatką', angles: 'Pełna protrakcja i retrakcja łopatek (ok. 110° zakresu pracy ramienia)' },
      'straight-arm-pulldown': { startPos: 'Lekki opad tułowia ~35°, niemal proste ręce wyciągnięte wysoko przed siebie (pełne otwarcie pachy)', peakPos: 'Łukowate ściągnięcie drążka prostymi rękami aż do przedniej strony ud', angles: 'Wyprost w stawie ramiennym 160° → 20° przy zablokowanym kącie łokci' },
      'leg-press': { startPos: 'Stopy nisko na platformie 45°, głębokie zejście kolan w kierunku klatki bez odrywania odcinka lędźwiowego', peakPos: 'Kontrolowany wyprost nóg do ~95% bez brutalnego blokowania kolan w przeproście', angles: 'Zgięcie kolana ~125°–135° ze stabilną miednicą przyklejoną do siedziska' },
      'hack-squat': { startPos: 'Wózek 45° opuszczony maksymalnie w dół — łydka dotyka dwugłowego, stopy płasko na dole płyty', peakPos: 'Mocne wypchnięcie przez śródstopie i pięty do prawie pełnego wyprostu', angles: 'Maksymalna głębokość kolana (135°+) bez odciążenia stawu biodrowego' },
      'nordic-hamstring-curl': { startPos: 'Klęk z kostkami zablokowanymi pod wałkiem, biodra wyprostowane w jednej linii ze kręgosłupem', peakPos: 'Najwolniejsze kontrolowane opuszczanie tułowia w dół (ekscentryka ~4–5s) utrzymując proste biodra', angles: 'Pełny ekscentryczny wyprost kolana (90° → ~25° przy podłożu)' },
      'back-extension': { startPos: 'Poduszka rzymska 45° pod kośćmi biodrowymi, kontrolowany skłon w dół na prostych plecach', peakPos: 'Mocny wyprost z pośladków i dwugłowych do jednej prostej linii tułowia i nóg (bez przeprostu!)', angles: 'Zawias biodrowy 95° → 180° — zatrzymaj w pełnej linii prostej' },
      'seated-calf-raise': { startPos: 'Wałek obciążenia spoczywa nad kolanami (90°), maksymalne opuszczenie pięty pod stopień przez 2 s', peakPos: 'Wysokie wspięcie na palce z 1 s pełnego skurczu mięśnia płaszczkowatego', angles: 'Zgięcie grzbietowe -20° → podeszwowe +45° w samym stawie skokowym' },
      'donkey-calf-raise': { startPos: 'Przedramiona oparte o ławkę (tułów 90°), kolana proste, maksymalne opuszczenie pięt poniżej progu', peakPos: 'Maksymalne wspięcie na nasadę dużego palca przy wyprostowanych kolanach', angles: 'Pełny ~65° zakres stawu skokowego izolujący głowę przyśrodkową i boczną łydki' },
      'farmer-walk': { startPos: 'Sylwetka wyprostowana, łopatki ściągnięte w dół i lekko do siebie, ciężkie hantle pewne w dłoniach', peakPos: 'Stabilny, kontrolowany marsz bez bujania miednicą z maksymalną pracą przedramion i core', angles: 'Izometryczna stabilizacja chwytu, kapturów i głębokich mięśni tułowia (anti-tilt)' },
      'standing-calf-raise': { startPos: 'Pięta maksymalnie nisko poniżej stopnia (2 pełne sekundy rozciągnięcia!)', peakPos: 'Wysokie wspięcie na nasadę dużego palca z zatrzymaniem 1 s', angles: 'Pełny ruch zgięcia grzbietowego i podeszwowego stawu skokowego (~65°)' }
    };
    if (customMap[id]) {
      return { ...customMap[id], tempo: ex?.tempo || '3-1-1-0' };
    }
    if (demo === 'curl' || id.includes('curl')) {
      return { startPos: 'Pełny wyprost łokcia na dole (łokieć stabilnie przy boku lub lekko przed tułowiem)', peakPos: 'Pełne zgięcie stawu łokciowego ze spięciem bicepsa bez wypychania barku w przód', angles: '10° → 145° czystego zgięcia łokcia', tempo: ex?.tempo || '3-0-1-1' };
    }
    if (demo === 'pushdown' || demo === 'skullcrusher') {
      return { startPos: 'Maksymalne zgięcie łokcia i głębokie rozciągnięcie głowy długiej tricepsa', peakPos: 'Pełne dopięcie i wyprost stawu łokciowego bez bujania ramieniem', angles: '130° → 10° wyprostu przy stabilnym stawie ramiennym', tempo: ex?.tempo || '3-1-1-1' };
    }
    if (demo === 'squat' || demo === 'lunge') {
      return { startPos: 'Pozycja wyprostowana lub startowa maszyny z pełną kontrolą stopy', peakPos: 'Maksymalnie głębokie zgięcie kolana (łydka dotyka uda) bez odrywania pięty', angles: 'Pełny kontrolowany przysiad ~120°–135° zgięcia kolana', tempo: ex?.tempo || '3-1-1-0' };
    }
    return {
      startPos: `Pełne kontrolowane rozciągnięcie docelowej grupy (${ex?.target || 'mięsień główny'})`,
      peakPos: 'Świadome dopięcie mięśnia w szczycie ruchu na 1 sekundę bez szarpania ciężarem',
      angles: `${ex?.mechanics || 'Izolowane'} · Bodziec: ${ex?.stimulus || 'Pełny zakres'}`,
      tempo: ex?.tempo || '3-1-1-0'
    };
  }

  function roundStep(val, step) {
    return Math.max(step, Math.round(val / step) * step);
  }

  function getWarmupProtocol(ex, workWeightKg = 60) {
    const w = Math.max(10, Number(workWeightKg || 60));
    const mob = getMobility(ex?.muscle || 'chest');
    const isBody = ex?.equip === 'Ciało';
    const stepSize = ex?.equip === 'Hantle' ? 2 : 2.5;
    const ramp = isBody
      ? [
          { set: 'Rozgrzewka 1', load: 'Część zakresu', reps: '8–10 powt.', note: 'Aktywacja stawów i łopatek' },
          { set: 'Rozgrzewka 2', load: 'Własne ciało (wolno)', reps: '5 powt.', note: 'Pauza 2s w dole bez dopięcia' }
        ]
      : [
          { set: 'Seria wstępna 1', load: `${roundStep(w * 0.45, stepSize)} kg`, reps: '10 powt.', note: '45% ciężaru · tor ruchu & krew' },
          { set: 'Seria wstępna 2', load: `${roundStep(w * 0.65, stepSize)} kg`, reps: '5 powt.', note: '65% ciężaru · tempo dynamiczne' },
          { set: 'Seria wstępna 3', load: `${roundStep(w * 0.82, stepSize)} kg`, reps: '2–3 powt.', note: '82% ciężaru · pobudzenie nerwowe' }
        ];
    return {
      drills: mob.warmup,
      recovery: mob.recovery,
      ramp
    };
  }

  return {
    MUSCLE_GROUPS,
    MUSCLE_MOBILITY,
    EXERCISES: RAW_EXERCISES,
    EXERCISE_PLATES,
    PHOTO_PLATES,
    registerExercisePlate,
    renderMannequin,
    renderDemoSvg,
    renderDemoStage,
    renderDemoThumb,
    hasPhotoPlate,
    getRangeOfMotion,
    getWarmupProtocol,
    getMobility,
    getMuscle,
    getExercises,
    getAllExercises
  };
})();
