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

  const EXERCISES = {
    chest: [
      {
        id: 'bench-press',
        name: 'Wyciskanie sztangi na ławce poziomej',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Wyciskanie sztangi na ławce',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Środek klatki piersiowej',
        synergists: 'Przedni bark, Triceps',
        setup: 'Oczy pod gryfem, łopatki ściągnięte w dół i do siebie, lekki mostek piersiowy, stopy mocno wbite w podłogę.',
        steps: [
          'Zdejmij sztangę nad linię barków i ustabilizuj nadgarstki pionowo nad przedramionami.',
          'Opuszczaj gryf przez 3 sekundy na dolną część mostka — łokcie pod kątem ok. 45° do tułowia.',
          'Zatrzymaj krótko na klatce bez odbijania i wypchnij dynamicznie w górę lekko w stronę stojaków.'
        ],
        mistakes: 'Odbijanie sztangi od mostka, łokcie szeroko pod kątem 90° oraz odrywanie pośladków od ławki.'
      },
      {
        id: 'incline-db-press',
        name: 'Wyciskanie hantli na skosie górnym 30°',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Wyciskanie hantli skos górny',
        demo: 'incline',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Górna część klatki (obojczykowa)',
        synergists: 'Przedni bark, Triceps',
        setup: 'Ustaw oparcie ławki na 30°. Łopatki dociśnięte do oparcia, łokcie pod kątem 45° od tułowia.',
        steps: [
          'Opuść hantle głęboko po bokach górnej klatki, utrzymując przedramiona pionowo do podłogi.',
          'Poczuj pełne rozciągnięcie górnych włókien na dole i zatrzymaj na pół sekundy.',
          'Wypchnij hantle w górę i lekko do środka, nie obijając ich o siebie na szczycie.'
        ],
        mistakes: 'Zbyt stromy skos oparcia (45–60° przejmuje bark), płytkie zejście oraz wypychanie barkami.'
      },
      {
        id: 'incline-machine-press',
        name: 'Wyciskanie na maszynie Hammer / Smith skos',
        tier: 'S-Tier',
        equip: 'Maszyna',
        trackLift: 'Wyciskanie na maszynie klatka',
        demo: 'incline',
        tempo: '3-1-1-1',
        reps: '8–12 powt.',
        target: 'Górna i środkowa klatka (maksymalna stabilność)',
        synergists: 'Przedni akton barków, Triceps',
        setup: 'Dobierz wysokość siedziska tak, aby uchwyty były na poziomie górnej/środkowej części klatki.',
        steps: [
          'Dociśnij plecy i łopatki do oparcia przez cały czas trwania serii.',
          'Wypychaj ciężar skupiając się na zbliżaniu bicepsów do siebie, bez zamykania barków do przodu.',
          'Wracaj powoli przez 3 sekundy do głębokiego rozciągnięcia klatki bez odkładania stosu.'
        ],
        mistakes: 'Odrywanie łopatek od oparcia na końcu wyprostu i zbyt wysokie ustawienie siedziska.'
      },
      {
        id: 'cable-fly',
        name: 'Rozpiętki na bramie / linkach wyciągu',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        trackLift: 'Rozpiętki na bramie',
        demo: 'fly',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Przywodzenie ramion, środek klatki',
        synergists: 'Przedni bark',
        setup: 'Bloczki na wysokości barków, pół kroku w przód, lekkie ugięcie w kolanach i zablokowane łokcie (~15°).',
        steps: [
          'Otwórz ramiona szeroko w tył po dużym łuku, utrzymując klatkę wysoko.',
          'Przyciągaj dłonie do przodu tak, jakbyś chciał zbliżyć do siebie wewnętrzne części łokci.',
          'Przytrzymaj 1 sekundę silnego dopięcia na środku i wróć wolno do rozciągnięcia.'
        ],
        mistakes: 'Zginanie rąk w łokciach przy zbyt dużym ciężarze zamiast czystego ruchu łukowego.'
      },
      {
        id: 'db-fly-flat',
        name: 'Rozpiętki z hantlami na ławce poziomej',
        tier: 'A-Tier',
        equip: 'Hantle',
        trackLift: 'Rozpiętki z hantlami',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Rozciągnięcie mięśnia piersiowego większego',
        synergists: 'Przedni akton barku',
        setup: 'Łopatki ściągnięte, hantle nad klatką, dłonie skierowane do siebie, łokcie miękko ugięte na stałym kącie.',
        steps: [
          'Rozkładaj hantle powoli na boki w dół po szerokim łuku, aż poczujesz głębokie rozciągnięcie klatki.',
          'Zatrzymaj na 1 sekundę w dolnej pozycji (dłonie na wysokości klatki, nie niżej niż barki).',
          'Wróć po tym samym łuku do góry, zatrzymując ruch zanim napięcie zniknie nad samą klatką.'
        ],
        mistakes: 'Opuszczanie prostych rąk w stawie łokciowym i za niski zjazd obciążający torebkę stawową barku.'
      },
      {
        id: 'weighted-pushups',
        name: 'Pompki klasyczne / z obciążeniem na plecach',
        tier: 'A-Tier',
        equip: 'Ciało',
        trackLift: 'Pompki z obciążeniem',
        demo: 'plank',
        tempo: '2-1-1-0',
        reps: '10–20 powt.',
        target: 'Klatka piersiowa i stabilizacja obręczy',
        synergists: 'Triceps, Przedni bark, Core',
        setup: 'Dłonie nieco szerzej niż barki, ciało sztywne w linii prostej (napięte pośladki i brzuch).',
        steps: [
          'Zejdź kontrolowanie klatką aż prawie dotknie podłoża — łokcie pod kątem 45° do tułowia.',
          'Utrzymaj napięcie brzucha bez zapadania bioder w dół.',
          'Odepchnij się dynamicznie do pełnego wyprostu i lekkiego wypchnięcia łopatek (protrakcji).'
        ],
        mistakes: 'Opadające biodra, łokcie na 90° oraz niepełne zejścia w dół.'
      }
    ],
    shoulders: [
      {
        id: 'ohp-barbell',
        name: 'Wyciskanie żołnierskie sztangi stojąc (OHP)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'OHP / Wyciskanie nad głowę',
        demo: 'ohp',
        tempo: '2-1-1-0',
        reps: '5–8 powt.',
        target: 'Przedni i boczny akton barków',
        synergists: 'Górna klatka, Triceps, Core',
        setup: 'Chwyt nieco szerzej niż barki, przedramiona pionowo. Napnij mocno pośladki i brzuch jak do deski.',
        steps: [
          'Cofnij lekko głowę, aby gryf przeszedł pionowo tuż przy nosie.',
          'Wypchnij sztangę nad środek głowy i po minięciu czoła wejdź minimalnie tułowiem pod ciężar.',
          'Opuść pod kontrolą na obojczyki z łokciami lekko przed linią gryfu.'
        ],
        mistakes: 'Przeprost w odcinku lędźwiowym oraz wypychanie sztangi daleko przed siebie.'
      },
      {
        id: 'seated-db-ohp',
        name: 'Wyciskanie hantli siedząc (ławka 75°)',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Wyciskanie hantli barki',
        demo: 'ohp',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Przedni i boczny akton naramiennego',
        synergists: 'Triceps, Czworoboczny górny',
        setup: 'Oparcie ustawione o jeden ząbek poniżej pionu (ok. 75°), łokcie ustawione w płaszczyźnie łopatki (~30° w przód).',
        steps: [
          'Opuść hantle nisko aż do poziomu uszu/barków z przedramionami idealnie pionowo.',
          'Wypchnij oba hantle płynnie nad głowę bez wyginania pleców od oparcia.',
          'Zatrzymaj tuż przed zderzeniem hantli u góry i zejdź wolno przez 3 sekundy.'
        ],
        mistakes: 'Odbijanie się plecami od ławki i kierowanie łokci idealnie na boki w jednej linii.'
      },
      {
        id: 'lateral-raise',
        name: 'Wznosy hantli bokiem (szerokość barków)',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Wznosy hantli bokiem',
        demo: 'lateral',
        tempo: '2-0-1-1',
        reps: '12–20 powt.',
        target: 'Środkowy akton mięśnia naramiennego',
        synergists: 'Czworoboczny, Nadgrzebieniowy',
        setup: 'Lekkie pochylenie tułowia (~10°), hantle przed udami, barki opuszczone w dół.',
        steps: [
          'Unoś ramiona na boki w płaszczyźnie łopatki (25° przed ciałem), prowadząc łokcie w górę i na zewnątrz.',
          'Zatrzymaj dłonie tuż poniżej linii barków bez podciągania kapturów do uszu.',
          'Opuszczaj wolno przez 2 sekundy i zatrzymaj hantle kilka centymetrów przed udami.'
        ],
        mistakes: 'Bujanie całym tułowiem i unoszenie barków w stronę uszu.'
      },
      {
        id: 'cable-lateral-raise',
        name: 'Wznosy bokiem jednorącz na wyciągu dolnym',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Wznosy bokiem wyciąg',
        demo: 'lateral',
        tempo: '2-1-1-1',
        reps: '12–16 / strona',
        target: 'Środkowy akton barku (stałe napięcie od samego dołu)',
        synergists: 'Czworoboczny',
        setup: 'Ustaw bloczek na wysokości nadgarstka lub kolana, stań bokiem i złap uchwyt z linką przed lub za biodrem.',
        steps: [
          'Wyciągnij rękę daleko w bok na zewnątrz, jakbyś chciał sięgnąć ściany.',
          'Zatrzymaj na wysokości barku na 1 sekundę bez przechylania tułowia.',
          'Wróć kontrolowanie w dół, nie pozwalając ciężarowi odpocząć na stosie.'
        ],
        mistakes: 'Przeciąganie linki szarpnięciem tułowia i uciekanie łokciem w tył.'
      },
      {
        id: 'face-pull',
        name: 'Face Pull na wyciągu (tył barków)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Face Pull',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Tylny akton barków, stożek rotatorów',
        synergists: 'Równoległoboczny, Czworoboczny środek',
        setup: 'Lina na wysokości oczu, chwyt z kciukami skierowanymi w tył.',
        steps: [
          'Przyciągaj linę w stronę czoła, jednocześnie rozrywając końce liny na boki.',
          'W końcowej fazie przedramiona ustawiają się pionowo obok uszu.',
          'Przytrzymaj 1 sekundę spięcia tyłu barków i wróć wolno w przód.'
        ],
        mistakes: 'Ciągnięcie do klatki zamiast twarzy oraz odchylanie tułowia.'
      },
      {
        id: 'rear-delt-fly',
        name: 'Odwrotne rozpiętki na maszynie / w opadzie',
        tier: 'A-Tier',
        equip: 'Maszyna',
        trackLift: 'Odwrotne rozpiętki',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–18 powt.',
        target: 'Izolacja tylnego aktonu barków',
        synergists: 'Równoległoboczny, Czworoboczny',
        setup: 'Usiądź przodem do oparcia maszyny, ramiona wyciągnięte w przód z lekkim ugięciem łokci.',
        steps: [
          'Rozprowadzaj ramiona szeroko w tył po łuku, nie ściskając łopatek zbyt wcześnie na starcie.',
          'Skup się na odpychaniu dłoni jak najdalej w bok od tułowia.',
          'Zatrzymaj w linii ciała i wróć kontrolowanie w przód.'
        ],
        mistakes: 'Zbyt mocne zginanie łokci i przejmowanie pracy przez sam środek pleców.'
      }
    ],
    biceps: [
      {
        id: 'barbell-curl',
        name: 'Uginanie ramion ze sztangą stojąc',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Uginanie ramion ze sztangą',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '8–12 powt.',
        target: 'Obie głowy bicepsa',
        synergists: 'Ramienny, Przedramię',
        setup: 'Sylwetka sztywna (napięty brzuch i pośladki), chwyt podchwytem na szerokość barków, łokcie przy żebrach.',
        steps: [
          'Zegnij przedramiona płynnie w górę, trzymając łokcie nieruchomo przy tułowiu.',
          'Dopinaj mocno biceps na szczycie ruchu przez 1 sekundę.',
          'Opuszczaj sztangę wolno (3 sekundy) prawie do pełnego wyprostu.'
        ],
        mistakes: 'Zarzucanie ciężaru biodrami i skracanie dolnej fazy rozciągnięcia.'
      },
      {
        id: 'supinated-db-curl',
        name: 'Uginanie hantli z supinacją stojąc',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Uginanie hantli z supinacją',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '8–12 powt.',
        target: 'Szczyt bicepsa i pełna supinacja przedramienia',
        synergists: 'Ramienny, Ramienno-promieniowy',
        setup: 'Hantle wzdłuż boków chwytem neutralnym, łokcie przy tułowiu.',
        steps: [
          'Zaczynając zgięcie łokcia, obracaj płynnie nadgarstek dłonią w górę (mały palec wyżej od kciuka).',
          'Napnij szczytowo biceps u góry na 1 sekundę.',
          'Opuść powoli przez 3 sekundy wracając do neutralnego chwytu na dole.'
        ],
        mistakes: 'Skręcanie barków i zbyt wczesne wysuwanie łokci do przodu.'
      },
      {
        id: 'hammer-curl',
        name: 'Uginanie hantli młotkowe (Hammer Curl)',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Curl hantlami / młotkowy',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '10–14 powt.',
        target: 'Mięsień ramienny (grubość), ramienno-promieniowy',
        synergists: 'Biceps, Zginacze przedramion',
        setup: 'Chwyt neutralny (kciuki skierowane w przód/górę), łokcie stabilnie przy bokach.',
        steps: [
          'Unieś hantle równolegle do tułowia bez wykręcania nadgarstka.',
          'Mocno napnij ramię i przedramię w szczytowym punkcie.',
          'Wróć wolno w dół pod pełną kontrolą.'
        ],
        mistakes: 'Rotowanie dłoni w trakcie ruchu oraz kołysanie plecami.'
      },
      {
        id: 'incline-db-curl',
        name: 'Uginanie hantli na ławce skośnej 45°',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Uginanie na ławce skośnej',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Głowa długa bicepsa w pełnym rozciągnięciu',
        synergists: 'Ramienny',
        setup: 'Oparcie pod kątem 45–60°, ramiona zwisają pionowo lekko za linią tułowia.',
        steps: [
          'Utrzymując łokcie cofnięte za tułów, zegnij przedramiona płynnie w górę.',
          'Zatrzymaj u góry z pełnym spięciem bez przesuwania łokcia do przodu.',
          'Opuść powoli do maksymalnego rozciągnięcia głowy długiej na dole.'
        ],
        mistakes: 'Przesuwanie łokci do przodu w trakcie ruchu.'
      },
      {
        id: 'preacher-curl',
        name: 'Uginanie na modlitewniku (Preacher Curl)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Modlitewnik biceps',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa krótka i dół bicepsa (zero oszukiwania)',
        synergists: 'Ramienny',
        setup: 'Pachy dociśnięte do górnej krawędzi poduszki modlitewnika, tylne ramiona oparte całą powierzchnią.',
        steps: [
          'Opuszczaj ciężar bardzo powoli (3s) w dół do prawie pełnego wyprostu (zostaw 5° bezpieczeństwa dla stawu).',
          'Zatrzymaj na dole na ułamek sekundy bez odbijania.',
          'Podnieś płynnie w górę aż do ok. 110° zgięcia, zanim napięcie spadnie.'
        ],
        mistakes: 'Odrywanie łokci od poduszki lub prostowanie stawu z gwałtownym szarpnięciem na dole.'
      },
      {
        id: 'cable-curl',
        name: 'Uginanie ramion na wyciągu dolnym',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        trackLift: 'Curl na wyciągu',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '12–15 powt.',
        target: 'Biceps (stałe napięcie w całym zakresie)',
        synergists: 'Ramienny, Przedramiona',
        setup: 'Zrób krok w tył od dolnego bloczka, aby linka ciągnęła dłonie lekko w przód już na starcie.',
        steps: [
          'Zegnij przedramiona w górę, utrzymując łokcie nieruchomo.',
          'Zatrzymaj na 1 sekundę przy pełnym zgięciu pod ciągłym oporem linki.',
          'Wróć wolno do wyprostu bez odkładania stosu.'
        ],
        mistakes: 'Podchodzenie zbyt blisko wyciągu (brak oporu w dole) i wysuwanie łokci.'
      }
    ],
    triceps: [
      {
        id: 'triceps-pushdown',
        name: 'Prostowanie ramion z liną na wyciągu górnym',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Prostowanie na wyciągu',
        demo: 'pushdown',
        tempo: '2-1-1-1',
        reps: '10–15 powt.',
        target: 'Głowa boczna i przyśrodkowa tricepsa',
        synergists: 'Łokciowy',
        setup: 'Lekkie pochylenie tułowia, łokcie zablokowane sztywno przy bokach żeber.',
        steps: [
          'Wyprostuj przedramiona w dół i lekko rozchyl końce liny na boki na dole ruchu.',
          'Przytrzymaj 1 sekundę maksymalnego skurczu.',
          'Wróć powoli tylko trochę powyżej kąta 90° bez odrywania łokci od tułowia.'
        ],
        mistakes: 'Wędrówka łokci w górę i pchanie ciężaru klatką oraz barkami.'
      },
      {
        id: 'skull-crusher',
        name: 'Wyciskanie francuskie sztangą łamaną',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Wyciskanie francuskie',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa długa tricepsa (buduje objętość ramienia)',
        synergists: 'Głowa boczna i przyśrodkowa',
        setup: 'Połóż się na ławce i ustaw ramiona lekko za głowę (~15° za pion) dla stałego napięcia.',
        steps: [
          'Utrzymując ramiona nieruchomo za głową, zegnij łokcie i opuść gryf tuż za czubek głowy.',
          'Poczuj głębokie rozciągnięcie tricepsa na dole.',
          'Wyprostuj łokcie z powrotem nad linię za oczami.'
        ],
        mistakes: 'Rozkładanie łokci na boki i opuszczanie gryfu na czoło przy pionowych ramionach.'
      },
      {
        id: 'overhead-cable-ext',
        name: 'Wyprosty ramion z liną nad głową (wyciąg)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Wyprosty triceps nad głową',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Głowa długa tricepsa w maksymalnym rozciągnięciu',
        synergists: 'Głowa boczna, Core',
        setup: 'Stań tyłem do wyciągu w wykroku, pochyl tułów do przodu (~30°), łokcie uniesione obok głowy.',
        steps: [
          'Zegnij mocno łokcie za głowę, pozwalając ciężarowi maksymalnie rozciągnąć tricepsy.',
          'Zrób krótką pauzę w rozciągnięciu.',
          'Wyprostuj przedramiona dynamicznie przed siebie i lekko w górę.'
        ],
        mistakes: 'Rozchodzenie się łokci szeroko oraz falowanie całym tułowiem.'
      },
      {
        id: 'triceps-dips',
        name: 'Pompki na poręczach (Dipsy w pionie)',
        tier: 'S-Tier',
        equip: 'Ciało',
        trackLift: 'Dipsy na poręczach',
        demo: 'dip',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Wszystkie trzy głowy tricepsa',
        synergists: 'Dolna klatka, Przedni bark',
        setup: 'Tułów niemal pionowo, łokcie blisko ciała skierowane w tył, barki opuszczone.',
        steps: [
          'Zejdź powoli do kąta ok. 90° w łokciach.',
          'Utrzymuj barki daleko od uszu w dolnej pozycji.',
          'Wypchnij ciało mocno w górę wyprostem tricepsa.'
        ],
        mistakes: 'Płytkie pół-ruchy i zapadanie się w barkach na dole.'
      },
      {
        id: 'close-grip-bench',
        name: 'Wyciskanie sztangi wąskim chwytem',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Wyciskanie wąskim chwytem',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Siła i masa całego tricepsa',
        synergists: 'Środek klatki, Przedni bark',
        setup: 'Chwyt na szerokość barków (nie węższy niż barki, żeby nie wykręcać nadgarstków), łokcie przy ciele.',
        steps: [
          'Opuszczaj gryf wolno na dolną granicę klatki / splot słoneczny z łokciami przy żebrach.',
          'Zrób krótką pauzę na dole.',
          'Wypchnij mocno w górę prostując tricepsy.'
        ],
        mistakes: 'Zbyt wąskie złączenie dłoni (ból nadgarstków) i rozchodzenie się łokci.'
      },
      {
        id: 'single-arm-pushdown',
        name: 'Prostowanie jednorącz na wyciągu (podchwyt/neutral)',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        trackLift: 'Prostowanie jednorącz',
        demo: 'pushdown',
        tempo: '2-1-1-1',
        reps: '12–15 / strona',
        target: 'Wyrównanie dysproporcji i głowa przyśrodkowa',
        synergists: 'Łokciowy',
        setup: 'Złap pojedynczą rączkę wyciągu górnego, łokieć wklejony przy biodrze.',
        steps: [
          'Wyprostuj ramię całkowicie w dół do zablokowania stawu.',
          'Przytrzymaj 1 sekundę silnego spięcia.',
          'Wróć kontrolowanie w górę bez ruchu barku.'
        ],
        mistakes: 'Skręcanie tułowia w stronę pracującej ręki.'
      }
    ],
    forearms: [
      {
        id: 'wrist-curl',
        name: 'Uginanie nadgarstków ze sztangą (podchwyt)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Uginanie nadgarstków',
        demo: 'wrist',
        tempo: '2-1-1-1',
        reps: '15–25 powt.',
        target: 'Zginacze przedramion (wewnętrzna część)',
        synergists: 'Mięśnie dłoni i chwytu',
        setup: 'Przedramiona oparte płasko na ławce, same dłonie wystają poza krawędź.',
        steps: [
          'Opuść gryf w dół w stronę palców, w pełni otwierając nadgarstek.',
          'Zaciśnij dłoń i zegnij nadgarstki maksymalnie w górę bez odrywania przedramion.',
          'Przytrzymaj 1 sekundę u góry i opuść pod kontrolą.'
        ],
        mistakes: 'Podnoszenie przedramion z ławki i szarpanie ciężaru.'
      },
      {
        id: 'reverse-curl',
        name: 'Odwrócone uginanie ze sztangą nachwytem',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Uginanie nachwytem',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '10–15 powt.',
        target: 'Mięsień ramienno-promieniowy i prostowniki',
        synergists: 'Ramienny, Biceps',
        setup: 'Chwyt nachwytem (grzbiety dłoni w górę) na szerokość barków.',
        steps: [
          'Zegnij łokcie, utrzymując nadgarstki idealnie prosto w przedłużeniu przedramion.',
          'Dopinaj górę przedramienia przez 1 sekundę u góry.',
          'Opuść wolno przez 3 sekundy.'
        ],
        mistakes: 'Zbyt duży ciężar wymuszający zginanie nadgarstków w dół.'
      },
      {
        id: 'wrist-extension',
        name: 'Prostowanie nadgarstków nachwytem',
        tier: 'A-Tier',
        equip: 'Hantle',
        trackLift: 'Prostowanie nadgarstków',
        demo: 'wrist',
        tempo: '2-1-1-1',
        reps: '15–25 powt.',
        target: 'Prostowniki przedramion (zewnętrzna część)',
        synergists: 'Ramienno-promieniowy',
        setup: 'Przedramiona na ławce grzbietem dłoni w górę, lekkie hantle lub gryf.',
        steps: [
          'Opuść nadgarstki w dół w kontrolowany sposób.',
          'Podciągnij grzbiety dłoni jak najwyżej w górę.',
          'Zatrzymaj na 1 sekundę i opuść.'
        ],
        mistakes: 'Zbyt duży ciężar powodujący ból ścięgien łokcia.'
      },
      {
        id: 'farmer-walk',
        name: 'Spacer farmera z ciężkimi hantlami',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Spacer farmera',
        demo: 'deadlift',
        tempo: 'Izometria',
        reps: '30–45 sek.',
        target: 'Siła chwytu, przedramiona',
        synergists: 'Kaptury, Core, Łydki',
        setup: 'Podnieś ciężar prostymi plecami, ściągnij łopatki i napnij brzuch.',
        steps: [
          'Maszeruj pewnym, równym krokiem bez kołysania hantlami.',
          'Ściskaj rączki z pełną siłą przez cały dystans.',
          'Odłóż ciężar kontrolując kolana i plecy.'
        ],
        mistakes: 'Garbienie się i obijanie hantli o uda.'
      },
      {
        id: 'dead-hang',
        name: 'Zwis na drążku (Chwyt i dekompresja)',
        tier: 'A-Tier',
        equip: 'Ciało',
        trackLift: 'Zwis na drążku',
        demo: 'pullup',
        tempo: 'Izometria',
        reps: '40–60 sek.',
        target: 'Wytrzymałość zginaczy palców i przedramion',
        synergists: 'Najszerszy grzbietu, Barki',
        setup: 'Chwyć drążek pewnie pełną dłonią z kciukiem zamkniętym od dołu.',
        steps: [
          'Rozluźnij nogi w zwisie z lekko aktywnymi łopatkami.',
          'Oddychaj spokojnie i trzymaj pełny ścisk na drążku.',
          'Dla progresji przejdź do zwisu na ręczniku lub z ciężarem.'
        ],
        mistakes: 'Puszczanie chwytu na same opuszki palców.'
      }
    ],
    back: [
      {
        id: 'pull-up',
        name: 'Podciąganie na drążku szerokim chwytem',
        tier: 'S-Tier',
        equip: 'Ciało',
        trackLift: 'Podciąganie na drążku',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Najszerszy grzbietu (szerokość pleców)',
        synergists: 'Biceps, Tylny bark, Czworoboczny dół',
        setup: 'Chwyt nachwytem nieco szerzej niż barki. Pełny zwis na starcie bez machania nogami.',
        steps: [
          'Ściągnij najpierw łopatki w dół, a następnie ciągnij łokcie w dół w stronę bioder.',
          'Wyciągnij górę klatki w kierunku drążka ponad linię dłoni.',
          'Opuszczaj powoli przez 3 sekundy do pełnego rozciągnięcia.'
        ],
        mistakes: 'Pół-ruchy bez pełnego zejścia na dół i kopanie nogami.'
      },
      {
        id: 'barbell-row',
        name: 'Wiosłowanie sztangą w opadzie tułowia',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Wiosłowanie sztangą',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '6–10 powt.',
        target: 'Grubość środka pleców i czworoboczny',
        synergists: 'Najszerszy, Tylny bark, Biceps, Prostowniki',
        setup: 'Pochylenie tułowia ok. 45°, kolana lekko ugięte, proste plecy i napięty brzuch.',
        steps: [
          'Prowadź łokcie w tył i w górę, przyciągając gryf w stronę pępka/dolnych żeber.',
          'Ściśnij mocno łopatki u góry przez 1 sekundę.',
          'Opuść sztangę płynnie w dół do pełnego rozciągnięcia pleców.'
        ],
        mistakes: 'Prostowanie pleców w trakcie serii (zarzucanie) oraz zaokrąglanie lędźwi.'
      },
      {
        id: 'one-arm-db-row',
        name: 'Wiosłowanie hantlem jednorącz w oparciu o ławkę',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Wiosłowanie hantlem',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '8–12 / strona',
        target: 'Najszerszy grzbietu i mięśnie równoległoboczne',
        synergists: 'Tylny bark, Biceps',
        setup: 'Jedna ręka i kolano oparte stabilnie na ławce, kręgosłup poziomo w neutralnej linii.',
        steps: [
          'Rozciągnij bark lekko w dół na starcie bez skręcania tułowia.',
          'Ciągnij hantel po lekkim łuku w stronę kieszeni/biodra (nie pionowo w bark!).',
          'Przytrzymaj 1 sekundę u góry i opuść powoli.'
        ],
        mistakes: 'Ciągnięcie łokcia w pionie do barku (pracuje wtedy sam biceps/kaptur) i rotacja kręgosłupa.'
      },
      {
        id: 'lat-pulldown',
        name: 'Ściąganie drążka wyciągu górnego',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Ściąganie wyciągu górnego',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Najszerszy grzbietu i obły większy',
        synergists: 'Biceps, Dolny czworoboczny',
        setup: 'Uda zablokowane pod wałkami, lekki odchyl tułowia 10–15°.',
        steps: [
          'Obniż barki i ciągnij łokcie w dół w stronę bioder do dotknięcia górnej klatki.',
          'Przytrzymaj sekundę spięcia na dole.',
          'Wróć wolno do pełnego wyprostu rąk u góry.'
        ],
        mistakes: 'Ciągnięcie za kark i mocne bujanie tułowiem do poziomu.'
      },
      {
        id: 'seated-cable-row',
        name: 'Przyciąganie wąskiego uchwytu siedząc (Wyciąg)',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Wiosłowanie na wyciągu',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '10–12 powt.',
        target: 'Środkowa część pleców i najszerszy',
        synergists: 'Tylny bark, Biceps',
        setup: 'Kolana lekko ugięte, klatka wypchnięta dumnie, tułów pionowo.',
        steps: [
          'Pozwól łopatkom lekko rozciągnąć się w przód bez garbienia dołu pleców.',
          'Ściągnij łopatki i przyciągnij trójkąt do dolnej części brzucha.',
          'Przytrzymaj sekundę mocnego spięcia i wróć wolno.'
        ],
        mistakes: 'Huśtanie tułowiem przód-tył przy dużym ciężarze.'
      },
      {
        id: 'straight-arm-pulldown',
        name: 'Narciarz — ściąganie prostych ramion na wyciągu',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        trackLift: 'Narciarz plecy',
        demo: 'pushdown',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Izolacja najszerszego grzbietu (bez udziału bicepsa)',
        synergists: 'Głowa długa tricepsa, Core',
        setup: 'Pochyl tułów ok. 35°, ramiona wyciągnięte przed siebie z minimalnym ugięciem łokci.',
        steps: [
          'Ściągnij drążek/linę po dużym łuku w dół prosto w stronę ud siłą samych pleców.',
          'Dopinaj najszerszy na dole przy udach przez 1 sekundę.',
          'Wróć powoli w górę powyżej linii głowy do pełnego rozciągnięcia.'
        ],
        mistakes: 'Zginanie łokci w trakcie ruchu (zamiana na pushdown tricepsa).'
      }
    ],
    abs: [
      {
        id: 'cable-crunch',
        name: 'Allachy — brzuszki z liną na wyciągu',
        tier: 'S-Tier',
        equip: 'Wyciąg',
        trackLift: 'Allachy na wyciągu',
        demo: 'crunch',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Mięsień prosty brzucha',
        synergists: 'Skośne brzucha',
        setup: 'Klęk przed wyciągiem, lina przy skroniach, biodra zablokowane nieruchomo.',
        steps: [
          'Zwijaj kręgosłup kręg po kręgu w dół, kierując żebra do miednicy.',
          'Zrób pełny wydech i przytrzymaj spięcie brzucha przez 1 sekundę.',
          'Wróć kontrolowanie w górę bez utraty napięcia.'
        ],
        mistakes: 'Zginanie się w samych biodrach z prostymi plecami.'
      },
      {
        id: 'hanging-leg-raise',
        name: 'Unoszenie nóg w zwisie na drążku',
        tier: 'S-Tier',
        equip: 'Ciało',
        trackLift: 'Unoszenie nóg w zwisie',
        demo: 'legraise',
        tempo: '2-1-1-0',
        reps: '10–15 powt.',
        target: 'Dolna i środkowa część brzucha',
        synergists: 'Zginacze bioder, Przedramiona',
        setup: 'Spokojny zwis na drążku bez rozbujania ciała.',
        steps: [
          'Unieś nogi wyżej poziomu, podwijając na końcu miednicę do przodu i w górę.',
          'Zatrzymaj bez zamachu na górze.',
          'Opuść powoli w dół, wyhamowując kołysanie.'
        ],
        mistakes: 'Machanie samymi nogami bez podwinięcia miednicy.'
      },
      {
        id: 'ab-wheel-rollout',
        name: 'Kółko na brzuch (Ab-Wheel Rollout)',
        tier: 'S-Tier',
        equip: 'Ciało',
        trackLift: 'Ab-Wheel Rollout',
        demo: 'plank',
        tempo: '3-1-1-0',
        reps: '8–15 powt.',
        target: 'Cały prosty brzucha i anty-wyprost lędźwi',
        synergists: 'Najszerszy grzbietu, Barki',
        setup: 'Klęk z podwiniętą miednicą pod siebie (koci grzbiet w lędźwiach), ramiona proste na kółku.',
        steps: [
          'Wyjedź płynnie kółkiem do przodu tak daleko, jak pozwala na to napięty brzuch (bez zapadania lędźwi!).',
          'Zatrzymaj przez sekundę z maksymalnie napiętym brzuchem.',
          'Wróć ciągnąc biodra w tył siłą brzucha i najszerszego.'
        ],
        mistakes: 'Wyginanie dolnego odcinka pleców w dół podczas wyjazdu.'
      },
      {
        id: 'cable-woodchopper',
        name: 'Drwal na wyciągu (Skośne brzucha)',
        tier: 'A-Tier',
        equip: 'Wyciąg',
        trackLift: 'Woodchopper wyciąg',
        demo: 'fly',
        tempo: '2-0-1-1',
        reps: '12–15 / strona',
        target: 'Mięśnie skośne brzucha i rotacja core',
        synergists: 'Prosty brzucha, Barki',
        setup: 'Stań bokiem do wyciągu, ramiona niemal proste, stopy szerzej niż barki.',
        steps: [
          'Obracaj klatkę piersiową i tułów po skosie (od góry do przeciwnego biodra lub poziomo).',
          'Pracuj rotacją samego tułowia, nie samymi rękami.',
          'Wróć wolno pod pełną kontrolą oporu.'
        ],
        mistakes: 'Ciągnięcie samymi ramionami ze sztywnym kręgosłupem.'
      },
      {
        id: 'plank-core',
        name: 'Deska RKC (Aktywny Plank)',
        tier: 'A-Tier',
        equip: 'Ciało',
        trackLift: 'Plank',
        demo: 'plank',
        tempo: 'Izometria',
        reps: '30–60 sek.',
        target: 'Poprzeczny brzucha i głęboki core',
        synergists: 'Pośladki, Czworogłowe, Barki',
        setup: 'Przedramiona pod barkami, podwiń miednicę pod siebie, zepnij pośladki i uda.',
        steps: [
          'Przyciągaj izometrycznie łokcie do stóp, a stopy do łokci — daje to 2x mocniejsze napięcie.',
          'Oddychaj równo i utrzymuj głowę w linii kręgosłupa.',
          'Zakończ serię, zanim zapadną się lędźwie.'
        ],
        mistakes: 'Zapadanie bioder w dół i zadzieranie głowy.'
      }
    ],
    quads: [
      {
        id: 'back-squat',
        name: 'Przysiad ze sztangą na plecach',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Przysiad ze sztangą',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Czworogłowe uda, pośladki',
        synergists: 'Prostowniki, Core, Przywodziciele',
        setup: 'Sztanga na kapturach, stopy na szerokość barków, palce lekko na zewnątrz. Pełny wdech do przepony.',
        steps: [
          'Ugnij jednocześnie kolana i biodra, prowadząc kolana dokładnie nad linię stóp.',
          'Zejdź poniżej linii równoległej z ciężarem na środku stopy.',
          'Wypchnij podłogę mocno nogami w górę przy stałym kącie pleców.'
        ],
        mistakes: 'Schodzenie kolan do środka, odrywanie pięt oraz zaokrąglanie dołu pleców.'
      },
      {
        id: 'front-squat',
        name: 'Przysiad przedni / Hack Squat (Maksymalne czworogłowe)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Przysiad przedni',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Głównie czworogłowe uda (pionowy tułów)',
        synergists: 'Górne plecy, Core, Pośladki',
        setup: 'Sztanga spoczywa na przednich barkach, łokcie wysoko w przód, stopy nieco węziej.',
        steps: [
          'Schodź maksymalnie pionowo w dół, pozwalając kolanom wyjść daleko przed palce.',
          'Utrzymuj łokcie wysoko przez cały dół ruchu.',
          'Wypchnij się dynamicznie prostując kolana.'
        ],
        mistakes: 'Opuszczanie łokci w dół, przez co sztanga spada z barków i plecy się garbią.'
      },
      {
        id: 'bulgarian-split-squat',
        name: 'Przysiad bułgarski z hantlami',
        tier: 'S-Tier',
        equip: 'Hantle',
        trackLift: 'Przysiad bułgarski',
        demo: 'lunge',
        tempo: '3-1-1-0',
        reps: '8–12 / noga',
        target: 'Czworogłowe uda i pośladki (jednonóż)',
        synergists: 'Przywodziciele, Core',
        setup: 'Tylna stopa na ławce, rozstaw szeroko na boki jak szyny kolejowe dla stabilności.',
        steps: [
          'Schodź kontrolowanie w dół i lekko w przód na przednią nogę.',
          'Zatrzymaj nisko w pełnym rozciągnięciu uda.',
          'Wypchnij się mocno całą przednią stopą bez pracy z tylnej nogi.'
        ],
        mistakes: 'Stawianie stóp w jednej linii (brak balansu).'
      },
      {
        id: 'leg-press',
        name: 'Wypychanie nóg na suwnicy (Leg Press)',
        tier: 'S-Tier',
        equip: 'Maszyna',
        trackLift: 'Suwnica na nogi',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Izolowane czworogłowe uda',
        synergists: 'Pośladki, Przywodziciele',
        setup: 'Stopy nisko na platformie, miednica i dolne plecy przyklejone do oparcia.',
        steps: [
          'Opuszczaj platformę maksymalnie głęboko bez podwijania miednicy.',
          'Krótka pauza na dole.',
          'Wypychaj do prawie pełnego wyprostu bez blokowania kolan.'
        ],
        mistakes: 'Odrywanie pośladków od siedzenia i przeprost kolan u góry.'
      },
      {
        id: 'leg-extension',
        name: 'Wyprosty nóg siedząc na maszynie',
        tier: 'A-Tier',
        equip: 'Maszyna',
        trackLift: 'Wyprosty nóg siedząc',
        demo: 'lunge',
        tempo: '2-1-1-1',
        reps: '12–18 powt.',
        target: 'Prosty uda (jedyne ćwiczenie trenujące go w pełni)',
        synergists: 'Obszerny przyśrodkowy i boczny',
        setup: 'Oś obrotu maszyny idealnie w linii kolan, wałek tuż nad kostkami, uchwyty mocno trzymane.',
        steps: [
          'Wyprostuj nogi w pełni do końca zakresu.',
          'Zatrzymaj i mocno dopnij czworogłowe na 1 sekundę u góry.',
          'Opuść powoli do maksymalnego zgięcia kolan pod siedzisko.'
        ],
        mistakes: 'Odbijanie ciężaru z samego dołu i unoszenie bioder z siedziska.'
      }
    ],
    hamstrings: [
      {
        id: 'rdl-barbell',
        name: 'Rumuński martwy ciąg (RDL)',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Rumuński martwy ciąg',
        demo: 'rdl',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Dwugłowe uda i pośladki',
        synergists: 'Prostowniki grzbietu, Chwyt',
        setup: 'Kolana lekko ugięte na stałym kącie (~15°), łopatki ściągnięte, gryf przy udach.',
        steps: [
          'Cofaj same biodra jak najdalej do tyłu (zawias biodrowy), ślizgając gryf po nogach.',
          'Zatrzymaj zejście na wysokości połowy piszczeli, gdy biodra kończą ruch w tył.',
          'Wróć do pionu, dopinając pośladki w przód.'
        ],
        mistakes: 'Zginanie pleców zamiast cofania bioder i odsuwanie sztangi od nóg.'
      },
      {
        id: 'deadlift-classic',
        name: 'Martwy ciąg klasyczny',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Martwy ciąg',
        demo: 'deadlift',
        tempo: '1-1-1-0',
        reps: '3–6 powt.',
        target: 'Cały łańcuch tylny, dwugłowe, pośladki, plecy',
        synergists: 'Czworogłowe, Przedramiona, Core',
        setup: 'Sztanga nad środkiem stopy. Złap tuż obok kolan, napnij najszerszy i wybierz luz z gryfu.',
        steps: [
          'Wbij nogi w podłogę, wypchnij klatkę i oderwij płynnie sztangę blisko piszczeli.',
          'Przeprowadź gryf po udach i zablokuj biodra pionowo u góry.',
          'Odłóż ciężar z pełną kontrolą po tym samym torze.'
        ],
        mistakes: 'Szarpanie z zaokrąglonymi plecami i zbyt niskie siadanie biodrami.'
      },
      {
        id: 'hip-thrust',
        name: 'Hip Thrust ze sztangą',
        tier: 'S-Tier',
        equip: 'Sztanga',
        trackLift: 'Hip Thrust',
        demo: 'hipthrust',
        tempo: '2-1-1-1',
        reps: '8–12 powt.',
        target: 'Mięsień pośladkowy wielki',
        synergists: 'Dwugłowe uda, Przywodziciel wielki',
        setup: 'Dolny brzeg łopatek na ławce, piszczele w górnej pozycji pod kątem 90°.',
        steps: [
          'Wypchnij biodra do poziomu z jednoczesnym podwinięciem miednicy.',
          'Przytrzymaj 1 sekundę silnego skurczu pośladków u góry.',
          'Opuść biodra razem z tułowiem w jednej linii.'
        ],
        mistakes: 'Wyginanie dolnych pleców w górze i odchylanie głowy do tyłu.'
      },
      {
        id: 'seated-leg-curl',
        name: 'Uginanie nóg siedząc / leżąc na maszynie',
        tier: 'S-Tier',
        equip: 'Maszyna',
        trackLift: 'Uginanie nóg (Dwugłowe)',
        demo: 'hipthrust',
        tempo: '3-1-1-1',
        reps: '10–15 powt.',
        target: 'Izolacja dwugłowych ud (głowa krótka i długa)',
        synergists: 'Łydki (brzuchaty)',
        setup: 'Wersja siedząca zapewnia lepsze rozciągnięcie w stawie biodrowym. Zablokuj mocno wałek nad udami.',
        steps: [
          'Zegnij kolana maksymalnie mocno do końca zakresu ruchu.',
          'Przytrzymaj 1 sekundę skurczu z palcami stóp skierowanymi na siebie.',
          'Wracaj bardzo wolno przez 3 sekundy do pełnego wyprostu kolan.'
        ],
        mistakes: 'Odrywanie bioder na maszynie leżącej i skracanie wyprostu.'
      },
      {
        id: 'back-extension',
        name: 'Wyprosty tułowia na ławce rzymskiej (45°)',
        tier: 'A-Tier',
        equip: 'Ciało',
        trackLift: 'Ławka rzymska',
        demo: 'rdl',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Pośladki, dwugłowe, prostowniki grzbietu',
        synergists: 'Łydki',
        setup: 'Górna krawędź poduszki tuż poniżej kości biodrowych, stopy lekko na zewnątrz.',
        steps: [
          'Opuść tułów nisko w dół (możesz lekko zaokrąglić górę pleców, żeby wyłączyć lędźwie i skupić się na pośladkach).',
          'Wróć do góry wypychając biodra w poduszkę siłą pośladków i dwugłowych.',
          'Zatrzymaj dokładnie w linii ciała bez wyginania się w tył.'
        ],
        mistakes: 'Przeprost pleców wysoko w górę ponad linię nóg.'
      }
    ],
    calves: [
      {
        id: 'standing-calf-raise',
        name: 'Wspięcia na palce stojąc',
        tier: 'S-Tier',
        equip: 'Maszyna',
        trackLift: 'Wspięcia na łydki',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Mięsień brzuchaty łydki',
        synergists: 'Płaszczkowaty',
        setup: 'Przednia część stopy na stopniu, kolana prawie wyprostowane.',
        steps: [
          'Opuść pięty jak najniżej i ZATRZYMAJ na pełne 2 sekundy w rozciągnięciu.',
          'Wypchnij się wysoko na palce i zatrzymaj na 1 sekundę.',
          'Schodź powoli przez 3 sekundy do kolejnej pauzy.'
        ],
        mistakes: 'Odbijanie się z dołu jak na sprężynie bez pauzy.'
      },
      {
        id: 'seated-calf-raise',
        name: 'Wspięcia na palce siedząc',
        tier: 'A-Tier',
        equip: 'Maszyna',
        trackLift: 'Łydki siedząc',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '15–20 powt.',
        target: 'Mięsień płaszczkowaty łydki',
        synergists: 'Brzuchaty łydki',
        setup: 'Kolana ugięte 90°, ciężar stabilnie tuż nad kolanami.',
        steps: [
          'Zejdź piętami maksymalnie w dół i wytrzymaj 2 sekundy.',
          'Unieś ciężar do pełnego spięcia łydki na 1 sekundę.',
          'Kontroluj każde zejście.'
        ],
        mistakes: 'Szybkie szarpane ruchy o krótkim zakresie.'
      },
      {
        id: 'leg-press-calf',
        name: 'Wspięcia na palce na suwnicy',
        tier: 'S-Tier',
        equip: 'Maszyna',
        trackLift: 'Łydki na suwnicy',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Brzuchaty łydki (brak nacisku na kręgosłup)',
        synergists: 'Płaszczkowaty',
        setup: 'Nogi niemal wyprostowane (minimalnie odblokowane kolana), palce na samym dole platformy.',
        steps: [
          'Pozwól platformie cofnąć stopy maksymalnie do siebie i wytrzymaj 2 sekundy.',
          'Wypchnij ciężar samymi stawami skokowymi aż do końca zakresu.',
          'Przytrzymaj 1 sekundę i wróć powoli.'
        ],
        mistakes: 'Pomaganie sobie uginaniem kolan w trakcie wspięć.'
      },
      {
        id: 'single-leg-calf',
        name: 'Wspięcia jednonóż na stopniu z hantlem',
        tier: 'A-Tier',
        equip: 'Hantle',
        trackLift: 'Łydki jednonóż',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '10–15 / noga',
        target: 'Wyrównanie dysproporcji łydek',
        synergists: 'Stabilizatory kostki',
        setup: 'Jedna dłoń przytrzymuje się poręczy, w drugiej hantel, jedna noga na stopniu.',
        steps: [
          'Zejdź piętą maksymalnie nisko i zatrzymaj na 2 pełne sekundy.',
          'Wypchnij ciało wysoko w górę przez duży palec stopy.',
          'Wróć wolno w dół pod pełną kontrolą.'
        ],
        mistakes: 'Przekrzywianie kostki na zewnętrzną krawędź stopy.'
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

    const c1x = (bx + tx * rB * 0.95).toFixed(1);
    const c1y = (by + ty * rB * 0.95).toFixed(1);
    const c0x = (ax - tx * rA * 0.95).toFixed(1);
    const c0y = (ay - ty * rA * 0.95).toFixed(1);

    return `M${sx1},${sy1} Q${mx1},${my1} ${ex1},${ey1} Q${c1x},${c1y} ${ex2},${ey2} Q${mx2},${my2} ${sx2},${sy2} Q${c0x},${c0y} ${sx1},${sy1} Z`;
  }

  function rigMuscle(p0, p1, rA, rMid, rB, bulge, fill, dur = '2.3s', shadow = true) {
    const d0 = musclePathD(p0[0][0], p0[0][1], p1[0][0], p1[0][1], rA, rMid, rB, bulge);
    const d1 = musclePathD(p0[1][0], p0[1][1], p1[1][0], p1[1][1], rA, rMid, rB, bulge);
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    return `
      ${shadow ? `<path d="${d0}" fill="#070709" transform="translate(1.5,2.5)" opacity="0.55">${anim}</path>` : ''}
      <path d="${d0}" fill="${fill}" stroke="rgba(255,255,255,0.14)" stroke-width="0.9">${anim}</path>
    `;
  }

  function headPathD(cx, cy, dir = 1) {
    return `M${(cx - 8 * dir).toFixed(1)},${(cy + 8).toFixed(1)} C${(cx - 10 * dir).toFixed(1)},${(cy - 8).toFixed(1)} ${(cx + 9 * dir).toFixed(1)},${(cy - 12).toFixed(1)} ${(cx + 10 * dir).toFixed(1)},${(cy + 2).toFixed(1)} Q${(cx + 9 * dir).toFixed(1)},${(cy + 10).toFixed(1)} ${(cx + 2 * dir).toFixed(1)},${(cy + 11).toFixed(1)} Q${(cx - 6 * dir).toFixed(1)},${(cy + 11).toFixed(1)} ${(cx - 8 * dir).toFixed(1)},${(cy + 8).toFixed(1)} Z`;
  }

  function rigHead(p, fill, dir = 1, dur = '2.3s') {
    const d0 = headPathD(p[0][0], p[0][1], dir);
    const d1 = headPathD(p[1][0], p[1][1], dir);
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    return `<path d="${d0}" fill="${fill}" stroke="rgba(255,255,255,0.14)" stroke-width="0.9">${anim}</path>`;
  }

  function rigShoe(p, dir = 1, dur = '2.3s') {
    const [xa, ya] = p[0];
    const [xb, yb] = p[1];
    const d0 = `M${xa - 4 * dir},${ya - 2} L${xa + 12 * dir},${ya + 1} Q${xa + 14 * dir},${ya + 4} ${xa + 10 * dir},${ya + 5} L${xa - 5 * dir},${ya + 5} Z`;
    const d1 = `M${xb - 4 * dir},${yb - 2} L${xb + 12 * dir},${yb + 1} Q${xb + 14 * dir},${yb + 4} ${xb + 10 * dir},${yb + 5} L${xb - 5 * dir},${yb + 5} Z`;
    const anim = d0 !== d1 ? animAttr('d', `${d0};${d1};${d1};${d0}`, dur) : '';
    return `<path d="${d0}" fill="#27272f" stroke="#52525b" stroke-width="1">${anim}</path>`;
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
      <circle cx="${xa}" cy="${ya}" r="${r}" fill="url(#fbPlateGrad)" stroke="#ff3b4e" stroke-width="2.2">${xy}</circle>
      <circle cx="${xa}" cy="${ya}" r="${(r * 0.64).toFixed(1)}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1">${xy}</circle>
      <circle cx="${xa}" cy="${ya}" r="${Math.max(2.6, Math.round(r * 0.28))}" fill="#e4e4e7" stroke="#52525b" stroke-width="1">${xy}</circle>
    `;
  }

  function studioDefs(uid) {
    return `
      <defs>
        <linearGradient id="fbBody3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#585863"/>
          <stop offset="55%" stop-color="#32323a"/>
          <stop offset="100%" stop-color="#19191f"/>
        </linearGradient>
        <linearGradient id="fbLimb3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#a1a1aa"/>
          <stop offset="55%" stop-color="#62626d"/>
          <stop offset="100%" stop-color="#32323a"/>
        </linearGradient>
        <linearGradient id="fbMuscle3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff7a86"/>
          <stop offset="45%" stop-color="#ff2e42"/>
          <stop offset="100%" stop-color="#8f0d1b"/>
        </linearGradient>
        <linearGradient id="fbBench3d_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#32323b"/>
          <stop offset="100%" stop-color="#15151a"/>
        </linearGradient>
        <radialGradient id="fbPlateGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#474750"/>
          <stop offset="100%" stop-color="#141418"/>
        </radialGradient>
        <radialGradient id="fbGlow_${uid}" cx="50%" cy="45%" r="58%">
          <stop offset="0%" stop-color="#ff3b4e" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#0a0a0d" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="280" height="156" fill="url(#fbGlow_${uid})"/>
      <line x1="16" y1="144" x2="264" y2="144" stroke="#26262e" stroke-width="2" stroke-linecap="round"/>
    `;
  }

  function renderDemoSvg(demo, opts = {}) {
    const dur = opts.dur || '2.3s';
    const uid = demo;
    const body = `url(#fbBody3d_${uid})`;
    const limb = `url(#fbLimb3d_${uid})`;
    const hot = `url(#fbMuscle3d_${uid})`;
    const bench = `url(#fbBench3d_${uid})`;
    const steel = '#e4e4e7';
    const frame = '#202027';

    if (demo === 'bench') {
      const sh = [[106, 97], [106, 97]];
      const el = [[106, 68], [89, 109]];
      const wr = [[106, 35], [106, 84]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="86" y1="16" x2="86" y2="144" stroke="${frame}" stroke-width="5"/>
          <rect x="44" y="104" width="154" height="10" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="64" y1="114" x2="64" y2="144" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="178" y1="114" x2="178" y2="144" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          ${rigHead([[61, 93], [61, 93]], body, 1, dur)}
          ${rigMuscle([[74, 97], [74, 97]], [[156, 98], [156, 98]], 8.5, 9.5, 7, 1, body, dur)}
          <path d="M88 92 C98 83 118 83 126 95 Z" fill="${hot}"/>
          ${rigMuscle([[156, 98], [156, 98]], [[185, 111], [185, 111]], 7, 7.5, 5.5, 1, body, dur)}
          ${rigMuscle([[185, 111], [185, 111]], [[194, 139], [194, 139]], 5.5, 6.2, 4, 1, body, dur)}
          ${rigShoe([[194, 139], [194, 139]], 1, dur)}
          <line x1="106" y1="34" x2="106" y2="85" stroke="rgba(255,59,78,0.42)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.5, 6.4, 4.4, 1, limb, dur)}
          ${rigMuscle(el, wr, 4.4, 4.8, 3.3, 1, limb, dur)}
          ${rigPlate(wr, 14, dur)}
        </svg>`;
    }

    if (demo === 'incline') {
      const sh = [[100, 74], [100, 74]];
      const el = [[102, 48], [86, 82]];
      const wr = [[104, 22], [100, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <polyline points="62,62 128,106 184,106" fill="none" stroke="${bench}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="88" y1="84" x2="88" y2="144" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="172" y1="106" x2="172" y2="144" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          ${rigHead([[72, 51], [72, 51]], body, 1, dur)}
          ${rigMuscle([[82, 62], [82, 62]], [[128, 96], [128, 96]], 8.5, 9.2, 7, 1, body, dur)}
          <path d="M86 60 Q104 59 116 78 L92 78 Z" fill="${hot}"/>
          ${rigMuscle([[130, 98], [130, 98]], [[166, 111], [166, 111]], 6.8, 7.2, 5.2, 1, body, dur)}
          ${rigMuscle([[166, 111], [166, 111]], [[182, 139], [182, 139]], 5.2, 5.8, 4, 1, body, dur)}
          ${rigShoe([[182, 139], [182, 139]], 1, dur)}
          <line x1="104" y1="22" x2="100" y2="56" stroke="rgba(255,59,78,0.42)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 5.4, 6.2, 4.2, 1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 11, dur)}
        </svg>`;
    }

    if (demo === 'fly') {
      const shL = [[118, 61], [118, 61]];
      const elL = [[72, 68], [96, 86]];
      const wrL = [[46, 66], [112, 92]];
      const shR = [[162, 61], [162, 61]];
      const elR = [[208, 68], [184, 86]];
      const wrR = [[234, 66], [168, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="26" y1="14" x2="26" y2="144" stroke="${frame}" stroke-width="5"/>
          <line x1="254" y1="14" x2="254" y2="144" stroke="${frame}" stroke-width="5"/>
          ${rigHead([[140, 33], [140, 33]], body, 1, dur)}
          ${rigMuscle([[140, 48], [140, 48]], [[140, 102], [140, 102]], 17, 16, 12, 0, body, dur)}
          <rect x="120" y="54" width="40" height="22" rx="7" fill="${hot}"/>
          ${rigMuscle([[129, 102], [129, 102]], [[125, 139], [125, 139]], 6.8, 7.2, 4.5, 0, body, dur)}
          ${rigMuscle([[151, 102], [151, 102]], [[155, 139], [155, 139]], 6.8, 7.2, 4.5, 0, body, dur)}
          ${rigShoe([[125, 139], [125, 139]], -1, dur)}
          ${rigShoe([[155, 139], [155, 139]], 1, dur)}
          ${rigLine([[26, 60], [26, 60]], wrL, '#52525b', 1.8, dur)}
          ${rigLine([[254, 60], [254, 60]], wrR, '#52525b', 1.8, dur)}
          ${rigMuscle(shL, elL, 5, 5.8, 4, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 4, 4.5, 3, 1, limb, dur)}
          ${rigJoint(wrL, 5.5, '#ff3b4e', dur)}
          ${rigMuscle(shR, elR, 5, 5.8, 4, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 4, 4.5, 3, -1, limb, dur)}
          ${rigJoint(wrR, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'curl') {
      const sh = [[116, 52], [116, 52]];
      const el = [[118, 90], [120, 88]];
      const wr = [[124, 128], [150, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigHead([[116, 26], [116, 26]], body, 1, dur)}
          ${rigMuscle([[116, 41], [116, 41]], [[116, 98], [116, 98]], 13.5, 12, 10.5, 0, body, dur)}
          ${rigMuscle([[111, 98], [111, 98]], [[108, 139], [108, 139]], 7, 7.2, 4.5, 1, body, dur)}
          ${rigMuscle([[122, 98], [122, 98]], [[126, 139], [126, 139]], 7, 7.2, 4.5, 1, body, dur)}
          ${rigShoe([[108, 139], [108, 139]], 1, dur)}
          ${rigShoe([[126, 139], [126, 139]], 1, dur)}
          <path d="M124 128 A 38 38 0 0 0 150 56" fill="none" stroke="rgba(255,59,78,0.42)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigMuscle(sh, el, 6, 7.6, 4.8, 1, hot, dur)}
          ${rigMuscle(el, wr, 4.8, 5.4, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 11, dur)}
        </svg>`;
    }

    if (demo === 'pushdown') {
      const sh = [[112, 52], [112, 52]];
      const el = [[126, 84], [126, 84]];
      const wr = [[156, 62], [134, 124]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="178" y1="12" x2="178" y2="144" stroke="${frame}" stroke-width="6"/>
          <line x1="178" y1="12" x2="144" y2="12" stroke="${frame}" stroke-width="5"/>
          <rect x="171" y="56" width="14" height="32" rx="2" fill="#32323b"/>
          ${rigHead([[112, 28], [112, 28]], body, 1, dur)}
          ${rigMuscle([[111, 43], [111, 43]], [[111, 98], [111, 98]], 13, 12, 10, 0, body, dur)}
          ${rigMuscle([[106, 98], [106, 98]], [[99, 139], [99, 139]], 6.8, 7, 4.4, 1, body, dur)}
          ${rigMuscle([[116, 98], [116, 98]], [[124, 139], [124, 139]], 6.8, 7, 4.4, 1, body, dur)}
          ${rigShoe([[99, 139], [99, 139]], 1, dur)}
          ${rigShoe([[124, 139], [124, 139]], 1, dur)}
          ${rigLine([[148, 14], [148, 14]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, el, 6, 7.4, 4.6, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.5, 5, 3.2, 1, limb, dur)}
          ${rigJoint(wr, 5.8, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'skullcrusher') {
      const sh = [[104, 94], [104, 94]];
      const el = [[90, 58], [90, 58]];
      const wr = [[102, 24], [58, 76]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="52" y="104" width="150" height="10" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="72" y1="114" x2="72" y2="144" stroke="${frame}" stroke-width="6"/>
          <line x1="180" y1="114" x2="180" y2="144" stroke="${frame}" stroke-width="6"/>
          ${rigHead([[70, 93], [70, 93]], body, 1, dur)}
          ${rigMuscle([[84, 97], [84, 97]], [[158, 97], [158, 97]], 8.5, 9, 7, 1, body, dur)}
          ${rigMuscle([[158, 97], [158, 97]], [[185, 111], [185, 111]], 6.8, 7.2, 5.2, 1, body, dur)}
          ${rigMuscle([[185, 111], [185, 111]], [[194, 139], [194, 139]], 5.2, 5.8, 4, 1, body, dur)}
          ${rigShoe([[194, 139], [194, 139]], 1, dur)}
          ${rigMuscle(sh, el, 5.8, 7, 4.4, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.4, 4.8, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 10.5, dur)}
        </svg>`;
    }

    if (demo === 'dip') {
      const hd = [[140, 26], [140, 48]];
      const sh = [[140, 42], [140, 64]];
      const hp = [[140, 88], [140, 110]];
      const kn = [[140, 114], [140, 136]];
      const el = [[118, 60], [106, 62]];
      const wr = [[116, 80], [116, 80]];
      const elR = [[162, 60], [174, 62]];
      const wrR = [[164, 80], [164, 80]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="82" y1="80" x2="198" y2="80" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="94" y1="80" x2="94" y2="144" stroke="${frame}" stroke-width="5"/>
          <line x1="186" y1="80" x2="186" y2="144" stroke="${frame}" stroke-width="5"/>
          ${rigHead(hd, body, 1, dur)}
          ${rigMuscle(sh, hp, 13, 12, 10, 0, body, dur)}
          ${rigMuscle(hp, kn, 7.5, 7.2, 4.8, 0, body, dur)}
          ${rigMuscle(sh, el, 5.2, 6.2, 4.2, -1, hot, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigMuscle(sh, elR, 5.2, 6.2, 4.2, 1, hot, dur)}
          ${rigMuscle(elR, wrR, 4.2, 4.6, 3.2, -1, limb, dur)}
        </svg>`;
    }

    if (demo === 'ohp') {
      const shL = [[118, 58], [118, 58]];
      const shR = [[162, 58], [162, 58]];
      const elL = [[112, 82], [112, 40]];
      const elR = [[168, 82], [168, 40]];
      const wrL = [[110, 54], [110, 18]];
      const wrR = [[170, 54], [170, 18]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigHead([[140, 38], [140, 38]], body, 1, dur)}
          ${rigMuscle([[140, 52], [140, 52]], [[140, 102], [140, 102]], 17, 15, 11.5, 0, body, dur)}
          ${rigMuscle([[131, 102], [131, 102]], [[127, 139], [127, 139]], 6.8, 7, 4.4, 0, body, dur)}
          ${rigMuscle([[149, 102], [149, 102]], [[153, 139], [153, 139]], 6.8, 7, 4.4, 0, body, dur)}
          ${rigShoe([[127, 139], [127, 139]], -1, dur)}
          ${rigShoe([[153, 139], [153, 139]], 1, dur)}
          <circle cx="118" cy="58" r="8" fill="${hot}"/>
          <circle cx="162" cy="58" r="8" fill="${hot}"/>
          ${rigMuscle(shL, elL, 5, 5.5, 4, 1, limb, dur)}
          ${rigMuscle(elL, wrL, 4, 4.4, 3.2, 1, limb, dur)}
          ${rigMuscle(shR, elR, 5, 5.5, 4, -1, limb, dur)}
          ${rigMuscle(elR, wrR, 4, 4.4, 3.2, -1, limb, dur)}
          ${rigLine([[84, 54], [84, 18]], [[196, 54], [196, 18]], steel, 3.8, dur)}
          ${rigPlate([[82, 54], [82, 18]], 10.5, dur)}
          ${rigPlate([[198, 54], [198, 18]], 10.5, dur)}
        </svg>`;
    }

    if (demo === 'lateral') {
      const shL = [[120, 56], [120, 56]];
      const shR = [[160, 56], [160, 56]];
      const wrL = [[110, 102], [68, 58]];
      const wrR = [[170, 102], [212, 58]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigHead([[140, 30], [140, 30]], body, 1, dur)}
          ${rigMuscle([[140, 45], [140, 45]], [[140, 101], [140, 101]], 17, 15, 11.5, 0, body, dur)}
          ${rigMuscle([[131, 101], [131, 101]], [[127, 139], [127, 139]], 6.8, 7, 4.4, 0, body, dur)}
          ${rigMuscle([[149, 101], [149, 101]], [[153, 139], [153, 139]], 6.8, 7, 4.4, 0, body, dur)}
          ${rigShoe([[127, 139], [127, 139]], -1, dur)}
          ${rigShoe([[153, 139], [153, 139]], 1, dur)}
          <circle cx="118" cy="54" r="8.5" fill="${hot}"/>
          <circle cx="162" cy="54" r="8.5" fill="${hot}"/>
          ${rigMuscle(shL, wrL, 5, 5.2, 3.4, 1, limb, dur)}
          ${rigMuscle(shR, wrR, 5, 5.2, 3.4, -1, limb, dur)}
          ${rigPlate(wrL, 8, dur)}
          ${rigPlate(wrR, 8, dur)}
        </svg>`;
    }

    if (demo === 'facepull') {
      const sh = [[168, 56], [168, 56]];
      const el = [[128, 58], [176, 48]];
      const wr = [[92, 46], [156, 32]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="36" y1="12" x2="36" y2="144" stroke="${frame}" stroke-width="6"/>
          ${rigHead([[176, 34], [176, 34]], body, -1, dur)}
          ${rigMuscle([[174, 48], [174, 48]], [[174, 102], [174, 102]], 13, 12, 10, 0, body, dur)}
          ${rigMuscle([[168, 102], [168, 102]], [[154, 139], [154, 139]], 6.5, 6.8, 4.4, -1, body, dur)}
          ${rigMuscle([[182, 102], [182, 102]], [[196, 139], [196, 139]], 6.5, 6.8, 4.4, 1, body, dur)}
          ${rigShoe([[154, 139], [154, 139]], -1, dur)}
          ${rigShoe([[196, 139], [196, 139]], -1, dur)}
          <circle cx="168" cy="56" r="8.5" fill="${hot}"/>
          ${rigLine([[38, 44], [38, 44]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, el, 5.2, 5.8, 4.2, -1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigJoint(wr, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'wrist') {
      const wr = [[154, 84], [154, 84]];
      const hd = [[182, 98], [178, 62]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="44" y="92" width="118" height="12" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          <line x1="66" y1="104" x2="66" y2="144" stroke="${frame}" stroke-width="6"/>
          <line x1="146" y1="104" x2="146" y2="144" stroke="${frame}" stroke-width="6"/>
          ${rigMuscle([[64, 83], [64, 83]], [[154, 84], [154, 84]], 8.5, 9, 5.2, 1, hot, dur)}
          ${rigMuscle(wr, hd, 4.5, 5, 3.8, 1, limb, dur)}
          ${rigPlate(hd, 11.5, dur)}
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
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="68" y1="20" x2="212" y2="20" stroke="${steel}" stroke-width="4.5" stroke-linecap="round"/>
          ${rigMuscle(wrL, elL, 3.8, 4.6, 4.2, 1, limb, dur)}
          ${rigMuscle(elL, shL, 4.2, 5.4, 5, 1, limb, dur)}
          ${rigMuscle(wrR, elR, 3.8, 4.6, 4.2, -1, limb, dur)}
          ${rigMuscle(elR, shR, 4.2, 5.4, 5, -1, limb, dur)}
          ${rigHead([[140, 56], [140, 24]], body, 1, dur)}
          ${rigMuscle([[140, 70], [140, 38]], [[140, 112], [140, 80]], 18, 15, 11, 0, hot, dur)}
          ${rigMuscle([[132, 112], [132, 80]], [[130, 140], [130, 114]], 6.5, 6.8, 4.2, 0, body, dur)}
          ${rigMuscle([[148, 112], [148, 80]], [[150, 140], [150, 114]], 6.5, 6.8, 4.2, 0, body, dur)}
        </svg>`;
    }

    if (demo === 'row') {
      const sh = [[104, 64], [104, 64]];
      const el = [[102, 92], [126, 60]];
      const wr = [[104, 118], [122, 86]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigHead([[84, 52], [84, 52]], body, -1, dur)}
          ${rigMuscle([[94, 60], [94, 60]], [[156, 84], [156, 84]], 10, 11, 8.5, 1, hot, dur)}
          ${rigMuscle([[154, 84], [154, 84]], [[146, 114], [146, 114]], 7.2, 7.6, 5.2, 1, body, dur)}
          ${rigMuscle([[146, 114], [146, 114]], [[156, 139], [156, 139]], 5.2, 5.8, 4, 1, body, dur)}
          ${rigShoe([[156, 139], [156, 139]], -1, dur)}
          ${rigMuscle(sh, el, 5.2, 6, 4.2, -1, limb, dur)}
          ${rigMuscle(el, wr, 4.2, 4.6, 3.2, 1, limb, dur)}
          ${rigPlate(wr, 12, dur)}
        </svg>`;
    }

    if (demo === 'crunch') {
      const hd = [[108, 36], [106, 78]];
      const sh = [[116, 52], [116, 86]];
      const hp = [[132, 102], [132, 102]];
      const wr = [[104, 40], [104, 84]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="84" y1="12" x2="84" y2="144" stroke="${frame}" stroke-width="6"/>
          ${rigMuscle([[132, 102], [132, 102]], [[162, 134], [162, 134]], 7.5, 7.5, 5.5, 1, body, dur)}
          ${rigMuscle([[162, 134], [162, 134]], [[196, 138], [196, 138]], 5.5, 5.8, 4, 1, body, dur)}
          ${rigLine([[86, 18], [86, 18]], wr, '#62626d', 2, dur)}
          ${rigMuscle(sh, hp, 9.5, 10.5, 8.5, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.5, 5, 3.4, 1, limb, dur)}
        </svg>`;
    }

    if (demo === 'legraise') {
      const hp = [[134, 86], [134, 78]];
      const kn = [[134, 114], [98, 72]];
      const an = [[134, 140], [74, 68]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="92" y1="14" x2="176" y2="14" stroke="${steel}" stroke-width="4.5" stroke-linecap="round"/>
          ${rigMuscle([[134, 14], [134, 14]], [[134, 42], [134, 42]], 4, 4.8, 4.5, 1, limb, dur)}
          ${rigHead([[134, 30], [134, 30]], body, -1, dur)}
          ${rigMuscle([[134, 42], [134, 42]], [[134, 84], [134, 84]], 10, 9.5, 8.5, 0, hot, dur)}
          ${rigMuscle(hp, kn, 7.2, 7.5, 5, 1, limb, dur)}
          ${rigMuscle(kn, an, 5, 5.6, 3.6, 1, limb, dur)}
        </svg>`;
    }

    if (demo === 'plank') {
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigHead([[64, 84], [64, 84]], body, -1, dur)}
          ${rigMuscle([[76, 88], [76, 88]], [[158, 96], [158, 96]], 9.5, 9, 8, 0, body, dur)}
          ${rigMuscle([[158, 96], [158, 96]], [[214, 114], [214, 114]], 7.5, 7, 4.5, 0, body, dur)}
          <rect x="96" y="87" width="46" height="14" rx="7" fill="${hot}" class="anim-pulse"/>
          <polyline points="80,92 78,116 98,116" fill="none" stroke="${limb}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigShoe([[214, 139], [214, 139]], -1, dur)}
        </svg>`;
    }

    if (demo === 'squat') {
      const hd = [[140, 26], [132, 60]];
      const sh = [[138, 40], [128, 72]];
      const hp = [[138, 82], [158, 104]];
      const kn = [[138, 112], [116, 104]];
      const an = [[138, 139], [138, 139]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="138" y1="36" x2="128" y2="70" stroke="rgba(255,59,78,0.42)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigMuscle(hp, kn, 8, 8.8, 5.5, 1, hot, dur)}
          ${rigMuscle(kn, an, 5.5, 6.2, 4, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 9.5, 9, 8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigPlate(sh, 11.5, dur)}
        </svg>`;
    }

    if (demo === 'lunge') {
      const hd = [[136, 26], [136, 56]];
      const sh = [[136, 40], [136, 70]];
      const hp = [[136, 82], [136, 106]];
      const knF = [[110, 110], [92, 106]];
      const anF = [[102, 139], [98, 139]];
      const knB = [[162, 112], [158, 134]];
      const anB = [[176, 124], [184, 124]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="172" y="122" width="44" height="22" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, knB, 7, 7, 5, 1, '#52525b', dur)}
          ${rigMuscle(knB, anB, 5, 5.4, 3.8, 1, '#52525b', dur)}
          ${rigMuscle(hp, knF, 7.8, 8.6, 5.4, 1, hot, dur)}
          ${rigMuscle(knF, anF, 5.4, 6, 4, 1, limb, dur)}
          ${rigShoe(anF, -1, dur)}
          ${rigMuscle(sh, hp, 9.2, 8.8, 7.8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigJoint(hp, 6.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'rdl') {
      const hd = [[132, 28], [80, 56]];
      const sh = [[132, 44], [92, 62]];
      const hp = [[138, 86], [156, 88]];
      const kn = [[136, 114], [138, 114]];
      const an = [[134, 139], [134, 139]];
      const wr = [[126, 92], [110, 114]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigMuscle(hp, kn, 7.8, 8.6, 5.4, -1, hot, dur)}
          ${rigMuscle(kn, an, 5.4, 6, 4, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 9.5, 9, 8, 1, body, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.6, 5, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 12, dur)}
        </svg>`;
    }

    if (demo === 'deadlift') {
      const hd = [[132, 64], [134, 28]];
      const sh = [[130, 74], [134, 42]];
      const hp = [[156, 96], [136, 86]];
      const kn = [[120, 108], [134, 114]];
      const an = [[134, 139], [134, 139]];
      const wr = [[126, 128], [132, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigMuscle(hp, kn, 7.8, 8.4, 5.4, 1, body, dur)}
          ${rigMuscle(kn, an, 5.4, 6, 4, 1, limb, dur)}
          ${rigShoe(an, -1, dur)}
          ${rigMuscle(sh, hp, 9.8, 9.2, 8.2, 1, hot, dur)}
          ${rigHead(hd, body, -1, dur)}
          ${rigMuscle(sh, wr, 4.8, 5, 3.4, 1, limb, dur)}
          ${rigPlate(wr, 13.5, dur)}
        </svg>`;
    }

    if (demo === 'hipthrust') {
      const hd = [[74, 58], [76, 62]];
      const sh = [[82, 74], [84, 74]];
      const hp = [[136, 114], [140, 78]];
      const kn = [[178, 88], [182, 78]];
      const an = [[182, 139], [182, 139]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="42" y="76" width="44" height="68" rx="5" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, kn, 7.6, 8.2, 5.2, 1, body, dur)}
          ${rigMuscle(kn, an, 5.2, 5.8, 4, 1, limb, dur)}
          ${rigShoe(an, 1, dur)}
          ${rigMuscle(sh, hp, 9.5, 9, 8.2, 1, hot, dur)}
          ${rigHead(hd, body, 1, dur)}
          ${rigPlate(hp, 12, dur)}
        </svg>`;
    }

    if (demo === 'calf') {
      const hd = [[140, 32], [140, 18]];
      const sh = [[140, 46], [140, 32]];
      const hp = [[140, 88], [140, 74]];
      const kn = [[140, 112], [140, 98]];
      const an = [[140, 134], [140, 116]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="92" y="128" width="96" height="16" rx="4" fill="${bench}" stroke="#3a3a44" stroke-width="1"/>
          ${rigMuscle(hp, kn, 7.6, 8.2, 5.4, 1, body, dur)}
          ${rigMuscle(kn, an, 5.4, 7.4, 3.8, -1, hot, dur)}
          ${rigMuscle(sh, hp, 10, 9.5, 8.5, 0, body, dur)}
          ${rigHead(hd, body, 1, dur)}
        </svg>`;
    }

    return renderDemoSvg('bench', opts);
  }

  function getMuscle(id) {
    return MUSCLE_GROUPS.find((m) => m.id === id) || MUSCLE_GROUPS[0];
  }

  function getExercises(muscleId) {
    return EXERCISES[muscleId] || EXERCISES.chest;
  }

  function getAllExercises() {
    return Object.entries(EXERCISES).flatMap(([muscle, list]) => list.map((ex) => ({ ...ex, muscle })));
  }

  return {
    MUSCLE_GROUPS,
    EXERCISES,
    renderMannequin,
    renderDemoSvg,
    getMuscle,
    getExercises,
    getAllExercises
  };
})();
