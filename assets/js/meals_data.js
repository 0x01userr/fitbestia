window.FitMealsData = {
  BUILTIN_FOODS: [
    { barcode: 'fb-kurczak', name: 'Pierś z kurczaka (surowa)', brand: 'Mięso', kcal_100g: 110, protein_100g: 23.1, carbs_100g: 0, sugar_100g: 0, fat_100g: 1.3, fiber_100g: 0, salt_100g: 0.12, serving_g: 150 },
    { barcode: 'fb-indyk', name: 'Filet z piersi indyka', brand: 'Mięso', kcal_100g: 104, protein_100g: 24.0, carbs_100g: 0, sugar_100g: 0, fat_100g: 0.8, fiber_100g: 0, salt_100g: 0.11, serving_g: 150 },
    { barcode: 'fb-wolowina', name: 'Mielona wołowina chuda (5% tł.)', brand: 'Mięso', kcal_100g: 137, protein_100g: 21.4, carbs_100g: 0, sugar_100g: 0, fat_100g: 5.0, fiber_100g: 0, salt_100g: 0.18, serving_g: 150 },
    { barcode: 'fb-poledwiczka', name: 'Polędwiczka wieprzowa', brand: 'Mięso', kcal_100g: 120, protein_100g: 21.0, carbs_100g: 0, sugar_100g: 0, fat_100g: 3.5, fiber_100g: 0, salt_100g: 0.14, serving_g: 160 },
    { barcode: 'fb-szynka-kurczak', name: 'Polędwica z piersi kurczaka (wędlina)', brand: 'Wędliny', kcal_100g: 98, protein_100g: 19.5, carbs_100g: 1.2, sugar_100g: 0.5, fat_100g: 1.5, fiber_100g: 0, salt_100g: 1.9, serving_g: 60 },
    { barcode: 'fb-losos', name: 'Łosoś atlantycki (świeży filet)', brand: 'Ryby', kcal_100g: 208, protein_100g: 20.4, carbs_100g: 0, sugar_100g: 0, fat_100g: 13.4, fiber_100g: 0, salt_100g: 0.15, serving_g: 150 },
    { barcode: 'fb-losos-wedzony', name: 'Łosoś wędzony na zimno', brand: 'Ryby', kcal_100g: 178, protein_100g: 21.0, carbs_100g: 0.5, sugar_100g: 0.5, fat_100g: 10.2, fiber_100g: 0, salt_100g: 2.8, serving_g: 75 },
    { barcode: 'fb-dorsz', name: 'Dorsz atlantycki (filet)', brand: 'Ryby', kcal_100g: 82, protein_100g: 17.8, carbs_100g: 0, sugar_100g: 0, fat_100g: 0.7, fiber_100g: 0, salt_100g: 0.16, serving_g: 180 },
    { barcode: 'fb-tunczyk', name: 'Tuńczyk w sosie własnym (odsączony)', brand: 'Ryby', kcal_100g: 109, protein_100g: 25.0, carbs_100g: 0, sugar_100g: 0, fat_100g: 0.9, fiber_100g: 0, salt_100g: 0.9, serving_g: 130 },
    { barcode: 'fb-krewetki', name: 'Krewetki surowe / gotowane', brand: 'Owoce morza', kcal_100g: 85, protein_100g: 20.1, carbs_100g: 0.2, sugar_100g: 0, fat_100g: 0.5, fiber_100g: 0, salt_100g: 0.5, serving_g: 150 },

    { barcode: '5900512320114', name: 'Skyr naturalny (jogurt islandzki)', brand: 'Piątnica', kcal_100g: 64, protein_100g: 12.0, carbs_100g: 4.1, sugar_100g: 4.1, fat_100g: 0.0, fiber_100g: 0, salt_100g: 0.12, serving_g: 150 },
    { barcode: 'fb-jajko', name: 'Jajko kurze (rozmiar L ~ 60g)', brand: 'Jaja', kcal_100g: 143, protein_100g: 12.6, carbs_100g: 0.7, sugar_100g: 0.4, fat_100g: 9.5, fiber_100g: 0, salt_100g: 0.35, serving_g: 60 },
    { barcode: 'fb-bialko-jaja', name: 'Białko jaja kurzego (płynne)', brand: 'Jaja', kcal_100g: 48, protein_100g: 10.9, carbs_100g: 0.7, sugar_100g: 0.7, fat_100g: 0.1, fiber_100g: 0, salt_100g: 0.4, serving_g: 150 },
    { barcode: 'fb-twarog-chudy', name: 'Twaróg chudy', brand: 'Nabiał', kcal_100g: 98, protein_100g: 19.8, carbs_100g: 3.5, sugar_100g: 3.5, fat_100g: 0.5, fiber_100g: 0, salt_100g: 0.1, serving_g: 200 },
    { barcode: 'fb-serek-wiejski', name: 'Serek wiejski lekki (3% tł.)', brand: 'Nabiał', kcal_100g: 81, protein_100g: 11.0, carbs_100g: 2.4, sugar_100g: 2.4, fat_100g: 3.0, fiber_100g: 0, salt_100g: 0.6, serving_g: 150 },
    { barcode: 'fb-mozzarella-light', name: 'Mozzarella Light (kulka)', brand: 'Nabiał', kcal_100g: 157, protein_100g: 20.0, carbs_100g: 1.5, sugar_100g: 1.5, fat_100g: 8.0, fiber_100g: 0, salt_100g: 0.65, serving_g: 125 },
    { barcode: 'fb-feta-light', name: 'Ser sałatkowy typu feta light', brand: 'Nabiał', kcal_100g: 165, protein_100g: 17.0, carbs_100g: 1.5, sugar_100g: 1.5, fat_100g: 10.0, fiber_100g: 0, salt_100g: 2.2, serving_g: 50 },
    { barcode: 'fb-mleko-15', name: 'Mleko spożywcze 1.5%', brand: 'Nabiał', kcal_100g: 45, protein_100g: 3.3, carbs_100g: 4.8, sugar_100g: 4.8, fat_100g: 1.5, fiber_100g: 0, salt_100g: 0.1, serving_g: 250 },
    { barcode: 'fb-jogurt-grecki-0', name: 'Jogurt grecki 0% / light', brand: 'Nabiał', kcal_100g: 57, protein_100g: 9.0, carbs_100g: 4.0, sugar_100g: 4.0, fat_100g: 0.5, fiber_100g: 0, salt_100g: 0.1, serving_g: 150 },
    { barcode: 'fb-parmezan', name: 'Ser Parmezan / Grana Padano', brand: 'Nabiał', kcal_100g: 392, protein_100g: 33.0, carbs_100g: 0, sugar_100g: 0, fat_100g: 28.0, fiber_100g: 0, salt_100g: 1.6, serving_g: 20 },

    { barcode: '5900084201112', name: 'Płatki owsiane górskie', brand: 'Melvit / Stoisław', kcal_100g: 370, protein_100g: 13.0, carbs_100g: 60.0, sugar_100g: 1.1, fat_100g: 7.0, fiber_100g: 10.0, salt_100g: 0.01, serving_g: 60 },
    { barcode: 'fb-ryz-basmati', name: 'Ryż basmati (suchy)', brand: 'Zboża', kcal_100g: 354, protein_100g: 7.5, carbs_100g: 78.2, sugar_100g: 0.3, fat_100g: 0.8, fiber_100g: 1.4, salt_100g: 0.01, serving_g: 100 },
    { barcode: 'fb-ryz-jasminowy', name: 'Ryż jaśminowy (suchy)', brand: 'Zboża', kcal_100g: 356, protein_100g: 7.0, carbs_100g: 79.0, sugar_100g: 0.2, fat_100g: 0.6, fiber_100g: 1.2, salt_100g: 0.01, serving_g: 100 },
    { barcode: 'fb-kasza-gryczana', name: 'Kasza gryczana (sucha)', brand: 'Zboża', kcal_100g: 343, protein_100g: 12.6, carbs_100g: 69.3, sugar_100g: 1.4, fat_100g: 3.1, fiber_100g: 6.0, salt_100g: 0.01, serving_g: 100 },
    { barcode: 'fb-quinoa', name: 'Komosa ryżowa / Quinoa (sucha)', brand: 'Zboża', kcal_100g: 368, protein_100g: 14.1, carbs_100g: 64.2, sugar_100g: 2.0, fat_100g: 6.1, fiber_100g: 7.0, salt_100g: 0.01, serving_g: 75 },
    { barcode: 'fb-makaron', name: 'Makaron pełnoziarnisty (suchy)', brand: 'Zboża', kcal_100g: 348, protein_100g: 13.0, carbs_100g: 65.0, sugar_100g: 3.0, fat_100g: 2.2, fiber_100g: 9.0, salt_100g: 0.02, serving_g: 100 },
    { barcode: 'fb-makaron-pszenny', name: 'Makaron durum / spaghetti (suchy)', brand: 'Zboża', kcal_100g: 359, protein_100g: 12.5, carbs_100g: 72.0, sugar_100g: 3.2, fat_100g: 1.5, fiber_100g: 3.0, salt_100g: 0.01, serving_g: 100 },
    { barcode: 'fb-ziemniaki', name: 'Ziemniaki młode/obrane', brand: 'Warzywa', kcal_100g: 77, protein_100g: 2.0, carbs_100g: 17.5, sugar_100g: 0.8, fat_100g: 0.1, fiber_100g: 2.2, salt_100g: 0.01, serving_g: 250 },
    { barcode: 'fb-bataty', name: 'Bataty (słodkie ziemniaki)', brand: 'Warzywa', kcal_100g: 86, protein_100g: 1.6, carbs_100g: 20.1, sugar_100g: 4.2, fat_100g: 0.1, fiber_100g: 3.0, salt_100g: 0.05, serving_g: 220 },
    { barcode: 'fb-chleb-zytni', name: 'Chleb żytni razowy na zakwasie', brand: 'Pieczywo', kcal_100g: 221, protein_100g: 6.2, carbs_100g: 44.0, sugar_100g: 2.8, fat_100g: 1.4, fiber_100g: 7.4, salt_100g: 1.1, serving_g: 70 },
    { barcode: 'fb-tortilla', name: 'Tortilla pełnoziarnista', brand: 'Pieczywo', kcal_100g: 295, protein_100g: 8.5, carbs_100g: 48.0, sugar_100g: 3.0, fat_100g: 6.5, fiber_100g: 6.0, salt_100g: 1.2, serving_g: 62 },
    { barcode: 'fb-wafle-ryzowe', name: 'Wafle ryżowe naturalne', brand: 'Pieczywo', kcal_100g: 387, protein_100g: 8.0, carbs_100g: 81.5, sugar_100g: 0.8, fat_100g: 2.8, fiber_100g: 2.5, salt_100g: 0.25, serving_g: 40 },
    { barcode: 'fb-gnocchi', name: 'Kopytka / Gnocchi ziemniaczane', brand: 'Zboża', kcal_100g: 162, protein_100g: 4.0, carbs_100g: 33.5, sugar_100g: 1.0, fat_100g: 0.8, fiber_100g: 2.0, salt_100g: 0.8, serving_g: 250 },

    { barcode: 'fb-tofu', name: 'Tofu naturalne / wędzone', brand: 'Roślinne', kcal_100g: 132, protein_100g: 14.5, carbs_100g: 1.8, sugar_100g: 0.5, fat_100g: 7.2, fiber_100g: 1.5, salt_100g: 0.05, serving_g: 180 },
    { barcode: 'fb-ciecierzyca', name: 'Ciecierzyca konserwowa (odsączona)', brand: 'Strączki', kcal_100g: 135, protein_100g: 7.2, carbs_100g: 19.0, sugar_100g: 1.5, fat_100g: 2.4, fiber_100g: 5.5, salt_100g: 0.6, serving_g: 120 },
    { barcode: 'fb-fasola-czerwona', name: 'Czerwona fasola z puszki (odsączona)', brand: 'Strączki', kcal_100g: 112, protein_100g: 7.8, carbs_100g: 16.5, sugar_100g: 0.8, fat_100g: 0.6, fiber_100g: 6.5, salt_100g: 0.5, serving_g: 120 },
    { barcode: 'fb-hummus', name: 'Hummus klasyczny', brand: 'Dodatki', kcal_100g: 245, protein_100g: 7.2, carbs_100g: 14.0, sugar_100g: 1.2, fat_100g: 17.0, fiber_100g: 5.0, salt_100g: 1.1, serving_g: 45 },
    { barcode: 'fb-brokul', name: 'Brokuł świeży / mrożony', brand: 'Warzywa', kcal_100g: 34, protein_100g: 2.8, carbs_100g: 6.6, sugar_100g: 1.7, fat_100g: 0.4, fiber_100g: 2.6, salt_100g: 0.03, serving_g: 200 },
    { barcode: 'fb-szpinak', name: 'Szpinak baby świeży', brand: 'Warzywa', kcal_100g: 23, protein_100g: 2.9, carbs_100g: 3.6, sugar_100g: 0.4, fat_100g: 0.4, fiber_100g: 2.2, salt_100g: 0.08, serving_g: 80 },
    { barcode: 'fb-pomidory-puszka', name: 'Pomidory krojone / passata', brand: 'Warzywa', kcal_100g: 26, protein_100g: 1.3, carbs_100g: 4.5, sugar_100g: 3.8, fat_100g: 0.2, fiber_100g: 1.2, salt_100g: 0.1, serving_g: 200 },

    { barcode: 'fb-banan', name: 'Banan (bez skórki)', brand: 'Owoce', kcal_100g: 89, protein_100g: 1.1, carbs_100g: 22.8, sugar_100g: 12.2, fat_100g: 0.3, fiber_100g: 2.6, salt_100g: 0, serving_g: 120 },
    { barcode: 'fb-jablko', name: 'Jabłko', brand: 'Owoce', kcal_100g: 52, protein_100g: 0.3, carbs_100g: 13.8, sugar_100g: 10.4, fat_100g: 0.2, fiber_100g: 2.4, salt_100g: 0, serving_g: 150 },
    { barcode: 'fb-borowki', name: 'Borówki amerykańskie', brand: 'Owoce', kcal_100g: 57, protein_100g: 0.7, carbs_100g: 14.5, sugar_100g: 10.0, fat_100g: 0.3, fiber_100g: 2.4, salt_100g: 0, serving_g: 100 },
    { barcode: 'fb-maliny', name: 'Maliny świeże / mrożone', brand: 'Owoce', kcal_100g: 52, protein_100g: 1.2, carbs_100g: 11.9, sugar_100g: 4.4, fat_100g: 0.7, fiber_100g: 6.5, salt_100g: 0, serving_g: 100 },
    { barcode: 'fb-truskawki', name: 'Truskawki', brand: 'Owoce', kcal_100g: 32, protein_100g: 0.7, carbs_100g: 7.7, sugar_100g: 4.9, fat_100g: 0.3, fiber_100g: 2.0, salt_100g: 0, serving_g: 150 },
    { barcode: 'fb-awokado', name: 'Awokado Hass', brand: 'Owoce', kcal_100g: 160, protein_100g: 2.0, carbs_100g: 8.5, sugar_100g: 0.7, fat_100g: 14.7, fiber_100g: 6.7, salt_100g: 0.02, serving_g: 100 },

    { barcode: 'fb-maslo-orzech', name: 'Masło orzechowe 100%', brand: 'Orzechy', kcal_100g: 598, protein_100g: 26.0, carbs_100g: 13.0, sugar_100g: 5.0, fat_100g: 49.0, fiber_100g: 8.5, salt_100g: 0.02, serving_g: 20 },
    { barcode: 'fb-oliwa', name: 'Oliwa z oliwek Extra Virgin', brand: 'Tłuszcze', kcal_100g: 884, protein_100g: 0, carbs_100g: 0, sugar_100g: 0, fat_100g: 100.0, fiber_100g: 0, salt_100g: 0, serving_g: 10 },
    { barcode: 'fb-migdaly', name: 'Migdały łuskane', brand: 'Orzechy', kcal_100g: 579, protein_100g: 21.2, carbs_100g: 21.6, sugar_100g: 4.4, fat_100g: 49.9, fiber_100g: 12.5, salt_100g: 0.01, serving_g: 25 },
    { barcode: 'fb-orzechy-wloskie', name: 'Orzechy włoskie', brand: 'Orzechy', kcal_100g: 654, protein_100g: 15.2, carbs_100g: 13.7, sugar_100g: 2.6, fat_100g: 65.2, fiber_100g: 6.7, salt_100g: 0.01, serving_g: 20 },
    { barcode: 'fb-chia', name: 'Nasiona chia', brand: 'Superfood', kcal_100g: 486, protein_100g: 16.5, carbs_100g: 42.1, sugar_100g: 0, fat_100g: 30.7, fiber_100g: 34.4, salt_100g: 0.02, serving_g: 15 },
    { barcode: 'fb-whey', name: 'Odżywka białkowa WPC 80%', brand: 'Suplement', kcal_100g: 392, protein_100g: 78.0, carbs_100g: 6.5, sugar_100g: 4.5, fat_100g: 5.5, fiber_100g: 0.5, salt_100g: 0.4, serving_g: 30 },
    { barcode: 'fb-wpi', name: 'Izolat białka serwatkowego WPI 90%', brand: 'Suplement', kcal_100g: 372, protein_100g: 88.0, carbs_100g: 2.0, sugar_100g: 1.5, fat_100g: 1.2, fiber_100g: 0, salt_100g: 0.35, serving_g: 30 },
    { barcode: 'fb-baton-prot', name: 'Baton proteinowy (standard 60g)', brand: 'Przekąski', kcal_100g: 358, protein_100g: 33.0, carbs_100g: 31.0, sugar_100g: 3.5, fat_100g: 11.5, fiber_100g: 7.0, salt_100g: 0.45, serving_g: 60 },
    { barcode: 'fb-gorzka-czekolada', name: 'Czekolada gorzka 85%', brand: 'Przekąski', kcal_100g: 585, protein_100g: 10.5, carbs_100g: 22.0, sugar_100g: 14.0, fat_100g: 48.0, fiber_100g: 13.0, salt_100g: 0.02, serving_g: 20 }
  ],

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
    }
  ],

  PLAN_TEMPLATES: [
    {
      id: 'cut-express',
      title: 'Redukcja Ekspres',
      subtitle: 'Lekkie, wysokobiałkowe dania 1700–2000 kcal',
      targetKcal: 1850,
      badge: 'Redukcja'
    },
    {
      id: 'athlete-recomp',
      title: 'Rekompozycja Atlety',
      subtitle: 'Zbalansowane makro na rzeźbę i siłę ~2300 kcal',
      targetKcal: 2300,
      badge: 'Rekompozycja'
    },
    {
      id: 'clean-bulk',
      title: 'Masa Czysta PRO',
      subtitle: 'Gęste odżywczo posiłki + szejk masowy ~3100 kcal',
      targetKcal: 3100,
      badge: 'Masa'
    },
    {
      id: 'busy-quick',
      title: 'Zabiegany (<=15 min)',
      subtitle: 'Najszybsze przepisy i przekąski ~2100 kcal',
      targetKcal: 2100,
      badge: 'Szybkie',
      maxPrep: 15
    }
  ],

  WORKOUT_PRESETS: [
    { id: 'gym', label: 'Siłownia / Trening siłowy', met: 5.5 },
    { id: 'run', label: 'Bieganie (umiarkowane)', met: 9.0 },
    { id: 'walk', label: 'Szybki spacer / Cardio', met: 4.0 },
    { id: 'bike', label: 'Rower / Spinning', met: 7.5 },
    { id: 'hiit', label: 'HIIT / CrossFit / Boks', met: 10.0 },
    { id: 'swim', label: 'Pływanie', met: 7.0 }
  ]
};
