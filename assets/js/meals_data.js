window.FitMealsData = {
  get BUILTIN_FOODS() {
    return (window.FitFoodsDB && window.FitFoodsDB.BUILTIN_FOODS) || [];
  },

  get BUILTIN_MEALS() {
    return this.READY_MEALS || [];
  },

  READY_MEALS: [
    {
      id: 'meal-2',
      slug: 'proteinowa-owsianka-skyr',
      dish: 'oats',
      title: 'Proteinowa owsianka ze skyrem, borówkami i masłem orzechowym',
      category: 'breakfast',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 36,
      carbs: 62,
      fat: 11,
      fiber: 9,
      allergens: ['lactose', 'gluten', 'nuts'],
      tags: ['Szybkie', 'Śniadanie', 'Redukcja'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 60, unit: 'g' },
        { name: 'Skyr naturalny', grams: 150, unit: 'g' },
        { name: 'Mleko 1.5% lub napój sojowy', grams: 160, unit: 'ml' },
        { name: 'Borówki amerykańskie', grams: 80, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 12, unit: 'g' },
        { name: 'Cynamon i słodzik', grams: 5, unit: 'g' }
      ],
      steps: [
        'Wsyp płatki owsiane do garnuszka, zalej mlekiem i dolej ok. 80 ml wody.',
        'Gotuj na małym ogniu przez 4–5 minut, często mieszając, aż owsianka będzie kremowa.',
        'Zdejmij z ognia, odczekaj minutę i wmieszaj skyr oraz cynamon.',
        'Przełóż do miski, dodaj borówki i masło orzechowe.'
      ],
      tips: 'Dla jeszcze wyższego białka dodaj 15 g odżywki waniliowej po zdjęciu z palnika.'
    },
    {
      id: 'meal-3',
      slug: 'szakszuka-z-feta-i-pieczywem',
      dish: 'eggs',
      title: 'Fit Szakszuka z 3 jajkami, fetą light i chlebem żytnim',
      category: 'breakfast',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 510,
      protein: 33,
      carbs: 39,
      fat: 23,
      fiber: 7,
      allergens: ['eggs', 'lactose', 'gluten'],
      tags: ['Śniadanie', 'Wysokobiałkowe', 'Wege'],
      ingredients: [
        { name: 'Jajka kurze (3 szt.)', grams: 180, unit: 'g' },
        { name: 'Pomidory krojone z puszki', grams: 220, unit: 'g' },
        { name: 'Ser feta light', grams: 45, unit: 'g' },
        { name: 'Papryka czerwona', grams: 80, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 6, unit: 'g' },
        { name: 'Chleb żytni razowy', grams: 70, unit: 'g' }
      ],
      steps: [
        'Pokrój cebulę i paprykę w drobną kostkę i zeszklij na oliwie przez 3 minuty.',
        'Wlej pomidory, dodaj kumin i wędzoną paprykę. Duś 4 minuty aż sos zgęstnieje.',
        'Zrób 3 wgłębienia i wbij jajka, posyp pokruszoną fetą.',
        'Przykryj i smaż na małym ogniu 4 minuty aż białka się zetną. Podawaj z chlebem żytnim.'
      ],
      tips: 'Płynne żółtko działa jak naturalny sos do chleba.'
    },
    {
      id: 'meal-4',
      slug: 'tosty-francuskie-proteinowe',
      dish: 'toast',
      title: 'Proteinowe tosty francuskie ze skyrem i truskawkami',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 460,
      protein: 38,
      carbs: 50,
      fat: 11,
      fiber: 5,
      allergens: ['gluten', 'eggs', 'lactose'],
      tags: ['Na słodko', 'Szybkie', 'Redukcja'],
      ingredients: [
        { name: 'Chleb tostowy pełnoziarnisty (3 kromki)', grams: 90, unit: 'g' },
        { name: 'Jajko + białko jaja', grams: 130, unit: 'g' },
        { name: 'Skyr waniliowy lub naturalny', grams: 140, unit: 'g' },
        { name: 'Truskawki / maliny', grams: 100, unit: 'g' },
        { name: 'Olej w sprayu / masło klarowane', grams: 4, unit: 'g' }
      ],
      steps: [
        'Roztrzep jajko z białkiem, cynamonem i słodzikiem w głębokim talerzu.',
        'Namocz kromki chleba z obu stron.',
        'Smaż na dobrze rozgrzanej patelni po ok. 2 minuty z każdej strony na złoty kolor.',
        'Podawaj ze skyrem i świeżymi owocami.'
      ],
      tips: 'Samo białko jaja poza jednym całym jajkiem mocno obniża tłuszcz i podbija białko.'
    },
    {
      id: 'meal-13',
      slug: 'omlet-biszkoptowy-bialkowy',
      dish: 'pancake',
      title: 'Puszysty omlet białkowy z jabłkiem i cynamonem',
      category: 'breakfast',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 445,
      protein: 37,
      carbs: 48,
      fat: 11,
      fiber: 6,
      allergens: ['eggs', 'lactose', 'gluten'],
      tags: ['Śniadanie', 'Na słodko', 'Redukcja'],
      ingredients: [
        { name: 'Jajka kurze (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Białko jaja kurzego', grams: 70, unit: 'g' },
        { name: 'Mąka owsiana lub płatki zmielone', grams: 45, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa', grams: 15, unit: 'g' },
        { name: 'Jabłko pokrojone w plasterki', grams: 140, unit: 'g' },
        { name: 'Skyr do podania', grams: 60, unit: 'g' }
      ],
      steps: [
        'Ubij białka ze szczyptą soli na sztywną pianę.',
        'Żółtka wymieszaj z mąką owsianą, odżywką, cynamonem i 2 łyżkami wody.',
        'Delikatnie połącz pianę z masą żółtkową.',
        'Wylej na patelnię pod przykrywką, ułóż jabłko i smaż 5 minut na małym ogniu, potem 2 minuty z drugiej strony.'
      ],
      tips: 'Podawaj ze skyrem — w smaku przypomina gorący biszkopt.'
    },
    {
      id: 'meal-17',
      slug: 'kanapki-bieluch-losos-wedzony-jajko',
      dish: 'toast',
      title: 'Bajgiel żytni z wędzonym łososiem, serkiem i jajkiem',
      category: 'breakfast',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 530,
      protein: 34,
      carbs: 48,
      fat: 21,
      fiber: 6,
      allergens: ['gluten', 'fish', 'eggs', 'lactose'],
      tags: ['Śniadanie', 'Omega-3', 'Szybkie'],
      ingredients: [
        { name: 'Bajgiel lub bułka żytnia', grams: 85, unit: 'g' },
        { name: 'Łosoś wędzony na zimno', grams: 70, unit: 'g' },
        { name: 'Jajko na miękko', grams: 60, unit: 'g' },
        { name: 'Serek śmietankowy light', grams: 35, unit: 'g' },
        { name: 'Ogórek, rukola, koperek', grams: 60, unit: 'g' }
      ],
      steps: [
        'Przekrój bajgla i lekko go podpiecz w tosterze.',
        'Ugotuj jajko na miękko (5,5 min od wrzątku).',
        'Posmaruj pieczywo serkiem, ułóż rukolę, łososia, ogórka i przekrojone jajko.'
      ],
      tips: 'Znakomite źródło kwasów omega-3 i stabilnej energii na cały poranek.'
    },
    {
      id: 'meal-21',
      slug: 'pancakes-bananowe-proteinowe',
      dish: 'pancake',
      title: 'Bananowe pankejki proteinowe z musem malinowym',
      category: 'breakfast',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 525,
      protein: 39,
      carbs: 66,
      fat: 11,
      fiber: 8,
      allergens: ['eggs', 'gluten', 'lactose'],
      tags: ['Śniadanie', 'Na słodko', 'Na masę'],
      ingredients: [
        { name: 'Banan dojrzały', grams: 110, unit: 'g' },
        { name: 'Jajka kurze (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Płatki owsiane', grams: 50, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa', grams: 25, unit: 'g' },
        { name: 'Maliny mrożone lub świeże', grams: 90, unit: 'g' }
      ],
      steps: [
        'Zblenduj banana, jajka, płatki owsiane, odżywkę i pół łyżeczki proszku do pieczenia na gładką masę.',
        'Smaż małe placuszki na nieprzywierającej patelni po 1,5–2 minuty z każdej strony.',
        'Maliny podgrzej krótko w rondelku i polej gotową wieżę pankejków.'
      ],
      tips: 'Masa świetnie nadaje się też do gofrownicy!'
    },
    {
      id: 'meal-22',
      slug: 'jajecznica-na-szynce-z-awokado',
      dish: 'eggs',
      title: 'Jajecznica z 4 jajek z szynką z kurczaka, awokado i żytnim tostem',
      category: 'breakfast',
      prepMinutes: 9,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 41,
      carbs: 32,
      fat: 28,
      fiber: 7,
      allergens: ['eggs', 'meat', 'gluten'],
      tags: ['Śniadanie', 'Szybkie', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Jajka kurze (4 szt.)', grams: 240, unit: 'g' },
        { name: 'Polędwica z kurczaka', grams: 60, unit: 'g' },
        { name: 'Awokado', grams: 50, unit: 'g' },
        { name: 'Chleb żytni razowy', grams: 65, unit: 'g' },
        { name: 'Pomidor + szczypiorek', grams: 100, unit: 'g' }
      ],
      steps: [
        'Pokrój szynkę w kostkę i lekko podsmaż na suchej patelni.',
        'Wbij jajka, zmniejsz ogień na minimalny i mieszaj szpatułką do uzyskania kremowej konsystencji.',
        'Podawaj z podpieczonym chlebem, plastrami awokado i pomidorem.'
      ],
      tips: 'Zdjęcie patelni z ognia chwilę przed pełnym ścięciem gwarantuje idealnie kremową jajecznicę.'
    },
    {
      id: 'meal-23',
      slug: 'nocna-ryzanka-proteinowa-kinder',
      dish: 'oats',
      title: 'Kremowa ryżanka proteinowa z kakao, bananem i orzechami laskowymi',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 580,
      protein: 37,
      carbs: 76,
      fat: 13,
      fiber: 5,
      allergens: ['lactose', 'nuts'],
      tags: ['Śniadanie', 'Na masę', 'Przed treningiem'],
      ingredients: [
        { name: 'Płatki ryżowe błyskawiczne', grams: 70, unit: 'g' },
        { name: 'Odżywka białkowa czekoladowa / orzechowa', grams: 30, unit: 'g' },
        { name: 'Banan', grams: 100, unit: 'g' },
        { name: 'Orzechy laskowe / masło orzechowe', grams: 15, unit: 'g' },
        { name: 'Mleko 1.5%', grams: 220, unit: 'ml' }
      ],
      steps: [
        'Zagotuj mleko z 50 ml wody i wsyp płatki ryżowe. Gotuj 3 minuty na małym ogniu.',
        'Odstaw na chwilę i dokładnie wmieszaj odżywkę białkową.',
        'Udekoruj plasterkami banana i posiekanymi orzechami.'
      ],
      tips: 'Płatki ryżowe są ultralekkostrawne — świetny wybór 90 minut przed porannym treningiem.'
    },
    {
      id: 'meal-37',
      slug: 'nocna-owsianka-snickers-karmel',
      dish: 'oats',
      title: 'Nocna owsianka Snickers z karmelem daktylowym i fistaszkami',
      category: 'breakfast',
      prepMinutes: 7,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 38,
      carbs: 62,
      fat: 15,
      fiber: 9,
      allergens: ['gluten', 'lactose', 'nuts'],
      tags: ['Śniadanie', 'Meal Prep', 'Szybkie'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 55, unit: 'g' },
        { name: 'Skyr naturalny', grams: 160, unit: 'g' },
        { name: 'Odżywka białkowa karmelowa', grams: 20, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 15, unit: 'g' },
        { name: 'Daktyle suszone + kakao', grams: 25, unit: 'g' }
      ],
      steps: [
        'Wymieszaj płatki, odżywkę, skyr i 100 ml wody w słoiku.',
        'Zblenduj namoczone daktyle z odrobiną wody na karmel i wylej na wierzch.',
        'Dodaj roztopione masło orzechowe i kakao, schłodź w lodówce przez noc.'
      ],
      tips: 'Rano wyjmujesz z lodówki gotowe śniadanie w 5 sekund.'
    },
    {
      id: 'meal-38',
      slug: 'omlet-slony-szpinak-feta-szynka',
      dish: 'eggs',
      title: 'Wytrawny omlet z 3 jaj, szynką z kurczaka, szpinakiem i serem feta',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 430,
      protein: 42,
      carbs: 11,
      fat: 24,
      fiber: 3,
      allergens: ['eggs', 'meat', 'lactose'],
      tags: ['Śniadanie', 'Low Carb', 'Keto'],
      ingredients: [
        { name: 'Jajka kurze (3 szt.)', grams: 180, unit: 'g' },
        { name: 'Polędwica z kurczaka', grams: 70, unit: 'g' },
        { name: 'Ser feta light', grams: 40, unit: 'g' },
        { name: 'Świeży szpinak baby', grams: 60, unit: 'g' },
        { name: 'Pomidorki koktajlowe', grams: 80, unit: 'g' }
      ],
      steps: [
        'Podsmaż krótko pokrojoną szynkę i szpinak na suchej patelni.',
        'Wlej roztrzepane jajka z pieprzem i ziołami prowansalskimi.',
        'Posyp fetą i pomidorkami, przykryj na 3 minuty aż jajka się zetną.'
      ],
      tips: 'Idealne śniadanie białkowo-tłuszczowe bez gwałtownego skoku glukozy.'
    },
    {
      id: 'meal-39',
      slug: 'grzanki-awokado-jajko-w-koszulce-twarog',
      dish: 'toast',
      title: 'Grzanki na zakwasie z twarożkiem, pastą z awokado i 2 jajkami',
      category: 'breakfast',
      prepMinutes: 11,
      difficulty: 'Średni',
      servings: 1,
      kcal: 550,
      protein: 35,
      carbs: 41,
      fat: 26,
      fiber: 9,
      allergens: ['gluten', 'eggs', 'lactose'],
      tags: ['Śniadanie', 'Wege', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Chleb żytni razowy (2 duże kromki)', grams: 85, unit: 'g' },
        { name: 'Twaróg półtłusty / chudy', grams: 90, unit: 'g' },
        { name: 'Awokado Hass', grams: 70, unit: 'g' },
        { name: 'Jajka kurze (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Rukola + rzodkiewka', grams: 50, unit: 'g' }
      ],
      steps: [
        'Opiecz chleb w tosterze lub na suchej patelni.',
        'Rozgnieć awokado z sokiem z cytryny i solą, posmaruj grzanki warstwą twarogu i awokado.',
        'Na wierzchu ułóż jajka w koszulce lub na miękko i świeżą rukolę.'
      ],
      tips: 'Dodatek twarogu pod pastą z awokado podwaja zawartość białka.'
    },
    {
      id: 'meal-40',
      slug: 'proteinowa-jaglanka-z-mango-i-kokosem',
      dish: 'oats',
      title: 'Budyń jaglany na mleczku kokosowym z mango i izolatem WPI',
      category: 'breakfast',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 505,
      protein: 34,
      carbs: 66,
      fat: 11,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Śniadanie', 'Bez glutenu', 'Na słodko'],
      ingredients: [
        { name: 'Kasza jaglana (sucha)', grams: 65, unit: 'g' },
        { name: 'Mleczko kokosowe light', grams: 100, unit: 'ml' },
        { name: 'Izolat WPI waniliowy', grams: 28, unit: 'g' },
        { name: 'Mango świeże lub mrożone', grams: 120, unit: 'g' }
      ],
      steps: [
        'Przepłucz kaszę jaglaną wrzątkiem (usuwa goryczkę) i ugotuj do miękkości w 200 ml wody z mleczkiem kokosowym.',
        'Zblenduj gorącą kaszę z izolatem WPI na aksamitny budyń.',
        'Podaj z kostkami mango.'
      ],
      tips: 'Wersja z izolatem roślinnym będzie całkowicie bez laktozy i bez glutenu.'
    },
    {
      id: 'meal-41',
      slug: 'tosty-tunczyk-serek-wiejski-na-cieplo',
      dish: 'toast',
      title: 'Zapiekane tosty z tuńczykiem, kukurydzą i mozzarellą light',
      category: 'breakfast',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 45,
      carbs: 48,
      fat: 12,
      fiber: 6,
      allergens: ['gluten', 'fish', 'lactose'],
      tags: ['Śniadanie', 'Szybkie', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Chleb tostowy pełnoziarnisty (3 kromki)', grams: 90, unit: 'g' },
        { name: 'Tuńczyk w sosie własnym', grams: 120, unit: 'g' },
        { name: 'Jogurt grecki 0%', grams: 35, unit: 'g' },
        { name: 'Mozzarella light tarty', grams: 35, unit: 'g' },
        { name: 'Kukurydza + szczypiorek', grams: 40, unit: 'g' }
      ],
      steps: [
        'Wymieszaj odsączonego tuńczyka z jogurtem greckim, kukurydzą i musztardą.',
        'Nałóż pastę na kromki, posyp tartą mozzarellą light.',
        'Zapiekaj 6 minut w piekarniku 200°C lub airfryer.'
      ],
      tips: 'Bomba białkowa — aż 45 g czystego białka w chrupiących grzankach.'
    },
    {
      id: 'meal-42',
      slug: 'szejk-miska-smoothie-bowl-wege',
      dish: 'oats',
      title: 'Wegański Smoothie Bowl białkowy z borówkami, chia i granolą',
      category: 'breakfast',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 465,
      protein: 32,
      carbs: 58,
      fat: 11,
      fiber: 11,
      allergens: ['soy', 'gluten'],
      tags: ['Śniadanie', 'Wege', 'Bez laktozy'],
      ingredients: [
        { name: 'Napój sojowy niesłodzony', grams: 200, unit: 'ml' },
        { name: 'Izolat białka grochowego/sojowego', grams: 28, unit: 'g' },
        { name: 'Banan mrożony', grams: 110, unit: 'g' },
        { name: 'Borówki + maliny', grams: 100, unit: 'g' },
        { name: 'Granola wysokobiałkowa + chia', grams: 45, unit: 'g' }
      ],
      steps: [
        'Zblenduj napój sojowy, zamrożonego banana, połowę owoców i izolat roślinny na bardzo gęsty mus.',
        'Przelej do miski i udekoruj granolą, chia oraz świeżymi borówkami.'
      ],
      tips: 'Mrożony banan daje konsystencję gęstych lodów.'
    },
    {
      id: 'meal-43',
      slug: 'gofry-bialkowe-z-musem-jablkowym',
      dish: 'pancake',
      title: 'Chrupiące gofry proteinowe z pieczonym jabłkiem i skyrem',
      category: 'breakfast',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 40,
      carbs: 62,
      fat: 11,
      fiber: 7,
      allergens: ['eggs', 'gluten', 'lactose'],
      tags: ['Śniadanie', 'Na słodko', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Płatki owsiane zmielone', grams: 55, unit: 'g' },
        { name: 'Jajka kurze (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Skyr naturalny', grams: 140, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa', grams: 20, unit: 'g' },
        { name: 'Jabłko starte + cynamon', grams: 130, unit: 'g' }
      ],
      steps: [
        'Zmiksuj mąkę owsianą, jajka, połowę skyru, odżywkę i pół łyżeczki proszku do pieczenia.',
        'Piecz gofry w rozgrzanej gofrownicy przez 4–5 minut na złoto.',
        'Podawaj z resztą skyru i duszonym jabłkiem z cynamonem.'
      ],
      tips: 'Gofry można zamrozić i rano wrzucić do tostera.'
    },
    {
      id: 'meal-44',
      slug: 'kanapka-fit-mc-muffin-z-kurczakiem',
      dish: 'burger',
      title: 'Fit McMuffin śniadaniowy z jajkiem sadzonym, indykiem i cheddarem',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 475,
      protein: 42,
      carbs: 39,
      fat: 16,
      fiber: 4,
      allergens: ['gluten', 'eggs', 'meat', 'lactose'],
      tags: ['Śniadanie', 'Cheat Fit', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Bułka grahamka / bułka burgerowa', grams: 75, unit: 'g' },
        { name: 'Jajko kurze (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Mięso mielone z indyka (na kotlecik)', grams: 100, unit: 'g' },
        { name: 'Ser cheddar (plaster)', grams: 20, unit: 'g' },
        { name: 'Ketchup bez cukru + rukola', grams: 35, unit: 'g' }
      ],
      steps: [
        'Uformuj płaski kotlecik z mielonego indyka z szałwią i pieprzem, smaż 3 min na stronę.',
        'Usmaż jajka sadzone i podpiecz połówki bułki.',
        'Złóż gorącego burgera z plastrem sera cheddar i sosem.'
      ],
      tips: 'Ponad 40 g białka w wersji zdrowszej od popularnej kanapki śniadaniowej.'
    },

    {
      id: 'meal-1',
      slug: 'kurczak-teriyaki-ryz',
      dish: 'chicken',
      title: 'Kurczak Teriyaki z ryżem basmati i brokułem',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 565,
      protein: 48,
      carbs: 68,
      fat: 10,
      fiber: 6,
      allergens: ['meat', 'soy'],
      tags: ['Wysokobiałkowe', 'Obiad', 'Meal Prep'],
      ingredients: [
        { name: 'Pierś z kurczaka (kostka)', grams: 170, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 75, unit: 'g' },
        { name: 'Brokuł (różyczki)', grams: 160, unit: 'g' },
        { name: 'Sos sojowy jasny', grams: 20, unit: 'ml' },
        { name: 'Miód lub syrop zero', grams: 10, unit: 'g' },
        { name: 'Oliwa z oliwek / olej sezamowy', grams: 5, unit: 'g' }
      ],
      steps: [
        'Przepłucz ryż basmati i gotuj w osolonej wodzie ok. 11–12 minut pod przykryciem.',
        'Pokrój kurczaka w kostkę 2×2 cm, dopraw pieprzem i czosnkiem i smaż na oliwie 5 minut.',
        'Wymieszaj sos sojowy, miód, imbir i 2 łyżki wody, wlej na patelnię i redukuj 2–3 minuty w glazurę.',
        'Brokuła zblanszuj we wrzątku 4 minuty i ułóż całość w misce.'
      ],
      tips: 'Trzyma świeżość w lodówce przez 3 dni — klasyk do pudełek.'
    },
    {
      id: 'meal-5',
      slug: 'losos-pieczony-bataty-szparagi',
      dish: 'fish',
      title: 'Pieczony łosoś z batatami i szparagami/fasolką',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 620,
      protein: 39,
      carbs: 52,
      fat: 27,
      fiber: 8,
      allergens: ['fish'],
      tags: ['Omega-3', 'Obiad', 'Bez laktozy'],
      ingredients: [
        { name: 'Filet z łososia', grams: 160, unit: 'g' },
        { name: 'Bataty (słodkie ziemniaki)', grams: 240, unit: 'g' },
        { name: 'Szparagi zielone lub fasolka', grams: 150, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 6, unit: 'g' },
        { name: 'Sok z cytryny, koperek, czosnek', grams: 15, unit: 'g' }
      ],
      steps: [
        'Rozgrzej piekarnik do 200°C. Pokrój bataty, skrop połową oliwy i piecz 12 minut.',
        'Natrzyj łososia solą, pieprzem, czosnkiem i cytryną.',
        'Dołóż łososia i szparagi na blachę i piecz kolejne 12–13 minut.'
      ],
      tips: 'Jedna blacha, zero garnków do mycia.'
    },
    {
      id: 'meal-6',
      slug: 'wolowina-chili-con-carne',
      dish: 'beef',
      title: 'Chili con carne z chudą wołowiną i czerwoną fasolą',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Średni',
      servings: 1,
      kcal: 615,
      protein: 47,
      carbs: 66,
      fat: 16,
      fiber: 12,
      allergens: ['meat'],
      tags: ['Na masę', 'Meal Prep', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Mielona wołowina 5% tł.', grams: 170, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 70, unit: 'g' },
        { name: 'Czerwona fasola z puszki (odsączona)', grams: 100, unit: 'g' },
        { name: 'Kukurydza konserwowa', grams: 45, unit: 'g' },
        { name: 'Passata pomidorowa', grams: 180, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 5, unit: 'g' }
      ],
      steps: [
        'Ugotuj ryż na sypko.',
        'Podsmaż mieloną wołowinę na oliwie przez 5 minut, dopraw kuminem, chili, papryką wędzoną i czosnkiem.',
        'Wlej passatę, dorzuć fasolę i kukurydzę, duś pod przykryciem 10 minut.',
        'Podaj z ryżem.'
      ],
      tips: 'Na drugi dzień smakuje jeszcze lepiej.'
    },
    {
      id: 'meal-7',
      slug: 'makaron-kurczak-szpinak-suszone-pomidory',
      dish: 'pasta',
      title: 'Makaron z kurczakiem, szpinakiem i suszonymi pomidorami',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 590,
      protein: 49,
      carbs: 63,
      fat: 14,
      fiber: 8,
      allergens: ['gluten', 'meat', 'lactose'],
      tags: ['Obiad', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Makaron pełnoziarnisty (suchy)', grams: 80, unit: 'g' },
        { name: 'Pierś z kurczaka', grams: 160, unit: 'g' },
        { name: 'Świeży szpinak baby', grams: 70, unit: 'g' },
        { name: 'Suszone pomidory (odsączone)', grams: 25, unit: 'g' },
        { name: 'Serek śmietankowy light', grams: 40, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 5, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron al dente, zachowując pół szklanki wody z gotowania.',
        'Podsmaż paski kurczaka na oliwie z bazylią i czosnkiem.',
        'Dorzuć suszone pomidory oraz szpinak i mieszaj minutę aż liście zwiędną.',
        'Dodaj serek light i 4 łyżki wody z makaronu, wymieszaj z makaronem w kremowy sos.'
      ],
      tips: 'Woda z makaronu tworzy aksamitny sos bez śmietanki 30%.'
    },
    {
      id: 'meal-14',
      slug: 'indyk-curry-mleczko-kokosowe',
      dish: 'chicken',
      title: 'Indyk w kremowym sosie curry z ryżem jaśminowym',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 585,
      protein: 45,
      carbs: 66,
      fat: 14,
      fiber: 5,
      allergens: ['meat'],
      tags: ['Obiad', 'Wysokobiałkowe', 'Bez laktozy'],
      ingredients: [
        { name: 'Filet z piersi indyka', grams: 160, unit: 'g' },
        { name: 'Ryż jaśminowy (suchy)', grams: 75, unit: 'g' },
        { name: 'Mleczko kokosowe light (10% tł.)', grams: 100, unit: 'ml' },
        { name: 'Cukinia i papryka żółta', grams: 150, unit: 'g' },
        { name: 'Pasta curry żółta + kurkuma', grams: 15, unit: 'g' }
      ],
      steps: [
        'Ugotuj ryż jaśminowy.',
        'Podsmaż indyka w kostce przez 4 minuty, dodaj warzywa i pastę curry.',
        'Zalej mleczkiem kokosowym light i duś 5–6 minut aż sos zgęstnieje.'
      ],
      tips: 'Mleczko kokosowe light ma ponad 2x mniej kalorii niż klasyczne.'
    },
    {
      id: 'meal-18',
      slug: 'miska-mocy-buddha-bowl-kurczak-komosa',
      dish: 'salad',
      title: 'Buddha Bowl z kurczakiem, komosą ryżową i hummusem',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 640,
      protein: 48,
      carbs: 62,
      fat: 20,
      fiber: 11,
      allergens: ['meat'],
      tags: ['Obiad', 'Na masę', 'Meal Prep'],
      ingredients: [
        { name: 'Pierś z kurczaka', grams: 150, unit: 'g' },
        { name: 'Komosa ryżowa (quinoa) sucha', grams: 65, unit: 'g' },
        { name: 'Ciecierzyca lub edamame', grams: 60, unit: 'g' },
        { name: 'Hummus klasyczny', grams: 45, unit: 'g' },
        { name: 'Pomidorki, ogórek, czerwona kapusta', grams: 140, unit: 'g' }
      ],
      steps: [
        'Ugotuj komosę ryżową (ok. 13 minut).',
        'Kurczaka dopraw papryką i czosnkiem i usmaż na patelni grillowej.',
        'W misce ułóż komosę, kurczaka, warzywa, ciecierzycę i hummus.'
      ],
      tips: 'Wysoka zawartość błonnika i witamin syci na wiele godzin.'
    },
    {
      id: 'meal-24',
      slug: 'fit-burger-wolowy-z-piekarnika',
      dish: 'burger',
      title: 'Domowy Fit Burger wołowy z frytkami z ziemniaków i sosem BBQ',
      category: 'lunch',
      prepMinutes: 24,
      difficulty: 'Średni',
      servings: 1,
      kcal: 655,
      protein: 49,
      carbs: 72,
      fat: 17,
      fiber: 7,
      allergens: ['meat', 'gluten', 'lactose'],
      tags: ['Obiad', 'Na masę', 'Cheat Fit'],
      ingredients: [
        { name: 'Mielona wołowina 5% tł.', grams: 160, unit: 'g' },
        { name: 'Bułka hamburgerowa pełnoziarnista / brioche', grams: 75, unit: 'g' },
        { name: 'Ziemniaki (na frytki z airfryer/piekarnika)', grams: 220, unit: 'g' },
        { name: 'Ser cheddar / mozzarella light (plaster)', grams: 25, unit: 'g' },
        { name: 'Sałata, ogórek konserwowy, pomidor, keczup', grams: 90, unit: 'g' }
      ],
      steps: [
        'Pokrój ziemniaki w słupki, oprósz papryką i piecz 20 min w 200°C (lub 15 min w airfryer).',
        'Uformuj cienki kotlet z wołowiny, dopraw z wierzchu solą i pieprzem, smaż po 3 minuty z każdej strony. Na koniec połóż ser.',
        'Podpiecz bułkę, nałóż warzywa, sos i gorącego burgera.'
      ],
      tips: 'Smakuje jak burgerownia premium przy ułamku tłuszczu.'
    },
    {
      id: 'meal-25',
      slug: 'dorsz-w-ziolach-kasza-gryczana-buraczki',
      dish: 'fish',
      title: 'Dorsz pieczony w ziołach z kaszą gryczaną i buraczkami',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 450,
      protein: 41,
      carbs: 54,
      fat: 6,
      fiber: 9,
      allergens: ['fish'],
      tags: ['Obiad', 'Redukcja', 'Niskotłuszczowe'],
      ingredients: [
        { name: 'Filet z dorsza', grams: 190, unit: 'g' },
        { name: 'Kasza gryczana (sucha)', grams: 65, unit: 'g' },
        { name: 'Buraczki tarte (gotowe lub pieczone)', grams: 150, unit: 'g' },
        { name: 'Oliwa z oliwek + sok z cytryny', grams: 4, unit: 'g' }
      ],
      steps: [
        'Ugotuj kaszę gryczaną na sypko.',
        'Filet z dorsza natrzyj cytryną, koperkiem, czosnkiem i oliwą. Piecz 14 minut w 190°C (lub duś na parze 10 min).',
        'Podaj z kaszą i buraczkami.'
      ],
      tips: 'Ultracysty posiłek redukcyjny — tylko 450 kcal i aż 41 g białka.'
    },
    {
      id: 'meal-26',
      slug: 'spaghetti-bolognese-z-indykiem',
      dish: 'pasta',
      title: 'Fit Spaghetti Bolognese z mielonym indykiem i parmezanem',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 575,
      protein: 47,
      carbs: 68,
      fat: 11,
      fiber: 6,
      allergens: ['gluten', 'meat', 'lactose'],
      tags: ['Obiad', 'Meal Prep', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Makaron spaghetti durum / pełnoziarnisty', grams: 85, unit: 'g' },
        { name: 'Mielony filet z indyka', grams: 150, unit: 'g' },
        { name: 'Passata pomidorowa', grams: 200, unit: 'g' },
        { name: 'Cebula, marchewka, czosnek, oregano', grams: 80, unit: 'g' },
        { name: 'Parmezan tarty', grams: 15, unit: 'g' }
      ],
      steps: [
        'Ugotuj spaghetti al dente.',
        'Podsmaż posiekaną cebulę i startą marchewkę, dorzuć mięso z indyka i rozdrabniaj łopatką.',
        'Wlej passatę z oregano i bazylią, duś 10 minut.',
        'Wymieszaj z makaronem i posyp parmezanem.'
      ],
      tips: 'Zrób od razu z 3-krotnej porcji i zamroź sos na szybkie obiady.'
    },
    {
      id: 'meal-27',
      slug: 'gnocchi-kurczak-pesto-pomidorki',
      dish: 'pasta',
      title: 'Gnocchi z kurczakiem w sosie pomidorowo-bazyliowym i mozzarellą',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 595,
      protein: 46,
      carbs: 71,
      fat: 13,
      fiber: 5,
      allergens: ['gluten', 'meat', 'lactose'],
      tags: ['Obiad', 'Szybkie', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Gnocchi ziemniaczane', grams: 200, unit: 'g' },
        { name: 'Pierś z kurczaka', grams: 150, unit: 'g' },
        { name: 'Pomidorki koktajlowe + passata', grams: 160, unit: 'g' },
        { name: 'Mozzarella light', grams: 45, unit: 'g' },
        { name: 'Oliwa z oliwek + bazylia', grams: 5, unit: 'g' }
      ],
      steps: [
        'Podsmaż kurczaka w kostce na oliwie z czosnkiem i ziołami prowansalskimi.',
        'Ugotuj gnocchi we wrzątku (ok. 2 minuty od wypłynięcia).',
        'Na patelnię do kurczaka wlej passatę i przekrojone pomidorki, dodaj gnocchi i pokrojoną mozzarellę. Mieszaj minutę aż ser się rozpuści.'
      ],
      tips: 'Gotowe w 15 minut od wyjęcia z lodówki.'
    },
    {
      id: 'meal-45',
      slug: 'krewetki-czosnkowe-makaron-cytrynowy',
      dish: 'pasta',
      title: 'Krewetki z czosnkiem, chili i makaronem linguine w sosie cytrynowym',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 525,
      protein: 43,
      carbs: 63,
      fat: 10,
      fiber: 4,
      allergens: ['gluten', 'fish'],
      tags: ['Obiad', 'Szybkie', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Krewetki białe oczyszczone', grams: 180, unit: 'g' },
        { name: 'Makaron durum / linguine', grams: 80, unit: 'g' },
        { name: 'Oliwa z oliwek + masło', grams: 7, unit: 'g' },
        { name: 'Pomidorki koktajlowe + szpinak', grams: 120, unit: 'g' },
        { name: 'Czosnek, natka, sok z cytryny', grams: 20, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron al dente i zachowaj pół szklanki wody z gotowania.',
        'Na rozgrzanej oliwie podsmaż czosnek i krewetki po 90 sekund z każdej strony.',
        'Dodaj pomidorki, szpinak, sok z cytryny i makaron, dokładnie wymieszaj.'
      ],
      tips: 'Krewetki to niemal czyste białko — 20g białka w 85 kcal/100g.'
    },
    {
      id: 'meal-46',
      slug: 'ramen-proteinowy-z-kurczakiem-i-jajkiem',
      dish: 'chicken',
      title: 'Szybki Ramen Fit z kurczakiem, jajkiem na miękko i makaronem ryżowym',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Średni',
      servings: 1,
      kcal: 540,
      protein: 47,
      carbs: 58,
      fat: 12,
      fiber: 5,
      allergens: ['meat', 'eggs', 'soy'],
      tags: ['Obiad', 'Bez laktozy', 'Rozgrzewające'],
      ingredients: [
        { name: 'Pierś z kurczaka (pieczona lub grillowana)', grams: 150, unit: 'g' },
        { name: 'Makaron ryżowy wstążki', grams: 65, unit: 'g' },
        { name: 'Jajko na miękko', grams: 60, unit: 'g' },
        { name: 'Bulion drobiowy + sos sojowy + pasta miso/imbir', grams: 350, unit: 'ml' },
        { name: 'Pieczarki, szpinak, szczypiorek', grams: 110, unit: 'g' }
      ],
      steps: [
        'Zagotuj bulion z czosnkiem, imbirem, sosem sojowym i grzybami.',
        'Zalej makaron ryżowy gorącym bulionem na 4 minuty.',
        'Na wierzchu ułóż pokrojonego kurczaka, połówki jajka i szczypiorek.'
      ],
      tips: 'Niskotłuszczowe, ogromna objętość i świetne nasycenie na redukcji.'
    },
    {
      id: 'meal-47',
      slug: 'schabowy-fit-z-piekarnika-ziemniaki-mizeria',
      dish: 'chicken',
      title: 'Fit Schab w panierce kukurydzianej z młodymi ziemniakami i mizerią skyr',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 44,
      carbs: 69,
      fat: 11,
      fiber: 7,
      allergens: ['meat', 'eggs', 'lactose'],
      tags: ['Obiad', 'Klasyk Fit', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Schab środkowy / polędwiczka', grams: 150, unit: 'g' },
        { name: 'Ziemniaki młode z koperkiem', grams: 260, unit: 'g' },
        { name: 'Płatki kukurydziane kruszone + białko jaja', grams: 45, unit: 'g' },
        { name: 'Ogórek zielony + skyr + koperek (mizeria)', grams: 190, unit: 'g' }
      ],
      steps: [
        'Rozbij mięso, zanurz w białku i pokruszonych płatkach kukurydzianych.',
        'Piecz 15 minut w 200°C w piekarniku lub airfryer bez tłuszczu.',
        'Podaj z ugotowanymi ziemniakami i chudą mizerią na bazie skyru.'
      ],
      tips: 'Smak tradycyjnego polskiego obiadu przy 11 g tłuszczu zamiast 45 g.'
    },
    {
      id: 'meal-48',
      slug: 'indyjskie-butter-chicken-fit-z-ryzem',
      dish: 'chicken',
      title: 'Fit Butter Chicken z jogurtem greckim, passatą i ryżem basmati',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Średni',
      servings: 1,
      kcal: 610,
      protein: 49,
      carbs: 74,
      fat: 12,
      fiber: 6,
      allergens: ['meat', 'lactose'],
      tags: ['Obiad', 'Na masę', 'Meal Prep'],
      ingredients: [
        { name: 'Pierś z kurczaka', grams: 170, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 80, unit: 'g' },
        { name: 'Passata pomidorowa', grams: 180, unit: 'g' },
        { name: 'Jogurt grecki 0%', grams: 70, unit: 'g' },
        { name: 'Masło 82% + garam masala + imbir', grams: 8, unit: 'g' }
      ],
      steps: [
        'Zamarynuj kurczaka w garam masala i połowie jogurtu, podsmaż na patelni.',
        'Wlej passatę, dodaj łyżeczkę masła i duś 7 minut.',
        'Na koniec wmieszaj resztę jogurtu i podaj z ryżem.'
      ],
      tips: 'Jogurt grecki i passata zastępują 100 ml ciężkiej śmietanki.'
    },
    {
      id: 'meal-49',
      slug: 'makaron-z-soczewicy-curry-wege',
      dish: 'pasta',
      title: 'Wegańskie Bolognese na makaronie z czerwonej soczewicy i warzywami',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 35,
      carbs: 78,
      fat: 9,
      fiber: 14,
      allergens: ['soy'],
      tags: ['Obiad', 'Wege', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Makaron z czerwonej soczewicy (suchy)', grams: 85, unit: 'g' },
        { name: 'Tofu wędzone kruszone', grams: 90, unit: 'g' },
        { name: 'Passata pomidorowa + suszone pomidory', grams: 220, unit: 'g' },
        { name: 'Cukinia, marchewka, czosnek, oliwa', grams: 125, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron z soczewicy przez 6–7 minut (nie rozgotuj!).',
        'Podsmaż warzywa z pokruszonym wędzonym tofu na oliwie, zalej passatą i duś 6 minut.',
        'Wymieszaj z makaronem i świeżą bazylią.'
      ],
      tips: 'Aż 35 g pełnowartościowego białka i 14 g błonnika w pełni roślinnym daniu.'
    },
    {
      id: 'meal-50',
      slug: 'kurczak-miodowo-musztardowy-kasza-peczak',
      dish: 'chicken',
      title: 'Kurczak miodowo-musztardowy z kaszą pęczak i zieloną fasolką',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 580,
      protein: 47,
      carbs: 69,
      fat: 12,
      fiber: 10,
      allergens: ['meat', 'gluten'],
      tags: ['Obiad', 'Meal Prep', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Pierś z kurczaka', grams: 165, unit: 'g' },
        { name: 'Kasza pęczak (sucha)', grams: 75, unit: 'g' },
        { name: 'Fasolka szparagowa zielona', grams: 170, unit: 'g' },
        { name: 'Musztarda dijon + miód', grams: 25, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 6, unit: 'g' }
      ],
      steps: [
        'Ugotuj kaszę pęczak ok. 16 minut, fasolkę ugotuj na parze 6 minut.',
        'Podsmaż kurczaka, zalej wymieszaną musztardą, miodem i 3 łyżkami wody, glazurować 2 minuty.',
        'Podaj w misce z kaszą i fasolką.'
      ],
      tips: 'Kasza pęczak daje bardzo stabilną energię na 5 godzin.'
    },
    {
      id: 'meal-51',
      slug: 'risotto-z-indykiem-pieczarkami-parmezanem',
      dish: 'rice',
      title: 'Kremowe Risotto z polędwiczką/indykiem, pieczarkami i parmezanem',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Średni',
      servings: 1,
      kcal: 615,
      protein: 46,
      carbs: 72,
      fat: 14,
      fiber: 5,
      allergens: ['meat', 'lactose'],
      tags: ['Obiad', 'Na masę', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Filet z indyka', grams: 155, unit: 'g' },
        { name: 'Ryż jaśminowy lub arborio', grams: 80, unit: 'g' },
        { name: 'Pieczarki brunatne', grams: 140, unit: 'g' },
        { name: 'Bulion warzywny', grams: 300, unit: 'ml' },
        { name: 'Parmezan tarty + masło/oliwa', grams: 25, unit: 'g' }
      ],
      steps: [
        'Podsmaż cebulę, pieczarki i indyka, wsyp suchy ryż i chwilę praż.',
        'Dolewaj porcjami gorący bulion przez ok. 15 minut, ciągle mieszając.',
        'Na końcu wmieszaj parmezan dla kremowej konsystencji.'
      ],
      tips: 'Wariant z ryżem jaśminowym jest szybszy i równie kremowy.'
    },
    {
      id: 'meal-52',
      slug: 'poke-bowl-tunczyk-edamame-awokado',
      dish: 'fish',
      title: 'Hawajski Poke Bowl z łososiem/tuńczykiem, edamame, ryżem i awokado',
      category: 'lunch',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 605,
      protein: 44,
      carbs: 66,
      fat: 17,
      fiber: 9,
      allergens: ['fish', 'soy'],
      tags: ['Obiad', 'Szybkie', 'Omega-3'],
      ingredients: [
        { name: 'Tuńczyk lub łosoś wędzony/surowy', grams: 150, unit: 'g' },
        { name: 'Ryż jaśminowy ugotowany', grams: 200, unit: 'g' },
        { name: 'Edamame / groszek zielony', grams: 80, unit: 'g' },
        { name: 'Awokado + ogórek + mango', grams: 150, unit: 'g' },
        { name: 'Sos sojowy + sriracha', grams: 20, unit: 'g' }
      ],
      steps: [
        'Ugotuj ryż jaśminowy i ostudź lub podaj lekko ciepły.',
        'Ułóż w szerokiej misce ryż, rybę, edamame, awokado, ogórka i mango.',
        'Skrop sosem sojowym z kroplą ostrej srirachy.'
      ],
      tips: 'Zero smażenia, pełen profil omega-3 i błonnika.'
    },
    {
      id: 'meal-53',
      slug: 'keto-stek-wolowy-maslo-czosnkowe-brokul',
      dish: 'beef',
      title: 'Keto Stek z polędwicy wołowej z masłem czosnkowym i brokułem',
      category: 'lunch',
      prepMinutes: 16,
      difficulty: 'Średni',
      servings: 1,
      kcal: 540,
      protein: 48,
      carbs: 9,
      fat: 34,
      fiber: 5,
      allergens: ['meat', 'lactose'],
      tags: ['Low Carb', 'Keto', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Polędwica lub rostbef wołowy', grams: 200, unit: 'g' },
        { name: 'Brokuł świeży', grams: 220, unit: 'g' },
        { name: 'Masło 82% + oliwa z oliwek', grams: 22, unit: 'g' },
        { name: 'Czosnek + rozmaryn', grams: 10, unit: 'g' }
      ],
      steps: [
        'Osusz stek i smaż na mocno rozgrzanej patelni po 2,5 min z każdej strony (medium).',
        'Dodaj na patelnię masło, czosnek i rozmaryn i polewaj mięso przez minutę (basting).',
        'Podaj z ugotowanym brokułem polanym masłem z patelni.'
      ],
      tips: 'Zaledwie 9 g węglowodanów — idealny posiłek pod dietę Low-Carb / Keto.'
    },
    {
      id: 'meal-54',
      slug: 'zapiekanka-makaronowa-kurczak-brokul-ser',
      dish: 'pasta',
      title: 'Białkowa zapiekanka z makaronem, kurczakiem, brokułem i mozzarellą',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 645,
      protein: 54,
      carbs: 66,
      fat: 17,
      fiber: 8,
      allergens: ['gluten', 'meat', 'lactose'],
      tags: ['Obiad', 'Na masę', 'Meal Prep'],
      ingredients: [
        { name: 'Makaron pełnoziarnisty (suchy)', grams: 80, unit: 'g' },
        { name: 'Pierś z kurczaka', grams: 165, unit: 'g' },
        { name: 'Brokuł (różyczki)', grams: 140, unit: 'g' },
        { name: 'Skyr / serek śmietankowy light (sos)', grams: 80, unit: 'g' },
        { name: 'Mozzarella light tarty', grams: 50, unit: 'g' }
      ],
      steps: [
        'Podgotuj makaron i brokuła przez 5 minut.',
        'Podsmaż kurczaka z czosnkiem, wymieszaj ze skyrem, makaronem i brokułem w naczyniu żaroodpornym.',
        'Posyp mozzarellą light i zapiekaj 12 min w 195°C.'
      ],
      tips: 'Ponad 54 g białka w jednej porcji — mistrzowski posiłek potreningowy.'
    },

    {
      id: 'meal-8',
      slug: 'wrap-tortilla-z-kurczakiem-i-warzywami',
      dish: 'wrap',
      title: 'Chrupiący wrap z kurczakiem, sosem czosnkowym skyr i warzywami',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 470,
      protein: 42,
      carbs: 46,
      fat: 11,
      fiber: 6,
      allergens: ['gluten', 'meat', 'lactose'],
      tags: ['Kolacja', 'Szybkie', 'Redukcja'],
      ingredients: [
        { name: 'Tortilla pszenna pełnoziarnista', grams: 62, unit: 'g' },
        { name: 'Pierś z kurczaka', grams: 150, unit: 'g' },
        { name: 'Skyr naturalny (do sosu)', grams: 70, unit: 'g' },
        { name: 'Sałata, pomidor, ogórek, cebula', grams: 140, unit: 'g' },
        { name: 'Mozzarella light tarty', grams: 20, unit: 'g' },
        { name: 'Przyprawa gyros + oliwa', grams: 4, unit: 'g' }
      ],
      steps: [
        'Pokrój kurczaka w paski, wymieszaj z przyprawą gyros i podsmaż na złoto.',
        'Wymieszaj skyr z czosnkiem, solą i koperkiem.',
        'Nałóż na tortillę sos, warzywa, kurczaka i ser, zawiń i przypiecz 2 minuty na suchej patelni.'
      ],
      tips: 'Zapieczony szwem do dołu nigdy się nie rozwinie.'
    },
    {
      id: 'meal-9',
      slug: 'salatka-tunczyk-jajko-awokado',
      dish: 'salad',
      title: 'Sałatka białkowa z tuńczykiem, jajkiem i awokado',
      category: 'dinner',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 430,
      protein: 38,
      carbs: 15,
      fat: 23,
      fiber: 8,
      allergens: ['fish', 'eggs'],
      tags: ['Low Carb', 'Kolacja', 'Bez gotowania'],
      ingredients: [
        { name: 'Tuńczyk w sosie własnym (odsączony)', grams: 130, unit: 'g' },
        { name: 'Jajka na twardo (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Awokado', grams: 75, unit: 'g' },
        { name: 'Mix sałat + pomidorki + ogórek', grams: 180, unit: 'g' },
        { name: 'Musztarda + sok z cytryny', grams: 15, unit: 'g' }
      ],
      steps: [
        'Ugotuj jajka na twardo (8 minut), obierz i pokrój.',
        'Wymieszaj w misce sałatę, pomidorki, ogórka, tuńczyka i awokado.',
        'Skrop cytryną i wymieszaj z musztardą oraz pieprzem.'
      ],
      tips: 'Idealna lekka kolacja po wieczornym treningu.'
    },
    {
      id: 'meal-10',
      slug: 'twarog-na-slodko-z-orzechami',
      dish: 'dessert',
      title: 'Kremowy twaróg kazeinowy na noc z jabłkiem i orzechami',
      category: 'dinner',
      prepMinutes: 5,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 385,
      protein: 42,
      carbs: 28,
      fat: 11,
      fiber: 5,
      allergens: ['lactose', 'nuts'],
      tags: ['Kolacja', 'Na noc', 'Szybkie'],
      ingredients: [
        { name: 'Twaróg chudy', grams: 200, unit: 'g' },
        { name: 'Jogurt naturalny 2%', grams: 80, unit: 'g' },
        { name: 'Jabłko lub gruszka', grams: 130, unit: 'g' },
        { name: 'Orzechy włoskie', grams: 15, unit: 'g' }
      ],
      steps: [
        'Zblenduj lub rozgnieć twaróg z jogurtem i słodzikiem na gładki krem.',
        'Dodaj pokrojone jabłko z cynamonem i posyp orzechami włoskimi.'
      ],
      tips: 'Wolnowchłanialna kazeina hamuje głód przez całą noc.'
    },
    {
      id: 'meal-15',
      slug: 'pizza-proteinowa-na-tortilli',
      dish: 'pizza',
      title: 'Fit Pizza na tortilli z szynką z kurczaka i mozzarellą light',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 455,
      protein: 41,
      carbs: 38,
      fat: 14,
      fiber: 5,
      allergens: ['gluten', 'lactose', 'meat'],
      tags: ['Kolacja', 'Szybkie', 'Cheat Fit'],
      ingredients: [
        { name: 'Tortilla pełnoziarnista', grams: 62, unit: 'g' },
        { name: 'Passata pomidorowa + oregano', grams: 60, unit: 'g' },
        { name: 'Mozzarella light', grams: 75, unit: 'g' },
        { name: 'Polędwica z piersi kurczaka', grams: 80, unit: 'g' },
        { name: 'Pieczarki, rukola, cebula', grams: 80, unit: 'g' }
      ],
      steps: [
        'Posmaruj tortillę passatą z oregano i czosnkiem.',
        'Rozłóż mozzarellę light, szynkę z kurczaka i pieczarki.',
        'Piecz 7–8 minut w 200°C (piekarnik lub airfryer) i posyp rukolą.'
      ],
      tips: 'Chrupiący spód i ponad 40 g białka w niecałych 460 kcal.'
    },
    {
      id: 'meal-19',
      slug: 'tatar-wolowy-lub-carpaccio-z-pieczywem',
      dish: 'beef',
      title: 'Medaliony z polędwiczki z ziemniakami pieczonymi i sałatką',
      category: 'dinner',
      prepMinutes: 22,
      difficulty: 'Średni',
      servings: 1,
      kcal: 540,
      protein: 46,
      carbs: 49,
      fat: 16,
      fiber: 6,
      allergens: ['meat'],
      tags: ['Kolacja', 'Na masę', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Polędwiczka wieprzowa lub chuda wołowina', grams: 170, unit: 'g' },
        { name: 'Ziemniaki młode', grams: 240, unit: 'g' },
        { name: 'Oliwa z oliwek', grams: 7, unit: 'g' },
        { name: 'Mix sałat + pomidorki + ocet balsamiczny', grams: 120, unit: 'g' }
      ],
      steps: [
        'Pokrój ziemniaki w ćwiartki, skrop oliwą i piecz 20 min w 200°C.',
        'Mięso pokrój w medaliony, dopraw i smaż po 2,5 minuty z każdej strony.',
        'Podaj z sałatką skropioną octem balsamicznym.'
      ],
      tips: 'Ziemniaki mają najwyższy indeks sytości spośród wszystkich węglowodanów.'
    },
    {
      id: 'meal-28',
      slug: 'tofu-stir-fry-warzywa-makaron-ryzowy',
      dish: 'salad',
      title: 'Chrupiące tofu w sosie sojowo-czosnkowym z warzywami i ryżem',
      category: 'dinner',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 490,
      protein: 30,
      carbs: 55,
      fat: 15,
      fiber: 7,
      allergens: ['soy'],
      tags: ['Wege', 'Kolacja', 'Bez laktozy'],
      ingredients: [
        { name: 'Tofu wędzone lub naturalne', grams: 180, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 60, unit: 'g' },
        { name: 'Mieszanka warzyw azjatyckich / brokuł', grams: 200, unit: 'g' },
        { name: 'Sos sojowy + olej sezamowy + czosnek', grams: 20, unit: 'g' }
      ],
      steps: [
        'Osusz tofu ręcznikiem papierowym, pokrój w kostkę i podsmaż na złoto.',
        'Dorzuć warzywa na patelnię, smaż na dużym ogniu 4 minuty.',
        'Wlej sos sojowy z czosnkiem i imbirem, wymieszaj z ugotowanym ryżem.'
      ],
      tips: 'Wędzone tofu od razu daje głęboki, wyrazisty smak.'
    },
    {
      id: 'meal-55',
      slug: 'pinsa-romana-parmenska-rukola-mozzarella',
      dish: 'pizza',
      title: 'Pinsa Romana z szynką dojrzewającą, mozzarellą light i rukolą',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 42,
      carbs: 61,
      fat: 15,
      fiber: 4,
      allergens: ['gluten', 'lactose', 'meat'],
      tags: ['Kolacja', 'Szybkie', 'Cheat Fit'],
      ingredients: [
        { name: 'Spód Pinsa Romana (1/2 dużego lub cały 140g)', grams: 130, unit: 'g' },
        { name: 'Passata pomidorowa', grams: 70, unit: 'g' },
        { name: 'Mozzarella light', grams: 80, unit: 'g' },
        { name: 'Szynka dojrzewająca / parmeńska', grams: 45, unit: 'g' },
        { name: 'Rukola + pomidorki koktajlowe', grams: 70, unit: 'g' }
      ],
      steps: [
        'Posmaruj spód pinsy passatą z oregano i ułóż plastry mozzarelli light.',
        'Piecz 8 minut w 220°C do uzyskania chrupiącego rantu.',
        'Po wyjęciu nałóż szynkę parmeńską i świeżą rukolę.'
      ],
      tips: 'Ciasto na pinsę ma znacznie mniej tłuszczu i wyższą strawność niż klasyczna pizza.'
    },
    {
      id: 'meal-56',
      slug: 'salatka-grecka-z-grillowanym-halloumi-i-kurczakiem',
      dish: 'salad',
      title: 'Sałatka śródziemnomorska z grillowanym kurczakiem, oliwkami i fetą',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 465,
      protein: 44,
      carbs: 16,
      fat: 24,
      fiber: 6,
      allergens: ['meat', 'lactose'],
      tags: ['Kolacja', 'Low Carb', 'Keto'],
      ingredients: [
        { name: 'Pierś z kurczaka grillowana', grams: 150, unit: 'g' },
        { name: 'Ser feta grecka', grams: 40, unit: 'g' },
        { name: 'Oliwki kalamata + oliwa z oliwek', grams: 35, unit: 'g' },
        { name: 'Ogórek, pomidor, papryka, czerwona cebula', grams: 220, unit: 'g' }
      ],
      steps: [
        'Pokrój warzywa i wymieszaj z oliwą, oregano i sokiem z cytryny.',
        'Usmaż przyprawionego kurczaka w paskach i wyłóż na wierzch z pokruszoną fetą oraz oliwkami.'
      ],
      tips: 'Wysokobiałkowa kolacja low-carb na lato i na redukcję.'
    },
    {
      id: 'meal-57',
      slug: 'kebab-box-fit-z-kurczakiem-frytki-warzywa',
      dish: 'wrap',
      title: 'Fit Kebab Box z kurczakiem, sosem czosnkowym skyr i frytkami',
      category: 'dinner',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 550,
      protein: 49,
      carbs: 62,
      fat: 11,
      fiber: 8,
      allergens: ['meat', 'lactose'],
      tags: ['Kolacja', 'Cheat Fit', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Pierś z kurczaka w przyprawie kebab', grams: 180, unit: 'g' },
        { name: 'Ziemniaki pieczone / frytki bez tłuszczu', grams: 220, unit: 'g' },
        { name: 'Kapusta pekińska, pomidor, ogórek kiszony', grams: 180, unit: 'g' },
        { name: 'Skyr + jogurt grecki + czosnek (sos)', grams: 90, unit: 'g' }
      ],
      steps: [
        'Upiecz frytki w 200°C przez 18 minut.',
        'Podsmaż drobno posiekanego kurczaka z przyprawą kebab.',
        'Ułóż warzywa, frytki i mięso w misce, polej białkowym sosem czosnkowym.'
      ],
      tips: 'Ma poniżej 12 g tłuszczu, podczas gdy klasyczny kebab box ma go ponad 55 g.'
    },
    {
      id: 'meal-58',
      slug: 'makrela-wedzona-pasta-jajeczna-pieczywo-zytnie',
      dish: 'fish',
      title: 'Pasta z wędzonej makreli, jajka i twarogu z chlebem żytnim',
      category: 'dinner',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 510,
      protein: 39,
      carbs: 34,
      fat: 24,
      fiber: 6,
      allergens: ['fish', 'eggs', 'lactose', 'gluten'],
      tags: ['Kolacja', 'Omega-3', 'Szybkie'],
      ingredients: [
        { name: 'Makrela wędzona (filet bez ości)', grams: 100, unit: 'g' },
        { name: 'Twaróg chudy lub serek wiejski', grams: 80, unit: 'g' },
        { name: 'Jajko na twardo', grams: 60, unit: 'g' },
        { name: 'Chleb żytni razowy + ogórek kiszony', grams: 125, unit: 'g' }
      ],
      steps: [
        'Rozgnieć widelcem makrelę z twarogiem, drobno posiekanym jajkiem, ogórkiem kiszonym i koperkiem.',
        'Podawaj z chlebem żytnim i dużą ilością szczypiorku.'
      ],
      tips: 'Jedno z najlepszych źródeł witaminy D i kwasów EPA/DHA.'
    },
    {
      id: 'meal-59',
      slug: 'leczo-fit-z-poledwiczka-cukinia-papryka',
      dish: 'beef',
      title: 'Leczo proteinowe z polędwiczką, cukinią, papryką i grzanką żytnią',
      category: 'dinner',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 470,
      protein: 43,
      carbs: 48,
      fat: 11,
      fiber: 8,
      allergens: ['meat', 'gluten'],
      tags: ['Kolacja', 'Meal Prep', 'Redukcja'],
      ingredients: [
        { name: 'Polędwiczka wieprzowa lub pierś z indyka', grams: 160, unit: 'g' },
        { name: 'Cukinia + papryka czerwona + pieczarki', grams: 280, unit: 'g' },
        { name: 'Passata pomidorowa', grams: 180, unit: 'g' },
        { name: 'Chleb żytni razowy', grams: 60, unit: 'g' }
      ],
      steps: [
        'Podsmaż pokrojone mięso przez 4 minuty, przełóż na talerz.',
        'Na tej samej patelni zeszklij paprykę, cukinię i pieczarki, zalej passatą i duś 8 minut.',
        'Dodaj mięso, przypraw wędzoną papryką i podaj z grzanką.'
      ],
      tips: 'Ogromna porcja jedzenia w małym budżecie kalorycznym.'
    },
    {
      id: 'meal-60',
      slug: 'zapiekane-ziemniaki-faszerowane-serkiem-i-lososiem',
      dish: 'fish',
      title: 'Pieczone ziemniaki faszerowane wędzonym łososiem i twarożkiem ziołowym',
      category: 'dinner',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 485,
      protein: 35,
      carbs: 54,
      fat: 13,
      fiber: 7,
      allergens: ['fish', 'lactose'],
      tags: ['Kolacja', 'Bez glutenu', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Ziemniaki duże (pieczone w mundurkach)', grams: 260, unit: 'g' },
        { name: 'Łosoś wędzony na zimno', grams: 80, unit: 'g' },
        { name: 'Twaróg chudy + skyr naturalny', grams: 110, unit: 'g' },
        { name: 'Szczypiorek, koperek, rukola', grams: 50, unit: 'g' }
      ],
      steps: [
        'Upiecz umyte ziemniaki w 200°C do miękkości, przekrój na pół.',
        'Wypełnij gorące ziemniaki kremem ze skyru, twarogu i koperku.',
        'Na wierzch ułóż plastry wędzonego łososia.'
      ],
      tips: 'Ziemniaki sycą nawet 2 razy bardziej niż biały makaron przy tej samej kaloryczności.'
    },
    {
      id: 'meal-61',
      slug: 'tortilla-burrito-z-fasola-ciecierzyca-i-tofu',
      dish: 'wrap',
      title: 'Wegańskie Burrito Bowl w tortilli z czarną fasolą, tofu i ryżem',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 31,
      carbs: 64,
      fat: 14,
      fiber: 13,
      allergens: ['gluten', 'soy'],
      tags: ['Kolacja', 'Wege', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Tortilla pełnoziarnista', grams: 62, unit: 'g' },
        { name: 'Tofu naturalne w przyprawie meksykańskiej', grams: 140, unit: 'g' },
        { name: 'Czerwona fasola + kukurydza', grams: 100, unit: 'g' },
        { name: 'Ryż brązowy ugotowany + salsa pomidorowa', grams: 120, unit: 'g' }
      ],
      steps: [
        'Podsmaż pokruszone tofu z kuminem, papryką wędzoną i sosem pomidorowym.',
        'Dorzuć fasolę i kukurydzę, podgrzewaj 3 minuty.',
        'Zawiń z ryżem i sałatą w podgrzaną tortillę.'
      ],
      tips: 'Bogactwo błonnika i żelaza roślinnego.'
    },
    {
      id: 'meal-62',
      slug: 'carpaccio-wolowe-lub-kurczak-poledwiczka-salatka-quinoa',
      dish: 'salad',
      title: 'Ciepła sałatka z komosą, indykiem, burakiem pieczonym i pestkami dyni',
      category: 'dinner',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 500,
      protein: 42,
      carbs: 50,
      fat: 14,
      fiber: 8,
      allergens: ['meat'],
      tags: ['Kolacja', 'Bez laktozy', 'Bez glutenu'],
      ingredients: [
        { name: 'Filet z piersi indyka', grams: 145, unit: 'g' },
        { name: 'Komosa ryżowa (sucha)', grams: 55, unit: 'g' },
        { name: 'Buraki gotowane na parze', grams: 130, unit: 'g' },
        { name: 'Pestki dyni + rukola + oliwa', grams: 65, unit: 'g' }
      ],
      steps: [
        'Ugotuj komosę ryżową i pokrój buraka w kostkę.',
        'Usmaż pokrojonego w paski indyka na odrobinie oliwy.',
        'Wymieszaj wszystkie składniki z rukolą i pestkami dyni.'
      ],
      tips: 'Lekka, bezglutenowa i bezlaktozowa kolacja na wieczorną regenerację.'
    },

    {
      id: 'meal-12',
      slug: 'deser-skyr-chia-maliny',
      dish: 'dessert',
      title: 'Pudding proteinowy Skyr-Chia z musem malinowym',
      category: 'snack',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 295,
      protein: 24,
      carbs: 31,
      fat: 7,
      fiber: 9,
      allergens: ['lactose'],
      tags: ['Przekąska', 'Redukcja', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Skyr naturalny', grams: 150, unit: 'g' },
        { name: 'Nasiona chia', grams: 15, unit: 'g' },
        { name: 'Maliny', grams: 110, unit: 'g' },
        { name: 'Mleko / woda', grams: 50, unit: 'ml' }
      ],
      steps: [
        'Wymieszaj skyr z mlekiem, nasionami chia i słodzikiem w słoiczku.',
        'Odstaw do lodówki na min. 30 minut aż chia napęcznieją.',
        'Na wierzch wyłóż rozgniecione maliny.'
      ],
      tips: 'Niecałe 300 kcal, 24 g białka i aż 9 g błonnika.'
    },
    {
      id: 'meal-20',
      slug: 'baton-ryzowy-preworkout-krem-czekoladowy',
      dish: 'snack',
      title: 'Przedtreningówka: Wafle ryżowe ze skyrem proteinowym i bananem',
      category: 'snack',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 330,
      protein: 22,
      carbs: 52,
      fat: 3,
      fiber: 3,
      allergens: ['lactose'],
      tags: ['Przed treningiem', 'Szybkie', 'Przekąska'],
      ingredients: [
        { name: 'Wafle ryżowe naturalne (4 szt.)', grams: 40, unit: 'g' },
        { name: 'Skyr waniliowy', grams: 150, unit: 'g' },
        { name: 'Banan w plasterkach', grams: 100, unit: 'g' }
      ],
      steps: [
        'Posmaruj wafle ryżowe skyrem.',
        'Ułóż plasterki banana i posyp szczyptą cynamonu oraz soli morskiej.'
      ],
      tips: 'Zjedz 45 minut przed treningiem — szybka energia bez obciążania żołądka.'
    },
    {
      id: 'meal-29',
      slug: 'serek-wiejski-na-slono-rzodkiewka-szczypiorek',
      dish: 'salad',
      title: 'Serek wiejski lekki z rzodkiewką, ogórkiem i pestkami dyni',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 255,
      protein: 26,
      carbs: 8,
      fat: 12,
      fiber: 2,
      allergens: ['lactose'],
      tags: ['Przekąska', 'Low Carb', 'Bez gotowania'],
      ingredients: [
        { name: 'Serek wiejski lekki (1 opakowanie)', grams: 200, unit: 'g' },
        { name: 'Rzodkiewka, ogórek zielony, szczypiorek', grams: 100, unit: 'g' },
        { name: 'Pestki dyni lub słonecznika', grams: 12, unit: 'g' }
      ],
      steps: [
        'Pokrój rzodkiewkę i ogórka w drobną kostkę.',
        'Wymieszaj z serkiem wiejskim, szczypiorkiem, pieprzem i posyp pestkami dyni.'
      ],
      tips: 'Najszybsza wytrawna przekąska do pracy — 26 g białka w 4 minuty.'
    },
    {
      id: 'meal-30',
      slug: 'fit-serniczek-na-zimno-z-borowkami',
      dish: 'dessert',
      title: 'Szybki fit sernik na zimno ze skyru, twarogu i galaretki zero',
      category: 'snack',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 270,
      protein: 34,
      carbs: 24,
      fat: 2,
      fiber: 3,
      allergens: ['lactose'],
      tags: ['Przekąska', 'Redukcja', 'Na słodko'],
      ingredients: [
        { name: 'Twaróg chudy sernikowy lub mielony', grams: 120, unit: 'g' },
        { name: 'Skyr waniliowy', grams: 150, unit: 'g' },
        { name: 'Borówki lub truskawki', grams: 80, unit: 'g' },
        { name: 'Żelatyna (5g) + 40 ml wrzątku + słodzik', grams: 45, unit: 'g' }
      ],
      steps: [
        'Rozpuść żelatynę w małej ilości gorącej wody i ostudź.',
        'Zblenduj twaróg ze skyrem, słodzikiem i żelatyną na gładki mus.',
        'Przelej do miseczki, wrzuć owoce i schłódź w lodówce 45 minut.'
      ],
      tips: 'Cała porcja sernika ma aż 34 g białka i zaledwie 270 kcal!'
    },
    {
      id: 'meal-31',
      slug: 'jablko-z-maslem-orzechowym-i-jogurtem',
      dish: 'snack',
      title: 'Plasterki jabłka z dipem z jogurtu proteinowego i masła orzechowego',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 310,
      protein: 19,
      carbs: 30,
      fat: 12,
      fiber: 6,
      allergens: ['lactose', 'nuts'],
      tags: ['Przekąska', 'Szybkie', 'Wege'],
      ingredients: [
        { name: 'Duże jabłko', grams: 160, unit: 'g' },
        { name: 'Skyr / jogurt grecki 0%', grams: 120, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 20, unit: 'g' },
        { name: 'Cynamon', grams: 2, unit: 'g' }
      ],
      steps: [
        'Wymieszaj dokładnie skyr z masłem orzechowym i cynamonem na gęsty dip karmelowo-orzechowy.',
        'Pokrój jabłko w ósemki i maczaj w dipie.'
      ],
      tips: 'Prosty sposób na zdrowe zaspokojenie ochoty na słodycze.'
    },
    {
      id: 'meal-32',
      slug: 'kanapki-z-hummusem-i-polendwica',
      dish: 'toast',
      title: 'Chrupkie pieczywo żytnie z hummusem, polędwicą i papryką',
      category: 'snack',
      prepMinutes: 5,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 340,
      protein: 24,
      carbs: 36,
      fat: 10,
      fiber: 8,
      allergens: ['gluten', 'meat'],
      tags: ['Przekąska', 'Szybkie', 'Meal Prep'],
      ingredients: [
        { name: 'Chleb żytni razowy (2 kromki)', grams: 70, unit: 'g' },
        { name: 'Hummus klasyczny', grams: 40, unit: 'g' },
        { name: 'Polędwica z kurczaka', grams: 70, unit: 'g' },
        { name: 'Papryka czerwona + ogórek', grams: 100, unit: 'g' }
      ],
      steps: [
        'Posmaruj kromki chleba hummusem.',
        'Ułóż plastry polędwicy z kurczaka i pokrojoną w paski paprykę.'
      ],
      tips: 'Wygodne do zabrania do szkoły, pracy lub w trasę.'
    },
    {
      id: 'meal-33',
      slug: 'tortilla-chips-proteinowe-guacamole',
      dish: 'wrap',
      title: 'Domowe chipsy z tortilli z pastą z awokado i twarożkiem',
      category: 'snack',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 360,
      protein: 23,
      carbs: 35,
      fat: 14,
      fiber: 8,
      allergens: ['gluten', 'lactose'],
      tags: ['Przekąska', 'Wege', 'Cheat Fit'],
      ingredients: [
        { name: 'Tortilla pełnoziarnista', grams: 62, unit: 'g' },
        { name: 'Twaróg chudy / serek wiejski (do kremu)', grams: 100, unit: 'g' },
        { name: 'Awokado dojrzałe', grams: 60, unit: 'g' },
        { name: 'Limonka, czosnek, przyprawa paprykowa', grams: 10, unit: 'g' }
      ],
      steps: [
        'Pokrój tortillę w trójkąty, oprósz papryką i piecz 6 minut w 190°C aż będą chrupiące.',
        'Zblenduj awokado z twarożkiem, sokiem z limonki i czosnkiem na wysokobiałkowe guacamole.'
      ],
      tips: 'Zdrowy zamiennik nachosów na wieczorny film.'
    },
    {
      id: 'meal-63',
      slug: 'fit-tiramisu-bialkowe-ze-skyrem',
      dish: 'dessert',
      title: 'Fit Tiramisu z biszkoptami, espresso, skyrem waniliowym i kakao',
      category: 'snack',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 335,
      protein: 32,
      carbs: 42,
      fat: 4,
      fiber: 3,
      allergens: ['lactose', 'gluten', 'eggs'],
      tags: ['Przekąska', 'Na słodko', 'Szybkie'],
      ingredients: [
        { name: 'Skyr waniliowy', grams: 200, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa', grams: 15, unit: 'g' },
        { name: 'Biszkopty lub wafle ryżowe', grams: 40, unit: 'g' },
        { name: 'Espresso mocne + kakao ciemne', grams: 55, unit: 'ml' }
      ],
      steps: [
        'Nasącz biszkopty w chłodnym espresso.',
        'Wymieszaj skyr z odżywką waniliową i przekładaj warstwami w słoiczku.',
        'Posyp ciemnym kakao i schłódź.'
      ],
      tips: 'Genialny deser po obiedzie — 32 g białka i tylko 4 g tłuszczu.'
    },
    {
      id: 'meal-64',
      slug: 'proteinowe-mugcake-czekoladowe-w-2-minuty',
      dish: 'dessert',
      title: 'Czekoladowe ciastko z kubka (Mugcake) w 2 minuty z czekoladą 85%',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 390,
      protein: 33,
      carbs: 40,
      fat: 11,
      fiber: 6,
      allergens: ['eggs', 'gluten', 'lactose'],
      tags: ['Przekąska', 'Szybkie', 'Na słodko'],
      ingredients: [
        { name: 'Płatki owsiane zmielone', grams: 40, unit: 'g' },
        { name: 'Odżywka białkowa czekoladowa', grams: 25, unit: 'g' },
        { name: 'Jajko + mleko 1.5%', grams: 110, unit: 'g' },
        { name: 'Kakao ciemne + czekolada gorzka 85%', grams: 15, unit: 'g' }
      ],
      steps: [
        'Wymieszaj w kubku zmielone płatki, odżywkę, kakao, proszek do pieczenia, jajko i mleko.',
        'Włóż na środek kostkę czekolady 85% i wstaw do mikrofalówki na 75–90 sekund.'
      ],
      tips: 'Gorące ciasto z płynnym środkiem gotowe w 2 minuty.'
    },
    {
      id: 'meal-65',
      slug: 'roladki-z-szynki-z-indyka-serkiem-i-ogorkiem',
      dish: 'salad',
      title: 'Roladki białkowe z pieczonego indyka, serka lekkiego i migdałów',
      category: 'snack',
      prepMinutes: 5,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 280,
      protein: 31,
      carbs: 7,
      fat: 14,
      fiber: 3,
      allergens: ['meat', 'lactose', 'nuts'],
      tags: ['Przekąska', 'Low Carb', 'Keto'],
      ingredients: [
        { name: 'Pierś z indyka pieczona (plastry)', grams: 120, unit: 'g' },
        { name: 'Serek śmietankowy light', grams: 50, unit: 'g' },
        { name: 'Ogórek świeży + papryka (w słupki)', grams: 100, unit: 'g' },
        { name: 'Migdały łuskane', grams: 15, unit: 'g' }
      ],
      steps: [
        'Posmaruj plastry indyka serkiem light.',
        'Połóż słupki ogórka i papryki, zwiń ciasne roladki. Zjedz z migdałami.'
      ],
      tips: 'Idealne pudełko do auta albo na uczelnię — 0 gotowania.'
    },
    {
      id: 'meal-66',
      slug: 'twarog-z-borowkami-i-maslem-migdalowym',
      dish: 'dessert',
      title: 'Szybki krem twarogowo-jogurtowy z borówkami i płatkami migdałów',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 345,
      protein: 32,
      carbs: 26,
      fat: 12,
      fiber: 5,
      allergens: ['lactose', 'nuts'],
      tags: ['Przekąska', 'Bez glutenu', 'Szybkie'],
      ingredients: [
        { name: 'Twaróg chudy', grams: 140, unit: 'g' },
        { name: 'Skyr / jogurt naturalny', grams: 100, unit: 'g' },
        { name: 'Borówki amerykańskie', grams: 100, unit: 'g' },
        { name: 'Migdały / masło migdałowe', grams: 20, unit: 'g' }
      ],
      steps: [
        'Rozgnieć lub zblenduj twaróg ze skyrem i słodzikiem.',
        'Dodaj borówki oraz chrupiące płatki migdałów.'
      ],
      tips: 'Bezglutenowy klasyk na II śniadanie.'
    },
    {
      id: 'meal-67',
      slug: 'ryzowe-krazki-z-jajkiem-na-twardo-i-awokado',
      dish: 'snack',
      title: 'Wafle ryżowe z pastą jajeczno-awokado i szczypiorkiem',
      category: 'snack',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 355,
      protein: 19,
      carbs: 37,
      fat: 14,
      fiber: 6,
      allergens: ['eggs'],
      tags: ['Przekąska', 'Bez laktozy', 'Bez glutenu'],
      ingredients: [
        { name: 'Wafle ryżowe naturalne (4 szt.)', grams: 40, unit: 'g' },
        { name: 'Jajka na twardo (2 szt.)', grams: 120, unit: 'g' },
        { name: 'Awokado dojrzałe', grams: 50, unit: 'g' },
        { name: 'Szczypiorek + musztarda', grams: 20, unit: 'g' }
      ],
      steps: [
        'Rozgnieć widelcem jajka na twardo z awokado, musztardą, solą i pieprzem.',
        'Nałóż pastę na chrupiące wafle ryżowe i posyp szczypiorkiem.'
      ],
      tips: 'Bez nabiału i bez glutenu — lekkie i pożywne.'
    },
    {
      id: 'meal-68',
      slug: 'pieczysta-ciasteczkowa-masa-ciecierzyca-protein',
      dish: 'dessert',
      title: 'Fit Cookie Dough z ciecierzycy, masła orzechowego i białka WPC',
      category: 'snack',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 385,
      protein: 28,
      carbs: 36,
      fat: 14,
      fiber: 9,
      allergens: ['lactose', 'nuts'],
      tags: ['Przekąska', 'Wysoki błonnik', 'Na masę'],
      ingredients: [
        { name: 'Ciecierzyca konserwowa odsączona', grams: 120, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa', grams: 25, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 20, unit: 'g' },
        { name: 'Gorzka czekolada 85% posiekana', grams: 12, unit: 'g' }
      ],
      steps: [
        'Opłucz ciecierzycę i zmiksuj blenderem z masłem orzechowym, odżywką i 3 łyżkami mleka na gładką masę ciasteczkową.',
        'Wmieszaj drobno posiekaną gorzką czekoladę.'
      ],
      tips: 'Nie czuć smaku ciecierzycy — idealne na redukcji słodyczy i pod masę.'
    },
    {
      id: 'meal-69',
      slug: 'edamame-pikantne-z-sezamem-i-kurczakiem',
      dish: 'salad',
      title: 'Ciepła przekąska: pikantna fasola edamame z sezamem i kurczakiem',
      category: 'snack',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 310,
      protein: 34,
      carbs: 15,
      fat: 12,
      fiber: 7,
      allergens: ['soy', 'meat'],
      tags: ['Przekąska', 'Bez laktozy', 'Wysokobiałkowe'],
      ingredients: [
        { name: 'Ziarna edamame gotowane', grams: 120, unit: 'g' },
        { name: 'Pierś z kurczaka wędzona / grillowana', grams: 80, unit: 'g' },
        { name: 'Sos sojowy + sriracha + sezam', grams: 18, unit: 'g' }
      ],
      steps: [
        'Podgrzej edamame w garnku przez 4 minuty i odcedź.',
        'Wymieszaj z pokrojonym kurczakiem, sosem sojowym i kroplą ostrej srirachy.'
      ],
      tips: 'Genialne roślinno-zwierzęce białko bez laktozy i glutenu.'
    },
    {
      id: 'meal-70',
      slug: 'kvarg-proteinowy-z-granola-i-malinami',
      dish: 'dessert',
      title: 'Deser chrupiący: pudding proteinowy z granolą i malinami',
      category: 'snack',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 340,
      protein: 29,
      carbs: 39,
      fat: 7,
      fiber: 6,
      allergens: ['lactose', 'gluten'],
      tags: ['Przekąska', 'Szybkie', 'Po treningu'],
      ingredients: [
        { name: 'Kvarg / Pudding proteinowy', grams: 200, unit: 'g' },
        { name: 'Granola wysokobiałkowa', grams: 35, unit: 'g' },
        { name: 'Maliny lub truskawki', grams: 90, unit: 'g' }
      ],
      steps: [
        'Przełóż pudding do miseczki.',
        'Posyp chrupiącą granolą i świeżymi owocami.'
      ],
      tips: 'Gotowe w 30 sekund po powrocie z siłowni.'
    },

    {
      id: 'meal-11',
      slug: 'shake-gainer-banan-maslo-orzechowe',
      dish: 'shake',
      title: 'Szejk Masowy: Banan, Płatki Owsiane, Whey i Masło Orzechowe',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 640,
      protein: 42,
      carbs: 74,
      fat: 19,
      fiber: 8,
      allergens: ['lactose', 'gluten', 'nuts'],
      tags: ['Na masę', 'Koktajl', 'Po treningu'],
      ingredients: [
        { name: 'Odżywka białkowa WPC', grams: 35, unit: 'g' },
        { name: 'Płatki owsiane błyskawiczne', grams: 55, unit: 'g' },
        { name: 'Banan dojrzały', grams: 120, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 22, unit: 'g' },
        { name: 'Mleko 1.5%', grams: 300, unit: 'ml' }
      ],
      steps: [
        'Zmiksuj płatki owsiane na sucho przez 10 sekund na pył.',
        'Dodaj mleko, banana, białko oraz masło orzechowe i blenduj 25–30 sekund.'
      ],
      tips: 'Zmielenie płatków na początku całkowicie eliminuje grudki.'
    },
    {
      id: 'meal-16',
      slug: 'koktajl-czekoladowo-wisniowy-regeneracja',
      dish: 'shake',
      title: 'Szejk Czekolada-Wiśnia ze skyrem (po treningu siłowym)',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 365,
      protein: 40,
      carbs: 39,
      fat: 4,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Redukcja', 'Po treningu'],
      ingredients: [
        { name: 'Skyr naturalny', grams: 150, unit: 'g' },
        { name: 'Odżywka białkowa czekoladowa', grams: 25, unit: 'g' },
        { name: 'Wiśnie mrożone bez pestek', grams: 140, unit: 'g' },
        { name: 'Kakao ciemne', grams: 5, unit: 'g' },
        { name: 'Woda lub mleko 0.5%', grams: 180, unit: 'ml' }
      ],
      steps: [
        'Wrzuć wszystkie składniki do blendera.',
        'Miksuj przez 30 sekund aż powstanie gęsty lodowy shake.'
      ],
      tips: 'Wiśnie naturalnie wspierają regenerację mięśni.'
    },
    {
      id: 'meal-34',
      slug: 'zielony-koktajl-detox-szpinak-mango-whey',
      dish: 'shake',
      title: 'Zielony Szejk Tropikalny: Szpinak, Mango, Ananas i Izolat WPI',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 310,
      protein: 32,
      carbs: 40,
      fat: 2,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Redukcja', 'Witaminy'],
      ingredients: [
        { name: 'Izolat WPI waniliowy', grams: 30, unit: 'g' },
        { name: 'Mango / ananas mrożony', grams: 150, unit: 'g' },
        { name: 'Świeży szpinak baby', grams: 50, unit: 'g' },
        { name: 'Sok z limonki + woda kokosowa/zwykła', grams: 250, unit: 'ml' }
      ],
      steps: [
        'Zblenduj najpierw szpinak z wodą na gładko.',
        'Dodaj mrożone mango, sok z limonki i izolat białkowy, miksuj 20 sekund.'
      ],
      tips: 'Szpinak jest zupełnie niewyczuwalny w smaku, a dostarcza potasu i żelaza.'
    },
    {
      id: 'meal-35',
      slug: 'iced-protein-coffee-latte',
      dish: 'shake',
      title: 'Mrożone Protein Latte (Espresso + Whey Karmel/Wanilia + Mleko)',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 215,
      protein: 29,
      carbs: 13,
      fat: 5,
      fiber: 0,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Przed treningiem', 'Redukcja'],
      ingredients: [
        { name: 'Podwójne espresso (ostudzone)', grams: 60, unit: 'ml' },
        { name: 'Odżywka białkowa waniliowa lub słony karmel', grams: 30, unit: 'g' },
        { name: 'Mleko 1.5%', grams: 220, unit: 'ml' },
        { name: 'Kostki lodu', grams: 80, unit: 'g' }
      ],
      steps: [
        'W shakerze wymieszaj dokładnie zimne mleko z odżywką białkową (bez grudek).',
        'Do wysokiej szklanki z lodem wlej ostudzone espresso i zalej białkowym mlekiem.'
      ],
      tips: 'Lepsze niż mrożona kawa z kawiarni i prawie 30 g białka.'
    },
    {
      id: 'meal-36',
      slug: 'koktajl-jagodowy-skyr-siemie-lniane',
      dish: 'shake',
      title: 'Koktajl Antyoksydacyjny: Borówki, Skyr, Banan i Siemię Lniane',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 390,
      protein: 28,
      carbs: 51,
      fat: 8,
      fiber: 9,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Skyr naturalny', grams: 180, unit: 'g' },
        { name: 'Borówki amerykańskie', grams: 100, unit: 'g' },
        { name: 'Banan', grams: 90, unit: 'g' },
        { name: 'Siemię lniane mielone', grams: 12, unit: 'g' },
        { name: 'Woda lub mleko', grams: 150, unit: 'ml' }
      ],
      steps: [
        'Wrzuć wszystkie składniki do kielicha blendera.',
        'Miksuj przez 25 sekund do uzyskania gładkiego smoothie.'
      ],
      tips: 'Świetne na drugie śniadanie do pracy w bidonie.'
    },
    {
      id: 'meal-71',
      slug: 'szejk-wege-sojowy-truskawka-maslo-migdalowe',
      dish: 'shake',
      title: 'Wegański Szejk Siłowy: Truskawki, Banan, Izolat Roślinny i Migdały',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 410,
      protein: 34,
      carbs: 41,
      fat: 12,
      fiber: 7,
      allergens: ['soy', 'nuts'],
      tags: ['Koktajl', 'Wege', 'Bez laktozy'],
      ingredients: [
        { name: 'Napój sojowy niesłodzony', grams: 280, unit: 'ml' },
        { name: 'Izolat białka sojowego/grochowego', grams: 28, unit: 'g' },
        { name: 'Truskawki mrożone + banan', grams: 200, unit: 'g' },
        { name: 'Masło migdałowe 100%', grams: 12, unit: 'g' }
      ],
      steps: [
        'Wrzuć wszystkie składniki do blendera.',
        'Blenduj 25 sekund aż truskawki stworzą gęsty krem.'
      ],
      tips: 'Zero laktozy, 34 g kompletnego białka.'
    },
    {
      id: 'meal-72',
      slug: 'szejk-keto-awokado-kakao-whey-mleko-migdal',
      dish: 'shake',
      title: 'Keto Szejk Czekoladowy: Awokado, Kakao, WPI i Masło Orzechowe',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 455,
      protein: 33,
      carbs: 11,
      fat: 30,
      fiber: 8,
      allergens: ['lactose', 'nuts'],
      tags: ['Koktajl', 'Keto', 'Low Carb'],
      ingredients: [
        { name: 'Napój migdałowy niesłodzony', grams: 250, unit: 'ml' },
        { name: 'Awokado dojrzałe', grams: 90, unit: 'g' },
        { name: 'Izolat WPI czekoladowy', grams: 30, unit: 'g' },
        { name: 'Masło orzechowe 100% + kakao', grams: 22, unit: 'g' }
      ],
      steps: [
        'Zmiksuj awokado z napojem migdałowym na kremową bazę.',
        'Dodaj WPI, masło orzechowe i kakao, miksuj jeszcze 15 sekund.'
      ],
      tips: 'Wyjątkowo kremowy jak mleczny shake lodowy przy zaledwie 11 g węglowodanów.'
    },
    {
      id: 'meal-73',
      slug: 'mega-szejk-hardgainer-900-platki-ryzowe-daktyle',
      dish: 'shake',
      title: 'Mega Szejk Hardgainer: Ryżanka, Whey, Daktyle, Banan i Orzechy',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 790,
      protein: 45,
      carbs: 108,
      fat: 19,
      fiber: 9,
      allergens: ['lactose', 'nuts'],
      tags: ['Koktajl', 'Na masę', 'Po treningu'],
      ingredients: [
        { name: 'Płatki ryżowe błyskawiczne', grams: 75, unit: 'g' },
        { name: 'Odżywka białkowa WPC', grams: 35, unit: 'g' },
        { name: 'Banan + daktyle suszone', grams: 165, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 20, unit: 'g' },
        { name: 'Mleko 1.5%', grams: 320, unit: 'ml' }
      ],
      steps: [
        'Zmiksuj płatki ryżowe i daktyle w blenderze z odrobiną mleka.',
        'Dolej resztę mleka, wrzuć banana, WPC i masło orzechowe, zmiksuj na gładko.'
      ],
      tips: 'Ratunek na czystej masie powyżej 3200 kcal dziennie.'
    },
    {
      id: 'meal-74',
      slug: 'koktajl-pina-colada-skyr-ananas-kokos',
      dish: 'shake',
      title: 'Fit Pina Colada: Ananas, Skyr, Mleczko Kokosowe i Izolat Waniliowy',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 360,
      protein: 37,
      carbs: 34,
      fat: 8,
      fiber: 3,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Po treningu'],
      ingredients: [
        { name: 'Skyr naturalny', grams: 150, unit: 'g' },
        { name: 'Ananas świeży lub mrożony', grams: 150, unit: 'g' },
        { name: 'Mleczko kokosowe light', grams: 80, unit: 'ml' },
        { name: 'Izolat WPI waniliowy + woda', grams: 145, unit: 'g' }
      ],
      steps: [
        'Wrzuć schłodzonego ananasa, skyr, mleczko kokosowe, wodę i izolat do blendera.',
        'Miksuj 25 sekund z kilkoma kostkami lodu.'
      ],
      tips: 'Orzeźwiający smak wakacji i 37 g białka.'
    },
    {
      id: 'meal-75',
      slug: 'szejk-przed-snem-twarog-maliny-migdaly',
      dish: 'shake',
      title: 'Nocny Szejk Kazeinowy: Twaróg Chudy, Maliny i Krem Migdałowy',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 380,
      protein: 39,
      carbs: 26,
      fat: 12,
      fiber: 7,
      allergens: ['lactose', 'nuts'],
      tags: ['Koktajl', 'Na noc', 'Wysoki błonnik'],
      ingredients: [
        { name: 'Twaróg chudy', grams: 170, unit: 'g' },
        { name: 'Maliny mrożone', grams: 110, unit: 'g' },
        { name: 'Krem migdałowy 100%', grams: 15, unit: 'g' },
        { name: 'Mleko 1.5% + słodzik', grams: 200, unit: 'ml' }
      ],
      steps: [
        'Zmiksuj dokładnie twaróg z mlekiem i słodzikiem aż zniknie ziarnistość.',
        'Dodaj maliny i krem migdałowy, zblenduj jeszcze 15 sekund.'
      ],
      tips: 'Twaróg zblendowany z mlekiem daje konsystencję gładkiego jogurtu pitnego.'
    },
    {
      id: 'meal-76',
      slug: 'owsianka-pieczona-szarlotka-bialkowa',
      dish: 'pancake',
      title: 'Pieczona owsianka a la Szarlotka ze skyrem i orzechami',
      category: 'breakfast',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 37,
      carbs: 63,
      fat: 12,
      fiber: 8,
      allergens: ['gluten', 'eggs', 'lactose', 'nuts'],
      tags: ['Śniadanie', 'Na słodko', 'Meal Prep'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 55, unit: 'g' },
        { name: 'Skyr waniliowy', grams: 150, unit: 'g' },
        { name: 'Jajko + mleko', grams: 140, unit: 'g' },
        { name: 'Jabłko tarte + cynamon + orzechy włoskie', grams: 145, unit: 'g' }
      ],
      steps: [
        'Wymieszaj płatki, połowę skyru, jajko, mleko, starte jabłko, cynamon i pół łyżeczki proszku do pieczenia.',
        'Piecz w kokilce w 185°C przez 18 minut.',
        'Podaj z resztą skyru i posiekanymi orzechami.'
      ],
      tips: 'Na ciepło przypomina domową szarlotkę prosto z pieca.'
    },
    {
      id: 'meal-77',
      slug: 'airfryer-crispy-kurczak-popcorn',
      dish: 'chicken',
      title: 'AirFryer Crispy Kurczak Popcorn z frytkami z batatów',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 565,
      protein: 52,
      carbs: 62,
      fat: 11,
      fiber: 8,
      allergens: ['gluten'],
      tags: ['Obiad', 'Białko 40g+', 'Redukcja', 'Na ciepło'],
      ingredients: [
        { name: 'Pierś z kurczaka w kostkę', grams: 190, unit: 'g' },
        { name: 'Płatki kukurydziane kruszone + jogurt naturalny', grams: 65, unit: 'g' },
        { name: 'Bataty w słupki + skrobia', grams: 240, unit: 'g' },
        { name: 'Ketchup bez cukru + pikantny sos sriracha', grams: 40, unit: 'g' }
      ],
      steps: [
        'Obtocz kurczaka w jogurcie z papryką wędzoną i czosnkiem, następnie w pokruszonych płatkach kukurydzianych.',
        'Bataty pokrój w słupki, spryskaj delikatnie oliwą w sprayu i przypraw solą.',
        'Piecz w AirFryer lub piekarniku (200°C) przez 16 minut na chrupko.'
      ],
      tips: 'Chrupkość jak z fast fooda przy ułamku tłuszczu.'
    },
    {
      id: 'meal-78',
      slug: 'sernik-na-zimno-proteinowy-maliny',
      dish: 'skyr',
      title: 'Proteinowy sernik na zimno na herbatnikach z malinami',
      category: 'snack',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 410,
      protein: 42,
      carbs: 42,
      fat: 7,
      fiber: 6,
      allergens: ['gluten', 'lactose'],
      tags: ['Deser Fit', 'Białko 40g+', 'Redukcja', 'Wegetariańskie', 'Meal Prep'],
      ingredients: [
        { name: 'Twaróg sernikowy lekki / Skyr', grams: 250, unit: 'g' },
        { name: 'Odżywka białkowa wanilia + żelatyna / agar', grams: 28, unit: 'g' },
        { name: 'Herbatniki pełnoziarniste (spód)', grams: 30, unit: 'g' },
        { name: 'Maliny świeże + erytrytol', grams: 120, unit: 'g' }
      ],
      steps: [
        'Ułóż herbatniki na dnie małego pudełka lub pucharka.',
        'Rozpuść 1.5 łyżeczki żelatyny w 40 ml wrzątku, ostudź lekko i zmiksuj ze skyrem, odżywką i słodzikiem.',
        'Wylej masę na herbatniki, wciśnij maliny i schłódź w lodówce 2 godziny.'
      ],
      tips: 'Świetny na przygotowanie dzień wcześniej na drugie śniadanie.'
    },
    {
      id: 'meal-79',
      slug: 'domowy-kebab-fit-pita-skyr',
      dish: 'wrap',
      title: 'Domowy Kebab Fit w picie z kurczakiem i sosem czosnkowym skyr',
      category: 'dinner',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 54,
      carbs: 54,
      fat: 11,
      fiber: 7,
      allergens: ['gluten', 'lactose'],
      tags: ['Kolacja', 'Białko 40g+', 'Na ciepło'],
      ingredients: [
        { name: 'Chlebek pita pełnoziarnisty', grams: 75, unit: 'g' },
        { name: 'Polędwiczki z kurczaka w przyprawie gyros', grams: 185, unit: 'g' },
        { name: 'Skyr naturalny + ząbek czosnku + koperek (sos)', grams: 90, unit: 'g' },
        { name: 'Kapusta pekińska, ogórek, pomidor, czerwona cebula', grams: 160, unit: 'g' }
      ],
      steps: [
        'Pokrój kurczaka w cienkie paski, dopraw obficie gyrosem i obsmaż na gorącej patelni.',
        'Wymieszaj skyr z przeciśniętym czosnkiem, koperkiem, sokiem z cytryny i solą.',
        'Podgrzej pitę na suchej patelni, natnij kieszonkę i wypełnij warzywami, mięsem i sosem.'
      ],
      tips: 'Sos czosnkowy na bazie skyru dostarcza dodatkowe 11 g czystego białka.'
    },
    {
      id: 'meal-80',
      slug: 'owsianka-snickers-daktyle-orzechy',
      dish: 'oats',
      title: 'Owsianka Snickers z karmelem daktylowym, kakao i fistaszkami',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 590,
      protein: 36,
      carbs: 72,
      fat: 17,
      fiber: 10,
      allergens: ['gluten', 'nuts', 'lactose'],
      tags: ['Śniadanie', 'Szybkie', 'Masa', 'Wegetariańskie', 'Na słodko'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 65, unit: 'g' },
        { name: 'Odżywka białkowa czekoladowa / WPC + mleko 1.5%', grams: 230, unit: 'g' },
        { name: 'Daktyle suszone Medjool (na karmel) + kakao', grams: 35, unit: 'g' },
        { name: 'Orzeszki ziemne prażone niesolone', grams: 22, unit: 'g' }
      ],
      steps: [
        'Ugotuj płatki owsiane na mleku z łyżeczką ciemnego kakao na gęsto.',
        'Gdy lekko przestygną, wmieszaj odżywkę czekoladową.',
        'Zblenduj namoczone daktyle z 2 łyżkami gorącej wody na gęsty karmel i polej wierzch z orzeszkami.'
      ],
      tips: 'Daje zastrzyk szybkiej i wolnej energii przed ciężkim treningiem.'
    },
    {
      id: 'meal-81',
      slug: 'tosty-francuskie-bialkowe-owoce',
      dish: 'pancake',
      title: 'Białkowe tosty francuskie na brioszce ze skyrem i borówkami',
      category: 'breakfast',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 520,
      protein: 41,
      carbs: 58,
      fat: 12,
      fiber: 5,
      allergens: ['gluten', 'eggs', 'lactose'],
      tags: ['Śniadanie', 'Białko 40g+', 'Na słodko', 'Wegetariańskie'],
      ingredients: [
        { name: 'Chleb tostowy pełnoziarnisty (3 kromki)', grams: 85, unit: 'g' },
        { name: 'Białka jaj + 1 całe jajko + mleko + cynamon', grams: 160, unit: 'g' },
        { name: 'Skyr waniliowy', grams: 150, unit: 'g' },
        { name: 'Borówki + syrop zero / miód', grams: 100, unit: 'g' }
      ],
      steps: [
        'Roztrzep jajka z białkami, cynamonem, aromatem waniliowym i mlekiem.',
        'Maczaj kromki chleba po 15 sekund z każdej strony.',
        'Smaż na teflonowej patelni po 2 minuty z obu stron na złoto i podaj ze skyrem oraz owocami.'
      ],
      tips: 'Użycie mieszanki samych białek jaj + 1 całego jajka potężnie podbija białko bez nadmiaru tłuszczu.'
    },
    {
      id: 'meal-82',
      slug: 'makaron-carbonara-fit-indyk',
      dish: 'pasta',
      title: 'Fit Makaron Carbonara z chudym boczkiem z indyka i żółtkiem',
      category: 'lunch',
      prepMinutes: 16,
      difficulty: 'Średni',
      servings: 1,
      kcal: 590,
      protein: 45,
      carbs: 66,
      fat: 15,
      fiber: 6,
      allergens: ['gluten', 'eggs', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Na ciepło'],
      ingredients: [
        { name: 'Makaron spaghetti / tagliatelle (suchy)', grams: 85, unit: 'g' },
        { name: 'Boczek z piersi indyka w kostkę', grams: 120, unit: 'g' },
        { name: 'Żółtko jajka + całe jajko', grams: 75, unit: 'g' },
        { name: 'Parmezan tarty + świeżo mielony pieprz', grams: 22, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron al dente, zachowując 60 ml wody z gotowania.',
        'Wytop na suchej patelni chrupiącą kostkę z boczku indyczego i zdejmij patelnię z ognia.',
        'W misce roztrzep jajko, żółtko, parmezan i masę czarnego pieprzu. Połącz makaron z wodą z patelni i szybko wmieszaj masę jajeczną poza palnikiem.'
      ],
      tips: 'Kluczem do kremowego sosu bez śmietanki jest zdjęcie patelni z palnika, by jajka nie zrobiły jajecznicy.'
    },
    {
      id: 'meal-83',
      slug: 'pad-thai-krewetki-makaron-ryzowy',
      dish: 'noodles',
      title: 'Pad Thai z krewetkami, jajkiem i orzeszkami arachidowymi',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Średni',
      servings: 1,
      kcal: 560,
      protein: 42,
      carbs: 68,
      fat: 13,
      fiber: 5,
      allergens: ['eggs', 'fish', 'nuts', 'soy'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Makaron ryżowy wstążki (suchy)', grams: 75, unit: 'g' },
        { name: 'Krewetki królewskie obrane', grams: 180, unit: 'g' },
        { name: 'Jajko + sos sojowy tamari + limonka + imbir', grams: 95, unit: 'g' },
        { name: 'Kiełki fasoli mung + szczypiorek + orzeszki ziemne', grams: 95, unit: 'g' }
      ],
      steps: [
        'Namocz makaron ryżowy we wrzątku przez 5 minut, odcedź.',
        'Obsmaż krewetki z czosnkiem i imbirem przez 2 minuty, przesuń na bok woka i wbij jajko, mieszając w drobną jajecznicę.',
        'Wrzuć makaron, wlej sos sojowy bezglutenowy z sokiem z limonki i posyp kiełkami oraz orzeszkami.'
      ],
      tips: 'Danie całkowicie bezglutenowe i bezlaktozowe w stylu azjatyckim.'
    },
    {
      id: 'meal-84',
      slug: 'kaszotto-kurczak-pieczarki-tymianek',
      dish: 'bowl',
      title: 'Kaszotto gryczane / pęczak z kurczakiem, pieczarkami i parmezanem',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 575,
      protein: 48,
      carbs: 60,
      fat: 14,
      fiber: 9,
      allergens: ['lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Meal Prep', 'Na ciepło'],
      ingredients: [
        { name: 'Kasza pęczak jęczmienna (sucha)', grams: 75, unit: 'g' },
        { name: 'Pierś z kurczaka w kostkę', grams: 170, unit: 'g' },
        { name: 'Pieczarki białe + cebula + bulion', grams: 240, unit: 'g' },
        { name: 'Parmezan tarty + natka pietruszki + oliwa', grams: 30, unit: 'g' }
      ],
      steps: [
        'Zeszklij cebulę na odrobinie oliwy, wrzuć pokrojone pieczarki oraz kurczaka i obsmaż.',
        'Wsyp suchy pęczak, zalej gorącym bulionem i duś pod przykryciem 18 minut aż wchłonie płyn.',
        'Na koniec wmieszaj parmezan i świeżą natkę pietruszki dla kremowości.'
      ],
      tips: 'Kapitalnie znosi odgrzewanie w pudełkach Meal Prep przez 3 dni.'
    },
    {
      id: 'meal-85',
      slug: 'burger-wolowy-bataty-fit',
      dish: 'burger',
      title: 'Fit Burger Wołowy w brioszce z serem light i pieczonymi ziemniakami',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 640,
      protein: 48,
      carbs: 65,
      fat: 19,
      fiber: 7,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Masa', 'Białko 40g+', 'Na ciepło'],
      ingredients: [
        { name: 'Wołowina chuda mielona (tatar 5% tł.)', grams: 170, unit: 'g' },
        { name: 'Bułka do burgera', grams: 75, unit: 'g' },
        { name: 'Ziemniaki w łódeczki pieczone + ser cheddar light', grams: 230, unit: 'g' },
        { name: 'Ogórek konserwowy + pomidor + sałata + ketchup bez cukru', grams: 100, unit: 'g' }
      ],
      steps: [
        'Ziemniaki pokrój w łódeczki, posyp tymiankiem i upiecz w 210°C przez 20 minut.',
        'Uformuj płaski kotlet wołowy, posól przed samym smażeniem na rozgrzanym grillu po 2.5 minuty na stronę; pod koniec połóż ser.',
        'Złóż burgera w przypieczonej bułce z ogórkiem konserwowym i ketchupem.'
      ],
      tips: 'Użycie chudej wołowiny 5% oszczędza blisko 220 kcal względem burgerowni.'
    },
    {
      id: 'meal-86',
      slug: 'leczo-kielbasa-drobiowa-cukinia',
      dish: 'bowl',
      title: 'Kolorowe Leczo Fit z kiełbasą z piersi kurczaka i ryżem',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 510,
      protein: 40,
      carbs: 62,
      fat: 10,
      fiber: 9,
      allergens: [],
      tags: ['Obiad', 'Redukcja', 'Bez glutenu', 'Bez laktozy', 'Meal Prep'],
      ingredients: [
        { name: 'Kiełbasa z piersi kurczaka chuda', grams: 160, unit: 'g' },
        { name: 'Cukinia + papryka kolorowa + cebula', grams: 320, unit: 'g' },
        { name: 'Passata pomidorowa gęsta + słodka papryka', grams: 220, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 60, unit: 'g' }
      ],
      steps: [
        'W garnku podsmaż pokrojoną w półplasterki kiełbasę drobiową oraz cebulę.',
        'Dodaj paprykę i cukinię w kostkę, zalej passatą i duś 15 minut do miękkości warzyw.',
        'Dopraw wędzoną papryką, oregano oraz szczyptą chili i podaj z ryżem.'
      ],
      tips: 'Porcja ma aż 9 g błonnika i ogromną objętość przy 510 kcal.'
    },
    {
      id: 'meal-87',
      slug: 'koktajl-kleik-ryzowy-preworkout',
      dish: 'shake',
      title: 'Pre-Workout Bowl: Kleik ryżowy, izolat WPI, banan i masło z nerkowców',
      category: 'shake',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 525,
      protein: 35,
      carbs: 78,
      fat: 7,
      fiber: 3,
      allergens: ['nuts', 'lactose'],
      tags: ['Przed treningiem', 'Szybkie', 'Bez glutenu'],
      ingredients: [
        { name: 'Kleik ryżowy instant', grams: 65, unit: 'g' },
        { name: 'Izolat WPI wanilia / słony karmel', grams: 35, unit: 'g' },
        { name: 'Banan dojrzały w plastrach', grams: 120, unit: 'g' },
        { name: 'Masło z nerkowców / cynamon', grams: 12, unit: 'g' }
      ],
      steps: [
        'Zalej kleik ryżowy 250 ml wrzątku i mieszaj trzepaczką 30 sekund aż zgęstnieje.',
        'Wsyp izolat białka i dokładnie wymieszaj na gładki krem bez grudek.',
        'Udekoruj bananem i odrobiną masła z nerkowców.'
      ],
      tips: 'Zero ciężkości na żołądku — maksymalna pompa mięśniowa już po 60 minutach.'
    },
    {
      id: 'meal-88',
      slug: 'twarozek-rzodkiewka-szczypiorek-grahamka',
      dish: 'toast',
      title: 'Chrupiące grahamki z chudym twarożkiem, rzodkiewką i wędzonym kurczakiem',
      category: 'dinner',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 475,
      protein: 46,
      carbs: 54,
      fat: 7,
      fiber: 8,
      allergens: ['gluten', 'lactose'],
      tags: ['Kolacja', 'Szybkie', 'Białko 40g+', 'Redukcja'],
      ingredients: [
        { name: 'Bułka grahamka pełnoziarnista', grams: 110, unit: 'g' },
        { name: 'Twaróg chudy + jogurt naturalny', grams: 160, unit: 'g' },
        { name: 'Pierś z kurczaka wędzona plastry', grams: 80, unit: 'g' },
        { name: 'Rzodkiewka, ogórek zielony, szczypiorek', grams: 130, unit: 'g' }
      ],
      steps: [
        'Rozgnieć twaróg widelcem z jogurtem, posiekanym szczypiorkiem, startą rzodkiewką i pieprzem.',
        'Przekrój grahamki i nałóż grubą warstwę twarożku oraz plastry wędzonej piersi.',
        'Podaj z chrupiącymi słupkami ogórka obok.'
      ],
      tips: 'Kazeina z twarogu stopniowo uwalnia aminokwasy przez całą noc.'
    },
    {
      id: 'meal-89',
      slug: 'curry-tofu-ciecierzyca-mleczko-light',
      dish: 'vegan',
      title: 'Wegańskie Żółte Curry z chrupiącym tofu, ciecierzycą i ryżem',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 540,
      protein: 32,
      carbs: 68,
      fat: 14,
      fiber: 13,
      allergens: ['soy'],
      tags: ['Obiad', 'Wegetariańskie', 'Bez glutenu', 'Bez laktozy', 'Meal Prep'],
      ingredients: [
        { name: 'Tofu wędzone w kostkę', grams: 160, unit: 'g' },
        { name: 'Ciecierzyca gotowana odsączona', grams: 110, unit: 'g' },
        { name: 'Mleczko kokosowe Light + passata + pasta curry', grams: 220, unit: 'g' },
        { name: 'Ryż jaśminowy (suchy) + świeża kolendra', grams: 65, unit: 'g' }
      ],
      steps: [
        'Zrumień kostki tofu na suchej patelni aż krawędzie staną się chrupiące.',
        'Dodaj pastę curry, passatę i mleczko kokosowe light; wsyp ciecierzycę i duś 8 minut.',
        'Podaj z ugotowanym ryżem jaśminowym i kolendrą.'
      ],
      tips: 'Połączenie tofu i ciecierzycy uzupełnia pełny profil aminokwasowy w diecie roślinnej.'
    },
    {
      id: 'meal-90',
      slug: 'makaron-pesto-awokado-kurczak',
      dish: 'pasta',
      title: 'Kremowy makaron z pesto z awokado, szpinaku, bazylii i kurczaka',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 585,
      protein: 47,
      carbs: 58,
      fat: 17,
      fiber: 10,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Szybkie'],
      ingredients: [
        { name: 'Makaron penne pełnoziarnisty (suchy)', grams: 75, unit: 'g' },
        { name: 'Pierś z kurczaka grillowana w ziołach', grams: 165, unit: 'g' },
        { name: 'Awokado + szpinak świeży + bazylia + cytryna', grams: 140, unit: 'g' },
        { name: 'Parmezan tarty + czosnek', grams: 20, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron, a w międzyczasie usmaż kurczaka z czosnkiem i oregano.',
        'Zblenduj awokado, świeży szpinak, liście bazylii, sok z cytryny, parmezan i 3 łyżki wody z makaronu na zielone pesto.',
        'Wymieszaj gorący makaron z zielonym sosem i ułóż na wierzchu plastry kurczaka.'
      ],
      tips: 'Zdrowe jednonienasycone kwasy tłuszczowe z awokado bez ciężkiej śmietany.'
    },
    {
      id: 'meal-91',
      slug: 'krem-z-dyni-pestki-ser-feta',
      dish: 'bowl',
      title: 'Aksamitny krem z pieczonej dyni z indykiem, serem feta i pestkami',
      category: 'dinner',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 445,
      protein: 38,
      carbs: 38,
      fat: 15,
      fiber: 7,
      allergens: ['lactose'],
      tags: ['Kolacja', 'Redukcja', 'Bez glutenu', 'Na ciepło', 'Meal Prep'],
      ingredients: [
        { name: 'Dynia Hokkaido + marchewka + imbir', grams: 350, unit: 'g' },
        { name: 'Filet z indyka pieczony w ziołach (do posypania)', grams: 130, unit: 'g' },
        { name: 'Ser Feta / grecki lekki', grams: 40, unit: 'g' },
        { name: 'Pestki dyni prażone', grams: 15, unit: 'g' }
      ],
      steps: [
        'Ugotuj lub upiecz dynię z marchewką, czosnkiem i imbirem do miękkości, zblenduj na gładki krem z bulionem.',
        'Rozlej gorącą zupę do głębokiej miski, dodaj pokrojonego indyka i pokruszoną fetę.',
        'Posyp prażonymi pestkami dyni oraz odrobiną chili.'
      ],
      tips: 'Dynia Hokkaido nie wymaga obierania — miękka skórka miksuje się idealnie gładko.'
    },
    {
      id: 'meal-92',
      slug: 'bowl-halibut-batat-fasolka',
      dish: 'fish',
      title: 'Pieczony halibut z ziołami, purée z batatów i chrupiącą fasolką',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 40,
      carbs: 54,
      fat: 11,
      fiber: 9,
      allergens: ['fish'],
      tags: ['Obiad', 'Białko 40g+', 'Redukcja', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Halibut atlantycki filet', grams: 180, unit: 'g' },
        { name: 'Batat obrany do purée', grams: 240, unit: 'g' },
        { name: 'Fasolka szparagowa zielona', grams: 170, unit: 'g' },
        { name: 'Oliwa z oliwek + koperek + cytryna', grams: 8, unit: 'g' }
      ],
      steps: [
        'Ugotuj bataty i zgnieć je tłuczkiem z odrobiną koperku, soli i soku z cytryny.',
        'Halibuta oprósz solą, pieprzem cytrynowym i upiecz w 190°C przez 13 minut.',
        'Fasolkę wrzuć na wrzątek na 5 minut i podaj skropioną oliwą obok ryby.'
      ],
      tips: 'Wybitnie lekkostrawny obiad regeneracyjny.'
    },
    {
      id: 'meal-93',
      slug: 'buleczki-twarogowe-fit-bajgle',
      dish: 'toast',
      title: 'Fit Bajgle twarogowe z łososiem wędzonym i rukolą',
      category: 'breakfast',
      prepMinutes: 20,
      difficulty: 'Średni',
      servings: 1,
      kcal: 510,
      protein: 42,
      carbs: 48,
      fat: 15,
      fiber: 5,
      allergens: ['gluten', 'lactose', 'eggs', 'fish'],
      tags: ['Śniadanie', 'Białko 40g+', 'Meal Prep'],
      ingredients: [
        { name: 'Twaróg chudy + mąka orkiszowa + proszek do pieczenia', grams: 180, unit: 'g' },
        { name: 'Jajko + sezam do posypania', grams: 55, unit: 'g' },
        { name: 'Łosoś wędzony na zimno plastry', grams: 80, unit: 'g' },
        { name: 'Serek śmietankowy lekki + rukola + kapary', grams: 70, unit: 'g' }
      ],
      steps: [
        'Zagnieć twaróg z mąką, szczyptą soli i łyżeczką proszku do pieczenia; uformuj 2 bajgle z dziurką.',
        'Posmaruj wierzch jajkiem, posyp sezamem i piecz 18 minut w 185°C.',
        'Po ostudzeniu przekrój, posmaruj serkiem i ułóż rukolę z łososiem.'
      ],
      tips: 'Domowe bajgle mają 3x więcej białka od kupnych z piekarni.'
    },
    {
      id: 'meal-94',
      slug: 'szejk-lodowy-mrozone-wisnie-kakao',
      dish: 'shake',
      title: 'Mrożony Szejk Czekolada-Wiśnia (jak gęsty sorbet proteinowy)',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 335,
      protein: 36,
      carbs: 34,
      fat: 5,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Redukcja', 'Bez glutenu', 'Na słodko'],
      ingredients: [
        { name: 'Odżywka WPC czekoladowa', grams: 35, unit: 'g' },
        { name: 'Wiśnie mrożone drylowane', grams: 160, unit: 'g' },
        { name: 'Skyr naturalny + mleko 1.5% + kostki lodu', grams: 220, unit: 'g' },
        { name: 'Ciemne kakao', grams: 8, unit: 'g' }
      ],
      steps: [
        'Wrzuć zamrożone wiśnie, skyr, odżywkę czekoladową, kakao i odrobinę mleka do kielicha blendera.',
        'Blenduj przez 45 sekund na maksymalnych obrotach do konsystencji gęstych lodów włoskich.',
        'Jedz łyżką prosto z miski.'
      ],
      tips: 'Genialnie gasi ochotę na słodycze na ostrej redukcji.'
    },
    {
      id: 'meal-95',
      slug: 'makaron-proteinowy-tunczyk-oliwki',
      dish: 'pasta',
      title: 'Śródziemnomorski makaron z ciecierzycy z tuńczykiem, kaparami i rukolą',
      category: 'lunch',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 530,
      protein: 51,
      carbs: 54,
      fat: 10,
      fiber: 11,
      allergens: ['fish'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy', 'Szybkie'],
      ingredients: [
        { name: 'Makaron z soczewicy / ciecierzycy (suchy)', grams: 75, unit: 'g' },
        { name: 'Tuńczyk w sosie własnym odsączony', grams: 140, unit: 'g' },
        { name: 'Pomidorki koktajlowe + czarne oliwki + rukola', grams: 180, unit: 'g' },
        { name: 'Oliwa z oliwek + czosnek + natka', grams: 8, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron strączkowy przez 6 minut, uważając by go nie rozgotować.',
        'Na patelni lekko podgrzej czosnek, połówki pomidorków i oliwki na oliwie.',
        'Wrzuć ugotowany makaron, odsączonego tuńczyka oraz garść świeżej rukoli; wymieszaj.'
      ],
      tips: 'Aż 51 g białka i 11 g błonnika całkowicie bez nabiału i glutenu.'
    },
    {
      id: 'meal-96',
      slug: 'tacos-wolowe-salsa-pomidorowa',
      dish: 'wrap',
      title: 'Meksykańskie Tacos z chudą wołowiną, czerwoną fasolą i salsą',
      category: 'dinner',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 45,
      carbs: 56,
      fat: 15,
      fiber: 11,
      allergens: ['lactose'],
      tags: ['Kolacja', 'Białko 40g+', 'Bez glutenu', 'Na ciepło'],
      ingredients: [
        { name: 'Placki kukurydziane do Tacos (3 małe)', grams: 90, unit: 'g' },
        { name: 'Wołowina chuda mielona z przyprawą kumin + chili', grams: 160, unit: 'g' },
        { name: 'Czerwona fasola z puszki + kukurydza', grams: 110, unit: 'g' },
        { name: 'Pomidor, czerwona cebula, kolendra, jogurt grecki lekki', grams: 130, unit: 'g' }
      ],
      steps: [
        'Usmaż mieloną wołowinę z kuminem, wędzoną papryką i fasolą.',
        'Pokrój pomidora i cebulę w drobną kostkę z sokiem z limonki (salsa pico de gallo).',
        'Podgrzej kukurydziane tacos i wypełnij mięsem, salsą oraz kleksem lekkiego jogurtu.'
      ],
      tips: 'Placki kukurydziane są naturalnie bezglutenowe.'
    },
    {
      id: 'meal-97',
      slug: 'pudding-chia-mango-kokos-skyr',
      dish: 'skyr',
      title: 'Kremowy Pudding Chia na skyrze z musem z mango i wiórkami',
      category: 'breakfast',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 445,
      protein: 32,
      carbs: 48,
      fat: 13,
      fiber: 12,
      allergens: ['lactose'],
      tags: ['Śniadanie', 'Szybkie', 'Wegetariańskie', 'Bez glutenu', 'Meal Prep'],
      ingredients: [
        { name: 'Skyr naturalny + mleko kokosowe light', grams: 240, unit: 'g' },
        { name: 'Nasiona Chia', grams: 25, unit: 'g' },
        { name: 'Mango świeże / mrożone zblendowane', grams: 160, unit: 'g' },
        { name: 'Odżywka białkowa waniliowa + wiórki kokosowe', grams: 20, unit: 'g' }
      ],
      steps: [
        'Wymieszaj dokładnie chia, skyr, mleczko light i miarkę waniliowego białka w słoiku.',
        'Odstaw do lodówki na minimum 2 godziny lub na całą noc.',
        'Rano przełóż na wierzch gładki mus z mango i posyp wiórkami.'
      ],
      tips: 'Genialne śniadanie do zabrania w słoiku do pracy czy na uczelnię.'
    },
    {
      id: 'meal-98',
      slug: 'placuszki-cukinia-feta-tzatziki',
      dish: 'pancake',
      title: 'Wytrawne placuszki z cukinii i fety z sosem tzatziki',
      category: 'dinner',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 465,
      protein: 32,
      carbs: 42,
      fat: 17,
      fiber: 6,
      allergens: ['gluten', 'lactose', 'eggs'],
      tags: ['Kolacja', 'Wegetariańskie', 'Redukcja'],
      ingredients: [
        { name: 'Cukinia tarta odciśnięta', grams: 280, unit: 'g' },
        { name: 'Jajka (2 szt.) + mąka orkiszowa', grams: 160, unit: 'g' },
        { name: 'Ser feta + szczypiorek', grams: 50, unit: 'g' },
        { name: 'Skyr / jogurt grecki + starty ogórek + czosnek', grams: 130, unit: 'g' }
      ],
      steps: [
        'Zetrzyj cukinię na grubych oczkach, posól i po 5 minutach dokładnie odciśnij z wody.',
        'Połącz z jajkami, mąką, pokruszoną fetą oraz koperkiem; smaż małe placki po 3 minuty na stronę.',
        'Podaj z chłodnym, gęstym tzatziki na skyrze.'
      ],
      tips: 'Dokładne odciśnięcie cukinii sprawia, że placki nie są wodniste i świetnie się rumienią.'
    },
    {
      id: 'meal-99',
      slug: 'makaron-udon-kurczak-orzechowy-sos',
      dish: 'noodles',
      title: 'Makaron Udon w kremowym sosie fistaszkowym z kurczakiem i brokułem',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 645,
      protein: 49,
      carbs: 68,
      fat: 18,
      fiber: 7,
      allergens: ['gluten', 'nuts', 'soy'],
      tags: ['Obiad', 'Masa', 'Białko 40g+', 'Bez laktozy'],
      ingredients: [
        { name: 'Makaron Udon (paczka ugotowana)', grams: 200, unit: 'g' },
        { name: 'Pierś z kurczaka w paski', grams: 170, unit: 'g' },
        { name: 'Brokuł różyczki + marchew w słupki', grams: 160, unit: 'g' },
        { name: 'Masło orzechowe 100% + sos sojowy + sriracha', grams: 40, unit: 'g' }
      ],
      steps: [
        'Podsmaż paski kurczaka na woku, dorzuć różyczki brokuła i podduś z łyżką wody przez 4 minuty.',
        'Wymieszaj masło orzechowe, sos sojowy, szczyptę imbiru i 40 ml ciepłej wody na gładką emulsję.',
        'Wrzuć makaron udon oraz sos na patelnię, szybko przemieszaj i posyp sezamem.'
      ],
      tips: 'Błyskawiczny azjatycki obiad regeneracyjny bogaty w węglowodany i białko.'
    },
    {
      id: 'meal-100',
      slug: 'mus-proteinowy-twarog-kinder-country',
      dish: 'skyr',
      title: 'Krem Kinder Country Proteinowy na bazie skyru i dmuchanego orkiszu',
      category: 'snack',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 380,
      protein: 34,
      carbs: 40,
      fat: 9,
      fiber: 4,
      allergens: ['gluten', 'lactose'],
      tags: ['Deser Fit', 'Szybkie', 'Wegetariańskie', 'Na słodko'],
      ingredients: [
        { name: 'Skyr naturalny + serek homogenizowany waniliowy', grams: 240, unit: 'g' },
        { name: 'Odżywka białkowa biała czekolada', grams: 20, unit: 'g' },
        { name: 'Orkisz / pszenica dmuchana bez miodu', grams: 25, unit: 'g' },
        { name: 'Czekolada gorzka 70% stopiona na polewę', grams: 14, unit: 'g' }
      ],
      steps: [
        'Wymieszaj skyr, serek waniliowy i odżywkę na puszysty biały krem.',
        'Wmieszaj chrupiące ziarna dmuchanego orkiszu (zostaw odrobinę na posypkę).',
        'Polej wierzch stopioną ciemną czekoladą i wstaw na 15 min do lodówki aż czekolada chrupnie.'
      ],
      tips: 'Chrupiąca warstwa czekolady na wierzchu robi genialną teksturę.'
    },
    {
      id: 'meal-101',
      slug: 'sznycel-indyk-kalafior-pieczony-ziemniaki',
      dish: 'chicken',
      title: 'Sznycel z indyka w ziołowej panierce Panko z ziemniakami i mizerią skyr',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 550,
      protein: 48,
      carbs: 62,
      fat: 11,
      fiber: 6,
      allergens: ['gluten', 'lactose', 'eggs'],
      tags: ['Obiad', 'Białko 40g+', 'Na ciepło'],
      ingredients: [
        { name: 'Sznycel z piersi indyka', grams: 175, unit: 'g' },
        { name: 'Panierka Panko + białko jajka', grams: 55, unit: 'g' },
        { name: 'Ziemniaki gotowane z koperkiem', grams: 280, unit: 'g' },
        { name: 'Ogórek zielony + skyr + ocet winny (mizeria)', grams: 190, unit: 'g' }
      ],
      steps: [
        'Rozbij delikatnie indyka, zanurz w roztrzepanym białku i panierce Panko z oregano.',
        'Piecz lub smaż na minimalnej ilości oliwy na złoto po 3 minuty na stronę.',
        'Podaj tradycyjnie z ziemniakami z koperkiem i lekką mizerią na bazie skyru.'
      ],
      tips: 'Klasyczny polski obiad domowy z ponad dwukrotnie mniejszą ilością kalorii z tłuszczu.'
    },
    {
      id: 'meal-102',
      slug: 'omlet-szpinak-burrata-pomidorki',
      dish: 'eggs',
      title: 'Puszysty omlet śródziemnomorski z burratą, szpinakiem i pieczywem',
      category: 'breakfast',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 37,
      carbs: 34,
      fat: 28,
      fiber: 5,
      allergens: ['eggs', 'lactose', 'gluten'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na ciepło'],
      ingredients: [
        { name: 'Jaja całe (3 szt.) + 100g białek', grams: 250, unit: 'g' },
        { name: 'Ser Burrata śmietankowy (połowa)', grams: 65, unit: 'g' },
        { name: 'Szpinak baby + pomidorki koktajlowe', grams: 130, unit: 'g' },
        { name: 'Chleb orkiszowy na zakwasie (2 kromki)', grams: 70, unit: 'g' }
      ],
      steps: [
        'Podduś na patelni szpinak z połówkami pomidorków, następnie wlej roztrzepane jajka z ziołami.',
        'Smaż na małym ogniu pod przykryciem aż góra się zetnie.',
        'Wyłóż na talerz, rozerwij na ciepłym omlecie kulkę kremowej burraty i podaj z grzankami.'
      ],
      tips: 'Dodatkowe białka jaj równoważą wyższą kaloryczność burraty.'
    },
    {
      id: 'meal-103',
      slug: 'koktajl-zielony-szpinak-ananas-wpi',
      dish: 'shake',
      title: 'Zielone Smoothie Tropikalne: Ananas, szpinak, WPC i mięta',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 295,
      protein: 31,
      carbs: 36,
      fat: 3,
      fiber: 4,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Redukcja', 'Bez glutenu'],
      ingredients: [
        { name: 'Ananas świeży / mrożony', grams: 160, unit: 'g' },
        { name: 'Szpinak baby świeży (duża garść)', grams: 50, unit: 'g' },
        { name: 'Izolat białka naturalny lub waniliowy', grams: 35, unit: 'g' },
        { name: 'Woda kokosowa lub woda + mięta + sok z limonki', grams: 240, unit: 'ml' }
      ],
      steps: [
        'Wrzuć liście szpinaku i wodę kokosową na dno blendera.',
        'Dodaj ananasa, odżywkę białkową oraz świeżą miętę i miksuj na gładko 40 sekund.',
        'Wypij od razu schłodzone po treningu.'
      ],
      tips: 'Szpinak w połączeniu z ananasem i limonką jest zupełnie niewyczuwalny w smaku.'
    },
    {
      id: 'meal-104',
      slug: 'kurczak-sweet-chili-ryz-edamame',
      dish: 'bowl',
      title: 'Poke Bowl Teriyaki-Sweet Chili z kurczakiem, fasolką Edamame i mango',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 580,
      protein: 48,
      carbs: 71,
      fat: 11,
      fiber: 8,
      allergens: ['soy'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy', 'Na zimno'],
      ingredients: [
        { name: 'Pierś z kurczaka w kostkę', grams: 165, unit: 'g' },
        { name: 'Ryż do sushi / jaśminowy (suchy)', grams: 70, unit: 'g' },
        { name: 'Fasolka Edamame łuskana + ogórek + rzodkiewka', grams: 140, unit: 'g' },
        { name: 'Mango w kostkę + sos teriyaki + sriracha', grams: 105, unit: 'g' }
      ],
      steps: [
        'Ugotuj ryż do sushi, skrop delikatnie octem ryżowym i wyłóż na dno miski.',
        'Obsmaż kurczaka w sosie teriyaki aż ładnie się skarmelizuje.',
        'Ułóż sekcjami ciepłego kurczaka, sparzoną fasolkę edamame, kostki mango i chrupiące warzywa.'
      ],
      tips: 'Edamame dorzuca dodatkowe 10 g pełnowartościowego białka i zdrowy błonnik.'
    },
    {
      id: 'meal-105',
      slug: 'salatka-sardynki-komosa-jajko',
      dish: 'salad',
      title: 'Sałatka Omega-3 z wędzonym pstrągiem, komosą ryżową i jajkiem na miękko',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 42,
      carbs: 38,
      fat: 20,
      fiber: 6,
      allergens: ['fish', 'eggs'],
      tags: ['Kolacja', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Pstrąg tęczowy wędzony filet', grams: 130, unit: 'g' },
        { name: 'Komosa ryżowa (sucha)', grams: 50, unit: 'g' },
        { name: 'Jajko na miękko (1 szt.) + rukola + pomidorki', grams: 170, unit: 'g' },
        { name: 'Oliwki + cytryna + musztarda dijon', grams: 45, unit: 'g' }
      ],
      steps: [
        'Ugotuj komosę ryżową (12 minut) i równolegle jajko na 6 minut na miękko.',
        'Rozłóż rukolę, ugotowaną komosę, porwane kawałki wędzonego pstrąga i pomidorki.',
        'Skrop sosem z cytryny, musztardy oraz oliwy i połóż przekrojone jajko.'
      ],
      tips: 'Potężna dawka kwasów EPA/DHA wspierających regenerację układu nerwowego i stawów.'
    },
    {
      id: 'meal-106',
      slug: 'gnocchi-kurczak-szpinak-mozarella',
      dish: 'pasta',
      title: 'Zapiekanka z kluseczek Gnocchi, kurczaka i mozzarelli light w pomidorach',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 595,
      protein: 49,
      carbs: 69,
      fat: 12,
      fiber: 6,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Masa', 'Na ciepło'],
      ingredients: [
        { name: 'Kluseczki Gnocchi ziemniaczane świeże', grams: 220, unit: 'g' },
        { name: 'Polędwiczki z kurczaka', grams: 165, unit: 'g' },
        { name: 'Passata pomidorowa z czosnkiem i bazylią', grams: 180, unit: 'g' },
        { name: 'Mozzarella light kulka', grams: 65, unit: 'g' }
      ],
      steps: [
        'Podsmaż pokrojone polędwiczki z kurczaka na głębokiej patelni żaroodpornej.',
        'Dodaj passatę pomidorową, zioła prowansalskie oraz surowe gnocchi; gotuj 4 minuty w sosie.',
        'Posyp na wierzchu porwaną mozzarellą light i wstaw pod grill piekarnika na 4 minuty aż się stopi.'
      ],
      tips: 'Zrobione na jednej patelni — minimum zmywania i rewelacyjny smak.'
    },
    {
      id: 'meal-107',
      slug: 'kefir-bowl-granola-borowki-wpc',
      dish: 'skyr',
      title: 'Miska probiotyczna z kefiru proteinowego, granoli bez cukru i kiwi',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 390,
      protein: 32,
      carbs: 46,
      fat: 8,
      fiber: 7,
      allergens: ['gluten', 'lactose'],
      tags: ['Szybkie', 'Wegetariańskie', 'Na zimno'],
      ingredients: [
        { name: 'Kefir proteinowy naturalny', grams: 330, unit: 'g' },
        { name: 'Granola chrupiąca bez cukru', grams: 45, unit: 'g' },
        { name: 'Kiwi + borówki świeże', grams: 130, unit: 'g' },
        { name: 'Siemię lniane mielone', grams: 10, unit: 'g' }
      ],
      steps: [
        'Wlej gęsty kefir do miski i wymieszaj ze świeżo zmielonym siemieniem lnianym.',
        'Wsyp na połowę miski chrupiącą granolę, a obok ułóż plastry kiwi oraz borówki.'
      ],
      tips: 'Naturalne kultury bakterii kefiru + enzymy kiwi dbają o wzorowe trawienie na masie.'
    },
    {
      id: 'meal-108',
      slug: 'kaczka-batat-czerwona-kapusta',
      dish: 'chicken',
      title: 'Pierś z kaczki bez skóry z rozmarynem, pieczonym batatem i kapustą',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Średni',
      servings: 1,
      kcal: 540,
      protein: 41,
      carbs: 54,
      fat: 16,
      fiber: 9,
      allergens: [],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Pierś z kaczki bez skóry (chuda)', grams: 170, unit: 'g' },
        { name: 'Bataty w kostkę z rozmarynem', grams: 240, unit: 'g' },
        { name: 'Modra / czerwona kapusta z jabłkiem duszona', grams: 180, unit: 'g' },
        { name: 'Żurawina + oliwa', grams: 25, unit: 'g' }
      ],
      steps: [
        'Przypraw pierś z kaczki majerankiem, solą i rozmarynem; obsmaż po 3.5 minuty na stronę, dopiecz 6 minut w piekarniku.',
        'Upiecz kostki batata obok kaczki w 200°C.',
        'Daj mięsu odpocząć 4 minuty przed pokrojeniem w plastry i podaj z czerwoną kapustą.'
      ],
      tips: 'Bez tłustej skóry kaczka ma profil makro zbliżony do wołowiny przy masie żelaza.'
    },
    {
      id: 'meal-109',
      slug: 'kanapki-bresaola-ciabatta-hummus',
      dish: 'toast',
      title: 'Włoska Ciabatta z wołowiną Bresaola, hummusem i suszonym pomidorem',
      category: 'dinner',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 470,
      protein: 34,
      carbs: 52,
      fat: 13,
      fiber: 6,
      allergens: ['gluten'],
      tags: ['Kolacja', 'Szybkie', 'Bez laktozy'],
      ingredients: [
        { name: 'Bułka Ciabatta z oliwą', grams: 90, unit: 'g' },
        { name: 'Bresaola wołowa w plastrach', grams: 65, unit: 'g' },
        { name: 'Hummus klasyczny', grams: 50, unit: 'g' },
        { name: 'Rukola + suszone pomidory z zalewy (odsączone)', grams: 70, unit: 'g' }
      ],
      steps: [
        'Przekrój chrupiącą ciabattę i lekko podpiecz na suchej patelni grillowej.',
        'Posmaruj obie połówki hummusem, ułóż rukolę, paski suszonych pomidorów i plastry bresaoli.'
      ],
      tips: 'Bresaola ma ponad 30 g białka i zaledwie 2 g tłuszczu na 100 g produktu.'
    },
    {
      id: 'meal-110',
      slug: 'omlet-biszkoptowy-banan-borowki',
      dish: 'pancake',
      title: 'Wysoki omlet biszkoptowy na pianie z wiórkami i sosem proteinowym',
      category: 'breakfast',
      prepMinutes: 14,
      difficulty: 'Średni',
      servings: 1,
      kcal: 485,
      protein: 39,
      carbs: 48,
      fat: 13,
      fiber: 4,
      allergens: ['eggs', 'gluten', 'lactose'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na słodko', 'Na ciepło'],
      ingredients: [
        { name: 'Jaja całe (2 szt.) + 100g białek', grams: 205, unit: 'g' },
        { name: 'Mąka pszenna / orkiszowa + proszek', grams: 35, unit: 'g' },
        { name: 'Skyr waniliowy + odżywka (polewa)', grams: 145, unit: 'g' },
        { name: 'Banan + borówki', grams: 120, unit: 'g' }
      ],
      steps: [
        'Oddziel żółtka od białek; ubij białka na sztywną pianę ze szczyptą soli.',
        'Wmieszaj delikatnie łyżką żółtka oraz mąkę, wylej na rozgrzaną patelnię pod przykrywką na 7 minut na małym ogniu.',
        'Przewróć delikatnie lub złóż na pół i podaj ze skyrem oraz owocami.'
      ],
      tips: 'Ubicie białek daje objętość puszystego biszkoptu bez grama oleju.'
    },
    {
      id: 'meal-111',
      slug: 'makaron-krewetki-cukinia-cytryna',
      dish: 'pasta',
      title: 'Spaghetti aglio e olio z krewetkami, cukinią i chilli',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 42,
      carbs: 62,
      fat: 10,
      fiber: 6,
      allergens: ['gluten', 'fish'],
      tags: ['Kolacja', 'Białko 40g+', 'Bez laktozy', 'Szybkie'],
      ingredients: [
        { name: 'Spaghetti pszenne durum (suche)', grams: 75, unit: 'g' },
        { name: 'Krewetki królewskie obrane', grams: 170, unit: 'g' },
        { name: 'Cukinia w półplasterki + czosnek + natka', grams: 160, unit: 'g' },
        { name: 'Oliwa z oliwek + skórka z cytryny + chili', grams: 10, unit: 'g' }
      ],
      steps: [
        'Ugotuj spaghetti al dente.',
        'Na patelni na oliwie podsmaż krótko plastry czosnku z chili, dorzuć cukinię i krewetki (2-3 minuty).',
        'Wrzuć makaron z odrobiną wody z garnka, obficie posyp posiekaną natką pietruszki i skórką z cytryny.'
      ],
      tips: 'Lekki, ekspresowy klasyk bez grama ciężkich sosów.'
    },
    {
      id: 'meal-112',
      slug: 'jaglanka-mus-truskawkowy-migdaly',
      dish: 'oats',
      title: 'Kremowa jaglanka bezglutenowa na mleku roślinnym z musem truskawkowym',
      category: 'breakfast',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 32,
      carbs: 65,
      fat: 11,
      fiber: 6,
      allergens: ['nuts'],
      tags: ['Śniadanie', 'Bez glutenu', 'Bez laktozy', 'Wegetariańskie', 'Na słodko'],
      ingredients: [
        { name: 'Płatki jaglane lub kasza jaglana', grams: 60, unit: 'g' },
        { name: 'Napój sojowy wysokobiałkowy + izolat roślinny / WPI', grams: 245, unit: 'g' },
        { name: 'Truskawki mrożone zblendowane', grams: 150, unit: 'g' },
        { name: 'Płatki migdałów prażone', grams: 15, unit: 'g' }
      ],
      steps: [
        'Zagotuj płatki jaglane w napoju sojowym przez 5 minut na małym ogniu.',
        'Zdejmij z ognia, wmieszaj odżywkę białkową na gładki budyń.',
        'Polej musem truskawkowym i posyp prażonymi płatkami migdałowymi.'
      ],
      tips: '100% bezglutenowe i alkalizujące śniadanie.'
    },
    {
      id: 'meal-113',
      slug: 'tempeh-teriyaki-komosa-brokul',
      dish: 'vegan',
      title: 'Chrupiący Tempeh Teriyaki z komosą ryżową, brokułem i sezamem',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 35,
      carbs: 58,
      fat: 18,
      fiber: 11,
      allergens: ['soy'],
      tags: ['Obiad', 'Wegetariańskie', 'Bez glutenu', 'Bez laktozy', 'Meal Prep'],
      ingredients: [
        { name: 'Tempeh sojowy naturalny w plastry', grams: 140, unit: 'g' },
        { name: 'Komosa ryżowa (sucha)', grams: 60, unit: 'g' },
        { name: 'Brokuł gotowany na parze', grams: 180, unit: 'g' },
        { name: 'Sos teriyaki + olej sezamowy + sezam', grams: 35, unit: 'g' }
      ],
      steps: [
        'Ugotuj komosę ryżową i brokuła.',
        'Pokrój tempeh w cienkie trójkąty, podsmaż na patelni na złoto i na koniec wlej sos teriyaki aby pokrył glazurą.',
        'Podaj na komosie z brokułem skropionym odrobiną oleju sezamowego i posyp sezamem.'
      ],
      tips: 'Tempeh jako sfermentowana soja jest bardzo łagodny dla jelit i ma 20 g białka na 100 g.'
    },
    {
      id: 'meal-114',
      slug: 'deser-proteinowy-tiramisu-skyr',
      dish: 'skyr',
      title: 'Fit Tiramisu w słoiczku: Biszkopty, espresso i krem mascarpone-skyr',
      category: 'snack',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 415,
      protein: 33,
      carbs: 38,
      fat: 14,
      fiber: 2,
      allergens: ['gluten', 'lactose', 'eggs'],
      tags: ['Deser Fit', 'Szybkie', 'Wegetariańskie', 'Meal Prep'],
      ingredients: [
        { name: 'Skyr naturalny lub waniliowy', grams: 200, unit: 'g' },
        { name: 'Mascarpone (1 łyżka dla autentycznego smaku)', grams: 28, unit: 'g' },
        { name: 'Biszkopty podłużne (4 szt.) + mocne espresso', grams: 80, unit: 'g' },
        { name: 'Odżywka waniliowa + kakao do oprószenia', grams: 22, unit: 'g' }
      ],
      steps: [
        'Zmiksuj skyr z łyżką mascarpone, odżywką waniliową i słodzikiem na gęsty krem.',
        'Maczaj na sekundę biszkopty w zimnym espresso i układaj warstwami na przemian z kremem w słoiczku.',
        'Wierzch oprósz obficie ciemnym kakao.'
      ],
      tips: 'Łyżka mascarpone w połączeniu ze skyrem wiernie oddaje włoski oryginał przy 3x większej ilości białka.'
    },
    {
      id: 'meal-115',
      slug: 'grill-steki-antrykot-szparagi-ziemniak',
      dish: 'beef',
      title: 'Stek z antrykotu wołowego z zielonymi szparagami i pieczonym ziemniakiem',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Średni',
      servings: 1,
      kcal: 615,
      protein: 47,
      carbs: 48,
      fat: 25,
      fiber: 6,
      allergens: ['lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Masa'],
      ingredients: [
        { name: 'Antrykot wołowy stek (wysoki)', grams: 190, unit: 'g' },
        { name: 'Ziemniaki młode pieczone', grams: 260, unit: 'g' },
        { name: 'Szparagi zielone z czosnkiem', grams: 160, unit: 'g' },
        { name: 'Masło z rozmarynem (do polania po smażeniu)', grams: 8, unit: 'g' }
      ],
      steps: [
        'Wyjmij stek 20 min wcześniej, osusz ręcznikiem i rozgrzej patelnię żeliwną do bardzo wysokiej temperatury.',
        'Smaż stek po 2.5 minuty na stronę (medium rare), pod koniec wrzuć łyżeczkę masła z rozmarynem i ząbek czosnku.',
        'Na tej samej patelni obsmaż 3 minuty szparagi i podaj z ziemniakami po 5 min odpoczynku mięsa.'
      ],
      tips: 'Odpoczynek steka na desce przez 5 minut zatrzymuje soki wewnątrz włókien.'
    },
    {
      id: 'meal-116',
      slug: 'chłodnik-litewski-skyr-jajko-ziemniaki',
      dish: 'salad',
      title: 'Chłodnik białkowy na skyrze i maślance z 2 jajkami i młodymi ziemniakami',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 455,
      protein: 37,
      carbs: 50,
      fat: 11,
      fiber: 6,
      allergens: ['lactose', 'eggs'],
      tags: ['Kolacja', 'Bez glutenu', 'Wegetariańskie', 'Redukcja', 'Na zimno'],
      ingredients: [
        { name: 'Skyr naturalny + kefir / maślanka', grams: 280, unit: 'g' },
        { name: 'Buraki gotowane starte + ogórek + rzodkiewka + koper', grams: 250, unit: 'g' },
        { name: 'Jajka ugotowane na twardo (2 szt.)', grams: 110, unit: 'g' },
        { name: 'Młode ziemniaki z wody', grams: 180, unit: 'g' }
      ],
      steps: [
        'Wymieszaj kefir ze skyrem, tartym buraczkiem, pokrojonym ogórkiem, rzodkiewką, obfitą ilością koperku i sokiem z cytryny.',
        'Dopraw solą, pieprzem i wstaw na chwilę do schłodzenia.',
        'Podaj z połówkami jajek w misce i ciepłymi młodymi ziemniaczkami obok.'
      ],
      tips: 'Orzeźwiający letni obiad lub kolacja dająca niesamowitą sytość.'
    },
    {
      id: 'meal-117',
      slug: 'makaron-z-pulpecikami-indyk-sos-pomidorowy',
      dish: 'pasta',
      title: 'Klopsiki z indyka w ziołowym sosie pomidorowym ze spaghetti',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 47,
      carbs: 65,
      fat: 11,
      fiber: 8,
      allergens: ['gluten'],
      tags: ['Obiad', 'Białko 40g+', 'Meal Prep', 'Bez laktozy'],
      ingredients: [
        { name: 'Mielone z piersi indyka chude', grams: 170, unit: 'g' },
        { name: 'Spaghetti pełnoziarniste (suche)', grams: 75, unit: 'g' },
        { name: 'Passata pomidorowa z bazylią i czosnkiem', grams: 220, unit: 'g' },
        { name: 'Pietruszka świeża + parmezan', grams: 25, unit: 'g' }
      ],
      steps: [
        'Wymieszaj mięso z indyka z posiekaną natką, czosnkiem granulowanym oraz solą i utocz małe klopsiki.',
        'Podsmaż klopsiki z wierzchu, wlej passatę pomidorową i duś 12 minut pod przykryciem.',
        'Podaj z ugotowanym al dente makaronem pełnoziarnistym.'
      ],
      tips: 'Miękkie pulpety doskonale trzymają soczystość nawet w trzecim dniu w lodówce.'
    },
    {
      id: 'meal-118',
      slug: 'omlet-snickers-banan-kakao',
      dish: 'pancake',
      title: 'Czekoladowy Omlet Fit z bananem i kremem z masła orzechowego',
      category: 'breakfast',
      prepMinutes: 11,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 535,
      protein: 37,
      carbs: 51,
      fat: 19,
      fiber: 7,
      allergens: ['eggs', 'gluten', 'nuts', 'lactose'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na słodko', 'Na ciepło'],
      ingredients: [
        { name: 'Jaja (3 szt.) + kakao ciemne', grams: 170, unit: 'g' },
        { name: 'Płatki owsiane mielone', grams: 35, unit: 'g' },
        { name: 'Banan w plastrach + skyr waniliowy', grams: 170, unit: 'g' },
        { name: 'Masło orzechowe 100%', grams: 16, unit: 'g' }
      ],
      steps: [
        'Zblenduj jajka, płatki, kakao i odrobinę proszku do pieczenia.',
        'Smaż pod przykryciem 5 minut aż omlet wyrośnie.',
        'Przełóż plasterkami banana, skyrem i polej rozrzedzonym wodą masłem orzechowym.'
      ],
      tips: 'Rozrzedzenie masła orzechowego 2 łyżeczkami ciepłej wody podwaja jego objętość.'
    },
    {
      id: 'meal-119',
      slug: 'koktajl-malinowy-sernik-skyr',
      dish: 'shake',
      title: 'Koktajl Sernik Malinowy na bazie skyru, WPC i płatków jaglanych',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 420,
      protein: 42,
      carbs: 48,
      fat: 5,
      fiber: 6,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Białko 40g+', 'Szybkie', 'Bez glutenu'],
      ingredients: [
        { name: 'Skyr waniliowy / naturalny', grams: 180, unit: 'g' },
        { name: 'WPC Wanilia / Śmietanka', grams: 25, unit: 'g' },
        { name: 'Maliny świeże lub mrożone', grams: 130, unit: 'g' },
        { name: 'Płatki jaglane błyskawiczne + mleko 0.5%', grams: 175, unit: 'g' }
      ],
      steps: [
        'Wrzuć wszystkie składniki do kielicha blendera i zmiksuj 45 sekund na gładki shake.',
        'Przelej do bidonu i zabierz ze sobą po treningu.'
      ],
      tips: 'Płatki jaglane rozmiękają błyskawicznie w przeciwieństwie do twardych płatków owsianych.'
    },
    {
      id: 'meal-120',
      slug: 'kurczak-teriyaki-udon-bok-choy',
      dish: 'noodles',
      title: 'Stir-Fry Teriyaki z polędwiczkami z kurczaka, warzywami i udonem',
      category: 'lunch',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 555,
      protein: 47,
      carbs: 66,
      fat: 9,
      fiber: 6,
      allergens: ['gluten', 'soy'],
      tags: ['Obiad', 'Białko 40g+', 'Szybkie', 'Bez laktozy'],
      ingredients: [
        { name: 'Polędwiczki z kurczaka', grams: 175, unit: 'g' },
        { name: 'Makaron Udon próżniowy', grams: 200, unit: 'g' },
        { name: 'Papryka czerwona + cukinia + cebula', grams: 180, unit: 'g' },
        { name: 'Sos teriyaki + olej sezamowy + imbir', grams: 35, unit: 'g' }
      ],
      steps: [
        'Obsmaż paski kurczaka na dużym ogniu, dodaj pokrojoną paprykę i cukinię.',
        'Wrzuć udon z paczki, podlej 3 łyżkami wody i sosem teriyaki.',
        'Mieszaj energicznie 3 minuty do obtoczenia glazurą.'
      ],
      tips: 'Cały obiad powstaje w jednym woku w niecały kwadrans.'
    },
    {
      id: 'meal-121',
      slug: 'tosty-tunczyk-awokado-chleb-zytni',
      dish: 'toast',
      title: 'Pastowane grzanki żytnie z tuńczykiem, awokado i ogórkiem kiszonym',
      category: 'dinner',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 470,
      protein: 40,
      carbs: 41,
      fat: 15,
      fiber: 9,
      allergens: ['gluten', 'fish'],
      tags: ['Kolacja', 'Białko 40g+', 'Szybkie', 'Bez laktozy'],
      ingredients: [
        { name: 'Chleb żytni razowy na zakwasie', grams: 95, unit: 'g' },
        { name: 'Tuńczyk z puszki w sosie własnym', grams: 130, unit: 'g' },
        { name: 'Awokado dojrzałe rozgniecione', grams: 65, unit: 'g' },
        { name: 'Ogórek kiszony + cebulka + musztarda', grams: 80, unit: 'g' }
      ],
      steps: [
        'Rozgnieć awokado widelcem, dodaj odcedzonego tuńczyka, pokrojonego kiszonego ogórka i łyżeczkę musztardy.',
        'Nałóż pastę na przypieczone chrupiące kromki żytniego chleba.'
      ],
      tips: 'Awokado z musztardą zastępuje klasyczny majonez przy masie potasu i błonnika.'
    },
    {
      id: 'meal-122',
      slug: 'miska-morszczuk-ziemniaki-kiszona',
      dish: 'fish',
      title: 'Pieczony morszczuk w cytrynie z młodymi ziemniakami i surówką z kiszonej',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 430,
      protein: 41,
      carbs: 48,
      fat: 7,
      fiber: 7,
      allergens: ['fish'],
      tags: ['Obiad', 'Redukcja', 'Białko 40g+', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Morszczuk / Mintaj filet biały', grams: 220, unit: 'g' },
        { name: 'Ziemniaki gotowane', grams: 260, unit: 'g' },
        { name: 'Kapusta kiszona surowa z jabłkiem i marchewką', grams: 160, unit: 'g' },
        { name: 'Oliwa lniana / z oliwek do surówki', grams: 6, unit: 'g' }
      ],
      steps: [
        'Skrop filety białej ryby sokiem z cytryny, dopraw koperkiem i piecz 14 min w 190°C.',
        'Ugotuj ziemniaki i podaj ze świeżą surówką z kiszonej kapusty polaną odrobiną oleju.'
      ],
      tips: 'Jedno z najlepszych dań redukcyjnych — aż 220g białej ryby za jedyne ~170 kcal.'
    },
    {
      id: 'meal-123',
      slug: 'go-active-bowl-karmel-gruszka-migdaly',
      dish: 'skyr',
      title: 'Ekspresowy deser proteinowy: Pudding karmelowy, gruszka, orkisz i migdały',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 365,
      protein: 27,
      carbs: 39,
      fat: 10,
      fiber: 6,
      allergens: ['lactose', 'nuts', 'gluten'],
      tags: ['Deser Fit', 'Szybkie', 'Wegetariańskie', 'Redukcja'],
      ingredients: [
        { name: 'Pudding proteinowy słony karmel (gotowy)', grams: 200, unit: 'g' },
        { name: 'Gruszka soczysta pokrojona', grams: 150, unit: 'g' },
        { name: 'Granola chrupiąca bez cukru', grams: 25, unit: 'g' },
        { name: 'Migdały prażone', grams: 12, unit: 'g' }
      ],
      steps: [
        'Przełóż pudding do miseczki, ułóż na wierzchu pokrojoną gruszkę i posyp granolą oraz migdałami.'
      ],
      tips: 'Zero gotowania — świetna przekąska do pracy czy szkoły.'
    },
    {
      id: 'meal-124',
      slug: 'jajecznica-szpinak-feta-grahamka',
      dish: 'eggs',
      title: 'Kremowa jajecznica ze szpinakiem i fetą + bułka grahamka',
      category: 'breakfast',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 510,
      protein: 34,
      carbs: 36,
      fat: 24,
      fiber: 6,
      allergens: ['eggs', 'lactose', 'gluten'],
      tags: ['Śniadanie', 'Szybkie', 'Wegetariańskie', 'Na ciepło'],
      ingredients: [
        { name: 'Jaja całe (3 szt.) + 70g białek', grams: 235, unit: 'g' },
        { name: 'Ser feta + szpinak baby', grams: 110, unit: 'g' },
        { name: 'Bułka grahamka świeża', grams: 70, unit: 'g' },
        { name: 'Pomidor malinowy ze szczypiorkiem', grams: 130, unit: 'g' }
      ],
      steps: [
        'Podsmaż na patelni liście szpinaku aż zwiędną, zmniejsz ogień i wlej jajka z białkami.',
        'Pod sam koniec wmieszaj pokruszoną fetę i podaj z ciepłą grahamką i pomidorem.'
      ],
      tips: 'Feta rozpuszcza się lekko w gorących jajkach, naturalnie je soląc.'
    },
    {
      id: 'meal-125',
      slug: 'tortilla-protein-gyros-indyk-halloumi',
      dish: 'wrap',
      title: 'Wrap z tortilli proteinowej z chudym indykiem i grillowanym halloumi light',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 540,
      protein: 56,
      carbs: 32,
      fat: 19,
      fiber: 9,
      allergens: ['gluten', 'lactose'],
      tags: ['Kolacja', 'Białko 40g+', 'Low-Carb'],
      ingredients: [
        { name: 'Tortilla wysokobiałkowa', grams: 62, unit: 'g' },
        { name: 'Pierś z indyka gyros', grams: 140, unit: 'g' },
        { name: 'Ser Halloumi grillowy Light plastry', grams: 45, unit: 'g' },
        { name: 'Mix sałat + pomidor + ogórek + sos tzatziki', grams: 160, unit: 'g' }
      ],
      steps: [
        'Zgrilluj paski indyka i cienkie plastry halloumi light na suchej patelni grillowej.',
        'Rozłóż na tortilli białkowej z warzywami i sosem tzatziki, zwiń ciasno i opiecz przez minutę.'
      ],
      tips: 'Aż 56 g białka w jednym zawiniętym wrapie o niskiej zawartości węglowodanów.'
    },
    {
      id: 'meal-126',
      slug: 'placki-jablkowe-ser-homogenizowany',
      dish: 'pancake',
      title: 'Puszyste placuszki z tartym jabłkiem na serku homogenizowanym',
      category: 'breakfast',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 36,
      carbs: 64,
      fat: 9,
      fiber: 6,
      allergens: ['gluten', 'lactose', 'eggs'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na słodko'],
      ingredients: [
        { name: 'Serek homogenizowany naturalny / proteinowy', grams: 200, unit: 'g' },
        { name: 'Jajko + mąka orkiszowa', grams: 115, unit: 'g' },
        { name: 'Jabłko starte na grubych oczkach + cynamon', grams: 140, unit: 'g' },
        { name: 'Skyr waniliowy / erytrytol do podania', grams: 60, unit: 'g' }
      ],
      steps: [
        'Wymieszaj serek, jajko, mąkę, cynamon, szczyptę proszku i odciśnięte starte jabłko.',
        'Smaż na małym ogniu małe placuszki po 2.5 minuty z każdej strony.'
      ],
      tips: 'Serek białkowy sprawia, że placki nie wysychają i są miękkie nawet na zimno.'
    },
    {
      id: 'meal-127',
      slug: 'gulasz-wolowy-klasyczny-pęczak-ogorek',
      dish: 'beef',
      title: 'Klasyczny gulasz wołowy z papryką, kaszą pęczak i ogórkiem kiszonym',
      category: 'lunch',
      prepMinutes: 35,
      difficulty: 'Średni',
      servings: 1,
      kcal: 580,
      protein: 45,
      carbs: 59,
      fat: 16,
      fiber: 9,
      allergens: ['gluten'],
      tags: ['Obiad', 'Białko 40g+', 'Meal Prep', 'Bez laktozy', 'Na ciepło'],
      ingredients: [
        { name: 'Łopatka wołowa chuda w kostkę', grams: 185, unit: 'g' },
        { name: 'Kasza pęczak (sucha)', grams: 75, unit: 'g' },
        { name: 'Papryka czerwona + cebula + przecier pomidorowy', grams: 180, unit: 'g' },
        { name: 'Ogórki kiszone + majeranek + wędzona papryka', grams: 110, unit: 'g' }
      ],
      steps: [
        'Obsmaż mocno kostki wołowiny na dużym ogniu, następnie zalej bulionem i duś z liściem laurowym i zielem do miękkości.',
        'Dodaj paprykę i koncentrat pomidorowy, zredukuj sos i podaj z kaszą pęczak i ogórkiem.'
      ],
      tips: 'Gulasz wołowy zyskuje pełnię smaku następnego dnia — świetny do pudełek na 3 dni.'
    },
    {
      id: 'meal-128',
      slug: 'szejk-maslo-laskowe-espresso-wpc',
      dish: 'shake',
      title: 'Kawa Mrożona Protein Mocha: Podwójne espresso, WPC, mleko i orzech laskowy',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 345,
      protein: 32,
      carbs: 22,
      fat: 13,
      fiber: 3,
      allergens: ['lactose', 'nuts'],
      tags: ['Koktajl', 'Szybkie', 'Przed treningiem', 'Bez glutenu'],
      ingredients: [
        { name: 'Podwójne schłodzone espresso + lód', grams: 90, unit: 'ml' },
        { name: 'Mleko 1.5% / bez laktozy', grams: 240, unit: 'ml' },
        { name: 'Odżywka czekoladowa / kawowa WPC', grams: 32, unit: 'g' },
        { name: 'Pasta z orzechów laskowych 100%', grams: 14, unit: 'g' }
      ],
      steps: [
        'Zblenduj espresso z zimnym mlekiem, lodem, odżywką i łyżeczką pasty laskowej na puszystą kawę frappé.'
      ],
      tips: 'Naturalny przedtreningowy kop z kofeiny i białka o smaku pralinowym.'
    },
    {
      id: 'meal-129',
      slug: 'makaron-kremowy-kurczak-kukurydza-curry',
      dish: 'pasta',
      title: 'Złocisty makaron z kurczakiem curry, kukurydzą i lekkim jogurtem greckim',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 560,
      protein: 47,
      carbs: 68,
      fat: 9,
      fiber: 6,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Szybkie', 'Meal Prep'],
      ingredients: [
        { name: 'Makaron świderki / fusilli (suchy)', grams: 75, unit: 'g' },
        { name: 'Pierś z kurczaka w kostkę z curry', grams: 165, unit: 'g' },
        { name: 'Kukurydza konserwowa + papryka żółta', grams: 130, unit: 'g' },
        { name: 'Jogurt grecki 0% / lekki + mleczko light', grams: 100, unit: 'g' }
      ],
      steps: [
        'Usmaż kurczaka przyprawionego żółtym curry i kurkumą, dorzuć kukurydzę i paprykę.',
        'Połącz makaron z patelnią poza ogniem i wmieszaj jogurt grecki lekki dla kremowego sosu.'
      ],
      tips: 'Nie gotuj jogurtu greckiego na dużym ogniu, aby sos pozostał aksamitny.'
    },
    {
      id: 'meal-130',
      slug: 'zestaw-tatar-wolowy-jajko-chleb-zytni',
      dish: 'beef',
      title: 'Klasyczny Tatar Wołowy z żółtkiem, korniszonem i grzankami żytnimi',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 44,
      carbs: 36,
      fat: 18,
      fiber: 6,
      allergens: ['eggs', 'gluten'],
      tags: ['Kolacja', 'Białko 40g+', 'Bez laktozy', 'Szybkie'],
      ingredients: [
        { name: 'Polędwica / ligawa wołowa siekana chuda', grams: 180, unit: 'g' },
        { name: 'Żółtko jajka + łyżeczka oliwy', grams: 28, unit: 'g' },
        { name: 'Ogórek kiszony, marynowane pieczarki, szalotka', grams: 90, unit: 'g' },
        { name: 'Chleb żytni na zakwasie (2 kromki)', grams: 75, unit: 'g' }
      ],
      steps: [
        'Wymieszaj świeże siekane mięso wołowe z łyżką zimnej wody, oliwą, musztardą, solą i pieprzem.',
        'Uformuj krążek, zrób wgłębienie na surowe żółtko i otocz posiekanymi dodatkami oraz pieczywem.'
      ],
      tips: 'Kupuj wyłącznie wołowinę paczkowaną z pewnego źródła dedykowaną na tatar.'
    },
    {
      id: 'meal-131',
      slug: 'budyn-jaglany-kokosowy-borowki',
      dish: 'oats',
      title: 'Białkowy budyń jaglany bez cukru z borówkami i wiórkami',
      category: 'breakfast',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 505,
      protein: 35,
      carbs: 66,
      fat: 10,
      fiber: 6,
      allergens: ['lactose'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Bez glutenu', 'Na słodko'],
      ingredients: [
        { name: 'Kasza jaglana (przepłukana we wrzątku)', grams: 60, unit: 'g' },
        { name: 'Mleko 1.5% + izolat waniliowy', grams: 245, unit: 'g' },
        { name: 'Borówki amerykańskie', grams: 110, unit: 'g' },
        { name: 'Wiórki kokosowe + erytrytol', grams: 15, unit: 'g' }
      ],
      steps: [
        'Przelej kaszę jaglaną wrzątkiem na sitku, następnie ugotuj ją na miękko w mleku przez 13 min.',
        'Zblenduj z odżywką waniliową na idealnie gładki budyń i posyp borówkami oraz kokosem.'
      ],
      tips: 'Przepłukanie jaglanki wrzątkiem całkowicie usuwa goryczkę.'
    },
    {
      id: 'meal-132',
      slug: 'salatka-grecka-grillowany-kurczak-grzanki',
      dish: 'salad',
      title: 'Sałatka Grecka Fit z grillowanym kurczakiem, fetą i oliwkami Kalamata',
      category: 'dinner',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 485,
      protein: 45,
      carbs: 28,
      fat: 20,
      fiber: 5,
      allergens: ['lactose', 'gluten'],
      tags: ['Kolacja', 'Białko 40g+', 'Szybkie', 'Na zimno'],
      ingredients: [
        { name: 'Pierś z kurczaka grillowana w ziołach', grams: 155, unit: 'g' },
        { name: 'Ser feta prawdziwa + oliwki Kalamata', grams: 70, unit: 'g' },
        { name: 'Pomidor, ogórek, papryka zielona, czerwona cebula', grams: 250, unit: 'g' },
        { name: 'Grzanki z grahamki / bagietki + oliwa + oregano', grams: 50, unit: 'g' }
      ],
      steps: [
        'Pokrój warzywa na duże kawałki w stylu greckim, posyp obficie suszonym oregano i skrop oliwą.',
        'Dodaj plastry ciepłego kurczaka, kawałek fety, oliwki i chrupiące grzanki obok.'
      ],
      tips: 'Wysoka podaż warzyw i oliwek robi lekką, lecz bardzo sycącą kolację.'
    },
    {
      id: 'meal-133',
      slug: 'miska-soczewica-pomidory-jajo-w-koszulce',
      dish: 'vegan',
      title: 'Szakszuka Fit z czerwoną soczewicą, pomidorami i 3 jajkami',
      category: 'breakfast',
      prepMinutes: 16,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 510,
      protein: 34,
      carbs: 48,
      fat: 18,
      fiber: 11,
      allergens: ['eggs', 'gluten'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na ciepło'],
      ingredients: [
        { name: 'Soczewica czerwona sucha', grams: 45, unit: 'g' },
        { name: 'Passata pomidorowa + papryka + czosnek + kumin', grams: 240, unit: 'g' },
        { name: 'Jaja całe (3 szt.)', grams: 165, unit: 'g' },
        { name: 'Bułka orkiszowa / pita do maczania', grams: 50, unit: 'g' }
      ],
      steps: [
        'Ugotuj soczewicę w pomidorowej passacie z kuminem i papryką przez 8 minut na gęstą bazę.',
        'Zrób 3 dołki na patelni, wbij jajka i przykryj pokrywką na 4 minuty aż białko się zetnie.'
      ],
      tips: 'Dodatek soczewicy do klasycznej szakszuki dorzuca ponad 11g białka i masę błonnika.'
    },
    {
      id: 'meal-134',
      slug: 'kotleciki-z-indyka-marchewka-groszek-ziemniaki',
      dish: 'chicken',
      title: 'Polskie pulpeciki w sosie koperkowym skyr z ziemniakami i groszkiem',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 525,
      protein: 47,
      carbs: 62,
      fat: 8,
      fiber: 7,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Redukcja', 'Meal Prep'],
      ingredients: [
        { name: 'Filet z indyka mielony', grams: 175, unit: 'g' },
        { name: 'Ziemniaki gotowane', grams: 260, unit: 'g' },
        { name: 'Bulion + jogurt grecki 0% / skyr + świeży koperek + mąka', grams: 140, unit: 'g' },
        { name: 'Marchewka z groszkiem (mrożona na parze)', grams: 150, unit: 'g' }
      ],
      steps: [
        'Uformuj kulki z mięsa indyczego i ugotuj bezpośrednio w gorącym bulionie przez 12 minut.',
        'Zahartuj jogurt ze skrobią/mąką z wywarem, wrzuć pęczek posiekanego koperku i połącz z ziemniakami i marchewką.'
      ],
      tips: 'Domowy smak dzieciństwa z odchudzoną, wysokobiałkową bazą.'
    },
    {
      id: 'meal-135',
      slug: 'protein-toast-serek-wiejski-miod-orzechy',
      dish: 'toast',
      title: 'Słodkie grzanki białkowe z ciepłym serkiem wiejskim, jabłkiem i orzechami',
      category: 'snack',
      prepMinutes: 8,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 455,
      protein: 29,
      carbs: 54,
      fat: 13,
      fiber: 7,
      allergens: ['gluten', 'lactose', 'nuts'],
      tags: ['Szybkie', 'Wegetariańskie', 'Na słodko'],
      ingredients: [
        { name: 'Chleb orkiszowy lub tostowy pełnoziarnisty (2 kromki)', grams: 70, unit: 'g' },
        { name: 'Serek wiejski lekki', grams: 200, unit: 'g' },
        { name: 'Jabłko pokrojone z cynamonem', grams: 120, unit: 'g' },
        { name: 'Miód + orzechy pekan / włoskie', grams: 25, unit: 'g' }
      ],
      steps: [
        'Tostuj chleb na chrupko, wyłóż serek wiejski, plasterki jabłka, posyp cynamonem, orzechami i skrop miodem.'
      ],
      tips: 'Ekspresowa alternatywa na słodką przekąskę gdy nie masz czasu gotować.'
    },
    {
      id: 'meal-136',
      slug: 'makaron-ryzowy-tofu-edamame-sezam',
      dish: 'vegan',
      title: 'Azjatycki bowl z wędzonym tofu, makaronem ryżowym, ogórkiem i sezamem',
      category: 'dinner',
      prepMinutes: 14,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 32,
      carbs: 62,
      fat: 14,
      fiber: 8,
      allergens: ['soy'],
      tags: ['Kolacja', 'Wegetariańskie', 'Bez glutenu', 'Bez laktozy', 'Szybkie'],
      ingredients: [
        { name: 'Tofu wędzone w kostkę', grams: 180, unit: 'g' },
        { name: 'Makaron ryżowy cienki', grams: 65, unit: 'g' },
        { name: 'Ogórek zielony + rzodkiewka + marchewka', grams: 160, unit: 'g' },
        { name: 'Sos sojowy tamari + olej sezamowy + tahini', grams: 30, unit: 'g' }
      ],
      steps: [
        'Namocz makaron ryżowy, a tofu pokrój w plastry i obsmaż bez tłuszczu na chrupiąco.',
        'Wymieszaj warzywa pokrojone w słupki z sosem z tahini, tamari i cytryny; połóż ciepłe tofu na wierzchu.'
      ],
      tips: 'Tahini tworzy kremową, zdrową glazurę roślinną na zimno.'
    },
    {
      id: 'meal-137',
      slug: 'pierogi-fit-twarog-waniliowe-borowki',
      dish: 'skyr',
      title: 'Proteinowe kluski leniwe twarogowe z masłem brązowym i borówkami',
      category: 'lunch',
      prepMinutes: 18,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 530,
      protein: 45,
      carbs: 58,
      fat: 12,
      fiber: 5,
      allergens: ['lactose', 'gluten', 'eggs'],
      tags: ['Obiad', 'Wegetariańskie', 'Białko 40g+', 'Na słodko'],
      ingredients: [
        { name: 'Twaróg chudy klinek', grams: 220, unit: 'g' },
        { name: 'Jajko + mąka orkiszowa / pszenna', grams: 125, unit: 'g' },
        { name: 'Skyr waniliowy do polania', grams: 80, unit: 'g' },
        { name: 'Borówki + erytrytol + cynamon', grams: 100, unit: 'g' }
      ],
      steps: [
        'Rozgnieć twaróg widelcem z jajkiem, mąką i szczyptą soli na miękkie ciasto.',
        'Zroluj wałeczki na podsypanym blacie, pokrój ukośne kopytka i wrzuć na wrzątek na 2 minuty po wypłynięciu.',
        'Podaj ciepłe ze skyrem waniliowym i borówkami.'
      ],
      tips: 'Klasyczne leniwe mogą mieć 45g białka i zero zbędnego cukru.'
    },
    {
      id: 'meal-138',
      slug: 'szejk-tropikalny-mango-wpi-kokos',
      dish: 'shake',
      title: 'Koktajl Mango Lassi Proteinowy na skyrze i kardamonie',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 345,
      protein: 37,
      carbs: 40,
      fat: 3,
      fiber: 3,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Bez glutenu', 'Redukcja'],
      ingredients: [
        { name: 'Mango dojrzałe / mrożone', grams: 180, unit: 'g' },
        { name: 'Skyr naturalny + woda/mleko 0.5%', grams: 220, unit: 'g' },
        { name: 'Odżywka waniliowa WPI', grams: 25, unit: 'g' },
        { name: 'Szczypta mielonego kardamonu + limonka', grams: 5, unit: 'g' }
      ],
      steps: [
        'Zmiksuj słodkie mango ze skyrem, odżywką i szczyptą kardamonu na indyjskie mango lassi.',
        'Podaj w wysokiej szklance ze słomką lub prosto do shakera.'
      ],
      tips: 'Szczypta kardamonu nadaje autentyczny restauracyjny aromat.'
    },
    {
      id: 'meal-139',
      slug: 'kanapka-rostbef-rukola-musztarda-pita',
      dish: 'wrap',
      title: 'Kieszonka Pita z pieczonym rostbefem, rukolą i sosem chrzanowym skyr',
      category: 'dinner',
      prepMinutes: 7,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 455,
      protein: 42,
      carbs: 45,
      fat: 10,
      fiber: 6,
      allergens: ['gluten', 'lactose'],
      tags: ['Kolacja', 'Białko 40g+', 'Szybkie'],
      ingredients: [
        { name: 'Chlebek Pita pełnoziarnisty', grams: 65, unit: 'g' },
        { name: 'Pieczony rostbef wołowy w cienkich plastrach', grams: 120, unit: 'g' },
        { name: 'Skyr naturalny + chrzan tarty (sos)', grams: 75, unit: 'g' },
        { name: 'Rukola + pomidorki koktajlowe + ogórek', grams: 120, unit: 'g' }
      ],
      steps: [
        'Wymieszaj skyr z łyżeczką tartego chrzanu oraz pieprzem.',
        'Podpiecz pitę 1 minutę, natnij i włóż sałatę z warzywami, chudymi plastrami rostbefu i sosem chrzanowym.'
      ],
      tips: 'Rostbef to kopalnia wysoko przyswajalnego żelaza hemowego i witaminy B12.'
    },
    {
      id: 'meal-140',
      slug: 'ryz-curry-krewetki-cukinia',
      dish: 'fish',
      title: 'Kremowe krewetki w czerwonym curry z mleczkiem kokosowym light i ryżem',
      category: 'lunch',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 38,
      carbs: 62,
      fat: 11,
      fiber: 5,
      allergens: ['fish'],
      tags: ['Obiad', 'Szybkie', 'Bez glutenu', 'Bez laktozy'],
      ingredients: [
        { name: 'Krewetki królewskie oczyszczone', grams: 185, unit: 'g' },
        { name: 'Mleczko kokosowe Light + czerwona pasta curry', grams: 170, unit: 'g' },
        { name: 'Cukinia + papryka + limonka', grams: 170, unit: 'g' },
        { name: 'Ryż jaśminowy (suchy)', grams: 65, unit: 'g' }
      ],
      steps: [
        'Przesmaż pastę curry na głębokiej patelni przez minutę, wlej mleczko light i wrzuć pokrojoną cukinię oraz paprykę.',
        'Po 5 minutach wrzuć krewetki i gotuj już tylko 3 minuty aż zróżowieją; wyciśnij sok z limonki i podaj z ryżem.'
      ],
      tips: 'Nie gotuj krewetek dłużej niż 3–4 minuty, aby pozostały delikatne i nie zrobiły się gumowate.'
    },
    {
      id: 'meal-141',
      slug: 'tost-egg-muffin-szynka-parmenska-brioszka',
      dish: 'eggs',
      title: 'Fit McMuffin Domowy na grahamce z jajkiem sadzonym, serem light i indykiem',
      category: 'breakfast',
      prepMinutes: 9,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 475,
      protein: 38,
      carbs: 40,
      fat: 17,
      fiber: 6,
      allergens: ['gluten', 'eggs', 'lactose'],
      tags: ['Śniadanie', 'Szybkie', 'Na ciepło'],
      ingredients: [
        { name: 'Bułka grahamka okrągła', grams: 70, unit: 'g' },
        { name: 'Jaja całe (2 szt.) sadzone na teflonie', grams: 110, unit: 'g' },
        { name: 'Polędwica / pierś z indyka grube plastry', grams: 80, unit: 'g' },
        { name: 'Ser Królewski Light + ketchup bez cukru', grams: 50, unit: 'g' }
      ],
      steps: [
        'Podpiecz połówki grahamki od środka na suchej patelni.',
        'Usmaż 2 jaja sadzone na minimalnym ogniu z przykryciem i lekko podsmaż plastry indyka.',
        'Złóż ciepłą kanapkę śniadaniową z plastrem sera light i ketchupem bez cukru.'
      ],
      tips: 'Mniej tłuszczu, a ponad 2x więcej białka od wersji drive-thru.'
    },
    {
      id: 'meal-142',
      slug: 'mus-czekoladowy-silken-tofu-kakao',
      dish: 'vegan',
      title: 'Wegański czekoladowy mus białkowy z kakao i malinami (bez cukru)',
      category: 'snack',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 345,
      protein: 27,
      carbs: 30,
      fat: 11,
      fiber: 8,
      allergens: ['soy'],
      tags: ['Deser Fit', 'Wegetariańskie', 'Bez glutenu', 'Bez laktozy', 'Szybkie'],
      ingredients: [
        { name: 'Tofu naturalne miękkie / jedwabiste', grams: 180, unit: 'g' },
        { name: 'Odżywka roślinna czekoladowa + kakao', grams: 28, unit: 'g' },
        { name: 'Syrop klonowy lub erytrytol + mleko roślinne', grams: 50, unit: 'g' },
        { name: 'Maliny świeże na wierzch', grams: 100, unit: 'g' }
      ],
      steps: [
        'Zblenduj tofu jedwabiste z ciemnym kakao, odżywką czekoladową, odrobiną napoju roślinnego i słodzikiem przez 60 sekund.',
        'Przelej do pucharka i udekoruj świeżymi malinami.'
      ],
      tips: 'Konsystencja jedwabistego musu restauracyjnego zupełnie bez śmietanki.'
    },
    {
      id: 'meal-143',
      slug: 'makaron-dorsz-brokul-cytryna',
      dish: 'pasta',
      title: 'Tagliatelle z dorszem, brokułami i sosem czosnkowo-cytrynowym',
      category: 'lunch',
      prepMinutes: 17,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 45,
      carbs: 62,
      fat: 8,
      fiber: 7,
      allergens: ['gluten', 'fish'],
      tags: ['Obiad', 'Białko 40g+', 'Redukcja', 'Bez laktozy'],
      ingredients: [
        { name: 'Tagliatelle durum / wstążki (suche)', grams: 75, unit: 'g' },
        { name: 'Dorsz atlantycki polędwica w kawałkach', grams: 185, unit: 'g' },
        { name: 'Brokuł różyczki + czosnek + skórka z cytryny', grams: 180, unit: 'g' },
        { name: 'Oliwa Extra Virgin + woda z makaronu', grams: 8, unit: 'g' }
      ],
      steps: [
        'Ugotuj makaron i w ostatnich 3 minutach wrzuć do tego samego garnka drobne różyczki brokuła.',
        'Na patelni przesmaż czosnek i kawałki dorsza przez 4 minuty, dodaj sok i skórkę z cytryny oraz makaron.'
      ],
      tips: 'Gotowanie brokuła razem z makaronem skraca czas i mycie garnków.'
    },
    {
      id: 'meal-144',
      slug: 'owsianka-piernikowa-sliwki-skyr',
      dish: 'oats',
      title: 'Owsianka Piernikowa z duszonymi śliwkami, cynamonem i orzechami włoskimi',
      category: 'breakfast',
      prepMinutes: 11,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 545,
      protein: 35,
      carbs: 66,
      fat: 14,
      fiber: 9,
      allergens: ['gluten', 'lactose', 'nuts'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na słodko', 'Na ciepło'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 60, unit: 'g' },
        { name: 'Skyr waniliowy + odżywka + przyprawa piernikowa', grams: 170, unit: 'g' },
        { name: 'Śliwki węgierki wydrylowane', grams: 150, unit: 'g' },
        { name: 'Orzechy włoskie łuskane', grams: 18, unit: 'g' }
      ],
      steps: [
        'Podduś pokrojone śliwki na dnie rondelka z przyprawą piernikową i cynamonem aż puszczą sok.',
        'Wsyp płatki, dolej wody i ugotuj kremową owsiankę; na końcu wymieszaj poza ogniem ze skyrem i orzechami.'
      ],
      tips: 'Aromat piernika świetnie komponuje się ze słodko-kwaśną śliwką.'
    },
    {
      id: 'meal-145',
      slug: 'bowl-pstrag-kasza-gryczana-burak',
      dish: 'fish',
      title: 'Polski Fit Bowl z wędzonym pstrągiem, kaszą gryczaną i tartym burakiem',
      category: 'dinner',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 490,
      protein: 39,
      carbs: 54,
      fat: 12,
      fiber: 8,
      allergens: ['fish', 'lactose'],
      tags: ['Kolacja', 'Szybkie', 'Bez glutenu', 'Meal Prep'],
      ingredients: [
        { name: 'Pstrąg wędzony bez skóry i ości', grams: 140, unit: 'g' },
        { name: 'Kasza gryczana biała niepalona (sucha)', grams: 65, unit: 'g' },
        { name: 'Buraki gotowane tarte + rukola', grams: 170, unit: 'g' },
        { name: 'Jogurt naturalny + tarty chrzan (sos)', grams: 60, unit: 'g' }
      ],
      steps: [
        'Ugotuj kaszę na sypko (lub użyj ugotowanej wcześniej z meal prepu).',
        'Wyłóż do miski kaszę, kawałki pstrąga, tarte buraczki i rukolę; polej ostrym sosem chrzanowym.'
      ],
      tips: 'Znakomity posiłek bogaty w azotany z buraków poprawiające przepływ krwi.'
    },
    {
      id: 'meal-146',
      slug: 'kulki-mocy-daktyle-wpc-kokos',
      dish: 'skyr',
      title: 'Kulki Mocy Proteinowe (Bez pieczenia): Daktyle, płatki owsiane, WPC i kakao',
      category: 'snack',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 395,
      protein: 27,
      carbs: 48,
      fat: 10,
      fiber: 7,
      allergens: ['gluten', 'lactose'],
      tags: ['Deser Fit', 'Szybkie', 'Meal Prep', 'Wegetariańskie'],
      ingredients: [
        { name: 'Płatki owsiane błyskawiczne', grams: 35, unit: 'g' },
        { name: 'Daktyle suszone namoczone', grams: 40, unit: 'g' },
        { name: 'Odżywka WPC czekolada + masło orzechowe', grams: 34, unit: 'g' },
        { name: 'Kakao + wiórki kokosowe do obtoczenia', grams: 12, unit: 'g' }
      ],
      steps: [
        'Zblenduj namoczone daktyle z płatkami owsianymi, odżywką WPC i łyżeczką masła orzechowego na plastyczną masę.',
        'Utocz 5 okrągłych kulek i obtocz je w kakao lub wiórkach kokosowych.'
      ],
      tips: 'Wytrzymują w pudełku nawet 7 dni — idealne przedtreningowe pralinki do torby na siłownię.'
    },
    {
      id: 'meal-147',
      slug: 'tosty-camembert-zurawina-chleb-zytni',
      dish: 'toast',
      title: 'Ciepłe grzanki z serem Camembert light, żurawiną i rukolą',
      category: 'dinner',
      prepMinutes: 9,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 475,
      protein: 29,
      carbs: 48,
      fat: 17,
      fiber: 6,
      allergens: ['gluten', 'lactose'],
      tags: ['Kolacja', 'Szybkie', 'Wegetariańskie', 'Na ciepło'],
      ingredients: [
        { name: 'Chleb orkiszowy lub żytni (2 kromki)', grams: 75, unit: 'g' },
        { name: 'Ser Camembert lekki w plastrach', grams: 80, unit: 'g' },
        { name: 'Żurawina nisko słodzona / 100% owoców', grams: 25, unit: 'g' },
        { name: 'Rukola świeża + orzechy włoskie', grams: 45, unit: 'g' }
      ],
      steps: [
        'Ułóż plastry camemberta na chlebie i zapiecz 5 minut w opiekaczu lub AirFryer w 190°C aż ser się roztopi.',
        'Nałóż odrobinę żurawiny, przykryj rukolą i posyp kruszonymi orzechami.'
      ],
      tips: 'Wytrawno-słodkie połączenie wieczorne dla fanów pleśniowych serów.'
    },
    {
      id: 'meal-148',
      slug: 'koktajl-kokosowy-bounty-wpc-banan',
      dish: 'shake',
      title: 'Shake Bounty Proteinowy: Czekolada, mleczko kokosowe light i banan',
      category: 'shake',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 415,
      protein: 32,
      carbs: 44,
      fat: 11,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Koktajl', 'Szybkie', 'Bez glutenu', 'Na słodko'],
      ingredients: [
        { name: 'Odżywka czekoladowa WPC', grams: 35, unit: 'g' },
        { name: 'Mleczko kokosowe Light (6% tł.)', grams: 140, unit: 'ml' },
        { name: 'Banan dojrzały + woda', grams: 220, unit: 'g' },
        { name: 'Wiórki kokosowe prażone', grams: 10, unit: 'g' }
      ],
      steps: [
        'Zmiksuj banana z mleczkiem kokosowym, wodą oraz odżywką czekoladową.',
        'Wierzch posyp prażonymi wiórkami kokosowymi.'
      ],
      tips: 'Mleczko light daje kokosowy smak przy ponad 3x mniejszej ilości tłuszczu niż pełnotłuste.'
    },
    {
      id: 'meal-149',
      slug: 'kurczak-gyros-kuskus-pelnoziarnisty',
      dish: 'bowl',
      title: 'Ekspresowy Kuskus Pełnoziarnisty z kurczakiem gyros, ogórkiem i fetą',
      category: 'lunch',
      prepMinutes: 12,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 535,
      protein: 47,
      carbs: 56,
      fat: 12,
      fiber: 9,
      allergens: ['gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Szybkie', 'Meal Prep'],
      ingredients: [
        { name: 'Kuskus pełnoziarnisty (suchy)', grams: 65, unit: 'g' },
        { name: 'Pierś z kurczaka w kostkę w przyprawie gyros', grams: 165, unit: 'g' },
        { name: 'Ogórek, pomidor, kukurydza', grams: 170, unit: 'g' },
        { name: 'Ser Feta grecki + łyżka oliwy', grams: 35, unit: 'g' }
      ],
      steps: [
        'Zalej kuskus wrzątkiem 1 cm ponad powierzchnię i przykryj na 5 minut — nie wymaga gotowania.',
        'W tym czasie usmaż przyprawionego kurczaka, wymieszaj widelcem kuskus z warzywami i fetą.'
      ],
      tips: 'Najszybszy węglowodanowy dodatek — gotowy w 5 minut pod przykryciem.'
    },
    {
      id: 'meal-150',
      slug: 'omlet-marchewkowy-protein-skyr-orzechy',
      dish: 'pancake',
      title: 'Fit Omlet Marchewkowy (Carrot Cake) z kremem skyr i orzechami pekan',
      category: 'breakfast',
      prepMinutes: 15,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 37,
      carbs: 49,
      fat: 17,
      fiber: 8,
      allergens: ['eggs', 'gluten', 'lactose', 'nuts'],
      tags: ['Śniadanie', 'Wegetariańskie', 'Na słodko', 'Na ciepło'],
      ingredients: [
        { name: 'Jajka (2 szt.) + 90g białek jaj', grams: 200, unit: 'g' },
        { name: 'Marchew drobno starta + cynamon + imbir', grams: 90, unit: 'g' },
        { name: 'Mąka owsiana / płatki zmielone', grams: 45, unit: 'g' },
        { name: 'Skyr waniliowy + orzechy pekan', grams: 135, unit: 'g' }
      ],
      steps: [
        'Połącz jaja, startą na drobnych oczkach marchewkę, mąkę owsianą, proszek do pieczenia i przyprawy korzenne.',
        'Smaż pod przykrywką po 4 minuty na stronę, posmaruj skyrem i posyp pekanami.'
      ],
      tips: 'Marchewka daje naturalną wilgotność przypominającą ciasto marchewkowe.'
    },
    {
      id: 'meal-151',
      slug: 'dorsz-w-sosie-koperkowo-musztardowym-kasza',
      dish: 'fish',
      title: 'Dorsz duszony w lekkim sosie musztardowo-koperkowym z kaszą jęczmienną',
      category: 'lunch',
      prepMinutes: 20,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 470,
      protein: 43,
      carbs: 55,
      fat: 7,
      fiber: 8,
      allergens: ['fish', 'gluten', 'lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Redukcja', 'Na ciepło'],
      ingredients: [
        { name: 'Polędwica z dorsza', grams: 195, unit: 'g' },
        { name: 'Kasza jęczmienna pęczak / wiejska', grams: 65, unit: 'g' },
        { name: 'Jogurt naturalny 2% + musztarda Dijon + koperek', grams: 90, unit: 'g' },
        { name: 'Brokuł gotowany na parze', grams: 150, unit: 'g' }
      ],
      steps: [
        'Ugotuj kaszę i brokuła.',
        'Duś kawałki dorsza na patelni przez 6 minut, zmniejsz ogień i wmieszaj musztardę Dijon, jogurt oraz masę koperku.'
      ],
      tips: 'Bardzo wysoka sytość białkowo-błonnikowa przy niskim tłuszczu.'
    },
    {
      id: 'meal-152',
      slug: 'serek-wiejski-miod-orzechy-jagody',
      dish: 'skyr',
      title: 'Serek wiejski białkowy na słodko z jagodami leśnymi, miodem i pestkami dyni',
      category: 'snack',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 335,
      protein: 27,
      carbs: 28,
      fat: 12,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Szybkie', 'Wegetariańskie', 'Bez glutenu', 'Redukcja'],
      ingredients: [
        { name: 'Serek wiejski lekki', grams: 200, unit: 'g' },
        { name: 'Jagody leśne / borówki', grams: 100, unit: 'g' },
        { name: 'Miód naturalny', grams: 15, unit: 'g' },
        { name: 'Pestki dyni prażone', grams: 15, unit: 'g' }
      ],
      steps: [
        'Wymieszaj serek wiejski w miseczce z jagodami, skrop miodem i posyp chrupiącymi pestkami.'
      ],
      tips: 'Znakomite źródło wolno wchłanianej kazeiny przed snem lub między zajęciami.'
    },
    {
      id: 'meal-153',
      slug: 'chili-sin-carne-czerwona-fasola-ryz',
      dish: 'vegan',
      title: 'Roślinne Chili Sin Carne z czerwoną fasolą, soczewicą i kukurydzą',
      category: 'lunch',
      prepMinutes: 22,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 28,
      carbs: 82,
      fat: 5,
      fiber: 18,
      allergens: [],
      tags: ['Obiad', 'Wegetariańskie', 'Bez glutenu', 'Bez laktozy', 'Meal Prep'],
      ingredients: [
        { name: 'Fasola czerwona z puszki odsączona', grams: 140, unit: 'g' },
        { name: 'Soczewica czerwona sucha', grams: 40, unit: 'g' },
        { name: 'Passata pomidorowa + kukurydza + przyprawy meksykańskie', grams: 260, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 50, unit: 'g' }
      ],
      steps: [
        'Ugotuj soczewicę w passacie z kuminem, wędzoną papryką i kakao (pół łyżeczki wzmacnia smak!).',
        'Dodaj czerwoną fasolę oraz kukurydzę, podduś 6 minut i podaj z ryżem.'
      ],
      tips: 'Rekordowa zawartość błonnika — aż 18 g w jednej porcji.'
    },
    {
      id: 'meal-154',
      slug: 'koktajl-kazeinowy-maslo-migdalowe-nocny',
      dish: 'shake',
      title: 'Nocny Koktajl Kazeinowy Wanilia-Migdał przed snem',
      category: 'shake',
      prepMinutes: 3,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 305,
      protein: 33,
      carbs: 15,
      fat: 11,
      fiber: 3,
      allergens: ['lactose', 'nuts'],
      tags: ['Koktajl', 'Szybkie', 'Low-Carb', 'Bez glutenu'],
      ingredients: [
        { name: 'Kazeina micelarna waniliowa', grams: 32, unit: 'g' },
        { name: 'Mleko bez laktozy 1.5% / migdałowe', grams: 260, unit: 'ml' },
        { name: 'Masło migdałowe 100%', grams: 15, unit: 'g' }
      ],
      steps: [
        'Zmiksuj zimne mleko z kazeiną oraz łyżką masła migdałowego na gęsty shake budyniowy.'
      ],
      tips: 'Kazeina dostarcza aminokwasy stabilnie przez 6–7 godzin nocnej regeneracji.'
    },
    {
      id: 'meal-155',
      slug: 'piers-kurczaka-mozzarella-suszone-pomidory-ryz',
      dish: 'chicken',
      title: 'Zapiekana pierś z kurczaka Caprese z mozzarellą light i suszonym pomidorem',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 555,
      protein: 54,
      carbs: 54,
      fat: 12,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Na ciepło'],
      ingredients: [
        { name: 'Pierś z kurczaka cała (nacięta kieszonka)', grams: 185, unit: 'g' },
        { name: 'Mozzarella light kulka', grams: 65, unit: 'g' },
        { name: 'Pomidor świeży + bazylia + suszony pomidor', grams: 90, unit: 'g' },
        { name: 'Ryż basmati (suchy)', grams: 65, unit: 'g' }
      ],
      steps: [
        'Natnij grubszą stronę piersi tworząc kieszonki co 2 cm, wypełnij plastrami mozzarelli i pomidorem.',
        'Piecz 18 minut w 190°C i podaj na ciepło z bazylią oraz ryżem.'
      ],
      tips: 'Aż 54g białka przy efekcie dania restauracyjnego.'
    },
    {
      id: 'meal-156',
      slug: 'go-active-bowl-banan-kakao-chia',
      dish: 'oats',
      title: 'Nocna owsianka Tiramisu z espresso, chia i serkiem homogenizowanym',
      category: 'breakfast',
      prepMinutes: 6,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 475,
      protein: 34,
      carbs: 58,
      fat: 10,
      fiber: 11,
      allergens: ['gluten', 'lactose'],
      tags: ['Śniadanie', 'Szybkie', 'Wegetariańskie', 'Meal Prep'],
      ingredients: [
        { name: 'Płatki owsiane górskie', grams: 50, unit: 'g' },
        { name: 'Serek homogenizowany naturalny / skyr + odżywka', grams: 170, unit: 'g' },
        { name: 'Espresso pojedyncze + nasiona chia', grams: 50, unit: 'g' },
        { name: 'Kakao ciemne + słodzik zero', grams: 8, unit: 'g' }
      ],
      steps: [
        'Wymieszaj płatki, chia, espresso i mleko/wodę na dnie słoiczka.',
        'Na wierzch wyłóż warstwę skyru z odżywką waniliową, oprósz kakao i schłódź przez noc.'
      ],
      tips: 'Gotowe rano prosto z lodówki do zjedzenia w 3 minuty.'
    },
    {
      id: 'meal-157',
      slug: 'makrela-wedzona-salatka-jajko-rzodkiewka',
      dish: 'salad',
      title: 'Pasta / Sałatka z wędzonej makreli, twarożku, jajka i szczypiorku z pieczywem',
      category: 'dinner',
      prepMinutes: 10,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 515,
      protein: 41,
      carbs: 36,
      fat: 22,
      fiber: 6,
      allergens: ['fish', 'eggs', 'lactose', 'gluten'],
      tags: ['Kolacja', 'Białko 40g+', 'Szybkie'],
      ingredients: [
        { name: 'Makrela wędzona obrana z ości', grams: 95, unit: 'g' },
        { name: 'Twaróg chudy + jogurt naturalny', grams: 90, unit: 'g' },
        { name: 'Jajko na twardo + rzodkiewka + ogórek kiszony', grams: 120, unit: 'g' },
        { name: 'Chleb żytni razowy (2 kromki)', grams: 75, unit: 'g' }
      ],
      steps: [
        'Rozdrobnij widelcem mięso makreli z chudym twarogiem, posiekanym jajkiem, rzodkiewką i szczypiorkiem.',
        'Podaj na chrupiących kromkach żytnich.'
      ],
      tips: 'Naturalna dawka witaminy D3 i kwasów Omega-3 na wieczór.'
    },
    {
      id: 'meal-158',
      slug: 'kremowy-risotto-kurczak-zielony-groszek',
      dish: 'bowl',
      title: 'Lekkie Risotto z zielonym groszkiem, kurczakiem i miętą',
      category: 'lunch',
      prepMinutes: 25,
      difficulty: 'Średni',
      servings: 1,
      kcal: 545,
      protein: 46,
      carbs: 65,
      fat: 10,
      fiber: 8,
      allergens: ['lactose'],
      tags: ['Obiad', 'Białko 40g+', 'Bez glutenu', 'Na ciepło'],
      ingredients: [
        { name: 'Ryż biały okrągły / Arborio (suchy)', grams: 70, unit: 'g' },
        { name: 'Pierś z kurczaka w kostkę', grams: 165, unit: 'g' },
        { name: 'Groszek zielony mrożony + bulion', grams: 160, unit: 'g' },
        { name: 'Parmezan tarty + świeża mięta / natka', grams: 22, unit: 'g' }
      ],
      steps: [
        'Zeszklij cebulkę z kurczakiem, wsyp suchy ryż i dolewaj stopniowo gorącego bulionu mieszając 16 minut.',
        'W ostatnich 4 minutach wsyp zielony groszek, na koniec wmieszaj parmezan.'
      ],
      tips: 'Mięta i parmezan dają świeżość bez konieczności dodawania dużych porcji masła.'
    },
    {
      id: 'meal-159',
      slug: 'bataty-faszerowane-ciecierzyca-szpinak-feta',
      dish: 'vegan',
      title: 'Pieczony batat faszerowany ciecierzycą, szpinakiem, fetą i sosem jogurtowym',
      category: 'dinner',
      prepMinutes: 28,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 495,
      protein: 24,
      carbs: 71,
      fat: 12,
      fiber: 13,
      allergens: ['lactose'],
      tags: ['Kolacja', 'Wegetariańskie', 'Bez glutenu', 'Meal Prep'],
      ingredients: [
        { name: 'Batat duży cały pieczony w skórce', grams: 260, unit: 'g' },
        { name: 'Ciecierzyca ugotowana z kuminem + szpinak', grams: 150, unit: 'g' },
        { name: 'Ser feta pokruszony', grams: 40, unit: 'g' },
        { name: 'Skyr czosnkowy do polania', grams: 75, unit: 'g' }
      ],
      steps: [
        'Przekrój batata wzdłuż i upiecz w 200°C przez 22 minuty do miękkości.',
        'Wypełnij rozgnieciony miąższ podsmażoną przyprawioną ciecierzycą ze szpinakiem, posyp fetą i polej skyrem.'
      ],
      tips: 'Świetna kolacja bogata w potas i błonnik.'
    },
    {
      id: 'meal-160',
      slug: 'lody-proteinowe-domowe-truskawka-skyr',
      dish: 'skyr',
      title: 'Domowe Lody Białkowe Truskawkowo-Banankowe w 3 minuty',
      category: 'snack',
      prepMinutes: 4,
      difficulty: 'Łatwy',
      servings: 1,
      kcal: 305,
      protein: 35,
      carbs: 34,
      fat: 2,
      fiber: 5,
      allergens: ['lactose'],
      tags: ['Deser Fit', 'Szybkie', 'Redukcja', 'Bez glutenu', 'Na słodko'],
      ingredients: [
        { name: 'Truskawki mrożone', grams: 160, unit: 'g' },
        { name: 'Skyr naturalny + miarka odżywki waniliowej', grams: 175, unit: 'g' },
        { name: 'Mrożony banan w plastrach', grams: 70, unit: 'g' }
      ],
      steps: [
        'Zblenduj mocno zamrożone owoce ze skyrem i odżywką na puszyste sorbetowe lody (użyj popychacza blendera).',
        'Podawaj natychmiast w schłodzonej miseczce.'
      ],
      tips: 'Cała miska lodów daje aż 35 g białka przy zaledwie ~305 kcal.'
    }
  ],

  PLAN_TEMPLATES: [
    {
      id: 'cut-express',
      title: 'Redukcja Ekspres',
      subtitle: 'Wysokobiałkowe, sycące posiłki o wysokiej objętości',
      targetKcal: 1850,
      dietMode: 'cut',
      mealsPerDay: 4,
      badge: 'Redukcja'
    },
    {
      id: 'athlete-recomp',
      title: 'Rekompozycja Atlety',
      subtitle: 'Zbalansowane makro na rzeźbę i siłę w 4 posiłkach',
      targetKcal: 2350,
      dietMode: 'high_protein',
      mealsPerDay: 4,
      badge: 'Rekompozycja'
    },
    {
      id: 'clean-bulk',
      title: 'Masa Czysta PRO',
      subtitle: '5 posiłków z gęstym szejkiem ~3100 kcal pod siłę',
      targetKcal: 3100,
      dietMode: 'bulk',
      mealsPerDay: 5,
      badge: 'Masa'
    },
    {
      id: 'busy-quick',
      title: 'Zabiegany (<=15 min)',
      subtitle: 'Najszybsze przepisy gotowe w kwadrans ~2200 kcal',
      targetKcal: 2200,
      dietMode: 'quick',
      mealsPerDay: 4,
      maxPrep: 15,
      badge: 'Szybkie'
    },
    {
      id: 'female-cut',
      title: 'Redukcja Fit Kobieta',
      subtitle: 'Lekki jadłospis 1650 kcal z deserami białkowymi',
      targetKcal: 1650,
      dietMode: 'cut',
      mealsPerDay: 4,
      badge: '1650 kcal'
    },
    {
      id: 'lowcarb-sculpt',
      title: 'Low-Carb / Rzeźba',
      subtitle: 'Obniżone węglowodany i wysokie białko ~2100 kcal',
      targetKcal: 2100,
      dietMode: 'low_carb',
      mealsPerDay: 4,
      badge: 'Low Carb'
    },
    {
      id: 'vege-power',
      title: 'Roślinny & Wege PRO',
      subtitle: 'Bez mięsa — pełnowartościowe białko roślinne i nabiał',
      targetKcal: 2150,
      dietMode: 'vegetarian',
      mealsPerDay: 4,
      badge: 'Wege'
    },
    {
      id: 'hardgainer-3500',
      title: 'Hardgainer 3500+',
      subtitle: 'Maksymalna nadwyżka w 5 lekkostrawnych posiłkach',
      targetKcal: 3500,
      dietMode: 'bulk',
      mealsPerDay: 5,
      badge: '3500 kcal'
    },
    {
      id: 'refeed-carb',
      title: 'Refeed Day (Ładowanie)',
      subtitle: 'Wysokie węglowodany i umiarkowane tłuszcze na podbicie metabolizmu',
      targetKcal: 2650,
      dietMode: 'athlete_carb',
      mealsPerDay: 4,
      badge: 'Refeed'
    },
    {
      id: 'biedronka-budget',
      title: 'Ekonomiczny & Biedronka',
      subtitle: 'Tanie i łatwo dostępne składniki z polskich marketów',
      targetKcal: 2250,
      dietMode: 'balanced',
      mealsPerDay: 4,
      badge: 'Budżet'
    },
    {
      id: 'keto-clean',
      title: 'Czyste Keto Fit',
      subtitle: 'Minimum węglowodanów, tłuszcze MUFAs + wysokie białko',
      targetKcal: 2050,
      dietMode: 'keto',
      mealsPerDay: 3,
      badge: 'Keto'
    },
    {
      id: 'endurance-athlete',
      title: 'Wytrzymałość & Biegi',
      subtitle: 'Paliwo pod długie jednostki cardio i wysokie zapotrzebowanie glikogenu',
      targetKcal: 2950,
      dietMode: 'athlete_carb',
      mealsPerDay: 5,
      badge: 'Cardio PRO'
    }
  ],

  WORKOUT_PRESETS: [
    { id: 'gym', label: 'Siłownia — trening hipertroficzny', met: 5.5 },
    { id: 'gym_heavy', label: 'Siłownia — ciężki trójbój (Przysiad / MC)', met: 6.5 },
    { id: 'run', label: 'Bieganie umiarkowane (9–10 km/h)', met: 9.2 },
    { id: 'run_fast', label: 'Bieganie szybkie / Interwały (12+ km/h)', met: 11.5 },
    { id: 'walk', label: 'Szybki marsz / Cardio na bieżni pod górę', met: 4.5 },
    { id: 'stairs', label: 'Schody treningowe (StairMaster)', met: 8.8 },
    { id: 'bike', label: 'Rower stacjonarny / Szosa', met: 7.5 },
    { id: 'hiit', label: 'HIIT / CrossFit / Obwód', met: 10.2 },
    { id: 'boxing', label: 'Boks / Kickboxing / Worek', met: 9.5 },
    { id: 'swim', label: 'Pływanie (kraul / żabka)', met: 7.5 },
    { id: 'row', label: 'Ergometr wioślarski', met: 8.5 },
    { id: 'elliptical', label: 'Orbitrek umiarkowany', met: 6.0 },
    { id: 'football', label: 'Piłka nożna / Koszykówka', met: 8.2 },
    { id: 'mobility', label: 'Rozciąganie / Mobility / Joga', met: 2.8 }
  ]
};
