window.FitAtlas = (function () {
  const MUSCLE_GROUPS = [
    { id: 'chest', name: 'Klatka', fullName: 'Klatka piersiowa', side: 'front', focus: 'Wyciskania poziome, skos górny oraz rozciąganie w rozpiętkach.' },
    { id: 'shoulders', name: 'Barki', fullName: 'Mięśnie naramienne', side: 'front', focus: 'Akton przedni, środkowy (szerokość barków) i tylny dla stabilizacji.' },
    { id: 'biceps', name: 'Biceps', fullName: 'Dwugłowy ramienia', side: 'front', focus: 'Pełne zgięcie łokcia ze stabilnym barkiem i supinacją nadgarstka.' },
    { id: 'triceps', name: 'Triceps', fullName: 'Trójgłowy ramienia', side: 'back', focus: 'Rozciągnięcie głowy długiej nad głową oraz pełny wyprost przy tułowiu.' },
    { id: 'forearms', name: 'Przedramiona', fullName: 'Przedramiona i chwyt', side: 'front', focus: 'Zginacze, prostowniki nadgarstka i mięsień ramienno-promieniowy.' },
    { id: 'back', name: 'Plecy', fullName: 'Grzbiet i najszerszy', side: 'back', focus: 'Ściąganie pionowe (szerokość) oraz wiosłowanie poziome (grubość).' },
    { id: 'abs', name: 'Brzuch', fullName: 'Brzuch i Core', side: 'front', focus: 'Zgięcie kręgosłupa pod obciążeniem i antyrotacyjna stabilizacja.' },
    { id: 'quads', name: 'Uda przód', fullName: 'Czworogłowe uda', side: 'front', focus: 'Głębokie zgięcie kolana z kontrolą ekscentryczną i stabilną stopą.' },
    { id: 'hamstrings', name: 'Uda tył', fullName: 'Dwugłowe i pośladki', side: 'back', focus: 'Zawias biodrowy (hip hinge) oraz kontrolowane zgięcie kolana.' },
    { id: 'calves', name: 'Łydki', fullName: 'Łydki (brzuchaty i płaszczkowaty)', side: 'back', focus: 'Pełne rozciągnięcie na dole ruchu i wyraźna pauza na szczycie.' }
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
        target: 'Środek klatki, przedni akton barków, triceps',
        setup: 'Połóż się tak, aby oczy były pod sztangą. Ściągnij łopatki w dół i do siebie (lekki mostek), stopy wbij mocno w podłogę, chwyt nieco szerzej niż barki.',
        steps: [
          'Zdejmij sztangę nad linię barków i zablokuj łokcie bez unoszenia barków do uszu.',
          'Opuszczaj sztangę pod kontrolą (ok. 3 sekundy) na dolną część mostka — łokcie pod kątem ok. 45° do tułowia.',
          'Zrób krótką pauzę na klatce bez odbijania ciężaru i wypchnij dynamicznie w górę po lekkim łuku w stronę stojaków.'
        ],
        mistakes: 'Odbijanie sztangi od mostka, rozstawianie łokci na 90° (przeciąża barki) oraz odrywanie pośladków od ławki.'
      },
      {
        id: 'incline-db-press',
        name: 'Wyciskanie hantli na ławce skośnej (30°)',
        tier: 'S-Tier',
        trackLift: 'Wyciskanie hantli skos górny',
        demo: 'incline',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Górna część klatki (obojczykowa)',
        setup: 'Ustaw oparcie ławki na 30°. Wyższy kąt (45°+) przenosi pracę na barki. Ściągnij łopatki i ustaw hantle na skos ok. 45° względem tułowia.',
        steps: [
          'Opuść hantle głęboko po bokach górnej klatki, czując wyraźne rozciągnięcie mięśni piersiowych.',
          'Utrzymuj przedramiona pionowo przez całą fazę opuszczania.',
          'Wypchnij hantle w górę i lekko do środka, ale nie zderzaj ich ze sobą u góry, żeby nie tracić napięcia.'
        ],
        mistakes: 'Zbyt duży kąt oparcia ławki, opuszczanie hantli za płytko oraz wypychanie barkami do przodu.'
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
        setup: 'Ustaw bloczki na wysokości barków. Zrób pół kroku do przodu, lekko ugnij kolana i zablokuj delikatne ugięcie w łokciach (ok. 15°).',
        steps: [
          'Rozłóż ramiona szeroko w tył po łuku, rozciągając klatkę bez wypychania barków do przodu.',
          'Przyciągaj dłonie do siebie tak, jakbyś chciał zbliżyć do siebie bicepsy i łokcie.',
          'Przytrzymaj 1 sekundę maksymalnego napięcia z przodu i wróć powoli do pozycji wyjściowej.'
        ],
        mistakes: 'Uginanie łokci w wyciskanie przy zbyt dużym ciężarze zamiast ruchu objęciowego po łuku.'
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
        target: 'Przedni i boczny akton barków, górna klatka, core',
        setup: 'Chwyt na szerokość nieco większą niż barki, przedramiona idealnie pionowe. Napnij mocno pośladki i brzuch, żeby odcinek lędźwiowy się nie wyginał.',
        steps: [
          'Cofnij lekko brodę, aby zrobić miejsce dla pionowego toru sztangi tuż przy nosie.',
          'Wypchnij sztangę pionowo nad środek głowy i delikatnie wypchnij tułów do przodu po minięciu czoła.',
          'Opuść pod kontrolą z powrotem na obojczyki z łokciami minimalnie przed gryfem.'
        ],
        mistakes: 'Przeprost w lędźwiach przy braku napięcia brzucha, wypychanie sztangi łukiem przed siebie zamiast nad głowę.'
      },
      {
        id: 'lateral-raise',
        name: 'Wznosy hantli bokiem (szerokość barków)',
        tier: 'S-Tier',
        trackLift: 'Wznosy hantli bokiem',
        demo: 'lateral',
        tempo: '2-0-1-1',
        reps: '12–20 powt.',
        target: 'Środkowy akton mięśnia naramiennego',
        setup: 'Stań prosto, pochyl tułów minimalnie w przód (ok. 10°), hantle trzymaj lekko przed udami. Nie blokuj łokci na sztywno.',
        steps: [
          'Unoś ramiona na boki w płaszczyźnie łopatki (ok. 20–30° przed linią ciała), prowadząc ruch łokciami i zewnętrzną krawędzią dłoni.',
          'Zatrzymaj ruch tuż przed poziomem barków (ok. 85–90°), bez unoszenia kapturów do uszu.',
          'Opuszczaj powoli przez 2 sekundy i zatrzymaj hantle kilka centymetrów przed ciałem, żeby utrzymać ciągłe napięcie.'
        ],
        mistakes: 'Machanie całym tułowiem, szarpanie ciężaru kapturami oraz wznoszenie wyżej niż barki z rotacją wewnętrzną.'
      },
      {
        id: 'face-pull',
        name: 'Face Pull na wyciągu (tył barków + stożek rotatorów)',
        tier: 'S-Tier',
        trackLift: 'Face Pull',
        demo: 'facepull',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Tylny akton barków, równoległoboczny, rotatory',
        setup: 'Ustaw linę wyciągu na wysokości górnej części klatki lub oczu. Chwyć końce liny z kciukami skierowanymi do tyłu.',
        steps: [
          'Przyciągaj linę w stronę czoła/oczu, jednocześnie rozrywając oba końce na boki.',
          'W końcowej fazie dłonie znajdują się obok uszu, a przedramiona ustawiają się pionowo (pozycja podwójnego bicepsa).',
          'Przytrzymaj 1 sekundę mocnego spięcia tyłu barków i wróć kontrolowanie w przód.'
        ],
        mistakes: 'Ciągnięcie do klatki zamiast w okolice twarzy lub odchylanie tułowia jak w wiosłowaniu.'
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
        setup: 'Stań stabilnie z napiętym brzuchem i pośladkami. Chwyt na szerokość barków podchwytem, łokcie przyklejone lekko przed linią boków tułowia.',
        steps: [
          'Zegnij przedramiona płynnie w górę bez wysuwania łokci do przodu i bez bujania plecami.',
          'Dopinaj biceps w szczytowym punkcie na wysokości górnej klatki przez 1 sekundę.',
          'Opuszczaj sztangę wolno (3 sekundy) do prawie pełnego wyprostu łokci.'
        ],
        mistakes: 'Bujanie biodrami (cheat curl przy pierwszym powtórzeniu), zadzieranie łokci lub skracanie dołu ruchu.'
      },
      {
        id: 'hammer-curl',
        name: 'Uginanie hantli chwytem młotkowym (Hammer Curl)',
        tier: 'S-Tier',
        trackLift: 'Curl hantlami / młotkowy',
        demo: 'curl',
        tempo: '2-0-1-1',
        reps: '10–14 powt.',
        target: 'Mięsień ramienny (brachialis), ramienno-promieniowy, biceps',
        setup: 'Hantle trzymaj neutralnie (kciuki skierowane do przodu/góry). Łokcie stabilnie przy tułowiu.',
        steps: [
          'Unieś oba lub naprzemiennie hantle w płaszczyźnie równoległej do ciała, utrzymując kciuk skierowany w górę.',
          'Mocno napnij ramię i przedramię w górnym punkcie przez ułamek sekundy.',
          'Opuść pod pełną kontrolą do dołu, nie pozwalając ciężarowi opaść bezwładnie.'
        ],
        mistakes: 'Rotacja nadgarstka w połowie ruchu oraz skręcanie tułowia przy podnoszeniu hantli.'
      },
      {
        id: 'incline-db-curl',
        name: 'Uginanie hantli na ławce skośnej 45° (Głowa długa)',
        tier: 'A-Tier',
        trackLift: 'Uginanie na ławce skośnej',
        demo: 'curl',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Głowa długa bicepsa w pełnym rozciągnięciu',
        setup: 'Ustaw ławkę na 45–60°, oprzyj plecy i głowę, a ramiona puść swobodnie pionowo w dół za linię tułowia.',
        steps: [
          'Utrzymując łokcie cofnięte za tułów, ugnij ramiona z jednoczesną supinacją (mały palec lekko wyżej).',
          'Zatrzymaj u góry z napięciem bez wysuwania łokci do przodu.',
          'Opuść powoli aż do pełnego rozciągnięcia głowy długiej na dole i zatrzymaj na 1 sekundę.'
        ],
        mistakes: 'Przesuwanie łokci do przodu w połowie ruchu — natychmiast zabiera efekt rozciągnięcia.'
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
        setup: 'Pochyl tułów minimalnie w przód, przyklej łokcie do boków żebra i nie poruszaj barkami.',
        steps: [
          'Wyprostuj przedramiona w dół aż do pełnego zablokowania łokci i lekkiego rozchylenia liny na zewnątrz.',
          'Przytrzymaj 1 sekundę maksymalnego spięcia tricepsa.',
          'Wróć pod kontrolą tylko tak wysoko, by przedramiona lekko minęły kąt prosty bez odrywania łokci.'
        ],
        mistakes: 'Wędrówka łokci w górę i w dół oraz pchanie ciężaru barkami i klatką.'
      },
      {
        id: 'skull-crusher',
        name: 'Wyciskanie francuskie sztangą łamaną (Skull Crusher)',
        tier: 'S-Tier',
        trackLift: 'Wyciskanie francuskie',
        demo: 'skullcrusher',
        tempo: '3-1-1-0',
        reps: '8–12 powt.',
        target: 'Głowa długa tricepsa (buduje największą objętość ramienia)',
        setup: 'Połóż się na ławce, chwyć gryf łamany wąsko i odchyl ramiona lekko za głowę (ok. 15° za pion) dla stałego napięcia.',
        steps: [
          'Utrzymując ramiona nieruchomo pod stałym kątem za głową, zginaj łokcie i opuszczaj gryf tuż za czubek głowy.',
          'Poczuj głębokie rozciągnięcie tricepsa za głową na dole ruchu.',
          'Wyprostuj łokcie z powrotem do pozycji lekko za linią oczu.'
        ],
        mistakes: 'Opuszczanie gryfu prosto na czoło przy pionowych ramionach oraz szerokie rozchodzenie się łokci na boki.'
      },
      {
        id: 'triceps-dips',
        name: 'Pompki na poręczach (Dipsy w pionie)',
        tier: 'A-Tier',
        trackLift: 'Dipsy na poręczach',
        demo: 'dip',
        tempo: '3-1-1-0',
        reps: '6–12 powt.',
        target: 'Cały triceps + dolna klatka',
        setup: 'Utrzymuj tułów możliwie pionowo, łokcie prowadź blisko boków ciała do tyłu, barki opuszczone w dół.',
        steps: [
          'Opuszczaj ciało powoli aż kąt w łokciach osiągnie ok. 90° (barki na wysokości łokci).',
          'Nie zapadaj się barkami w stronę uszu na dole ruchu.',
          'Wypchnij ciało mocno w górę przez wyprost tricepsa.'
        ],
        mistakes: 'Płytkie pół-ruchy, za głębokie schodzenie przy słabej mobilności barków i bujanie nogami.'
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
        target: 'Zginacze przedramion (wewnętrzna strona)',
        setup: 'Usiądź na ławce, oprzyj przedramiona na udach lub ławce tak, aby same nadgarstki wystawały poza krawędź.',
        steps: [
          'Pozwól sztandze zjechać lekko w dół aż w okolicę palców, maksymalnie prostując nadgarstek.',
          'Zaciśnij palce i zegnij nadgarstki mocno w górę bez odrywania przedramion od podparcia.',
          'Przytrzymaj 1 sekundę silnego skurczu u góry i opuść powoli.'
        ],
        mistakes: 'Odrywanie całych przedramion, szarpanie ciężaru łokciami oraz brak pełnego rozciągnięcia na dole.'
      },
      {
        id: 'reverse-curl',
        name: 'Odwrócone uginanie ze sztangą nachwytem',
        tier: 'S-Tier',
        trackLift: 'Uginanie nachwytem',
        demo: 'curl',
        tempo: '3-0-1-1',
        reps: '10–15 powt.',
        target: 'Mięsień ramienno-promieniowy i prostowniki przedramion',
        setup: 'Chwyć gryf prosty lub łamany nachwytem (grzbiety dłoni do góry) na szerokość barków.',
        steps: [
          'Zginaj łokcie płynnie w górę, utrzymując nadgarstki w jednej linii z przedramionami (nie zginaj ich w tył).',
          'Dopinaj górę przedramienia tuż poniżej łokcia przez 1 sekundę.',
          'Opuść powoli przez 3 sekundy do pełnego wyprostu.'
        ],
        mistakes: 'Za duży ciężar wymuszający wyginanie nadgarstków oraz bujanie tułowiem.'
      },
      {
        id: 'farmer-walk',
        name: 'Spacer farmera z ciężkimi hantlami / ketlami',
        tier: 'A-Tier',
        trackLift: 'Spacer farmera',
        demo: 'deadlift',
        tempo: 'Izometria',
        reps: '30–45 sek.',
        target: 'Siła chwytu, przedramiona, kaptury i core',
        setup: 'Podnieś ciężkie hantle techniką martwego ciągu, ściągnij łopatki, napnij brzuch i patrz przed siebie.',
        steps: [
          'Idź pewnym, równym krokiem po linii prostej bez kołysania ciężarami.',
          'Trzymaj dłonie mocno zaciśnięte wokół środka rączki przez cały czas marszu.',
          'Odłóż ciężar z ugięciem kolan i prostymi plecami.'
        ],
        mistakes: 'Zaokrąglanie barków do przodu, szuranie stopami lub gwałtowne rzucanie hantli.'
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
        target: 'Najszerszy grzbietu (szerokość pleców V-taper)',
        setup: 'Złap drążek nachwytem nieco szerzej niż barki. Rozpocznij od pełnego zwisu bez wybijania nogami.',
        steps: [
          'Zainicjuj ruch opuszczeniem łopatek w dół (depresja), a następnie ciągnij łokcie w dół i lekko do przodu.',
          'Wyciągnij górną klatkę w stronę drążka tak, aby broda pewnie przeszła ponad drążek.',
          'Opuszczaj ciało powoli przez 3 sekundy do pełnego rozciągnięcia najszerszego na dole.'
        ],
        mistakes: 'Krótkie powtórzenia bez prostowania rąk na dole, szarpanie nogami i zadzieranie samej brody.'
      },
      {
        id: 'barbell-row',
        name: 'Wiosłowanie sztangą w opadzie tułowia',
        tier: 'S-Tier',
        trackLift: 'Wiosłowanie sztangą',
        demo: 'row',
        tempo: '2-1-1-1',
        reps: '6–10 powt.',
        target: 'Środek pleców, czworoboczny, najszerszy, tylny bark',
        setup: 'Pochyl tułów do ok. 45°, kolana lekko ugięte, plecy idealnie płaskie, brzuch mocno spięty.',
        steps: [
          'Przyciągaj sztangę łokciami w stronę pępka/dolnych żeber — nie ciągnij samymi bicepsami.',
          'Ściśnij mocno łopatki w górnym punkcie przez 1 sekundę.',
          'Opuść sztangę kontrolowanie w dół aż barki lekko się otworzą w zwisie.'
        ],
        mistakes: 'Prostowanie tułowia przy każdym powtórzeniu i zaokrąglanie dolnego odcinka pleców.'
      },
      {
        id: 'lat-pulldown',
        name: 'Ściąganie drążka wyciągu górnego do klatki',
        tier: 'A-Tier',
        trackLift: 'Ściąganie wyciągu górnego',
        demo: 'pullup',
        tempo: '3-1-1-0',
        reps: '10–12 powt.',
        target: 'Najszerszy grzbietu i obły większy',
        setup: 'Zablokuj uda pod wałkami, pochyl tułów minimalnie w tył (10–15°) i chwyć drążek szerzej niż barki.',
        steps: [
          'Ściągnij najpierw barki w dół, a potem prowadź łokcie w dół w stronę bioder.',
          'Dotknij górnej części klatki piersiowej bez odchylania się do poziomu.',
          'Pozwól drążkowi wrócić powoli aż do pełnego rozciągnięcia ramion u góry.'
        ],
        mistakes: 'Ciągnięcie za kark, bujanie tułowiem do tyłu i podciąganie barków do uszu.'
      }
    ],
    abs: [
      {
        id: 'cable-crunch',
        name: 'Allachy — brzuszki z liną na wyciągu górnym',
        tier: 'S-Tier',
        trackLift: 'Allachy na wyciągu',
        demo: 'crunch',
        tempo: '2-1-1-1',
        reps: '12–16 powt.',
        target: 'Mięsień prosty brzucha (możliwość stałej progresji ciężaru)',
        setup: 'Uklęknij przed wyciągiem, oprzyj dłonie z liną przy skroniach/uszu i zablokuj kąt w biodrach (nie siadaj na pięty!).',
        steps: [
          'Zwijaj kręgosłup kręg po kręgu w dół, kierując żebra w stronę miednicy (łokcie w kierunku ud).',
          'Zrób mocny wydech i przytrzymaj pełny skurcz brzucha przez 1 sekundę.',
          'Wróć kontrolowanie do pełnego wyprostu brzucha bez puszczania napięcia.'
        ],
        mistakes: 'Skłon z prostymi plecami z samych bioder (pracują wtedy zginacze bioder zamiast brzucha).'
      },
      {
        id: 'hanging-leg-raise',
        name: 'Unoszenie nóg w zwisie na drążku',
        tier: 'S-Tier',
        trackLift: 'Unoszenie nóg w zwisie',
        demo: 'legraise',
        tempo: '2-1-1-0',
        reps: '10–15 powt.',
        target: 'Dolna i środkowa część prostego brzucha',
        setup: 'Zawiśnij stabilnie na drążku bez bujania, lekko napnij brzuch i pośladki.',
        steps: [
          'Unieś nogi wyżej niż poziom, ale kluczowe jest podwinięcie miednicy w górę w końcowej fazie (kolana w stronę klatki).',
          'Zatrzymaj ruch na górze bez zamachu.',
          'Opuść nogi powoli w dół bez rozbujania tułowia.'
        ],
        mistakes: 'Podnoszenie samych nóg tylko do kąta 90° bez podwinięcia miednicy oraz kołysanie ciałem.'
      },
      {
        id: 'plank-core',
        name: 'Deska RKC (Aktywny Plank)',
        tier: 'A-Tier',
        trackLift: 'Plank',
        demo: 'plank',
        tempo: 'Izometria',
        reps: '30–60 sek.',
        target: 'Mięsień poprzeczny brzucha, głęboki core',
        setup: 'Oprzyj przedramiona pod barkami, stopy razem, podwiń miednicę pod siebie i napnij mocno pośladki oraz uda.',
        steps: [
          'Wyobraź sobie, że przyciągasz łokcie w dół do stóp, a stopy do łokci — wywoła to maksymalny skurcz core.',
          'Utrzymuj głowę w jednej linii z kręgosłupem i równy oddech.',
          'Przerwij serię, gdy odcinek lędźwiowy zacznie opadać.'
        ],
        mistakes: 'Zapadanie się bioder w dół, wypychanie pośladków w górę lub wstrzymywanie oddechu.'
      }
    ],
    quads: [
      {
        id: 'back-squat',
        name: 'Przysiad ze sztangą na plecach (High Bar)',
        tier: 'S-Tier',
        trackLift: 'Przysiad ze sztangą',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '5–8 powt.',
        target: 'Czworogłowe uda, pośladki, stabilizacja całego ciała',
        setup: 'Ułóż sztangę na kapturach, stopy na szerokość barków z palcami lekko na zewnątrz (15–25°). Weź głęboki wdech do brzucha (bracing).',
        steps: [
          'Zacznij ruch jednoczesnym ugięciem kolan i bioder, prowadząc kolana zgodnie z kierunkiem stóp.',
          'Zejdź poniżej równoległej (biodro niżej niż kolano), trzymając ciężar na środku całej stopy.',
          'Wypchnij podłogę nogami w górę przy stałym kącie pleców aż do pełnego wyprostu.'
        ],
        mistakes: 'Zapadanie kolan do środka (koślawienie), odrywanie pięt od ziemi i tzw. butt wink z utratą napięcia pleców.'
      },
      {
        id: 'bulgarian-split-squat',
        name: 'Przysiad bułgarski z hantlami',
        tier: 'S-Tier',
        trackLift: 'Przysiad bułgarski',
        demo: 'lunge',
        tempo: '3-1-1-0',
        reps: '8–12 / noga',
        target: 'Czworogłowe i pośladki (wyrównuje dysproporcje)',
        setup: 'Oprzyj tylną stopę na ławce za sobą, przednią ustaw wystarczająco daleko, aby kolano nie traciło stabilności.',
        steps: [
          'Opuszczaj ciało pionowo w dół i lekko do przodu na przednią nogę aż kolano minie palce.',
          'Poczuj pełne obciążenie uda i pośladka przedniej nogi na dole.',
          'Wypchnij się z całej przedniej stopy bez odbijania z tylnej nogi.'
        ],
        mistakes: 'Stawianie stóp w jednej linii jak po linie (brak równowagi) oraz wypychanie ciężaru tylną nogą.'
      },
      {
        id: 'leg-press',
        name: 'Wypychanie nóg na suwnicy (Leg Press)',
        tier: 'A-Tier',
        trackLift: 'Suwnica na nogi',
        demo: 'squat',
        tempo: '3-1-1-0',
        reps: '10–15 powt.',
        target: 'Izolowane obciążenie czworogłowych ud',
        setup: 'Stopy ustaw nisko i na szerokość barków na platformie, pośladki i dół pleców wciśnięte mocno w oparcie.',
        steps: [
          'Odblokuj platformę i opuszczaj ciężar maksymalnie głęboko, zanim miednica zacznie odrywać się od siedziska.',
          'Zatrzymaj krótko na dole bez odbicia.',
          'Wypchnij ciężar płynnie prawie do wyprostu, nie przeprostowując kolan na końcu.'
        ],
        mistakes: 'Odrywanie kości krzyżowej od ławki na dole i blokowanie kolan na „sztywno” u góry.'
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
        target: 'Dwugłowe uda, pośladki, prostowniki grzbietu',
        setup: 'Stań ze sztangą na wyprostowanych ramionach, kolana delikatnie ugięte (ok. 15° i zablokowane na tym kącie). Łopatki ściągnięte.',
        steps: [
          'Wypychaj same biodra jak najdalej do tyłu (jakbyś zamykał drzwi pośladkami), prowadząc gryf tuż przy nogach.',
          'Zatrzymaj zejście w momencie, gdy biodra przestają się cofać (zwykle w połowie piszczeli) i czujesz mocne rozciąganie dwugłowych.',
          'Wróć do pionu, napinając pośladki do przodu bez przeprostu lędźwi.'
        ],
        mistakes: 'Schodzenie zbyt nisko przez zginanie kręgosłupa zamiast cofania bioder oraz odsuwanie sztangi od nóg.'
      },
      {
        id: 'deadlift-classic',
        name: 'Martwy ciąg klasyczny (Deadlift)',
        tier: 'S-Tier',
        trackLift: 'Martwy ciąg',
        demo: 'deadlift',
        tempo: '1-1-1-0',
        reps: '3–6 powt.',
        target: 'Cały łańcuch tylny: dwugłowe, pośladki, plecy',
        setup: 'Ustaw sztangę dokładnie nad środkiem stopy. Chwyć gryf tuż na zewnątrz kolan, zepnij najszerszy („pomarańcze pod pachami”) i zbuduj napięcie przed oderwaniem.',
        steps: [
          'Wybierz luz ze sztangi („kliknięcie” gryfu o krążki), wbij stopy w podłogę i wypchnij klatkę.',
          'Podnieś ciężar równym ruchem kolan i bioder — sztanga ma ślizgać się po piszczelach i udach.',
          'Zablokuj biodra wyprostowane (nie odchylaj się w tył) i odłóż gryf w kontrolowany sposób.'
        ],
        mistakes: 'Szarpanie sztangi z ziemi z luźnymi plecami (koci grzbiet) oraz zbyt niskie siadanie biodrami.'
      },
      {
        id: 'hip-thrust',
        name: 'Hip Thrust ze sztangą (Pośladki)',
        tier: 'S-Tier',
        trackLift: 'Hip Thrust',
        demo: 'hipthrust',
        tempo: '2-1-1-1',
        reps: '8–12 powt.',
        target: 'Mięsień pośladkowy wielki',
        setup: 'Oprzyj dolny brzeg łopatek o ławkę, sztangę z ochraniaczem ułóż na zgięciu bioder, piszczele w górnej pozycji pionowo.',
        steps: [
          'Wypchnij biodra do poziomu, podwijając lekko miednicę (posterior pelvic tilt) i spójrz przed siebie.',
          'Przytrzymaj 1 sekundę maksymalnego napięcia pośladków na szczycie.',
          'Opuść biodra z kontrolą razem z górną częścią tułowia jako jedną sztywną dźwignią.'
        ],
        mistakes: 'Przeprost w lędźwiach na górze ruchu zamiast podwinięcia miednicy oraz odchylanie głowy w tył.'
      }
    ],
    calves: [
      {
        id: 'standing-calf-raise',
        name: 'Wspięcia na palce stojąc (na podwyższeniu)',
        tier: 'S-Tier',
        trackLift: 'Wspięcia na łydki',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '12–20 powt.',
        target: 'Mięsień brzuchaty łydki (objętość i kształt)',
        setup: 'Stań przednią częścią stopy na stopniu/krążku, kolana prawie wyprostowane, stabilne podparcie dłoni.',
        steps: [
          'Opuść pięty maksymalnie w dół i ZATRZYMAJ na pełne 2 sekundy w głębokim rozciągnięciu (kluczowe, żeby wyeliminować efekt sprężyny ścięgna Achillesa).',
          'Wypchnij się mocno w górę na palce i zatrzymaj szczytowe spięcie na 1 sekundę.',
          'Opuszczaj powoli przez 3 sekundy do kolejnej pauzy na dole.'
        ],
        mistakes: 'Szybkie podskakiwanie góra-dół bez pauzy na dole — wtedy całą pracę wykonuje sprężyna ścięgna, a nie mięsień.'
      },
      {
        id: 'seated-calf-raise',
        name: 'Wspięcia na palce siedząc (kolano ugięte 90°)',
        tier: 'A-Tier',
        trackLift: 'Łydki siedząc',
        demo: 'calf',
        tempo: '3-2-1-1',
        reps: '15–20 powt.',
        target: 'Mięsień płaszczkowaty (szerokość dolnej części łydki)',
        setup: 'Usiądź z kolanami ugiętymi pod kątem prostym i ciężarem opartym tuż nad kolanami.',
        steps: [
          'Zejdź piętami jak najniżej i wytrzymaj 2 sekundy pełnego rozciągnięcia.',
          'Unieś ciężar maksymalnie wysoko na palce, przytrzymując skurcz 1 sekundę.',
          'Kontroluj każde zejście aż do pełnego zakresu.'
        ],
        mistakes: 'Zbyt szybkie tempo i ślizganie się stóp na stopniu.'
      }
    ]
  };

  function isHighlighted(activeMuscle, targetList) {
    return targetList.includes(activeMuscle) ? 'is-active' : '';
  }

  function renderMannequin(side, activeMuscle) {
    if (side === 'back') {
      return `
        <svg class="mannequin-svg" viewBox="0 0 220 350" role="img" aria-label="Anatomia tył ciała">
          <g class="mq-base">
            <ellipse cx="110" cy="28" rx="17" ry="20"/>
            <path d="M98 46h24l6 14H92z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['back'])}" data-muscle="back">
            <path d="M92 56 L110 50 L128 56 L142 72 L110 82 L78 72 Z"/>
            <path d="M74 74 L110 84 L146 74 L136 146 L110 156 L84 146 Z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['shoulders'])}" data-muscle="shoulders">
            <path d="M62 68 C58 76 58 92 68 98 L78 86 L78 66 Z"/>
            <path d="M158 68 C162 76 162 92 152 98 L142 86 L142 66 Z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['triceps'])}" data-muscle="triceps">
            <path d="M59 98 L72 98 L69 140 L53 136 Z"/>
            <path d="M161 98 L148 98 L151 140 L167 136 Z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['forearms'])}" data-muscle="forearms">
            <path d="M52 141 L67 144 L58 192 L43 188 Z"/>
            <path d="M168 141 L153 144 L162 192 L177 188 Z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['hamstrings'])}" data-muscle="hamstrings">
            <path d="M80 156 L109 162 L108 196 L75 190 Z"/>
            <path d="M140 156 L111 162 L112 196 L145 190 Z"/>
            <path d="M76 194 L107 198 L104 252 L77 248 Z"/>
            <path d="M144 194 L113 198 L116 252 L143 248 Z"/>
          </g>
          <g class="mq-zone ${isHighlighted(activeMuscle, ['calves'])}" data-muscle="calves">
            <path d="M77 256 L102 256 L98 318 L79 318 Z"/>
            <path d="M143 256 L118 256 L122 318 L141 318 Z"/>
          </g>
          <g class="mq-base">
            <path d="M43 192h14l-2 14H42z"/>
            <path d="M177 192h-14l2 14h13z"/>
            <path d="M79 322h19l2 13H74z"/>
            <path d="M141 322h-19l-2 13h26z"/>
          </g>
        </svg>
      `;
    }

    return `
      <svg class="mannequin-svg" viewBox="0 0 220 350" role="img" aria-label="Anatomia przód ciała">
        <g class="mq-base">
          <ellipse cx="110" cy="28" rx="17" ry="20"/>
          <path d="M98 46h24l6 12H92z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['shoulders'])}" data-muscle="shoulders">
          <path d="M62 66 C56 76 57 92 67 98 L77 84 L78 64 Z"/>
          <path d="M158 66 C164 76 163 92 153 98 L143 84 L142 64 Z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['chest'])}" data-muscle="chest">
          <path d="M79 66 L108 69 L108 104 L76 98 Z"/>
          <path d="M141 66 L112 69 L112 104 L144 98 Z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['biceps'])}" data-muscle="biceps">
          <path d="M58 98 L72 99 L69 138 L53 135 Z"/>
          <path d="M162 98 L148 99 L151 138 L167 135 Z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['forearms'])}" data-muscle="forearms">
          <path d="M52 140 L67 143 L58 191 L43 188 Z"/>
          <path d="M168 140 L153 143 L162 191 L177 188 Z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['abs'])}" data-muscle="abs">
          <rect x="92" y="108" width="16" height="14" rx="4"/>
          <rect x="112" y="108" width="16" height="14" rx="4"/>
          <rect x="92" y="125" width="16" height="14" rx="4"/>
          <rect x="112" y="125" width="16" height="14" rx="4"/>
          <rect x="93" y="142" width="15" height="17" rx="4"/>
          <rect x="112" y="142" width="15" height="17" rx="4"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['quads'])}" data-muscle="quads">
          <path d="M75 166 L107 170 L105 248 L78 244 Z"/>
          <path d="M145 166 L113 170 L115 248 L142 244 Z"/>
        </g>
        <g class="mq-zone ${isHighlighted(activeMuscle, ['calves'])}" data-muscle="calves">
          <path d="M78 256 L102 256 L98 318 L79 318 Z"/>
          <path d="M142 256 L118 256 L122 318 L141 318 Z"/>
        </g>
        <g class="mq-base">
          <path d="M43 192h14l-2 14H42z"/>
          <path d="M177 192h-14l2 14h13z"/>
          <path d="M79 322h19l2 13H74z"/>
          <path d="M141 322h-19l-2 13h26z"/>
        </g>
      </svg>
    `;
  }

  function renderDemoSvg(demo) {
    const scenes = {
      bench: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="46" y="106" width="168" height="10" rx="4" fill="#23232a"/>
          <line x1="68" y1="116" x2="68" y2="136" stroke="#32323b" stroke-width="6" stroke-linecap="round"/>
          <line x1="192" y1="116" x2="192" y2="136" stroke="#32323b" stroke-width="6" stroke-linecap="round"/>
          <circle cx="70" cy="92" r="11" fill="#32323b"/>
          <rect x="82" y="88" width="90" height="14" rx="7" fill="#32323b"/>
          <rect x="92" y="85" width="34" height="10" rx="5" fill="#ff3b4e"/>
          <path d="M170 96 L204 128" stroke="#32323b" stroke-width="11" stroke-linecap="round"/>
          <g class="anim-press-v">
            <line x1="108" y1="90" x2="108" y2="48" stroke="#e4e4e7" stroke-width="7" stroke-linecap="round"/>
            <line x1="66" y1="48" x2="152" y2="48" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/>
            <rect x="62" y="34" width="10" height="28" rx="3" fill="#ff3b4e"/>
            <rect x="146" y="34" width="10" height="28" rx="3" fill="#ff3b4e"/>
          </g>
          <path d="M222 44 L222 86" stroke="#8e8e93" stroke-width="2" stroke-dasharray="3 3"/>
          <polyline points="217 50 222 42 227 50" fill="none" stroke="#ff3b4e" stroke-width="2"/>
          <polyline points="217 80 222 88 227 80" fill="none" stroke="#8e8e93" stroke-width="2"/>
        </svg>`,
      incline: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <path d="M58 64 L132 106 L192 106" fill="none" stroke="#23232a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
          <line x1="88" y1="84" x2="88" y2="136" stroke="#32323b" stroke-width="5" stroke-linecap="round"/>
          <line x1="180" y1="106" x2="180" y2="136" stroke="#32323b" stroke-width="5" stroke-linecap="round"/>
          <circle cx="72" cy="54" r="10" fill="#32323b"/>
          <path d="M82 64 L130 96" stroke="#32323b" stroke-width="14" stroke-linecap="round"/>
          <path d="M88 62 L114 78" stroke="#ff3b4e" stroke-width="9" stroke-linecap="round"/>
          <g class="anim-press-v">
            <line x1="106" y1="72" x2="112" y2="30" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="98" y="24" width="28" height="10" rx="4" fill="#ff3b4e"/>
          </g>
        </svg>`,
      fly: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <circle cx="130" cy="36" r="11" fill="#32323b"/>
          <rect x="114" y="52" width="32" height="54" rx="10" fill="#32323b"/>
          <rect x="117" y="56" width="26" height="18" rx="6" fill="#ff3b4e"/>
          <line x1="30" y1="68" x2="88" y2="68" stroke="#3f3f46" stroke-width="1.5" stroke-dasharray="3 3"/>
          <line x1="230" y1="68" x2="172" y2="68" stroke="#3f3f46" stroke-width="1.5" stroke-dasharray="3 3"/>
          <g class="anim-fly-l">
            <path d="M114 60 L74 66" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="72" cy="66" r="5" fill="#ff3b4e"/>
          </g>
          <g class="anim-fly-r">
            <path d="M146 60 L186 66" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="188" cy="66" r="5" fill="#ff3b4e"/>
          </g>
        </svg>`,
      curl: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <circle cx="110" cy="28" r="11" fill="#32323b"/>
          <rect x="98" y="42" width="24" height="58" rx="9" fill="#32323b"/>
          <path d="M102 100 L98 138 M118 100 L122 138" stroke="#32323b" stroke-width="10" stroke-linecap="round"/>
          <line x1="112" y1="48" x2="114" y2="84" stroke="#ff3b4e" stroke-width="8" stroke-linecap="round"/>
          <g class="anim-curl">
            <line x1="114" y1="84" x2="156" y2="86" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="148" y="76" width="16" height="18" rx="5" fill="#ff3b4e"/>
          </g>
        </svg>`,
      pushdown: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <line x1="168" y1="12" x2="168" y2="62" stroke="#52525b" stroke-width="2" stroke-dasharray="3 3"/>
          <circle cx="110" cy="30" r="11" fill="#32323b"/>
          <path d="M100 44 L118 44 L122 98 L98 98 Z" fill="#32323b"/>
          <path d="M102 98 L96 138 M118 98 L124 138" stroke="#32323b" stroke-width="9.5" stroke-linecap="round"/>
          <line x1="116" y1="50" x2="128" y2="76" stroke="#ff3b4e" stroke-width="8" stroke-linecap="round"/>
          <g class="anim-pushdown">
            <line x1="128" y1="76" x2="168" y2="74" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="160" y="68" width="14" height="12" rx="4" fill="#ff3b4e"/>
          </g>
        </svg>`,
      skullcrusher: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="48" y="106" width="164" height="10" rx="4" fill="#23232a"/>
          <circle cx="76" cy="92" r="10" fill="#32323b"/>
          <rect x="88" y="88" width="84" height="14" rx="7" fill="#32323b"/>
          <line x1="100" y1="88" x2="90" y2="54" stroke="#ff3b4e" stroke-width="8" stroke-linecap="round"/>
          <g class="anim-skull">
            <line x1="90" y1="54" x2="112" y2="28" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <rect x="104" y="20" width="16" height="14" rx="4" fill="#ff3b4e"/>
          </g>
        </svg>`,
      dip: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <line x1="76" y1="76" x2="184" y2="76" stroke="#27272a" stroke-width="6" stroke-linecap="round"/>
          <line x1="90" y1="76" x2="90" y2="140" stroke="#27272a" stroke-width="5"/>
          <line x1="170" y1="76" x2="170" y2="140" stroke="#27272a" stroke-width="5"/>
          <g class="anim-press-v">
            <circle cx="130" cy="26" r="10" fill="#32323b"/>
            <rect x="118" y="38" width="24" height="48" rx="8" fill="#32323b"/>
            <path d="M122 86 L120 124 M138 86 L140 124" stroke="#32323b" stroke-width="8.5" stroke-linecap="round"/>
            <path d="M116 44 L104 64 L106 76" fill="none" stroke="#ff3b4e" stroke-width="7" stroke-linecap="round"/>
            <path d="M144 44 L156 64 L154 76" fill="none" stroke="#ff3b4e" stroke-width="7" stroke-linecap="round"/>
          </g>
        </svg>`,
      ohp: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <circle cx="130" cy="48" r="10" fill="#32323b"/>
          <rect x="116" y="62" width="28" height="48" rx="9" fill="#32323b"/>
          <path d="M120 110 L116 142 M140 110 L144 142" stroke="#32323b" stroke-width="9" stroke-linecap="round"/>
          <circle cx="114" cy="66" r="7" fill="#ff3b4e"/>
          <circle cx="146" cy="66" r="7" fill="#ff3b4e"/>
          <g class="anim-press-v">
            <path d="M112 66 L104 34 M148 66 L156 34" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="80" y1="34" x2="180" y2="34" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/>
            <rect x="74" y="24" width="10" height="20" rx="3" fill="#ff3b4e"/>
            <rect x="176" y="24" width="10" height="20" rx="3" fill="#ff3b4e"/>
          </g>
        </svg>`,
      lateral: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <circle cx="130" cy="30" r="11" fill="#32323b"/>
          <rect x="115" y="45" width="30" height="54" rx="10" fill="#32323b"/>
          <path d="M121 99 L117 140 M139 99 L143 140" stroke="#32323b" stroke-width="9.5" stroke-linecap="round"/>
          <circle cx="112" cy="51" r="7.5" fill="#ff3b4e"/>
          <circle cx="148" cy="51" r="7.5" fill="#ff3b4e"/>
          <g class="anim-lat-l">
            <line x1="112" y1="51" x2="66" y2="54" stroke="#e4e4e7" stroke-width="6" stroke-linecap="round"/>
            <rect x="56" y="48" width="12" height="12" rx="4" fill="#ff3b4e"/>
          </g>
          <g class="anim-lat-r">
            <line x1="148" y1="51" x2="194" y2="54" stroke="#e4e4e7" stroke-width="6" stroke-linecap="round"/>
            <rect x="192" y="48" width="12" height="12" rx="4" fill="#ff3b4e"/>
          </g>
        </svg>`,
      facepull: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <line x1="36" y1="42" x2="112" y2="42" stroke="#52525b" stroke-width="2" stroke-dasharray="3 3"/>
          <circle cx="164" cy="34" r="10" fill="#32323b"/>
          <rect x="152" y="47" width="24" height="52" rx="8" fill="#32323b"/>
          <path d="M158 99 L146 140 M170 99 L180 140" stroke="#32323b" stroke-width="9" stroke-linecap="round"/>
          <circle cx="154" cy="52" r="7" fill="#ff3b4e"/>
          <g class="anim-row-h">
            <path d="M154 52 L116 44" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="114" cy="42" r="5.5" fill="#ff3b4e"/>
          </g>
        </svg>`,
      wrist: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="44" y="92" width="110" height="14" rx="5" fill="#23232a"/>
          <rect x="64" y="76" width="84" height="14" rx="7" fill="#ff3b4e"/>
          <g class="anim-wrist">
            <line x1="148" y1="83" x2="178" y2="74" stroke="#e4e4e7" stroke-width="7" stroke-linecap="round"/>
            <circle cx="182" cy="72" r="11" fill="#ff3b4e"/>
          </g>
        </svg>`,
      pullup: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <line x1="56" y1="18" x2="204" y2="18" stroke="#fafafa" stroke-width="5" stroke-linecap="round"/>
          <g class="anim-press-v">
            <path d="M90 18 L112 56 M170 18 L148 56" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="130" cy="40" r="10" fill="#32323b"/>
            <path d="M108 54 L152 54 L142 96 L118 96 Z" fill="#ff3b4e"/>
            <path d="M122 96 L120 132 M138 96 L140 132" stroke="#32323b" stroke-width="8.5" stroke-linecap="round"/>
          </g>
        </svg>`,
      row: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <circle cx="80" cy="54" r="10" fill="#32323b"/>
          <path d="M90 62 L154 78" stroke="#ff3b4e" stroke-width="15" stroke-linecap="round"/>
          <path d="M150 78 L166 138 M140 78 L152 138" stroke="#32323b" stroke-width="10" stroke-linecap="round"/>
          <g class="anim-press-v">
            <line x1="106" y1="68" x2="106" y2="112" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round"/>
            <circle cx="106" cy="116" r="12" fill="#ff3b4e"/>
          </g>
        </svg>`,
      crunch: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="64" y="130" width="132" height="8" rx="4" fill="#23232a"/>
          <path d="M124 98 L166 126" stroke="#32323b" stroke-width="12" stroke-linecap="round"/>
          <g class="anim-crunch">
            <path d="M124 98 L104 54" stroke="#ff3b4e" stroke-width="14" stroke-linecap="round"/>
            <circle cx="98" cy="40" r="10" fill="#32323b"/>
          </g>
        </svg>`,
      legraise: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <line x1="86" y1="14" x2="174" y2="14" stroke="#fafafa" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M118 14 L124 44 M142 14 L136 44" stroke="#e4e4e7" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="130" cy="32" r="9" fill="#32323b"/>
          <rect x="120" y="44" width="20" height="40" rx="7" fill="#ff3b4e"/>
          <g class="anim-legraise">
            <path d="M130 82 L130 132" stroke="#e4e4e7" stroke-width="9" stroke-linecap="round"/>
          </g>
        </svg>`,
      plank: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="34" y="114" width="192" height="8" rx="4" fill="#23232a"/>
          <circle cx="62" cy="84" r="10" fill="#32323b"/>
          <path d="M74 88 L156 96 L206 110" fill="none" stroke="#32323b" stroke-width="13" stroke-linecap="round"/>
          <rect x="92" y="88" width="44" height="12" rx="6" fill="#ff3b4e" class="anim-pulse"/>
          <path d="M78 90 L76 112 L94 112" fill="none" stroke="#e4e4e7" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      squat: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="52" y="136" width="156" height="6" rx="3" fill="#23232a"/>
          <g class="anim-squat">
            <circle cx="130" cy="24" r="10" fill="#32323b"/>
            <rect x="116" y="37" width="28" height="44" rx="9" fill="#32323b"/>
            <line x1="82" y1="38" x2="178" y2="38" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/>
            <rect x="76" y="28" width="10" height="20" rx="3" fill="#ff3b4e"/>
            <rect x="174" y="28" width="10" height="20" rx="3" fill="#ff3b4e"/>
            <path d="M122 81 L110 110 L118 136 M138 81 L150 110 L142 136" fill="none" stroke="#ff3b4e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>`,
      lunge: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="44" y="134" width="172" height="6" rx="3" fill="#23232a"/>
          <g class="anim-squat">
            <circle cx="128" cy="28" r="10" fill="#32323b"/>
            <rect x="118" y="40" width="22" height="42" rx="8" fill="#32323b"/>
            <path d="M124 82 L94 108 L96 134" fill="none" stroke="#ff3b4e" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M134 82 L162 114 L182 116" fill="none" stroke="#52525b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>`,
      rdl: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="52" y="134" width="156" height="6" rx="3" fill="#23232a"/>
          <path d="M142 84 L138 134" stroke="#ff3b4e" stroke-width="11" stroke-linecap="round"/>
          <g class="anim-hinge">
            <path d="M142 84 L90 54" stroke="#32323b" stroke-width="15" stroke-linecap="round"/>
            <circle cx="80" cy="46" r="10" fill="#32323b"/>
            <line x1="98" y1="60" x2="108" y2="108" stroke="#e4e4e7" stroke-width="6" stroke-linecap="round"/>
            <circle cx="110" cy="112" r="12" fill="#ff3b4e"/>
          </g>
        </svg>`,
      deadlift: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="46" y="134" width="168" height="6" rx="3" fill="#23232a"/>
          <g class="anim-squat">
            <circle cx="130" cy="34" r="10" fill="#32323b"/>
            <rect x="116" y="46" width="28" height="44" rx="9" fill="#ff3b4e"/>
            <path d="M122 90 L118 134 M138 90 L142 134" stroke="#32323b" stroke-width="9.5" stroke-linecap="round"/>
            <line x1="112" y1="54" x2="112" y2="108" stroke="#e4e4e7" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="148" y1="54" x2="148" y2="108" stroke="#e4e4e7" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="84" y1="108" x2="176" y2="108" stroke="#fafafa" stroke-width="4" stroke-linecap="round"/>
            <circle cx="82" cy="108" r="13" fill="#ff3b4e"/>
            <circle cx="178" cy="108" r="13" fill="#ff3b4e"/>
          </g>
        </svg>`,
      hipthrust: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="40" y="76" width="44" height="58" rx="6" fill="#23232a"/>
          <path d="M148 86 L166 132" stroke="#32323b" stroke-width="10" stroke-linecap="round"/>
          <g class="anim-hip">
            <circle cx="70" cy="60" r="9.5" fill="#32323b"/>
            <path d="M78 72 L148 86" stroke="#ff3b4e" stroke-width="15" stroke-linecap="round"/>
            <circle cx="128" cy="76" r="11" fill="#fafafa"/>
          </g>
        </svg>`,
      calf: `
        <svg class="demo-svg" viewBox="0 0 260 150">
          <rect x="82" y="122" width="96" height="16" rx="4" fill="#23232a"/>
          <g class="anim-calf">
            <circle cx="130" cy="24" r="10" fill="#32323b"/>
            <rect x="118" y="36" width="24" height="44" rx="8" fill="#32323b"/>
            <path d="M123 80 L122 122 M137 80 L138 122" stroke="#ff3b4e" stroke-width="9" stroke-linecap="round"/>
          </g>
        </svg>`
    };
    return scenes[demo] || scenes.bench;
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
