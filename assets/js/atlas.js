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
        <svg class="mannequin-svg" viewBox="0 0 240 400" role="img" aria-label="Anatomia tył ciała">
          <path class="mq-body-shell" d="M120 14 C108 14 101 23 101 35 C101 44 106 50 109 53 L107 62 C91 64 74 69 65 79 C58 88 55 104 51 124 L42 178 C39 190 36 202 35 212 C34 221 43 224 47 216 L58 175 L69 124 L74 168 L71 215 C70 232 71 264 74 282 L75 344 L72 374 L94 377 L99 342 L105 282 L117 224 L123 224 L135 282 L141 342 L146 377 L168 374 L165 344 L166 282 C169 264 170 232 169 215 L166 168 L171 124 L182 175 L193 216 C197 224 206 221 205 212 C204 202 201 190 198 178 L189 124 C185 104 182 88 175 79 C166 69 149 64 133 62 L131 53 C134 50 139 44 139 35 C139 23 132 14 120 14 Z"/>
          <g class="mq-zone ${isActive(activeMuscle, 'back')}" data-muscle="back">
            <path d="M107 60 Q120 55 133 60 L146 76 Q120 84 94 76 Z"/>
            <path d="M78 79 Q120 88 162 79 Q157 124 143 162 Q120 172 97 162 Q83 124 78 79 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'shoulders')}" data-muscle="shoulders">
            <path d="M62 79 C55 88 55 102 64 109 Q75 102 80 81 C73 75 66 75 62 79 Z"/>
            <path d="M178 79 C185 88 185 102 176 109 Q165 102 160 81 C167 75 174 75 178 79 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'triceps')}" data-muscle="triceps">
            <path d="M58 109 Q68 106 72 118 L66 154 Q55 153 52 142 Z"/>
            <path d="M182 109 Q172 106 168 118 L174 154 Q185 153 188 142 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'forearms')}" data-muscle="forearms">
            <path d="M51 156 Q61 154 64 166 L54 206 Q44 205 42 195 Z"/>
            <path d="M189 156 Q179 154 176 166 L186 206 Q196 205 198 195 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'hamstrings')}" data-muscle="hamstrings">
            <path d="M81 174 Q100 180 118 176 C119 198 115 215 95 214 C78 213 76 192 81 174 Z"/>
            <path d="M159 174 Q140 180 122 176 C121 198 125 215 145 214 C162 213 164 192 159 174 Z"/>
            <path d="M77 218 Q98 220 112 218 L106 276 Q89 278 79 272 Z"/>
            <path d="M163 218 Q142 220 128 218 L134 276 Q151 278 161 272 Z"/>
          </g>
          <g class="mq-zone ${isActive(activeMuscle, 'calves')}" data-muscle="calves">
            <path d="M78 286 Q93 282 105 289 Q106 318 96 346 L81 346 Q74 316 78 286 Z"/>
            <path d="M162 286 Q147 282 135 289 Q134 318 144 346 L159 346 Q166 316 162 286 Z"/>
          </g>
        </svg>
      `;
    }

    return `
      <svg class="mannequin-svg" viewBox="0 0 240 400" role="img" aria-label="Anatomia przód ciała">
        <path class="mq-body-shell" d="M120 14 C108 14 101 23 101 35 C101 44 106 50 109 53 L107 62 C91 64 74 69 65 79 C58 88 55 104 51 124 L42 178 C39 190 36 202 35 212 C34 221 43 224 47 216 L58 175 L69 124 L75 168 L71 215 C70 232 71 264 74 282 L75 344 L72 374 L94 377 L99 342 L105 282 L117 224 L123 224 L135 282 L141 342 L146 377 L168 374 L165 344 L166 282 C169 264 170 232 169 215 L165 168 L171 124 L182 175 L193 216 C197 224 206 221 205 212 C204 202 201 190 198 178 L189 124 C185 104 182 88 175 79 C166 69 149 64 133 62 L131 53 C134 50 139 44 139 35 C139 23 132 14 120 14 Z"/>
        <g class="mq-zone ${isActive(activeMuscle, 'shoulders')}" data-muscle="shoulders">
          <path d="M62 77 C54 87 54 102 64 109 Q76 101 80 79 C73 73 66 74 62 77 Z"/>
          <path d="M178 77 C186 87 186 102 176 109 Q164 101 160 79 C167 73 174 74 178 77 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'chest')}" data-muscle="chest">
          <path d="M81 74 Q100 72 118 81 L117 114 Q95 117 78 106 Q75 90 81 74 Z"/>
          <path d="M159 74 Q140 72 122 81 L123 114 Q145 117 162 106 Q165 90 159 74 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'biceps')}" data-muscle="biceps">
          <path d="M58 109 Q69 107 72 119 L65 153 Q54 152 52 140 Z"/>
          <path d="M182 109 Q171 107 168 119 L175 153 Q186 152 188 140 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'forearms')}" data-muscle="forearms">
          <path d="M51 156 Q61 154 64 166 L54 206 Q44 205 42 195 Z"/>
          <path d="M189 156 Q179 154 176 166 L186 206 Q196 205 198 195 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'abs')}" data-muscle="abs">
          <rect x="102" y="120" width="16" height="14" rx="5"/>
          <rect x="122" y="120" width="16" height="14" rx="5"/>
          <rect x="102" y="137" width="16" height="14" rx="5"/>
          <rect x="122" y="137" width="16" height="14" rx="5"/>
          <path d="M103 154 H118 V173 Q110 176 103 169 Z"/>
          <path d="M122 154 H137 V169 Q130 176 122 173 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'quads')}" data-muscle="quads">
          <path d="M77 182 Q98 186 115 204 L106 274 Q88 278 77 268 Q71 224 77 182 Z"/>
          <path d="M163 182 Q142 186 125 204 L134 274 Q152 278 163 268 Q169 224 163 182 Z"/>
        </g>
        <g class="mq-zone ${isActive(activeMuscle, 'calves')}" data-muscle="calves">
          <path d="M78 290 Q91 286 101 295 L95 344 L80 344 Q74 316 78 290 Z"/>
          <path d="M162 290 Q149 286 139 295 L145 344 L160 344 Q166 316 162 290 Z"/>
        </g>
      </svg>
    `;
  }

  function animAttr(attr, vals, dur = '2.3s') {
    return `<animate attributeName="${attr}" values="${vals}" keyTimes="0;0.44;0.56;1" calcMode="spline" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" dur="${dur}" repeatCount="indefinite"/>`;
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

  function rigCircle(p, r, fill, dur = '2.3s') {
    const [xa, ya] = p[0];
    const [xb, yb] = p[1];
    return `
      <circle cx="${xa}" cy="${ya}" r="${r}" fill="${fill}">
        ${xa !== xb ? animAttr('cx', `${xa};${xb};${xb};${xa}`, dur) : ''}
        ${ya !== yb ? animAttr('cy', `${ya};${yb};${yb};${ya}`, dur) : ''}
      </circle>
    `;
  }

  function renderDemoSvg(demo) {
    const dur = '2.3s';
    const skin = '#3f3f46';
    const limb = '#d4d4d8';
    const red = '#ff3b4e';
    const gear = '#232329';

    if (demo === 'bench') {
      const sh = [[106, 98], [106, 98]];
      const el = [[106, 70], [92, 108]];
      const wr = [[106, 38], [106, 86]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="44" y="106" width="154" height="10" rx="4" fill="${gear}"/>
          <line x1="66" y1="116" x2="66" y2="142" stroke="${gear}" stroke-width="6" stroke-linecap="round"/>
          <line x1="176" y1="116" x2="176" y2="142" stroke="${gear}" stroke-width="6" stroke-linecap="round"/>
          <circle cx="62" cy="94" r="10.5" fill="${skin}"/>
          <line x1="74" y1="98" x2="156" y2="98" stroke="${skin}" stroke-width="15" stroke-linecap="round"/>
          <path d="M90 92 C98 86 116 86 122 95 Z" fill="${red}"/>
          <polyline points="156,98 186,112 198,140" fill="none" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="106" y1="36" x2="106" y2="88" stroke="rgba(255,59,78,0.35)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigLine(sh, el, limb, 7.5, dur)}
          ${rigLine(el, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 11, red, dur)}
          ${rigCircle(wr, 4, '#fafafa', dur)}
        </svg>`;
    }

    if (demo === 'incline') {
      const sh = [[100, 74], [100, 74]];
      const el = [[102, 48], [86, 82]];
      const wr = [[104, 22], [100, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <polyline points="62,62 128,106 184,106" fill="none" stroke="${gear}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="88" y1="84" x2="88" y2="142" stroke="${gear}" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="172" y1="106" x2="172" y2="142" stroke="${gear}" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="72" cy="52" r="10" fill="${skin}"/>
          <line x1="82" y1="62" x2="128" y2="96" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
          <line x1="88" y1="64" x2="112" y2="79" stroke="${red}" stroke-width="9" stroke-linecap="round"/>
          <polyline points="130,98 168,110 184,140" fill="none" stroke="${skin}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="104" y1="22" x2="100" y2="56" stroke="rgba(255,59,78,0.35)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigLine(sh, el, limb, 7, dur)}
          ${rigLine(el, wr, limb, 6, dur)}
          ${rigCircle(wr, 9.5, red, dur)}
          ${rigCircle(wr, 3.5, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="140" cy="34" r="11" fill="${skin}"/>
          <rect x="116" y="49" width="48" height="58" rx="14" fill="${skin}"/>
          <rect x="120" y="54" width="40" height="22" rx="7" fill="${red}"/>
          <path d="M128 107 L124 142 M152 107 L156 142" stroke="${skin}" stroke-width="11" stroke-linecap="round"/>
          ${rigLine(shL, elL, limb, 6.5, dur)}
          ${rigLine(elL, wrL, limb, 6, dur)}
          ${rigCircle(wrL, 5.5, red, dur)}
          ${rigLine(shR, elR, limb, 6.5, dur)}
          ${rigLine(elR, wrR, limb, 6, dur)}
          ${rigCircle(wrR, 5.5, red, dur)}
        </svg>`;
    }

    if (demo === 'curl') {
      const sh = [[116, 52], [116, 52]];
      const el = [[118, 90], [120, 88]];
      const wr = [[124, 128], [148, 56]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="116" cy="26" r="11" fill="${skin}"/>
          <rect x="103" y="40" width="26" height="58" rx="10" fill="${skin}"/>
          <line x1="108" y1="98" x2="104" y2="140" stroke="${skin}" stroke-width="10.5" stroke-linecap="round"/>
          <line x1="124" y1="98" x2="128" y2="140" stroke="${skin}" stroke-width="10.5" stroke-linecap="round"/>
          <path d="M124 128 A 38 38 0 0 0 148 56" fill="none" stroke="rgba(255,59,78,0.35)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigLine(sh, el, red, 8.5, dur)}
          ${rigLine(el, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 9.5, red, dur)}
          ${rigCircle(wr, 3.5, '#fafafa', dur)}
        </svg>`;
    }

    if (demo === 'pushdown') {
      const sh = [[112, 52], [112, 52]];
      const el = [[126, 84], [126, 84]];
      const wr = [[154, 62], [134, 122]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="176" y1="12" x2="176" y2="142" stroke="${gear}" stroke-width="6"/>
          <line x1="176" y1="12" x2="144" y2="12" stroke="${gear}" stroke-width="5"/>
          <circle cx="112" cy="28" r="10.5" fill="${skin}"/>
          <rect x="98" y="42" width="26" height="56" rx="10" fill="${skin}"/>
          <line x1="104" y1="98" x2="98" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <line x1="118" y1="98" x2="124" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          ${rigLine([[148, 14], [148, 14]], wr, '#52525b', 2, dur)}
          ${rigLine(sh, el, red, 8.5, dur)}
          ${rigLine(el, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 6, red, dur)}
        </svg>`;
    }

    if (demo === 'skullcrusher') {
      const sh = [[104, 94], [104, 94]];
      const el = [[90, 58], [90, 58]];
      const wr = [[102, 24], [60, 74]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="52" y="106" width="150" height="10" rx="4" fill="${gear}"/>
          <line x1="72" y1="116" x2="72" y2="142" stroke="${gear}" stroke-width="6"/>
          <line x1="180" y1="116" x2="180" y2="142" stroke="${gear}" stroke-width="6"/>
          <circle cx="72" cy="93" r="10" fill="${skin}"/>
          <line x1="84" y1="97" x2="158" y2="97" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
          <polyline points="158,97 186,112 196,140" fill="none" stroke="${skin}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigLine(sh, el, red, 8.5, dur)}
          ${rigLine(el, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 9.5, red, dur)}
          ${rigCircle(wr, 3.5, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="82" y1="80" x2="198" y2="80" stroke="${gear}" stroke-width="6" stroke-linecap="round"/>
          <line x1="94" y1="80" x2="94" y2="142" stroke="${gear}" stroke-width="5"/>
          <line x1="186" y1="80" x2="186" y2="142" stroke="${gear}" stroke-width="5"/>
          ${rigCircle(hd, 10, skin, dur)}
          ${rigLine(sh, hp, skin, 22, dur)}
          ${rigLine(hp, kn, skin, 11, dur)}
          ${rigLine(sh, el, red, 7.5, dur)}
          ${rigLine(el, wr, limb, 6, dur)}
          ${rigLine(sh, elR, red, 7.5, dur)}
          ${rigLine(elR, wrR, limb, 6, dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="140" cy="38" r="10" fill="${skin}"/>
          <rect x="122" y="52" width="36" height="50" rx="11" fill="${skin}"/>
          <line x1="130" y1="102" x2="126" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <line x1="150" y1="102" x2="154" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <circle cx="118" cy="58" r="7.5" fill="${red}"/>
          <circle cx="162" cy="58" r="7.5" fill="${red}"/>
          ${rigLine(shL, elL, limb, 6.5, dur)}
          ${rigLine(elL, wrL, limb, 6, dur)}
          ${rigLine(shR, elR, limb, 6.5, dur)}
          ${rigLine(elR, wrR, limb, 6, dur)}
          ${rigLine([[84, 54], [84, 18]], [[196, 54], [196, 18]], '#fafafa', 3.5, dur)}
          ${rigCircle([[82, 54], [82, 18]], 9, red, dur)}
          ${rigCircle([[198, 54], [198, 18]], 9, red, dur)}
        </svg>`;
    }

    if (demo === 'lateral') {
      const shL = [[120, 56], [120, 56]];
      const shR = [[160, 56], [160, 56]];
      const wrL = [[110, 102], [68, 58]];
      const wrR = [[170, 102], [212, 58]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="140" cy="30" r="11" fill="${skin}"/>
          <rect x="122" y="45" width="36" height="56" rx="11" fill="${skin}"/>
          <line x1="130" y1="101" x2="126" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <line x1="150" y1="101" x2="154" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <circle cx="118" cy="54" r="8" fill="${red}"/>
          <circle cx="162" cy="54" r="8" fill="${red}"/>
          ${rigLine(shL, wrL, limb, 6.5, dur)}
          ${rigLine(shR, wrR, limb, 6.5, dur)}
          ${rigCircle(wrL, 7, red, dur)}
          ${rigCircle(wrR, 7, red, dur)}
        </svg>`;
    }

    if (demo === 'facepull') {
      const sh = [[168, 56], [168, 56]];
      const el = [[128, 58], [176, 48]];
      const wr = [[92, 46], [156, 32]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="36" y1="12" x2="36" y2="142" stroke="${gear}" stroke-width="6"/>
          <circle cx="176" cy="34" r="10.5" fill="${skin}"/>
          <rect x="162" y="48" width="26" height="54" rx="10" fill="${skin}"/>
          <line x1="168" y1="102" x2="154" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <line x1="182" y1="102" x2="196" y2="140" stroke="${skin}" stroke-width="10" stroke-linecap="round"/>
          <circle cx="168" cy="56" r="8" fill="${red}"/>
          ${rigLine([[38, 44], [38, 44]], wr, '#52525b', 2, dur)}
          ${rigLine(sh, el, limb, 7, dur)}
          ${rigLine(el, wr, limb, 6, dur)}
          ${rigCircle(wr, 5.5, red, dur)}
        </svg>`;
    }

    if (demo === 'wrist') {
      const wr = [[154, 84], [154, 84]];
      const hd = [[182, 98], [178, 64]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="44" y="92" width="118" height="14" rx="5" fill="${gear}"/>
          <line x1="66" y1="106" x2="66" y2="142" stroke="${gear}" stroke-width="6"/>
          <line x1="146" y1="106" x2="146" y2="142" stroke="${gear}" stroke-width="6"/>
          <line x1="64" y1="84" x2="154" y2="84" stroke="${red}" stroke-width="14" stroke-linecap="round"/>
          ${rigLine(wr, hd, limb, 8, dur)}
          ${rigCircle(hd, 11, red, dur)}
          ${rigCircle(hd, 4, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="68" y1="20" x2="212" y2="20" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
          ${rigLine(wrL, elL, limb, 6.5, dur)}
          ${rigLine(elL, shL, limb, 7, dur)}
          ${rigLine(wrR, elR, limb, 6.5, dur)}
          ${rigLine(elR, shR, limb, 7, dur)}
          ${rigCircle([[140, 56], [140, 24]], 10, skin, dur)}
          ${rigLine([[140, 72], [140, 40]], [[140, 112], [140, 80]], red, 30, dur)}
          ${rigLine([[132, 112], [132, 80]], [[130, 140], [130, 114]], skin, 9.5, dur)}
          ${rigLine([[148, 112], [148, 80]], [[150, 140], [150, 114]], skin, 9.5, dur)}
        </svg>`;
    }

    if (demo === 'row') {
      const sh = [[104, 64], [104, 64]];
      const el = [[102, 92], [126, 60]];
      const wr = [[104, 118], [122, 86]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="84" cy="52" r="10.5" fill="${skin}"/>
          <line x1="94" y1="60" x2="156" y2="84" stroke="${red}" stroke-width="18" stroke-linecap="round"/>
          <polyline points="154,84 146,114 156,140" fill="none" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <polyline points="158,84 166,114 174,140" fill="none" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigLine(sh, el, limb, 7, dur)}
          ${rigLine(el, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 11, red, dur)}
          ${rigCircle(wr, 4, '#fafafa', dur)}
        </svg>`;
    }

    if (demo === 'crunch') {
      const hd = [[108, 36], [106, 78]];
      const sh = [[116, 52], [116, 86]];
      const hp = [[132, 102], [132, 102]];
      const wr = [[104, 40], [104, 84]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="84" y1="12" x2="84" y2="142" stroke="${gear}" stroke-width="6"/>
          <polyline points="132,102 162,134 196,134" fill="none" stroke="${skin}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          ${rigLine([[86, 18], [86, 18]], wr, '#52525b', 2, dur)}
          ${rigLine(sh, hp, red, 17, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigLine(sh, wr, limb, 6.5, dur)}
        </svg>`;
    }

    if (demo === 'legraise') {
      const hp = [[134, 86], [134, 78]];
      const kn = [[134, 114], [98, 72]];
      const an = [[134, 140], [74, 68]];
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="92" y1="14" x2="176" y2="14" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="134" y1="14" x2="134" y2="42" stroke="${limb}" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="134" cy="30" r="9.5" fill="${skin}"/>
          <line x1="134" y1="42" x2="134" y2="84" stroke="${red}" stroke-width="18" stroke-linecap="round"/>
          ${rigLine(hp, kn, limb, 10, dur)}
          ${rigLine(kn, an, limb, 8.5, dur)}
        </svg>`;
    }

    if (demo === 'plank') {
      return `
        <svg class="demo-svg" viewBox="0 0 280 156">
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <circle cx="64" cy="84" r="10.5" fill="${skin}"/>
          <path d="M76 88 L158 96 L214 114" fill="none" stroke="${skin}" stroke-width="14" stroke-linecap="round"/>
          <rect x="96" y="88" width="46" height="14" rx="7" fill="${red}" class="anim-pulse"/>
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <line x1="138" y1="36" x2="128" y2="70" stroke="rgba(255,59,78,0.35)" stroke-width="2" stroke-dasharray="3 4"/>
          ${rigLine(hp, kn, red, 11.5, dur)}
          ${rigLine(kn, an, limb, 9.5, dur)}
          ${rigLine(sh, hp, skin, 17, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigCircle(sh, 10, red, dur)}
          ${rigCircle(sh, 4, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="172" y="122" width="44" height="20" rx="5" fill="${gear}"/>
          ${rigLine(hp, knB, '#52525b', 9.5, dur)}
          ${rigLine(knB, anB, '#52525b', 8, dur)}
          ${rigLine(hp, knF, red, 11, dur)}
          ${rigLine(knF, anF, limb, 9, dur)}
          ${rigLine(sh, hp, skin, 16, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigCircle(hp, 7, red, dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          ${rigLine(hp, kn, red, 11.5, dur)}
          ${rigLine(kn, an, limb, 9.5, dur)}
          ${rigLine(sh, hp, skin, 16, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigLine(sh, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 11, red, dur)}
          ${rigCircle(wr, 4, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          ${rigLine(hp, kn, skin, 11, dur)}
          ${rigLine(kn, an, limb, 9.5, dur)}
          ${rigLine(sh, hp, red, 16, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigLine(sh, wr, limb, 6.5, dur)}
          ${rigCircle(wr, 12, red, dur)}
          ${rigCircle(wr, 4, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="42" y="76" width="44" height="66" rx="5" fill="${gear}"/>
          ${rigLine(hp, kn, skin, 11.5, dur)}
          ${rigLine(kn, an, limb, 9.5, dur)}
          ${rigLine(sh, hp, red, 16, dur)}
          ${rigCircle(hd, 10, skin, dur)}
          ${rigCircle(hp, 11, red, dur)}
          ${rigCircle(hp, 4, '#fafafa', dur)}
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
          <line x1="20" y1="142" x2="260" y2="142" stroke="#1f1f25" stroke-width="2"/>
          <rect x="92" y="126" width="96" height="16" rx="4" fill="${gear}"/>
          ${rigLine(hp, kn, skin, 11, dur)}
          ${rigLine(kn, an, red, 9.5, dur)}
          ${rigLine(sh, hp, skin, 18, dur)}
          ${rigCircle(hd, 10, skin, dur)}
        </svg>`;
    }

    return renderDemoSvg('bench');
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
