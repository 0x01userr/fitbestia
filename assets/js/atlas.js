window.FitAtlas = (function () {
  const MUSCLE_GROUPS = [
    { id: 'chest', name: 'Klatka', fullName: 'Klatka piersiowa', side: 'front', focus: 'Wyciskania poziome, skos górny oraz pełne rozciąganie w rozpiętkach.' },
    { id: 'shoulders', name: 'Barki', fullName: 'Mięśnie naramienne', side: 'front', focus: 'Akton przedni, środkowy (szerokość obręczy) i tylny dla zdrowych stawów.' },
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
        trackLift: 'Wyciskanie sztangi na ławce',
        demo: 'bench',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Środek klatki, przedni bark, triceps',
        setup: 'Oczy dokładnie pod gryfem. Łopatki ściągnięte w dół i do siebie, lekki mostek piersiowy, stopy mocno w podłodze.',
        steps: [
          'Zdejmij sztangę nad linię barków i ustabilizuj nadgarstki pionowo nad przedramionami.',
          'Opuszczaj sztangę przez 3 sekundy na dolną część mostka — łokcie prowadź pod kątem ok. 45° do tułowia.',
          'Zatrzymaj na ułamek sekundy na klatce bez odbijania i wypchnij dynamicznie w górę lekko w stronę stojaków.'
        ],
        mistakes: 'Odbijanie gryfu od klatki, rozkładanie łokci na 90° (ból barków) i odrywanie pośladków od ławki.'
      },
      {
        id: 'incline-db-press',
        name: 'Wyciskanie hantli na skosie 30°',
        tier: 'S-Tier',
        trackLift: 'Wyciskanie hantli skos górny',
        demo: 'incline',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Górna część klatki (obojczykowa)',
        setup: 'Kąt oparcia 30° (wyższy zabiera pracę na barki). Łopatki dociśnięte do oparcia, łokcie pod kątem 45°.',
        steps: [
          'Opuść hantle głęboko po bokach górnej klatki, utrzymując przedramiona pionowo do ziemi.',
          'Poczuj pełne rozciągnięcie górnych włókien na dole i zatrzymaj na chwilę bez zapadania barków.',
          'Wypchnij w górę po lekkim łuku do środka, nie obijając hantli o siebie.'
        ],
        mistakes: 'Zbyt stromy skos ławki (45–60°), płytkie zejście oraz wysuwanie barków do przodu.'
      },
      {
        id: 'cable-fly',
        name: 'Rozpiętki na bramie / linkach wyciągu',
        tier: 'A-Tier',
        trackLift: 'Rozpiętki na bramie',
        demo: 'fly',
        tempo: '3-0-1-1',
        reps: '12–15 powt.',
        target: 'Przywodzenie ramion, pełne dopięcie klatki',
        setup: 'Bloczki na wysokości barków. Pół kroku w przód, lekko ugięte kolana i zablokowane łokcie pod kątem ok. 15°.',
        steps: [
          'Otwórz ramiona szeroko w tył po szerokim łuku, utrzymując klatkę wypiętą.',
          'Przyciągaj dłonie do przodu tak, jakbyś chciał zbliżyć do siebie wewnętrzne części bicepsów.',
          'Przytrzymaj 1 sekundę mocnego spięcia z przodu i wróć powoli do rozciągnięcia.'
        ],
        mistakes: 'Zginanie rąk i wypychanie jak na wyciskaniu zamiast czystego ruchu łukowego.'
      }
    ],
    shoulders: [
      {
        id: 'ohp-barbell',
        name: 'Wyciskanie żołnierskie sztangi stojąc (OHP)',
        tier: 'S-Tier',
        trackLift: 'OHP / Wyciskanie nad głowę',
        demo: 'ohp',
        tempo: '2-1-1-0',
        reps: '5–8 powt.',
        target: 'Przedni i boczny bark, stabilizacja core',
        setup: 'Chwyt minimalnie szerzej niż barki, przedramiona pionowo. Napnij pośladki i brzuch jak do deski.',
        steps: [
          'Cofnij lekko głowę, aby gryf przeszedł pionowo tuż obok nosa.',
          'Wypchnij sztangę nad środek głowy i po minięciu czoła wypchnij tułów minimalnie pod gryf.',
          'Opuść pod kontrolą na obojczyki z łokciami lekko przed linią sztangi.'
        ],
        mistakes: 'Przeprost w odcinku lędźwiowym oraz wypychanie sztangi daleko przed siebie.'
      },
      {
        id: 'lateral-raise',
        name: 'Wznosy hantli bokiem (szerokość barków)',
        tier: 'S-Tier',
        trackLift: 'Wznosy hantli bokiem',
        demo: 'lateral',
        tempo: '2-0-1-1',
        reps: '12–20 powt.',
        target: 'Środkowy akton naramiennego',
        setup: 'Lekkie pochylenie tułowia (ok. 10°), hantle przed udami. Barki opuszczone w dół (bez podciągania kapturami).',
        steps: [
          'Unoś ramiona na boki w płaszczyźnie łopatki (20–30° przed linią ciała), prowadząc łokcie w górę i na zewnątrz.',
          'Zatrzymaj dłonie tuż poniżej wysokości barków.',
          'Opuszczaj wolno przez 2 sekundy i zatrzymaj kilka centymetrów przed udami.'
        ],
        mistakes: 'Bujanie całym tułowiem i unoszenie barków w stronę uszu.'
      },
      {
        id: 'face-pull',
        name: 'Face Pull na wyciągu (tył barków)',
        tier: 'S-Tier',
        trackLift: 'Face Pull',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Tylny akton barków, równoległoboczny, rotatory',
        setup: 'Lina na wysokości oczu. Chwyć końce liny z kciukami skierowanymi w tył.',
        steps: [
          'Ciągnij linę w stronę czoła, jednocześnie rozrywając jej końce na boki.',
          'Na końcu przedramiona stoją pionowo obok uszu (rotacja zewnętrzna barku).',
          'Przytrzymaj 1 sekundę napięcia tyłu barków i wróć powoli w przód.'
        ],
        mistakes: 'Ciągnięcie do klatki zamiast twarzy oraz odchylanie pleców do tyłu.'
      }
    ],
    biceps: [
      {
        id: 'barbell-curl',
        name: 'Uginanie ramion ze sztangą stojąc',
        tier: 'S-Tier',
        trackLift: 'Uginanie ramion ze sztangą',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '8–12 powt.',
        target: 'Obie głowy bicepsa',
        setup: 'Sylwetka sztywna (napięty brzuch i pośladki). Chwyt podchwytem na szerokość barków, łokcie przyklejone przy żebrach.',
        steps: [
          'Zegnij przedramiona płynnie w górę, pilnując żeby łokcie nie uciekały mocno w przód ani w tył.',
          'Dopinaj mocno biceps na szczycie ruchu przez 1 sekundę.',
          'Opuszczaj sztangę pod kontrolą (3 sekundy) prawie do pełnego wyprostu.'
        ],
        mistakes: 'Zarzucanie ciężaru biodrami i skracanie dolnej fazy rozciągnięcia.'
      },
      {
        id: 'hammer-curl',
        name: 'Uginanie hantli młotkowe (Hammer Curl)',
        tier: 'S-Tier',
        trackLift: 'Curl hantlami / młotkowy',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '10–14 powt.',
        target: 'Mięsień ramienny (grubość), przedramię, biceps',
        setup: 'Chwyt neutralny (kciuki patrzą w przód/górę). Łokcie stabilne przy bokach.',
        steps: [
          'Unieś hantle równolegle do tułowia bez wykręcania nadgarstka.',
          'Mocno napnij ramię w szczytowym punkcie.',
          'Wróć wolno w dół pod pełną kontrolą napięcia.'
        ],
        mistakes: 'Rotowanie dłoni w połowie ruchu oraz kołysanie tułowiem.'
      },
      {
        id: 'incline-db-curl',
        name: 'Uginanie hantli na ławce skośnej 45°',
        tier: 'A-Tier',
        trackLift: 'Uginanie na ławce skośnej',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Głowa długa bicepsa w pełnym rozciągnięciu',
        setup: 'Oparcie pod kątem 45–60°. Ramiona zwisają pionowo w dół lekko za linią tułowia.',
        steps: [
          'Utrzymując łokcie cofnięte za tułów, zegnij przedramiona z jednoczesnym skrętem dłoni małym palcem w górę.',
          'Zatrzymaj u góry z napięciem bez wysuwania łokcia do przodu.',
          'Opuść powoli do pełnego rozciągnięcia bicepsa na dole.'
        ],
        mistakes: 'Przesuwanie łokci do przodu w trakcie ruchu.'
      }
    ],
    triceps: [
      {
        id: 'triceps-pushdown',
        name: 'Prostowanie ramion na wyciągu górnym',
        tier: 'S-Tier',
        trackLift: 'Prostowanie na wyciągu',
        demo: 'pushdown',
        tempo: '2-1-1-1',
        reps: '10–15 powt.',
        target: 'Głowa boczna i przyśrodkowa tricepsa',
        setup: 'Lekkie pochylenie tułowia, łokcie zablokowane sztywno przy bokach żeber.',
        steps: [
          'Wyprostuj przedramiona w dół do pełnego wyprostu łokci.',
          'Przytrzymaj 1 sekundę silnego skurczu na dole.',
          'Wróć powoli tylko trochę powyżej kąta 90°, nie odrywając łokci od tułowia.'
        ],
        mistakes: 'Wędrówka łokci w górę i pchanie ciężaru klatką oraz barkami.'
      },
      {
        id: 'skull-crusher',
        name: 'Wyciskanie francuskie sztangą łamaną',
        tier: 'S-Tier',
        trackLift: 'Wyciskanie francuskie',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa długa tricepsa (klucz do rozmiaru ramienia)',
        setup: 'Połóż się na ławce i ustaw ramiona lekko za głowę (ok. 15° za pion) dla ciągłego napięcia.',
        steps: [
          'Utrzymując ramiona pod stałym kątem za głową, zegnij łokcie i opuść gryf tuż za czubek głowy.',
          'Poczuj głębokie rozciągnięcie tricepsa na dole.',
          'Wyprostuj łokcie z powrotem nad linię za głową.'
        ],
        mistakes: 'Rozkładanie łokci na boki i opuszczanie gryfu na czoło przy pionowych ramionach.'
      },
      {
        id: 'triceps-dips',
        name: 'Pompki na poręczach (Dipsy w pionie)',
        tier: 'A-Tier',
        trackLift: 'Dipsy na poręczach',
        demo: 'dip',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Wszystkie trzy głowy tricepsa + dolna klatka',
        setup: 'Tułów niemal pionowo, łokcie blisko ciała skierowane do tyłu, barki opuszczone.',
        steps: [
          'Zejdź powoli do kąta ok. 90° w łokciach.',
          'Utrzymuj barki daleko od uszu w dolnej pozycji.',
          'Wypchnij ciało mocno w górę wyprostem tricepsa.'
        ],
        mistakes: 'Płytkie pół-ruchy i zapadanie się w barkach na dole.'
      }
    ],
    forearms: [
      {
        id: 'wrist-curl',
        name: 'Uginanie nadgarstków ze sztangą (podchwyt)',
        tier: 'S-Tier',
        trackLift: 'Uginanie nadgarstków',
        demo: 'wrist',
        tempo: '2-1-1-1',
        reps: '15–25 powt.',
        target: 'Zginacze przedramion',
        setup: 'Przedramiona oparte płasko na ławce lub udach, same dłonie z nadgarstkami wystają poza krawędź.',
        steps: [
          'Opuść gryf w dół w stronę palców, w pełni otwierając nadgarstek.',
          'Zaciśnij dłoń i zegnij nadgarstki maksymalnie w górę bez odrywania przedramion.',
          'Przytrzymaj 1 sekundę u góry i opuść pod kontrolą.'
        ],
        mistakes: 'Podnoszenie całych przedramion z ławki i szarpanie.'
      },
      {
        id: 'reverse-curl',
        name: 'Odwrócone uginanie ze sztangą nachwytem',
        tier: 'S-Tier',
        trackLift: 'Uginanie nachwytem',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '10–15 powt.',
        target: 'Mięsień ramienno-promieniowy i prostowniki',
        setup: 'Chwyt nachwytem (grzbiety dłoni w górę) na szerokość barków.',
        steps: [
          'Zegnij łokcie, utrzymując nadgarstki idealnie prosto w przedłużeniu przedramion.',
          'Dopinaj górę przedramienia przez 1 sekundę u góry.',
          'Opuść wolno przez 3 sekundy.'
        ],
        mistakes: 'Zbyt duży ciężar wymuszający zginanie nadgarstków w dół.'
      },
      {
        id: 'farmer-walk',
        name: 'Spacer farmera z ciężkimi hantlami',
        tier: 'A-Tier',
        trackLift: 'Spacer farmera',
        demo: 'deadlift',
        tempo: 'Izometria',
        reps: '30–45 sek.',
        target: 'Siła chwytu, przedramiona, kaptury, core',
        setup: 'Podnieś ciężar prostymi plecami, ściągnij łopatki i napnij brzuch.',
        steps: [
          'Maszeruj pewnym, krótkim krokiem bez kołysania hantlami.',
          'Ściskaj rączki z pełną siłą przez cały dystans.',
          'Odłóż ciężar kontrolując kolana i plecy.'
        ],
        mistakes: 'Garbienie się i kołysanie ciężarem na boki.'
      }
    ],
    back: [
      {
        id: 'pull-up',
        name: 'Podciąganie na drążku szerokim chwytem',
        tier: 'S-Tier',
        trackLift: 'Podciąganie na drążku',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Najszerszy grzbietu (szerokość pleców)',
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
        trackLift: 'Wiosłowanie sztangą',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '6–10 powt.',
        target: 'Środek pleców, czworoboczny, najszerszy',
        setup: 'Pochylenie tułowia ok. 45°, kolana lekko ugięte, proste plecy i napięty brzuch.',
        steps: [
          'Prowadź łokcie w tył i w górę, przyciągając gryf w stronę pępka/dolnych żeber.',
          'Ściśnij mocno łopatki u góry przez 1 sekundę.',
          'Opuść sztangę płynnie w dół do pełnego rozciągnięcia pleców.'
        ],
        mistakes: 'Prostowanie pleców w trakcie serii (zarzucanie) oraz zaokrąglanie lędźwi.'
      },
      {
        id: 'lat-pulldown',
        name: 'Ściąganie drążka wyciągu górnego',
        tier: 'A-Tier',
        trackLift: 'Ściąganie wyciągu górnego',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Najszerszy grzbietu i obły większy',
        setup: 'Uda zablokowane pod wałkami, lekki odchyl tułowia 10–15°.',
        steps: [
          'Obniż barki i ciągnij łokcie w dół w stronę bioder do dotknięcia górnej klatki.',
          'Przytrzymaj sekundę spięcia na dole.',
          'Wróć wolno do pełnego wyprostu rąk u góry.'
        ],
        mistakes: 'Ciągnięcie za kark i mocne bujanie tułowiem do poziomu.'
      }
    ],
    abs: [
      {
        id: 'cable-crunch',
        name: 'Allachy — brzuszki z liną na wyciągu',
        tier: 'S-Tier',
        trackLift: 'Allachy na wyciągu',
        demo: 'crunch',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Mięsień prosty brzucha',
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
        trackLift: 'Unoszenie nóg w zwisie',
        demo: 'legraise',
        tempo: '2-1-1-0',
        reps: '10–15 powt.',
        target: 'Dolna i środkowa część brzucha',
        setup: 'Spokojny zwis na drążku bez rozbujania ciała.',
        steps: [
          'Unieś nogi wyżej poziomu, podwijając na końcu miednicę do przodu i w górę.',
          'Zatrzymaj bez zamachu na górze.',
          'Opuść powoli w dół, wyhamowując kołysanie.'
        ],
        mistakes: 'Machanie samymi nogami bez podwinięcia miednicy.'
      },
      {
        id: 'plank-core',
        name: 'Deska RKC (Aktywny Plank)',
        tier: 'A-Tier',
        trackLift: 'Plank',
        demo: 'plank',
        tempo: 'Izometria',
        reps: '30–60 sek.',
        target: 'Poprzeczny brzucha i głęboki core',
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
        trackLift: 'Przysiad ze sztangą',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Czworogłowe uda, pośladki, core',
        setup: 'Sztanga na kapturach, stopy na szerokość barków, palce lekko na zewnątrz. Pełny wdech do przepony.',
        steps: [
          'Ugnij jednocześnie kolana i biodra, prowadząc kolana dokładnie nad linię stóp.',
          'Zejdź poniżej linii równoległej z ciężarem na środku stopy.',
          'Wypchnij podłogę mocno nogami w górę przy stałym kącie pleców.'
        ],
        mistakes: 'Schodzenie kolan do środka, odrywanie pięt oraz zaokrąglanie dołu pleców.'
      },
      {
        id: 'bulgarian-split-squat',
        name: 'Przysiad bułgarski z hantlami',
        tier: 'S-Tier',
        trackLift: 'Przysiad bułgarski',
        demo: 'lunge',
        tempo: '3-1-1-0',
        reps: '8–12 / noga',
        target: 'Czworogłowe uda i pośladki (jednonóż)',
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
        tier: 'A-Tier',
        trackLift: 'Suwnica na nogi',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Izolowane czworogłowe uda',
        setup: 'Stopy nisko na platformie, miednica i dolne plecy przyklejone do oparcia.',
        steps: [
          'Opuszczaj platformę maksymalnie głęboko bez podwijania miednicy.',
          'Krótka pauza na dole.',
          'Wypychaj do prawie pełnego wyprostu bez blokowania kolan.'
        ],
        mistakes: 'Odrywanie pośladków od siedzenia i przeprost kolan u góry.'
      }
    ],
    hamstrings: [
      {
        id: 'rdl-barbell',
        name: 'Rumuński martwy ciąg (RDL)',
        tier: 'S-Tier',
        trackLift: 'Rumuński martwy ciąg',
        demo: 'rdl',
        tempo: '3-1-1-0',
        reps: '6–10 powt.',
        target: 'Dwugłowe uda, pośladki, prostowniki',
        setup: 'Kolana lekko ugięte na stałym kącie (ok. 15°), łopatki ściągnięte, gryf przy udach.',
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
        trackLift: 'Martwy ciąg',
        demo: 'deadlift',
        tempo: '1-1-1-0',
        reps: '3–6 powt.',
        target: 'Cały łańcuch tylny, dwugłowe, pośladki, plecy',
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
        trackLift: 'Hip Thrust',
        demo: 'hipthrust',
        tempo: '2-1-1-1',
        reps: '8–12 powt.',
        target: 'Mięsień pośladkowy wielki',
        setup: 'Dolny brzeg łopatek na ławce, piszczele w górnej pozycji pod kątem 90°.',
        steps: [
          'Wypchnij biodra do poziomu z jednoczesnym podwinięciem miednicy.',
          'Przytrzymaj 1 sekundę silnego skurczu pośladków u góry.',
          'Opuść biodra razem z tułowiem w jednej linii.'
        ],
        mistakes: 'Wyginanie dolnych pleców w górze i odchylanie głowy do tyłu.'
      }
    ],
    calves: [
      {
        id: 'standing-calf-raise',
        name: 'Wspięcia na palce stojąc',
        tier: 'S-Tier',
        trackLift: 'Wspięcia na łydki',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Mięsień brzuchaty łydki',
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
        trackLift: 'Łydki siedząc',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '15–20 powt.',
        target: 'Mięsień płaszczkowaty łydki',
        setup: 'Kolana ugięte 90°, ciężar stabilnie tuż nad kolanami.',
        steps: [
          'Zejdź piętami maksymalnie w dół i wytrzymaj 2 sekundy.',
          'Unieś ciężar do pełnego spięcia łydki na 1 sekundę.',
          'Kontroluj każde zejście.'
        ],
        mistakes: 'Szybkie szarpane ruchy o krótkim zakresie.'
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

  function rigCapsule(p0, p1, fill, width, dur = '2.3s', shadow = true) {
    const [x1a, y1a] = p0[0];
    const [x1b, y1b] = p0[1];
    const [x2a, y2a] = p1[0];
    const [x2b, y2b] = p1[1];
    const anims = `
      ${x1a !== x1b ? animAttr('x1', `${x1a};${x1b};${x1b};${x1a}`, dur) : ''}
      ${y1a !== y1b ? animAttr('y1', `${y1a};${y1b};${y1b};${y1a}`, dur) : ''}
      ${x2a !== x2b ? animAttr('x2', `${x2a};${x2b};${x2b};${x2a}`, dur) : ''}
      ${y2a !== y2b ? animAttr('y2', `${y2a};${y2b};${y2b};${y2a}`, dur) : ''}
    `;
    return `
      ${shadow ? `<line x1="${x1a}" y1="${y1a}" x2="${x2a}" y2="${y2a}" stroke="#09090b" stroke-width="${width + 3}" stroke-linecap="round" opacity="0.65">${anims}</line>` : ''}
      <line x1="${x1a}" y1="${y1a}" x2="${x2a}" y2="${y2a}" stroke="${fill}" stroke-width="${width}" stroke-linecap="round">${anims}</line>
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
      <circle cx="${xa}" cy="${ya}" r="${Math.max(3, Math.round(r * 0.34))}" fill="#e4e4e7" stroke="#52525b" stroke-width="1.2">${xy}</circle>
    `;
  }

  function studioDefs(uid) {
    return `
      <defs>
        <linearGradient id="fbBody3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#52525b"/>
          <stop offset="55%" stop-color="#32323a"/>
          <stop offset="100%" stop-color="#1c1c21"/>
        </linearGradient>
        <linearGradient id="fbLimb3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#a1a1aa"/>
          <stop offset="100%" stop-color="#52525b"/>
        </linearGradient>
        <linearGradient id="fbMuscle3d_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff6b78"/>
          <stop offset="50%" stop-color="#ff2e42"/>
          <stop offset="100%" stop-color="#9f1220"/>
        </linearGradient>
        <linearGradient id="fbBench3d_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2c2c34"/>
          <stop offset="100%" stop-color="#16161b"/>
        </linearGradient>
        <radialGradient id="fbPlateGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#3f3f46"/>
          <stop offset="100%" stop-color="#141418"/>
        </radialGradient>
        <radialGradient id="fbGlow_${uid}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#ff3b4e" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#0a0a0d" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="280" height="156" fill="url(#fbGlow_${uid})"/>
      <line x1="18" y1="142" x2="262" y2="142" stroke="#27272f" stroke-width="2" stroke-linecap="round"/>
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
    const frame = '#222229';

    if (demo === 'bench') {
      const sh = [[106, 98], [106, 98]];
      const el = [[106, 68], [90, 108]];
      const wr = [[106, 36], [106, 84]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="88" y1="18" x2="88" y2="142" stroke="${frame}" stroke-width="5"/>
          <rect x="44" y="104" width="154" height="11" rx="4" fill="${bench}" stroke="#383842" stroke-width="1"/>
          <line x1="64" y1="115" x2="64" y2="142" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="178" y1="115" x2="178" y2="142" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="62" cy="93" r="10.5" fill="${body}"/>
          <line x1="74" y1="97" x2="156" y2="97" stroke="${body}" stroke-width="16" stroke-linecap="round"/>
          <path d="M88 92 C98 84 118 84 126 95 Z" fill="${hot}"/>
          <polyline points="156,97 186,111 198,140" fill="none" stroke="${body}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="34" x2="106" y2="86" stroke="rgba(255,59,78,0.4)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigCapsule(sh, el, limb, 8, dur)}
          ${rigCapsule(el, wr, limb, 7, dur)}
          ${rigPlate(wr, 13, dur)}
        </svg>`;
    }

    if (demo === 'incline') {
      const sh = [[100, 74], [100, 74]];
      const el = [[102, 48], [86, 82]];
      const wr = [[104, 22], [100, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <polyline points="62,62 128,106 184,106" fill="none" stroke="${bench}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="88" y1="84" x2="88" y2="142" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="172" y1="106" x2="172" y2="142" stroke="${frame}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="72" cy="52" r="10" fill="${body}"/>
          <line x1="82" y1="62" x2="128" y2="96" stroke="${body}" stroke-width="15" stroke-linecap="round"/>
          <line x1="88" y1="64" x2="112" y2="79" stroke="${hot}" stroke-width="9.5" stroke-linecap="round"/>
          <polyline points="130,98 168,110 184,140" fill="none" stroke="${body}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="104" y1="22" x2="100" y2="56" stroke="rgba(255,59,78,0.4)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigCapsule(sh, el, limb, 7.5, dur)}
          ${rigCapsule(el, wr, limb, 6.5, dur)}
          ${rigPlate(wr, 10.5, dur)}
        </svg>`;
    }

    if (demo === 'fly') {
      const shL = [[116, 62], [116, 62]];
      const elL = [[72, 68], [96, 86]];
      const wrL = [[48, 66], [112, 92]];
      const shR = [[164, 62], [164, 62]];
      const elR = [[208, 68], [184, 86]];
      const wrR = [[232, 66], [168, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="28" y1="14" x2="28" y2="142" stroke="${frame}" stroke-width="5"/>
          <line x1="252" y1="14" x2="252" y2="142" stroke="${frame}" stroke-width="5"/>
          <circle cx="140" cy="34" r="11" fill="${body}"/>
          <rect x="116" y="49" width="48" height="58" rx="14" fill="${body}"/>
          <rect x="120" y="54" width="40" height="22" rx="7" fill="${hot}"/>
          <path d="M128 107 L124 142 M152 107 L156 142" stroke="${body}" stroke-width="11" stroke-linecap="round"/>
          ${rigCapsule([[28, 60], [28, 60]], wrL, '#52525b', 1.8, dur, false)}
          ${rigCapsule([[252, 60], [252, 60]], wrR, '#52525b', 1.8, dur, false)}
          ${rigCapsule(shL, elL, limb, 7, dur)}
          ${rigCapsule(elL, wrL, limb, 6, dur)}
          ${rigJoint(wrL, 5.5, '#ff3b4e', dur)}
          ${rigCapsule(shR, elR, limb, 7, dur)}
          ${rigCapsule(elR, wrR, limb, 6, dur)}
          ${rigJoint(wrR, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'curl') {
      const sh = [[116, 52], [116, 52]];
      const el = [[118, 90], [120, 88]];
      const wr = [[124, 128], [148, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <circle cx="116" cy="26" r="11" fill="${body}"/>
          <rect x="102" y="40" width="28" height="58" rx="11" fill="${body}"/>
          <line x1="108" y1="98" x2="104" y2="140" stroke="${body}" stroke-width="11" stroke-linecap="round"/>
          <line x1="124" y1="98" x2="128" y2="140" stroke="${body}" stroke-width="11" stroke-linecap="round"/>
          <path d="M124 128 A 38 38 0 0 0 148 56" fill="none" stroke="rgba(255,59,78,0.4)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigCapsule(sh, el, hot, 9.5, dur)}
          ${rigCapsule(el, wr, limb, 7, dur)}
          ${rigPlate(wr, 10.5, dur)}
        </svg>`;
    }

    if (demo === 'pushdown') {
      const sh = [[112, 52], [112, 52]];
      const el = [[126, 84], [126, 84]];
      const wr = [[154, 62], [134, 122]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="176" y1="12" x2="176" y2="142" stroke="${frame}" stroke-width="6"/>
          <line x1="176" y1="12" x2="144" y2="12" stroke="${frame}" stroke-width="5"/>
          <circle cx="112" cy="28" r="10.5" fill="${body}"/>
          <rect x="98" y="42" width="26" height="56" rx="10" fill="${body}"/>
          <line x1="104" y1="98" x2="98" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          <line x1="118" y1="98" x2="124" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          ${rigCapsule([[148, 14], [148, 14]], wr, '#52525b', 2, dur, false)}
          ${rigCapsule(sh, el, hot, 9, dur)}
          ${rigCapsule(el, wr, limb, 6.8, dur)}
          ${rigJoint(wr, 6, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'skullcrusher') {
      const sh = [[104, 94], [104, 94]];
      const el = [[90, 58], [90, 58]];
      const wr = [[102, 24], [60, 74]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="52" y="106" width="150" height="10" rx="4" fill="${bench}" stroke="#383842" stroke-width="1"/>
          <line x1="72" y1="116" x2="72" y2="142" stroke="${frame}" stroke-width="6"/>
          <line x1="180" y1="116" x2="180" y2="142" stroke="${frame}" stroke-width="6"/>
          <circle cx="72" cy="93" r="10" fill="${body}"/>
          <line x1="84" y1="97" x2="158" y2="97" stroke="${body}" stroke-width="15" stroke-linecap="round"/>
          <polyline points="158,97 186,112 196,140" fill="none" stroke="${body}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigCapsule(sh, el, hot, 9, dur)}
          ${rigCapsule(el, wr, limb, 6.8, dur)}
          ${rigPlate(wr, 10, dur)}
        </svg>`;
    }

    if (demo === 'dip') {
      const hd = [[140, 26], [140, 48]];
      const sh = [[140, 42], [140, 64]];
      const hp = [[140, 88], [140, 110]];
      const kn = [[140, 114], [140, 134]];
      const el = [[118, 60], [106, 62]];
      const wr = [[116, 80], [116, 80]];
      const elR = [[162, 60], [174, 62]];
      const wrR = [[164, 80], [164, 80]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="82" y1="80" x2="198" y2="80" stroke="${frame}" stroke-width="6" stroke-linecap="round"/>
          <line x1="94" y1="80" x2="94" y2="142" stroke="${frame}" stroke-width="5"/>
          <line x1="186" y1="80" x2="186" y2="142" stroke="${frame}" stroke-width="5"/>
          ${rigJoint(hd, 10, body, dur)}
          ${rigCapsule(sh, hp, body, 22, dur)}
          ${rigCapsule(hp, kn, body, 11, dur)}
          ${rigCapsule(sh, el, hot, 8, dur)}
          ${rigCapsule(el, wr, limb, 6.5, dur)}
          ${rigCapsule(sh, elR, hot, 8, dur)}
          ${rigCapsule(elR, wrR, limb, 6.5, dur)}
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
          <circle cx="140" cy="38" r="10" fill="${body}"/>
          <rect x="122" y="52" width="36" height="50" rx="12" fill="${body}"/>
          <line x1="130" y1="102" x2="126" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          <line x1="150" y1="102" x2="154" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          <circle cx="118" cy="58" r="8" fill="${hot}"/>
          <circle cx="162" cy="58" r="8" fill="${hot}"/>
          ${rigCapsule(shL, elL, limb, 7, dur)}
          ${rigCapsule(elL, wrL, limb, 6, dur)}
          ${rigCapsule(shR, elR, limb, 7, dur)}
          ${rigCapsule(elR, wrR, limb, 6, dur)}
          ${rigCapsule([[84, 54], [84, 18]], [[196, 54], [196, 18]], steel, 3.8, dur, false)}
          ${rigPlate([[82, 54], [82, 18]], 10, dur)}
          ${rigPlate([[198, 54], [198, 18]], 10, dur)}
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
          <circle cx="140" cy="30" r="11" fill="${body}"/>
          <rect x="122" y="45" width="36" height="56" rx="12" fill="${body}"/>
          <line x1="130" y1="101" x2="126" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          <line x1="150" y1="101" x2="154" y2="140" stroke="${body}" stroke-width="10.5" stroke-linecap="round"/>
          <circle cx="118" cy="54" r="8.5" fill="${hot}"/>
          <circle cx="162" cy="54" r="8.5" fill="${hot}"/>
          ${rigCapsule(shL, wrL, limb, 6.8, dur)}
          ${rigCapsule(shR, wrR, limb, 6.8, dur)}
          ${rigPlate(wrL, 7.5, dur)}
          ${rigPlate(wrR, 7.5, dur)}
        </svg>`;
    }

    if (demo === 'facepull') {
      const sh = [[168, 56], [168, 56]];
      const el = [[128, 58], [176, 48]];
      const wr = [[92, 46], [156, 32]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="36" y1="12" x2="36" y2="142" stroke="${frame}" stroke-width="6"/>
          <circle cx="176" cy="34" r="10.5" fill="${body}"/>
          <rect x="162" y="48" width="26" height="54" rx="10" fill="${body}"/>
          <line x1="168" y1="102" x2="154" y2="140" stroke="${body}" stroke-width="10" stroke-linecap="round"/>
          <line x1="182" y1="102" x2="196" y2="140" stroke="${body}" stroke-width="10" stroke-linecap="round"/>
          <circle cx="168" cy="56" r="8.5" fill="${hot}"/>
          ${rigCapsule([[38, 44], [38, 44]], wr, '#52525b', 2, dur, false)}
          ${rigCapsule(sh, el, limb, 7, dur)}
          ${rigCapsule(el, wr, limb, 6, dur)}
          ${rigJoint(wr, 5.5, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'wrist') {
      const wr = [[154, 84], [154, 84]];
      const hd = [[182, 98], [178, 64]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="44" y="92" width="118" height="14" rx="5" fill="${bench}" stroke="#383842" stroke-width="1"/>
          <line x1="66" y1="106" x2="66" y2="142" stroke="${frame}" stroke-width="6"/>
          <line x1="146" y1="106" x2="146" y2="142" stroke="${frame}" stroke-width="6"/>
          <line x1="64" y1="84" x2="154" y2="84" stroke="${hot}" stroke-width="15" stroke-linecap="round"/>
          ${rigCapsule(wr, hd, limb, 8, dur)}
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
          ${rigCapsule(wrL, elL, limb, 6.5, dur)}
          ${rigCapsule(elL, shL, limb, 7, dur)}
          ${rigCapsule(wrR, elR, limb, 6.5, dur)}
          ${rigCapsule(elR, shR, limb, 7, dur)}
          ${rigJoint([[140, 56], [140, 24]], 10, body, dur)}
          ${rigCapsule([[140, 72], [140, 40]], [[140, 112], [140, 80]], hot, 30, dur)}
          ${rigCapsule([[132, 112], [132, 80]], [[130, 140], [130, 114]], body, 9.5, dur)}
          ${rigCapsule([[148, 112], [148, 80]], [[150, 140], [150, 114]], body, 9.5, dur)}
        </svg>`;
    }

    if (demo === 'row') {
      const sh = [[104, 64], [104, 64]];
      const el = [[102, 92], [126, 60]];
      const wr = [[104, 118], [122, 86]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <circle cx="84" cy="52" r="10.5" fill="${body}"/>
          <line x1="94" y1="60" x2="156" y2="84" stroke="${hot}" stroke-width="18" stroke-linecap="round"/>
          <polyline points="154,84 146,114 156,140" fill="none" stroke="${body}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="158,84 166,114 174,140" fill="none" stroke="${body}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigCapsule(sh, el, limb, 7.5, dur)}
          ${rigCapsule(el, wr, limb, 6.5, dur)}
          ${rigPlate(wr, 11.5, dur)}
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
          <line x1="84" y1="12" x2="84" y2="142" stroke="${frame}" stroke-width="6"/>
          <polyline points="132,102 162,134 196,134" fill="none" stroke="${body}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigCapsule([[86, 18], [86, 18]], wr, '#52525b', 2, dur, false)}
          ${rigCapsule(sh, hp, hot, 17, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigCapsule(sh, wr, limb, 6.5, dur)}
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
          <line x1="134" y1="14" x2="134" y2="42" stroke="${limb}" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="134" cy="30" r="9.5" fill="${body}"/>
          <line x1="134" y1="42" x2="134" y2="84" stroke="${hot}" stroke-width="18" stroke-linecap="round"/>
          ${rigCapsule(hp, kn, limb, 10, dur)}
          ${rigCapsule(kn, an, limb, 8.5, dur)}
        </svg>`;
    }

    if (demo === 'plank') {
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <circle cx="64" cy="84" r="10.5" fill="${body}"/>
          <path d="M76 88 L158 96 L214 114" fill="none" stroke="${body}" stroke-width="14" stroke-linecap="round"/>
          <rect x="96" y="88" width="46" height="14" rx="7" fill="${hot}" class="anim-pulse"/>
          <polyline points="80,92 78,116 98,116" fill="none" stroke="${limb}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="214" y1="114" x2="214" y2="138" stroke="${limb}" stroke-width="7" stroke-linecap="round"/>
        </svg>`;
    }

    if (demo === 'squat') {
      const hd = [[140, 26], [132, 60]];
      const sh = [[138, 40], [128, 72]];
      const hp = [[138, 82], [156, 104]];
      const kn = [[138, 112], [116, 104]];
      const an = [[138, 140], [138, 140]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <line x1="138" y1="36" x2="128" y2="70" stroke="rgba(255,59,78,0.4)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigCapsule(hp, kn, hot, 12, dur)}
          ${rigCapsule(kn, an, limb, 9.5, dur)}
          ${rigCapsule(sh, hp, body, 17, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigPlate(sh, 11, dur)}
        </svg>`;
    }

    if (demo === 'lunge') {
      const hd = [[136, 26], [136, 56]];
      const sh = [[136, 40], [136, 70]];
      const hp = [[136, 82], [136, 106]];
      const knF = [[110, 110], [92, 106]];
      const anF = [[102, 140], [98, 140]];
      const knB = [[162, 112], [158, 134]];
      const anB = [[176, 124], [184, 124]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="172" y="122" width="44" height="20" rx="5" fill="${bench}" stroke="#383842" stroke-width="1"/>
          ${rigCapsule(hp, knB, '#52525b', 9.5, dur)}
          ${rigCapsule(knB, anB, '#52525b', 8, dur)}
          ${rigCapsule(hp, knF, hot, 11.5, dur)}
          ${rigCapsule(knF, anF, limb, 9, dur)}
          ${rigCapsule(sh, hp, body, 16, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigJoint(hp, 7, '#ff3b4e', dur)}
        </svg>`;
    }

    if (demo === 'rdl') {
      const hd = [[132, 28], [80, 56]];
      const sh = [[132, 44], [92, 62]];
      const hp = [[138, 86], [156, 88]];
      const kn = [[136, 114], [138, 114]];
      const an = [[134, 140], [134, 140]];
      const wr = [[126, 92], [110, 114]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigCapsule(hp, kn, hot, 12, dur)}
          ${rigCapsule(kn, an, limb, 9.5, dur)}
          ${rigCapsule(sh, hp, body, 16, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigCapsule(sh, wr, limb, 6.5, dur)}
          ${rigPlate(wr, 11.5, dur)}
        </svg>`;
    }

    if (demo === 'deadlift') {
      const hd = [[132, 64], [134, 28]];
      const sh = [[130, 74], [134, 42]];
      const hp = [[156, 96], [136, 86]];
      const kn = [[120, 108], [134, 114]];
      const an = [[134, 140], [134, 140]];
      const wr = [[126, 128], [132, 92]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          ${rigCapsule(hp, kn, body, 11, dur)}
          ${rigCapsule(kn, an, limb, 9.5, dur)}
          ${rigCapsule(sh, hp, hot, 16.5, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigCapsule(sh, wr, limb, 6.5, dur)}
          ${rigPlate(wr, 13, dur)}
        </svg>`;
    }

    if (demo === 'hipthrust') {
      const hd = [[74, 58], [76, 62]];
      const sh = [[82, 74], [84, 74]];
      const hp = [[136, 114], [140, 78]];
      const kn = [[178, 88], [182, 78]];
      const an = [[182, 140], [182, 140]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          ${studioDefs(uid)}
          <rect x="42" y="76" width="44" height="66" rx="5" fill="${bench}" stroke="#383842" stroke-width="1"/>
          ${rigCapsule(hp, kn, body, 11.5, dur)}
          ${rigCapsule(kn, an, limb, 9.5, dur)}
          ${rigCapsule(sh, hp, hot, 16, dur)}
          ${rigJoint(hd, 10, body, dur)}
          ${rigPlate(hp, 11.5, dur)}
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
          <rect x="92" y="126" width="96" height="16" rx="4" fill="${bench}" stroke="#383842" stroke-width="1"/>
          ${rigCapsule(hp, kn, body, 11.5, dur)}
          ${rigCapsule(kn, an, hot, 10, dur)}
          ${rigCapsule(sh, hp, body, 18, dur)}
          ${rigJoint(hd, 10, body, dur)}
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
