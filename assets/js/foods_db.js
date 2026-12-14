window.FitFoodsDB = (function () {
  const CATEGORIES = [
    { id: 'all', label: 'Wszystkie' },
    { id: 'Nabiał', label: 'Nabiał' },
    { id: 'Mięso', label: 'Mięso' },
    { id: 'Ryby', label: 'Ryby' },
    { id: 'Jaja', label: 'Jaja' },
    { id: 'Zboża', label: 'Zboża i kasze' },
    { id: 'Pieczywo', label: 'Pieczywo' },
    { id: 'Owoce', label: 'Owoce' },
    { id: 'Warzywa', label: 'Warzywa' },
    { id: 'Strączki', label: 'Strączki i Wege' },
    { id: 'Tłuszcze', label: 'Tłuszcze' },
    { id: 'Orzechy', label: 'Orzechy i pestki' },
    { id: 'Przekąski', label: 'Przekąski Fit' },
    { id: 'Suplementy', label: 'Suplementy' },
    { id: 'Sosy', label: 'Sosy i dodatki' },
    { id: 'Napoje', label: 'Napoje' }
  ];

  const AISLE_RULES = [
    { aisle: 'Mięso i ryby', keys: ['kurczak', 'indyk', 'wolow', 'wołow', 'wieprz', 'poledw', 'polędw', 'szynk', 'kabanos', 'losos', 'łosoś', 'dorsz', 'tunczyk', 'tuńczyk', 'krewet', 'makrel', 'pstrag', 'pstrąg', 'sledz', 'śledź', 'mieso', 'mięso', 'karkow', 'schab', 'mielon', 'boczek'] },
    { aisle: 'Nabiał i jaja', keys: ['skyr', 'jaj', 'twarog', 'twaróg', 'serek', 'ser ', 'mozzarell', 'feta', 'mleko', 'jogurt', 'kefir', 'maslank', 'maślank', 'parmezan', 'ricott', 'cheddar', 'halloumi', 'maslo', 'masło', 'smietan', 'śmietan', 'whey', 'bieluch', 'kvarg', 'protein'] },
    { aisle: 'Owoce i warzywa', keys: ['banan', 'jablk', 'jabłk', 'borow', 'borów', 'malin', 'truskaw', 'awokado', 'pomidor', 'ogorek', 'ogórek', 'papryk', 'cebul', 'czosn', 'szpinak', 'brokul', 'brokuł', 'kalafior', 'cukini', 'batat', 'ziemniak', 'marchew', 'salat', 'sałat', 'rukol', 'szparag', 'gruszk', 'kiwi', 'cytryn', 'pomarancz', 'pomarańcz', 'ananas', 'mango', 'jagod', 'wisn', 'wiśn', 'imbir', 'pietruszk', 'koperek', 'szczypior', 'rzodkiew', 'pieczyark', 'pieczark', 'fasolk', 'kukurydz', 'dyni', 'baklazan', 'bakłażan', 'kapust', 'por '] },
    { aisle: 'Produkty suche i zboża', keys: ['platk', 'płatk', 'ryz', 'ryż', 'kasz', 'makaron', 'komos', 'quinoa', 'chleb', 'bulka', 'bułka', 'tortill', 'bagiet', 'wafel', 'wafle', 'maka', 'mąka', 'ciecierzyc', 'fasol', 'soczewic', 'tofu', 'musli', 'granola', 'kuskus', 'bulgur', 'gnocchi', 'kopytk', 'owsian', 'jagl', 'gryczan'] },
    { aisle: 'Tłuszcze, orzechy i pestki', keys: ['oliw', 'olej', 'maslo orzech', 'masło orzech', 'orzech', 'migdal', 'migdał', 'nerkow', 'pistacj', 'pestk', 'sloneczn', 'słoneczn', 'chia', 'siemie', 'siemię', 'seznam', 'sezam', 'tahini', 'hummus', 'kokos', 'pesto'] },
    { aisle: 'Przyprawy, sosy i inne', keys: ['cynamon', 'slodzik', 'słodzik', 'erytryt', 'ksylitol', 'miod', 'miód', 'kakao', 'czekolad', 'musztard', 'ketchup', 'sos ', 'passat', 'koncentrat', 'przypraw', 'curry', 'kurkum', 'oregano', 'bazyl', 'sol', 'sól', 'pieprz', 'ocet', 'proszek', 'wanil', 'odzywk', 'odżywk', 'baton', 'kawa', 'herbata', 'izotonik'] }
  ];

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ą/g, 'a')
      .replace(/ć/g, 'c')
      .replace(/ę/g, 'e')
      .replace(/ł/g, 'l')
      .replace(/ń/g, 'n')
      .replace(/ó/g, 'o')
      .replace(/ś/g, 's')
      .replace(/[źż]/g, 'z')
      .trim();
  }

  function buildItem(d) {
    return {
      barcode: d[0],
      name: d[1],
      brand: d[2],
      category: d[2],
      kcal_100g: d[3],
      protein_100g: d[4],
      carbs_100g: d[5],
      sugar_100g: d[6],
      fat_100g: d[7],
      sat_fat_100g: d[8],
      fiber_100g: d[9],
      salt_100g: d[10],
      serving_g: d[11],
      unit_label: d[12] || 'Porcja',
      tags: d[13] || []
    };
  }

  const RAW_CATALOG = [
    ['fb-kurczak', 'Pierś z kurczaka (surowa)', 'Mięso', 110, 23.1, 0, 0, 1.3, 0.4, 0, 0.12, 150, '1 filet', ['highp', 'lowkcal', 'keto']],
    ['fb-kurczak-smaz', 'Pierś z kurczaka pieczona / grillowana', 'Mięso', 148, 29.5, 0, 0, 2.8, 0.8, 0, 0.45, 130, '1 filet po obróbce', ['highp', 'keto']],
    ['fb-udko-kurczak', 'Udko z kurczaka bez skóry i kości', 'Mięso', 121, 19.8, 0, 0, 4.2, 1.1, 0, 0.16, 140, '1 porcja', ['highp', 'keto']],
    ['fb-indyk', 'Filet z piersi indyka (surowy)', 'Mięso', 104, 24.0, 0, 0, 0.8, 0.2, 0, 0.11, 150, '1 filet', ['highp', 'lowkcal', 'keto']],
    ['fb-indyk-mielony', 'Mięso mielone z piersi indyka', 'Mięso', 118, 22.5, 0.3, 0, 2.9, 0.9, 0, 0.22, 150, '1 porcja', ['highp', 'keto']],
    ['fb-wolowina', 'Mielona wołowina extra chuda (5% tł.)', 'Mięso', 137, 21.4, 0, 0, 5.0, 2.2, 0, 0.18, 150, '1 porcja', ['highp', 'keto']],
    ['fb-wolowina-15', 'Mielona wołowina burgerowa (12% tł.)', 'Mięso', 194, 20.0, 0, 0, 12.2, 5.3, 0, 0.18, 150, '1 kotlet', ['highp', 'keto']],
    ['fb-stek-wolowy', 'Polędwica / Rostbef wołowy (stek)', 'Mięso', 143, 22.8, 0, 0, 5.2, 2.1, 0, 0.14, 200, '1 stek', ['highp', 'keto']],
    ['fb-poledwiczka', 'Polędwiczka wieprzowa surowa', 'Mięso', 120, 21.0, 0, 0, 3.5, 1.2, 0, 0.14, 160, '1 porcja', ['highp', 'keto']],
    ['fb-schab', 'Schab wieprzowy środkowy bez kości', 'Mięso', 138, 21.5, 0, 0, 5.4, 1.9, 0, 0.15, 150, '1 plaster', ['highp', 'keto']],
    ['fb-tatar-wol', 'Tatar wołowy klasyczny (czysty)', 'Mięso', 126, 21.5, 0.5, 0, 4.0, 1.6, 0, 0.45, 150, '1 porcja', ['highp', 'keto']],
    ['fb-szynka-kurczak', 'Polędwica z piersi kurczaka (wędlina)', 'Mięso', 98, 19.5, 1.2, 0.5, 1.5, 0.5, 0, 1.9, 60, '4 plastry', ['highp', 'lowkcal', 'quick']],
    ['fb-szynka-parmenska', 'Szynka dojrzewająca / Szwarzwaldzka', 'Mięso', 218, 28.0, 0.6, 0.4, 11.2, 4.1, 0, 4.4, 45, '3 plastry', ['highp', 'keto', 'quick']],
    ['fb-kabanosy-drobiowe', 'Kabanosy drobiowe klasyczne', 'Mięso', 418, 29.0, 3.0, 1.5, 32.0, 10.5, 0, 2.9, 45, '2 sztuki', ['highp', 'keto', 'quick']],
    ['fb-piers-kaczki', 'Pierś z kaczki bez skóry', 'Mięso', 135, 21.0, 0, 0, 5.3, 1.7, 0, 0.15, 160, '1 filet', ['highp', 'keto']],
    ['fb-watrobka-drob', 'Wątróbka drobiowa świeża', 'Mięso', 130, 19.2, 1.2, 0.2, 4.8, 1.5, 0, 0.2, 150, '1 porcja', ['highp', 'keto']],

    ['fb-losos', 'Łosoś atlantycki (świeży filet)', 'Ryby', 208, 20.4, 0, 0, 13.4, 3.0, 0, 0.15, 150, '1 filet', ['highp', 'keto']],
    ['fb-losos-wedzony', 'Łosoś wędzony na zimno', 'Ryby', 178, 21.0, 0.5, 0.5, 10.2, 2.3, 0, 2.8, 75, '1/2 opak.', ['highp', 'keto', 'quick']],
    ['fb-dorsz', 'Dorsz atlantycki (filet)', 'Ryby', 82, 17.8, 0, 0, 0.7, 0.1, 0, 0.16, 180, '1 filet', ['highp', 'lowkcal']],
    ['fb-mintaj', 'Mintaj filet (chuda biała ryba)', 'Ryby', 76, 17.2, 0, 0, 0.6, 0.1, 0, 0.18, 180, '1 filet', ['highp', 'lowkcal']],
    ['fb-morszczuk', 'Morszczuk filet bez skóry', 'Ryby', 89, 17.5, 0, 0, 1.8, 0.4, 0, 0.18, 180, '1 filet', ['highp', 'lowkcal']],
    ['fb-pstrag-teczowy', 'Pstrąg tęczowy filet', 'Ryby', 141, 20.5, 0, 0, 6.2, 1.4, 0, 0.14, 160, '1 filet', ['highp', 'keto']],
    ['fb-tunczyk', 'Tuńczyk w sosie własnym (odsączony)', 'Ryby', 109, 25.0, 0, 0, 0.9, 0.2, 0, 0.9, 130, '1 puszka', ['highp', 'lowkcal', 'quick']],
    ['fb-tunczyk-oliwa', 'Tuńczyk w oliwie z oliwek (odsączony)', 'Ryby', 198, 24.5, 0, 0, 10.8, 2.1, 0, 0.95, 120, '1 puszka', ['highp', 'keto', 'quick']],
    ['fb-makrela-wedz', 'Makrela wędzona bez ości', 'Ryby', 221, 20.7, 0, 0, 15.5, 4.0, 0, 1.9, 100, '1 porcja', ['highp', 'keto', 'quick']],
    ['fb-sledz-matjas', 'Śledź a la matjas (odsączony)', 'Ryby', 217, 16.5, 0.5, 0, 16.8, 3.8, 0, 3.5, 100, '2 filety', ['highp', 'keto']],
    ['fb-krewetki', 'Krewetki białe oczyszczone', 'Ryby', 85, 20.1, 0.2, 0, 0.5, 0.1, 0, 0.5, 150, '1 porcja', ['highp', 'lowkcal']],
    ['fb-sardynki', 'Sardynki w sosie własnym / pomidorowym', 'Ryby', 165, 21.0, 1.8, 1.2, 8.4, 2.2, 0, 1.0, 115, '1 puszka', ['highp', 'quick']],

    ['fb-jajko', 'Jajko kurze (rozmiar L ~ 60g)', 'Jaja', 143, 12.6, 0.7, 0.4, 9.5, 3.1, 0, 0.35, 60, '1 sztuka (L)', ['keto', 'quick']],
    ['fb-jajko-m', 'Jajko kurze (rozmiar M ~ 53g)', 'Jaja', 143, 12.6, 0.7, 0.4, 9.5, 3.1, 0, 0.35, 53, '1 sztuka (M)', ['keto', 'quick']],
    ['fb-bialko-jaja', 'Białko jaja kurzego (płynne w butelce)', 'Jaja', 48, 10.9, 0.7, 0.7, 0.1, 0, 0, 0.4, 150, '1 szklanka', ['highp', 'lowkcal', 'quick']],
    ['fb-zoltko-jaja', 'Żółtko jaja kurzego (~20g)', 'Jaja', 322, 15.9, 3.6, 0.6, 26.5, 9.5, 0, 0.12, 20, '1 sztuka', ['keto']],

    ['5900512320114', 'Skyr naturalny (jogurt islandzki)', 'Nabiał', 64, 12.0, 4.1, 4.1, 0.0, 0, 0, 0.12, 150, '1 kubeczek', ['highp', 'lowkcal', 'quick']],
    ['5900512320244', 'Skyr pitny naturalny / waniliowy bez cukru', 'Nabiał', 62, 10.0, 5.2, 4.8, 0.2, 0.1, 0, 0.11, 330, '1 butelka', ['highp', 'lowkcal', 'quick']],
    ['fb-kvarg-protein', 'Kvarg / Pudding proteinowy czekoladowy', 'Nabiał', 76, 10.0, 5.6, 4.2, 1.5, 1.0, 0, 0.15, 200, '1 kubeczek', ['highp', 'lowkcal', 'quick']],
    ['fb-twarog-chudy', 'Twaróg chudy kostka', 'Nabiał', 98, 19.8, 3.5, 3.5, 0.5, 0.3, 0, 0.1, 200, '1 kostka', ['highp', 'lowkcal', 'quick']],
    ['fb-twarog-poltlusty', 'Twaróg półtłusty kostka', 'Nabiał', 133, 18.7, 3.7, 3.7, 4.7, 2.9, 0, 0.1, 200, '1 kostka', ['highp', 'quick']],
    ['fb-twarog-grani', 'Serek wiejski klasyczny (5% tł.)', 'Nabiał', 97, 11.0, 2.0, 2.0, 5.0, 3.2, 0, 0.7, 200, '1 kubeczek', ['highp', 'quick']],
    ['fb-serek-wiejski', 'Serek wiejski lekki (3% tł.)', 'Nabiał', 81, 11.0, 2.4, 2.4, 3.0, 1.9, 0, 0.6, 150, '1 opakowanie', ['highp', 'lowkcal', 'quick']],
    ['fb-serek-wiejski-highp', 'Serek wiejski High Protein', 'Nabiał', 85, 15.0, 2.2, 2.2, 1.8, 1.1, 0, 0.65, 200, '1 kubeczek', ['highp', 'lowkcal', 'quick']],
    ['fb-bieluch-lekki', 'Serek śmietankowy naturalny lekki (Bieluch)', 'Nabiał', 112, 8.2, 3.8, 3.8, 7.0, 4.5, 0, 0.75, 45, '2 łyżki', ['quick']],
    ['fb-mozzarella-light', 'Mozzarella Light (kulka z zalewy)', 'Nabiał', 157, 20.0, 1.5, 1.5, 8.0, 5.2, 0, 0.65, 125, '1 kulka', ['highp', 'keto']],
    ['fb-mozzarella-klasyk', 'Mozzarella klasyczna (kulka)', 'Nabiał', 246, 18.0, 2.0, 1.0, 18.5, 12.0, 0, 0.7, 125, '1 kulka', ['keto']],
    ['fb-feta-light', 'Ser sałatkowy typu feta light', 'Nabiał', 165, 17.0, 1.5, 1.5, 10.0, 6.5, 0, 2.2, 50, '1 porcja', ['highp', 'keto']],
    ['fb-ser-piorko', 'Ser żółty niskotłuszczowy (Piórko 3%)', 'Nabiał', 168, 34.0, 0.5, 0, 3.0, 1.9, 0, 1.6, 40, '2 plastry', ['highp', 'quick']],
    ['fb-gouda', 'Ser żółty Gouda / Edamski', 'Nabiał', 356, 25.0, 1.5, 0.5, 27.5, 17.6, 0, 1.8, 30, '2 plastry', ['keto', 'quick']],
    ['fb-cheddar', 'Ser Cheddar dojrzały', 'Nabiał', 403, 25.0, 1.3, 0.5, 33.1, 21.0, 0, 1.7, 30, '1 porcja', ['keto']],
    ['fb-parmezan', 'Ser Parmezan / Grana Padano', 'Nabiał', 392, 33.0, 0, 0, 28.0, 18.0, 0, 1.6, 15, '1 łyżka tartego', ['highp', 'keto']],
    ['fb-halloumi', 'Ser Halloumi do grillowania', 'Nabiał', 316, 22.0, 2.0, 1.5, 24.5, 16.0, 0, 2.6, 75, '3 plastry', ['keto']],
    ['fb-ricotta', 'Ser Ricotta lekki', 'Nabiał', 138, 10.5, 3.5, 3.5, 9.2, 5.8, 0, 0.3, 100, '1 porcja', ['quick']],
    ['fb-jogurt-grecki-0', 'Jogurt grecki 0% / light', 'Nabiał', 57, 9.0, 4.0, 4.0, 0.5, 0.3, 0, 0.1, 150, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-jogurt-naturalny', 'Jogurt naturalny 2%', 'Nabiał', 60, 4.3, 6.0, 5.5, 2.0, 1.3, 0, 0.12, 180, '1 kubek', ['lowkcal', 'quick']],
    ['fb-kefir', 'Kefir naturalny 1.5%', 'Nabiał', 49, 3.4, 4.7, 4.7, 1.5, 0.9, 0, 0.12, 400, '1 kubek duży', ['lowkcal', 'quick']],
    ['fb-maslanka', 'Maślanka naturalna', 'Nabiał', 41, 3.3, 4.6, 4.6, 1.0, 0.6, 0, 0.13, 300, '1 szklanka', ['lowkcal', 'quick']],
    ['fb-mleko-15', 'Mleko spożywcze 1.5%', 'Nabiał', 45, 3.3, 4.8, 4.8, 1.5, 0.9, 0, 0.1, 250, '1 szklanka', ['lowkcal', 'quick']],
    ['fb-mleko-bezlak', 'Mleko bez laktozy 1.5%', 'Nabiał', 46, 3.3, 4.9, 4.9, 1.5, 0.9, 0, 0.1, 250, '1 szklanka', ['lactosefree', 'lowkcal']],
    ['fb-napoj-sojowy', 'Napój sojowy niesłodzony (Alpro / Vemondo)', 'Nabiał', 33, 3.3, 0.4, 0.2, 1.8, 0.3, 0.5, 0.08, 250, '1 szklanka', ['vegan', 'lactosefree', 'lowkcal']],
    ['fb-napoj-migdal', 'Napój migdałowy niesłodzony', 'Nabiał', 13, 0.4, 0.1, 0, 1.1, 0.1, 0.3, 0.12, 250, '1 szklanka', ['vegan', 'lactosefree', 'lowkcal']],

    ['5900084201112', 'Płatki owsiane górskie', 'Zboża', 370, 13.0, 60.0, 1.1, 7.0, 1.3, 10.0, 0.01, 60, '6 łyżek', ['fiber', 'vegan']],
    ['fb-platki-ryzowe', 'Płatki ryżowe błyskawiczne', 'Zboża', 356, 7.2, 79.0, 0.3, 0.8, 0.2, 1.5, 0.01, 60, '1 porcja', ['glutenfree', 'vegan', 'quick']],
    ['fb-kasza-manna', 'Kasza manna (sucha)', 'Zboża', 348, 10.0, 74.0, 0.8, 1.2, 0.2, 3.5, 0.01, 50, '1 porcja', ['vegan']],
    ['fb-ryz-basmati', 'Ryż basmati (suchy)', 'Zboża', 354, 7.5, 78.2, 0.3, 0.8, 0.2, 1.4, 0.01, 100, '1 woreczek', ['glutenfree', 'vegan']],
    ['fb-ryz-jasminowy', 'Ryż jaśminowy (suchy)', 'Zboża', 356, 7.0, 79.0, 0.2, 0.6, 0.2, 1.2, 0.01, 100, '1 woreczek', ['glutenfree', 'vegan']],
    ['fb-ryz-brazowy', 'Ryż brązowy pełnoziarnisty (suchy)', 'Zboża', 350, 7.8, 73.0, 0.7, 2.7, 0.6, 3.8, 0.01, 100, '1 woreczek', ['glutenfree', 'fiber', 'vegan']],
    ['fb-kasza-gryczana', 'Kasza gryczana prażona / biała (sucha)', 'Zboża', 343, 12.6, 69.3, 1.4, 3.1, 0.7, 6.0, 0.01, 100, '1 woreczek', ['glutenfree', 'fiber', 'vegan']],
    ['fb-kasza-jaglana', 'Kasza jaglana (sucha)', 'Zboża', 348, 10.5, 71.0, 1.2, 3.0, 0.5, 3.2, 0.01, 80, '1 porcja', ['glutenfree', 'vegan']],
    ['fb-kasza-bulgur', 'Kasza bulgur (sucha)', 'Zboża', 342, 12.3, 75.9, 0.4, 1.3, 0.2, 12.5, 0.02, 80, '1 porcja', ['fiber', 'vegan']],
    ['fb-kuskus', 'Kasza kuskus (sucha)', 'Zboża', 358, 12.0, 72.5, 0.8, 1.4, 0.2, 5.0, 0.01, 80, '1 porcja', ['vegan', 'quick']],
    ['fb-quinoa', 'Komosa ryżowa / Quinoa (sucha)', 'Zboża', 368, 14.1, 64.2, 2.0, 6.1, 0.7, 7.0, 0.01, 75, '1 porcja', ['glutenfree', 'fiber', 'vegan']],
    ['fb-makaron', 'Makaron pełnoziarnisty (suchy)', 'Zboża', 348, 13.0, 65.0, 3.0, 2.2, 0.4, 9.0, 0.02, 100, '1 porcja', ['fiber', 'vegan']],
    ['fb-makaron-pszenny', 'Makaron durum / spaghetti (suchy)', 'Zboża', 359, 12.5, 72.0, 3.2, 1.5, 0.3, 3.0, 0.01, 100, '1 porcja', ['vegan']],
    ['fb-makaron-ryzowy', 'Makaron ryżowy wstążki (suchy)', 'Zboża', 354, 4.5, 81.0, 0.5, 0.6, 0.1, 1.5, 0.05, 70, '1 gniazdo', ['glutenfree', 'vegan']],
    ['fb-makaron-soczewica', 'Makaron z czerwonej soczewicy (suchy)', 'Zboża', 342, 26.0, 50.0, 1.8, 1.8, 0.3, 7.5, 0.02, 80, '1 porcja', ['highp', 'glutenfree', 'fiber', 'vegan']],
    ['fb-gnocchi', 'Gnocchi / Kopytka ziemniaczane (świeże)', 'Zboża', 162, 4.0, 33.5, 1.0, 0.8, 0.2, 2.0, 0.8, 250, '1/2 opak.', ['vegan', 'quick']],
    ['fb-maka-orkiszowa', 'Mąka orkiszowa jasna / pełnoziarnista', 'Zboża', 344, 14.0, 65.0, 1.5, 2.4, 0.4, 6.0, 0.01, 40, '2 łyżki czubate', ['vegan']],
    ['fb-tapioka-skrobia', 'Skrobia ziemniaczana / kukurydziana', 'Zboża', 340, 0.5, 83.0, 0, 0.1, 0, 0, 0.02, 15, '1 łyżka', ['glutenfree', 'vegan']],
    ['fb-granola-protein', 'Granola bez cukru / wysokobiałkowa', 'Zboża', 415, 21.0, 44.0, 4.5, 15.0, 2.5, 9.5, 0.2, 50, '1 porcja', ['highp', 'fiber', 'quick']],

    ['fb-chleb-zytni', 'Chleb żytni razowy na zakwasie', 'Pieczywo', 221, 6.2, 44.0, 2.8, 1.4, 0.3, 7.4, 1.1, 70, '2 kromki', ['fiber', 'vegan', 'quick']],
    ['fb-chleb-graham', 'Chleb Graham / Bułka grahamka', 'Pieczywo', 246, 8.3, 49.0, 2.5, 1.8, 0.4, 5.8, 1.15, 70, '1 bułka', ['fiber', 'vegan', 'quick']],
    ['fb-chleb-proteinowy', 'Chleb proteinowy o obniżonych węglach', 'Pieczywo', 252, 22.0, 10.5, 1.8, 11.5, 1.8, 9.2, 1.25, 70, '2 kromki', ['highp', 'keto', 'fiber']],
    ['fb-bulka-kajzerka', 'Bułka pszenna kajzerka', 'Pieczywo', 284, 8.8, 56.5, 2.2, 1.6, 0.4, 2.5, 1.2, 55, '1 bułka', ['vegan', 'quick']],
    ['fb-bajgiel', 'Bajgiel pszenny klasyczny', 'Pieczywo', 265, 10.2, 52.0, 4.5, 1.5, 0.3, 2.4, 1.15, 85, '1 bajgiel', ['vegan', 'quick']],
    ['fb-tosty-pelnoziarniste', 'Chleb tostowy pełnoziarnisty', 'Pieczywo', 255, 9.0, 43.0, 3.8, 3.5, 0.7, 6.5, 1.1, 56, '2 tosty', ['fiber', 'vegan', 'quick']],
    ['fb-tortilla', 'Tortilla pełnoziarnista (wrap 25cm)', 'Pieczywo', 295, 8.5, 48.0, 3.0, 6.5, 1.8, 6.0, 1.2, 62, '1 placek', ['fiber', 'vegan', 'quick']],
    ['fb-tortilla-protein', 'Tortilla wysokobiałkowa Low Carb', 'Pieczywo', 256, 22.0, 18.0, 1.5, 6.8, 1.2, 14.0, 1.1, 50, '1 placek', ['highp', 'fiber', 'quick']],
    ['fb-wafle-ryzowe', 'Wafle ryżowe naturalne', 'Pieczywo', 387, 8.0, 81.5, 0.8, 2.8, 0.6, 2.5, 0.25, 40, '4 wafle', ['glutenfree', 'vegan', 'quick']],
    ['fb-wafle-kukurydz', 'Wafle kukurydziane cienkie', 'Pieczywo', 382, 7.6, 82.0, 0.8, 2.0, 0.4, 4.0, 0.4, 30, '4 wafle', ['glutenfree', 'vegan', 'quick']],
    ['fb-pieczywo-chrupkie', 'Pieczywo chrupkie żytnie (Wasa)', 'Pieczywo', 334, 9.0, 62.0, 2.0, 1.5, 0.3, 19.0, 1.2, 30, '3 kromki', ['fiber', 'vegan', 'quick']],

    ['fb-banan', 'Banan świeży (bez skórki)', 'Owoce', 89, 1.1, 22.8, 12.2, 0.3, 0.1, 2.6, 0, 120, '1 średni banan', ['vegan', 'quick']],
    ['fb-jablko', 'Jabłko świeże', 'Owoce', 52, 0.3, 13.8, 10.4, 0.2, 0, 2.4, 0, 150, '1 średnie jabłko', ['lowkcal', 'vegan', 'quick']],
    ['fb-borowki', 'Borówki amerykańskie', 'Owoce', 57, 0.7, 14.5, 10.0, 0.3, 0, 2.4, 0, 100, '1 garść dużych', ['lowkcal', 'vegan', 'quick']],
    ['fb-maliny', 'Maliny świeże / mrożone', 'Owoce', 52, 1.2, 11.9, 4.4, 0.7, 0, 6.5, 0, 100, '1 porcja', ['lowkcal', 'fiber', 'vegan']],
    ['fb-truskawki', 'Truskawki świeże / mrożone', 'Owoce', 32, 0.7, 7.7, 4.9, 0.3, 0, 2.0, 0, 150, '1 porcja', ['lowkcal', 'vegan', 'quick']],
    ['fb-wisnie', 'Wiśnie mrożone bez pestek', 'Owoce', 50, 1.0, 12.2, 8.5, 0.3, 0, 1.6, 0, 120, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-pomarancza', 'Pomarańcza (obrana)', 'Owoce', 47, 0.9, 11.8, 9.4, 0.1, 0, 2.4, 0, 180, '1 duża sztuka', ['lowkcal', 'vegan']],
    ['fb-mandarynka', 'Mandarynka / Klementynka (obrana)', 'Owoce', 53, 0.8, 13.3, 10.6, 0.3, 0, 1.8, 0, 140, '2 sztuki', ['lowkcal', 'vegan', 'quick']],
    ['fb-grejpfrut', 'Grejpfrut różowy (miąższ)', 'Owoce', 42, 0.8, 10.7, 6.9, 0.1, 0, 1.6, 0, 220, '1 sztuka', ['lowkcal', 'vegan']],
    ['fb-kiwi', 'Kiwi świeże (obrane)', 'Owoce', 61, 1.1, 14.7, 9.0, 0.5, 0, 3.0, 0, 140, '2 sztuki', ['lowkcal', 'vegan']],
    ['fb-mango', 'Mango świeże / mrożone (kostka)', 'Owoce', 60, 0.8, 15.0, 13.7, 0.4, 0.1, 1.6, 0, 150, '1 porcja', ['vegan']],
    ['fb-ananas', 'Ananas świeży (plastry)', 'Owoce', 50, 0.5, 13.1, 9.9, 0.1, 0, 1.4, 0, 160, '2 grube plastry', ['lowkcal', 'vegan']],
    ['fb-arbuz', 'Arbuz (miąższ bez pestek)', 'Owoce', 30, 0.6, 7.6, 6.2, 0.2, 0, 0.4, 0, 300, '1 duży kawałek', ['lowkcal', 'vegan']],
    ['fb-gruszka', 'Gruszka świeża', 'Owoce', 57, 0.4, 15.2, 9.8, 0.1, 0, 3.1, 0, 160, '1 sztuka', ['fiber', 'vegan']],
    ['fb-awokado', 'Awokado Hass', 'Owoce', 160, 2.0, 8.5, 0.7, 14.7, 2.1, 6.7, 0.02, 100, '1 małe bez pestki', ['keto', 'fiber', 'vegan']],
    ['fb-daktyle', 'Daktyle suszone bez pestek', 'Owoce', 282, 2.5, 75.0, 63.0, 0.4, 0, 8.0, 0, 30, '4 sztuki', ['fiber', 'vegan', 'quick']],
    ['fb-rodzynki', 'Rodzynki sułtańskie', 'Owoce', 299, 3.1, 79.2, 59.2, 0.5, 0.1, 3.7, 0.03, 30, '2 łyżki', ['vegan']],

    ['fb-brokul', 'Brokuł świeży / różyczki mrożone', 'Warzywa', 34, 2.8, 6.6, 1.7, 0.4, 0.1, 2.6, 0.03, 200, '1/2 główki', ['lowkcal', 'fiber', 'vegan']],
    ['fb-kalafior', 'Kalafior świeży / ryż z kalafiora', 'Warzywa', 25, 1.9, 5.0, 1.9, 0.3, 0.1, 2.0, 0.03, 250, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-szpinak', 'Szpinak baby świeży', 'Warzywa', 23, 2.9, 3.6, 0.4, 0.4, 0.1, 2.2, 0.08, 80, '2 garści', ['lowkcal', 'keto', 'vegan']],
    ['fb-rukola', 'Rukola / Mieszanka sałat', 'Warzywa', 25, 2.6, 3.7, 2.0, 0.7, 0.1, 1.6, 0.04, 60, '2 garści', ['lowkcal', 'keto', 'vegan']],
    ['fb-pomidor', 'Pomidory świeże / koktajlowe', 'Warzywa', 18, 0.9, 3.9, 2.6, 0.2, 0, 1.2, 0.01, 150, '1 duży pomidor', ['lowkcal', 'keto', 'vegan']],
    ['fb-pomidory-puszka', 'Pomidory krojone z puszki / Passata', 'Warzywa', 26, 1.3, 4.5, 3.8, 0.2, 0, 1.2, 0.1, 200, '1/2 puszki', ['lowkcal', 'vegan']],
    ['fb-pomidory-suszone', 'Pomidory suszone bez zalewy / odsączone', 'Warzywa', 213, 5.5, 32.0, 22.0, 6.0, 0.9, 12.0, 2.5, 30, '4 połówki', ['fiber', 'vegan']],
    ['fb-ogorek', 'Ogórek zielony świeży / gruntowy', 'Warzywa', 15, 0.7, 3.6, 1.7, 0.1, 0, 0.5, 0.01, 120, '1/2 długiego ogórka', ['lowkcal', 'keto', 'vegan']],
    ['fb-ogorek-kiszony', 'Ogórki kiszone tradycyjne', 'Warzywa', 12, 1.0, 1.9, 0.5, 0.1, 0, 0.8, 1.8, 120, '2 sztuki', ['lowkcal', 'keto', 'vegan']],
    ['fb-kapusta-kiszona', 'Kapusta kiszona surowa', 'Warzywa', 19, 0.9, 4.3, 1.8, 0.1, 0, 2.9, 1.5, 150, '1 porcja', ['lowkcal', 'fiber', 'vegan']],
    ['fb-papryka-czerw', 'Papryka czerwona świeża', 'Warzywa', 31, 1.0, 6.0, 4.2, 0.3, 0, 2.1, 0.01, 160, '1 papryka', ['lowkcal', 'vegan']],
    ['fb-cukinia', 'Cukinia zielona', 'Warzywa', 17, 1.2, 3.1, 2.5, 0.3, 0.1, 1.0, 0.01, 250, '1 średnia', ['lowkcal', 'keto', 'vegan']],
    ['fb-baklazan', 'Bakłażan świeży', 'Warzywa', 25, 1.0, 5.9, 3.5, 0.2, 0, 3.0, 0.01, 250, '1 sztuka', ['lowkcal', 'vegan']],
    ['fb-szparagi', 'Szparagi zielone', 'Warzywa', 20, 2.2, 3.9, 1.9, 0.1, 0, 2.1, 0.01, 150, '1 pęczek mały', ['lowkcal', 'keto', 'vegan']],
    ['fb-fasolka-szparag', 'Fasolka szparagowa zielona', 'Warzywa', 31, 1.8, 7.0, 3.3, 0.2, 0, 2.7, 0.01, 200, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-marchew', 'Marchew surowa', 'Warzywa', 41, 0.9, 9.6, 4.7, 0.2, 0, 2.8, 0.17, 100, '1 duża marchewka', ['lowkcal', 'vegan']],
    ['fb-buraki', 'Buraki gotowane na parze (obrane)', 'Warzywa', 44, 1.7, 10.0, 8.0, 0.2, 0, 2.0, 0.2, 150, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-pieczarki', 'Pieczarki białe / brunatne', 'Warzywa', 22, 3.1, 3.3, 2.0, 0.3, 0, 1.0, 0.01, 150, '6 sztuk', ['lowkcal', 'keto', 'vegan']],
    ['fb-cebula', 'Cebula żółta / czerwona', 'Warzywa', 40, 1.1, 9.3, 4.2, 0.1, 0, 1.7, 0.01, 100, '1 sztuka', ['lowkcal', 'vegan']],
    ['fb-ziemniaki', 'Ziemniaki młode / obrane surowe', 'Warzywa', 77, 2.0, 17.5, 0.8, 0.1, 0, 2.2, 0.01, 250, '3 średnie', ['vegan']],
    ['fb-bataty', 'Bataty (słodkie ziemniaki)', 'Warzywa', 86, 1.6, 20.1, 4.2, 0.1, 0, 3.0, 0.05, 220, '1 średni batat', ['vegan']],
    ['fb-groszek-ziel', 'Groszek zielony mrożony / świeży', 'Warzywa', 81, 5.4, 14.4, 5.7, 0.4, 0.1, 5.7, 0.01, 100, '1 porcja', ['fiber', 'vegan']],
    ['fb-kukurydza', 'Kukurydza konserwowa (odsączona)', 'Warzywa', 86, 3.2, 18.7, 6.3, 1.4, 0.2, 2.0, 0.55, 100, '1/2 puszki', ['vegan', 'quick']],
    ['fb-awokado-warzywna-mieszanka', 'Mieszanka warzyw na patelnię (mrożona)', 'Warzywa', 42, 2.1, 6.8, 2.2, 0.5, 0.1, 3.1, 0.04, 225, '1/2 paczki', ['lowkcal', 'vegan', 'quick']],

    ['fb-tofu', 'Tofu naturalne / wędzone', 'Strączki', 132, 14.5, 1.8, 0.5, 7.2, 1.1, 1.5, 0.05, 180, '1 kostka', ['highp', 'vegan', 'keto']],
    ['fb-tempeh', 'Tempeh sojowy naturalny', 'Strączki', 192, 20.3, 7.6, 0, 10.8, 2.5, 4.5, 0.02, 150, '1 porcja', ['highp', 'vegan']],
    ['fb-edamame', 'Edamame (ziarna soi zielone)', 'Strączki', 121, 11.9, 8.9, 2.2, 5.2, 0.6, 5.2, 0.02, 100, '1 porcja', ['highp', 'fiber', 'vegan']],
    ['fb-ciecierzyca', 'Ciecierzyca konserwowa (odsączona)', 'Strączki', 135, 7.2, 19.0, 1.5, 2.4, 0.3, 5.5, 0.6, 120, '1/2 puszki', ['fiber', 'vegan', 'quick']],
    ['fb-fasola-czerwona', 'Czerwona fasola z puszki (odsączona)', 'Strączki', 112, 7.8, 16.5, 0.8, 0.6, 0.1, 6.5, 0.5, 120, '1/2 puszki', ['fiber', 'vegan', 'quick']],
    ['fb-fasola-biala', 'Biała fasola z puszki (odsączona)', 'Strączki', 114, 8.2, 17.5, 0.7, 0.5, 0.1, 6.2, 0.5, 120, '1/2 puszki', ['fiber', 'vegan', 'quick']],
    ['fb-soczewica-czerwona', 'Soczewica czerwona (sucha)', 'Strączki', 345, 25.4, 52.0, 2.0, 1.5, 0.3, 10.8, 0.02, 70, '1 porcja', ['highp', 'fiber', 'vegan']],
    ['fb-soczewica-zielona', 'Soczewica zielona / brązowa (sucha)', 'Strączki', 340, 24.5, 48.0, 2.0, 1.2, 0.2, 16.0, 0.02, 70, '1 porcja', ['highp', 'fiber', 'vegan']],
    ['fb-kotlety-sojowe', 'Kotleciki / Granulat sojowy suchy (TVP)', 'Strączki', 327, 52.0, 19.0, 4.0, 1.2, 0.2, 16.0, 0.03, 50, '1 porcja', ['highp', 'fiber', 'vegan']],

    ['fb-oliwa', 'Oliwa z oliwek Extra Virgin', 'Tłuszcze', 884, 0, 0, 0, 100.0, 14.0, 0, 0, 10, '1 łyżka', ['keto', 'vegan']],
    ['fb-olej-rzepakowy', 'Olej rzepakowy tłoczony na zimno', 'Tłuszcze', 884, 0, 0, 0, 100.0, 7.5, 0, 0, 10, '1 łyżka', ['keto', 'vegan']],
    ['fb-maslo-klarowane', 'Masło klarowane Ghee', 'Tłuszcze', 898, 0, 0, 0, 99.8, 62.0, 0, 0, 10, '1 łyżka', ['keto']],
    ['fb-maslo-82', 'Masło ekstra 82% tłuszczu', 'Tłuszcze', 748, 0.7, 0.7, 0.7, 82.5, 53.0, 0, 0.03, 10, '2 łyżeczki', ['keto', 'quick']],
    ['fb-olej-kokosowy', 'Olej kokosowy nierafinowany', 'Tłuszcze', 892, 0, 0, 0, 99.5, 86.0, 0, 0, 10, '1 łyżka', ['keto', 'vegan']],
    ['fb-olej-mct', 'Olej MCT C8/C10', 'Tłuszcze', 830, 0, 0, 0, 93.0, 93.0, 0, 0, 15, '1 łyżka', ['keto', 'vegan']],

    ['fb-maslo-orzech', 'Masło orzechowe 100% bez dodatków', 'Orzechy', 598, 26.0, 13.0, 5.0, 49.0, 7.0, 8.5, 0.02, 20, '1 czubata łyżka', ['highp', 'keto', 'vegan', 'quick']],
    ['fb-krem-migdalowy', 'Masło migdałowe 100%', 'Orzechy', 614, 21.0, 10.0, 4.4, 55.0, 4.5, 10.5, 0.01, 20, '1 łyżka', ['keto', 'fiber', 'vegan']],
    ['fb-tahini', 'Pasta sezamowa Tahini', 'Orzechy', 595, 17.0, 18.0, 0.5, 53.8, 7.5, 9.3, 0.1, 20, '1 łyżka', ['keto', 'vegan']],
    ['fb-migdaly', 'Migdały łuskane całe / płatki', 'Orzechy', 579, 21.2, 21.6, 4.4, 49.9, 3.8, 12.5, 0.01, 25, '1 mała garść', ['keto', 'fiber', 'vegan']],
    ['fb-orzechy-wloskie', 'Orzechy włoskie łuskane', 'Orzechy', 654, 15.2, 13.7, 2.6, 65.2, 6.1, 6.7, 0.01, 20, '5 połówek', ['keto', 'vegan']],
    ['fb-orzechy-nerkowca', 'Orzechy nerkowca', 'Orzechy', 553, 18.2, 30.2, 5.9, 43.8, 7.8, 3.3, 0.02, 25, '1 garść', ['vegan']],
    ['fb-orzechy-ziemne', 'Orzechy arachidowe niesolone', 'Orzechy', 567, 25.8, 16.1, 4.7, 49.2, 6.8, 8.5, 0.02, 25, '1 garść', ['highp', 'keto', 'vegan']],
    ['fb-pistacje', 'Pistacje prażone bez łupin', 'Orzechy', 562, 20.2, 27.2, 7.7, 45.3, 5.9, 10.6, 0.8, 25, '1 garść', ['fiber', 'vegan']],
    ['fb-pestki-dyni', 'Pestki dyni łuskane', 'Orzechy', 559, 30.2, 10.7, 1.4, 49.0, 8.7, 6.0, 0.02, 20, '2 łyżki', ['highp', 'keto', 'vegan']],
    ['fb-slonecznik', 'Nasiona słonecznika łuskane', 'Orzechy', 584, 20.8, 20.0, 2.6, 51.5, 4.5, 8.6, 0.01, 20, '2 łyżki', ['keto', 'vegan']],
    ['fb-chia', 'Nasiona chia', 'Orzechy', 486, 16.5, 42.1, 0, 30.7, 3.3, 34.4, 0.02, 15, '1 łyżka', ['fiber', 'vegan']],
    ['fb-siemie-lniane', 'Siemię lniane mielone / złote', 'Orzechy', 534, 18.3, 28.9, 1.6, 42.2, 3.7, 27.3, 0.03, 15, '1.5 łyżki', ['keto', 'fiber', 'vegan']],
    ['fb-wiorki-kokosowe', 'Wiórki kokosowe niesłodzone', 'Orzechy', 660, 6.9, 23.6, 7.4, 64.5, 57.0, 16.3, 0.03, 15, '2 łyżki', ['keto', 'fiber', 'vegan']],

    ['fb-baton-prot', 'Baton proteinowy (standard 60g)', 'Przekąski', 358, 33.0, 31.0, 3.5, 11.5, 5.5, 7.0, 0.45, 60, '1 baton (60g)', ['highp', 'quick']],
    ['fb-gorzka-czekolada', 'Czekolada gorzka 85% kakao', 'Przekąski', 585, 10.5, 22.0, 14.0, 48.0, 28.0, 13.0, 0.02, 20, '2 kostki', ['keto', 'vegan', 'quick']],
    ['fb-gorzka-czekolada-70', 'Czekolada gorzka 70% kakao', 'Przekąski', 552, 8.0, 34.0, 28.0, 40.0, 24.0, 9.0, 0.02, 20, '2 kostki', ['vegan', 'quick']],
    ['fb-hummus', 'Hummus klasyczny', 'Przekąski', 245, 7.2, 14.0, 1.2, 17.0, 2.3, 5.0, 1.1, 45, '2 łyżki', ['vegan', 'quick']],
    ['fb-olwki', 'Oliwki zielone / czarne bez pestek', 'Przekąski', 115, 0.8, 6.3, 0, 10.7, 1.4, 3.2, 2.1, 40, '10 oliwek', ['keto', 'vegan', 'quick']],
    ['fb-kabanos-vege', 'Kabanosy roślinne wysokobiałkowe', 'Przekąski', 305, 22.0, 11.0, 2.0, 18.0, 3.5, 7.0, 2.3, 45, '2 sztuki', ['highp', 'vegan', 'quick']],
    ['fb-popcorn-bez-masla', 'Popcorn prażony na sucho (bez tłuszczu)', 'Przekąski', 382, 12.0, 74.0, 0.9, 4.5, 0.6, 14.5, 0.02, 30, '1 duża miska', ['fiber', 'vegan']],
    ['fb-zelki-bez-cukru', 'Żelki proteinowe / bez dodatku cukru', 'Przekąski', 205, 16.0, 48.0, 0.5, 0.2, 0, 12.0, 0.05, 50, '1/2 paczki', ['quick']],

    ['fb-whey', 'Odżywka białkowa WPC 80%', 'Suplementy', 392, 78.0, 6.5, 4.5, 5.5, 3.2, 0.5, 0.4, 30, '1 miarka (30g)', ['highp', 'quick']],
    ['fb-wpi', 'Izolat białka serwatkowego WPI 90%', 'Suplementy', 372, 88.0, 2.0, 1.5, 1.2, 0.7, 0, 0.35, 30, '1 miarka (30g)', ['highp', 'lactosefree', 'quick']],
    ['fb-bcaa-whey-vegan', 'Izolat białka sojowego / grochowego 85%', 'Suplementy', 375, 84.0, 2.5, 0.5, 2.5, 0.6, 1.8, 1.4, 30, '1 miarka (30g)', ['highp', 'vegan', 'lactosefree']],
    ['fb-kazeina', 'Kazeina micelarna (nocna)', 'Suplementy', 362, 80.0, 5.0, 4.0, 2.0, 1.2, 0, 0.35, 30, '1 miarka (30g)', ['highp', 'quick']],
    ['fb-carbo', 'Węglowodany Carbo / Vitargo', 'Suplementy', 380, 0, 95.0, 8.0, 0, 0, 0, 0.05, 40, '1 miarka', ['vegan', 'quick']],
    ['fb-gainer', 'Odżywka Gainer (masa)', 'Suplementy', 385, 22.0, 69.0, 14.0, 2.3, 1.1, 1.0, 0.4, 100, '1 porcja (100g)', ['quick']],
    ['fb-kolagen', 'Kolagen hydrolizowany w proszku', 'Suplementy', 360, 90.0, 0, 0, 0, 0, 0, 0.8, 15, '1 miarka (15g)', ['highp', 'lactosefree']],

    ['fb-kakao', 'Kakao naturalne ciemne 100% (odtłuszczone)', 'Sosy', 302, 22.0, 12.0, 1.5, 11.0, 6.5, 31.0, 0.05, 10, '1 łyżeczka czubata', ['fiber', 'vegan']],
    ['fb-miod', 'Miód pszczeli naturalny', 'Sosy', 304, 0.3, 82.4, 82.1, 0, 0, 0.2, 0.01, 20, '1 łyżka', ['glutenfree']],
    ['fb-syrop-klonowy', 'Syrop klonowy 100%', 'Sosy', 260, 0, 67.0, 60.0, 0.1, 0, 0, 0.03, 20, '1 łyżka', ['vegan']],
    ['fb-erytrytol', 'Erytrytol / Słodzik zero kalorii', 'Sosy', 0, 0, 0, 0, 0, 0, 0, 0, 15, '1 łyżka', ['lowkcal', 'vegan', 'keto']],
    ['fb-sos-zero', 'Sos Zero Kalorii (czekolada / słony karmel / BBQ)', 'Sosy', 18, 0.3, 3.5, 0.2, 0.2, 0, 1.5, 1.2, 25, '2 łyżki', ['lowkcal', 'vegan', 'quick']],
    ['fb-ketchup-bez-cukru', 'Ketchup bez dodatku cukru (Kotliński / Heinz Zero)', 'Sosy', 55, 1.4, 10.5, 4.5, 0.2, 0, 1.8, 1.8, 30, '2 łyżki', ['lowkcal', 'vegan', 'quick']],
    ['fb-musztarda', 'Musztarda sarepska / Dijon', 'Sosy', 82, 4.4, 5.5, 2.5, 4.5, 0.3, 3.2, 3.4, 15, '1 łyżka', ['keto', 'vegan', 'quick']],
    ['fb-majonez-lekki', 'Majonez lekki (30–35% tł.)', 'Sosy', 330, 1.2, 6.0, 3.5, 33.0, 2.6, 0, 1.4, 20, '1 łyżka', ['quick']],
    ['fb-majonez-klasyk', 'Majonez dekoracyjny Winiary / Kielecki', 'Sosy', 670, 1.3, 2.2, 2.0, 73.0, 5.6, 0, 1.1, 20, '1 łyżka', ['keto', 'quick']],
    ['fb-pesto-zielone', 'Pesto bazyliowe Alla Genovese', 'Sosy', 420, 4.8, 4.5, 1.5, 42.0, 6.5, 2.0, 2.4, 25, '1 łyżka', ['keto', 'quick']],
    ['fb-sos-sojowy', 'Sos sojowy naturalnie warzony', 'Sosy', 62, 6.5, 6.0, 1.5, 0, 0, 0, 14.5, 15, '1 łyżka', ['lowkcal', 'vegan']],
    ['fb-sriracha', 'Sos Sriracha / Chili ostry', 'Sosy', 93, 2.0, 19.0, 14.0, 0.9, 0.2, 1.8, 5.2, 10, '1 łyżeczka', ['vegan', 'quick']],
    ['fb-koncentrat-pom', 'Koncentrat pomidorowy 30%', 'Sosy', 82, 4.3, 18.9, 12.0, 0.5, 0.1, 4.1, 0.2, 25, '1 łyżka', ['vegan']],
    ['fb-mleczko-kokos-light', 'Mleczko kokosowe Light z puszki (6% tł.)', 'Sosy', 72, 0.8, 3.2, 1.8, 6.2, 5.4, 0, 0.04, 150, '1/2 puszki', ['vegan', 'lactosefree']],
    ['fb-mleczko-kokos', 'Mleczko kokosowe klasyczne (18% tł.)', 'Sosy', 185, 1.8, 3.0, 2.0, 18.0, 16.0, 0, 0.04, 150, '1/2 puszki', ['keto', 'vegan']],
    ['fb-tzatziki', 'Sos Tzatziki na jogurcie greckim', 'Sosy', 95, 3.8, 4.0, 3.0, 7.2, 4.5, 0.5, 0.9, 50, '2 łyżki', ['lowkcal', 'quick']],

    ['fb-woda-kawa', 'Kawa czarna / Espresso / Americano (bez mleka)', 'Napoje', 2, 0.1, 0, 0, 0, 0, 0, 0, 250, '1 kubek', ['lowkcal', 'vegan', 'quick']],
    ['fb-cola-zero', 'Cola Zero / Pepsi Max / Napój 0 kcal', 'Napoje', 1, 0, 0, 0, 0, 0, 0, 0.02, 330, '1 puszka', ['lowkcal', 'vegan', 'quick']],
    ['fb-izotonik', 'Napój izotoniczny (Olimp / OSHEE)', 'Napoje', 24, 0, 5.8, 4.2, 0, 0, 0, 0.12, 500, '1 butelka', ['quick']],
    ['fb-sok-pomarancz', 'Sok pomarańczowy 100% świeży', 'Napoje', 45, 0.7, 10.4, 8.4, 0.2, 0, 0.2, 0, 250, '1 szklanka', ['vegan']],
    ['fb-woda-kokosowa', 'Woda kokosowa naturalna', 'Napoje', 19, 0.7, 3.7, 2.6, 0.2, 0.1, 1.1, 0.1, 330, '1 puszka', ['lowkcal', 'vegan']],

    ['5900512320999', 'Serek homogenizowany naturalny wysokobiałkowy', 'Nabiał', 79, 11.5, 4.2, 4.2, 1.5, 1.0, 0, 0.11, 200, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['5901520000123', 'Kefir proteinowy naturalny', 'Nabiał', 55, 7.5, 4.3, 4.3, 0.8, 0.5, 0, 0.12, 350, '1 butelka', ['highp', 'lowkcal', 'quick']],
    ['5900861001122', 'Pierś z indyka pieczona w ziołach (gotowa plastry)', 'Mięso', 102, 20.5, 1.5, 0.8, 1.4, 0.5, 0, 1.7, 80, '4 plastry', ['highp', 'lowkcal', 'quick']],
    ['5901234560111', 'Wafle ryżowe z gorzką czekoladą', 'Przekąski', 468, 6.2, 66.0, 21.0, 19.0, 11.5, 3.5, 0.2, 36, '2 wafle', ['quick']],
    ['5900951021234', 'Płatki kukurydziane Corn Flakes (niesłodzone)', 'Zboża', 378, 7.5, 84.0, 7.0, 0.9, 0.2, 3.0, 1.1, 50, '1 miska', ['vegan', 'quick']],
    ['5900014002311', 'Pierś z kurczaka wędzona', 'Mięso', 112, 22.8, 0.8, 0.5, 1.8, 0.5, 0, 2.1, 100, '1 porcja', ['highp', 'lowkcal', 'quick']],
    ['5902709612345', 'Kasza pęczak jęczmienna (sucha)', 'Zboża', 334, 9.8, 68.5, 0.9, 2.1, 0.4, 7.5, 0.01, 80, '1 porcja', ['fiber', 'vegan']],
    ['5902431001234', 'Woda wysokozmineralizowana Muszynianka', 'Napoje', 0, 0, 0, 0, 0, 0, 0, 0.02, 500, '1 butelka', ['lowkcal', 'vegan', 'quick']],
    ['fb-kurczak-burger-fit', 'Burger z piersi kurczaka surowy', 'Mięso', 115, 20.0, 2.0, 0.5, 2.8, 0.8, 0.5, 1.1, 130, '1 burger', ['highp', 'lowkcal']],
    ['fb-halibut', 'Halibut atlantycki filet', 'Ryby', 111, 20.8, 0, 0, 2.3, 0.5, 0, 0.17, 160, '1 filet', ['highp', 'lowkcal']],
    ['fb-dorada', 'Dorada królewska filet', 'Ryby', 100, 19.5, 0, 0, 2.1, 0.5, 0, 0.16, 160, '1 filet', ['highp', 'lowkcal']],
    ['fb-kalmary', 'Kalmary krążki surowe', 'Ryby', 92, 15.6, 3.1, 0, 1.4, 0.4, 0, 0.45, 150, '1 porcja', ['highp', 'lowkcal']],
    ['fb-twarozek-ziarnisty-chilli', 'Serek wiejski z pieprzem / szczypiorkiem', 'Nabiał', 95, 11.2, 2.5, 2.2, 4.5, 2.8, 0.2, 0.8, 150, '1 kubek', ['highp', 'quick']],
    ['fb-jogurt-skyr-owocowy', 'Skyr owocowy bez dodatku cukru', 'Nabiał', 66, 9.8, 5.8, 4.9, 0.2, 0.1, 0.3, 0.11, 150, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-ser-feta-prawdziwa', 'Ser Feta grecka ChNP', 'Nabiał', 264, 14.2, 4.1, 4.1, 21.3, 14.9, 0, 2.8, 45, '1 plaster', ['keto']],
    ['fb-mascarpone', 'Ser Mascarpone', 'Nabiał', 398, 4.8, 3.0, 3.0, 41.0, 27.0, 0, 0.12, 50, '2 łyżki', ['keto']],
    ['fb-serek-homog-wanil', 'Serek homogenizowany waniliowy lekki', 'Nabiał', 114, 7.2, 13.5, 13.0, 3.2, 2.1, 0, 0.12, 150, '1 kubek', ['quick']],
    ['fb-bagietka-pszenna', 'Bagietka francuska / paryska', 'Pieczywo', 274, 8.8, 55.0, 3.2, 1.8, 0.4, 2.5, 1.3, 80, '1/3 bagietki', ['vegan', 'quick']],
    ['fb-ciabatta', 'Bułka Ciabatta z oliwą', 'Pieczywo', 271, 8.5, 51.0, 2.0, 3.5, 0.6, 2.6, 1.3, 90, '1 bułka', ['vegan', 'quick']],
    ['fb-chleb-orkiszowy', 'Chleb orkiszowy na zakwasie', 'Pieczywo', 238, 8.6, 46.5, 2.2, 1.6, 0.3, 5.0, 1.1, 70, '2 kromki', ['fiber', 'vegan', 'quick']],
    ['fb-pita-pelnoziarnista', 'Chlebek Pita pełnoziarnisty', 'Pieczywo', 252, 9.4, 49.0, 2.2, 1.9, 0.3, 6.2, 1.15, 65, '1 sztuka', ['fiber', 'vegan']],
    ['fb-borowka-czarna', 'Jagody leśne świeże / mrożone', 'Owoce', 46, 0.8, 10.5, 8.0, 0.4, 0, 3.2, 0, 100, '1 porcja', ['lowkcal', 'fiber', 'vegan']],
    ['fb-brzoskwinia', 'Brzoskwinia / Nektarynka świeża', 'Owoce', 42, 0.9, 9.5, 8.4, 0.3, 0, 1.6, 0, 150, '1 duża sztuka', ['lowkcal', 'vegan', 'quick']],
    ['fb-sliwki', 'Śliwki węgierki świeże (bez pestek)', 'Owoce', 46, 0.7, 11.4, 9.9, 0.3, 0, 1.4, 0, 150, '4 sztuki', ['lowkcal', 'vegan']],
    ['fb-winogrona', 'Winogrona bezpestkowe', 'Owoce', 69, 0.7, 18.1, 15.5, 0.2, 0, 0.9, 0, 150, '1 kiść mała', ['vegan', 'quick']],
    ['fb-granat', 'Pestki granatu świeże', 'Owoce', 83, 1.7, 18.7, 13.7, 1.2, 0.1, 4.0, 0, 80, '1/2 owocu', ['fiber', 'vegan']],
    ['fb-seler-naciowy', 'Seler naciowy łodygi', 'Warzywa', 16, 0.7, 3.0, 1.3, 0.2, 0, 1.6, 0.2, 100, '2 łodygi', ['lowkcal', 'keto', 'vegan']],
    ['fb-kapusta-pekinka', 'Kapusta pekińska', 'Warzywa', 16, 1.2, 3.2, 1.4, 0.2, 0, 1.2, 0.02, 150, '1 porcja', ['lowkcal', 'keto', 'vegan']],
    ['fb-rzodkiewka', 'Rzodkiewka świeża (pęczek)', 'Warzywa', 16, 0.7, 3.4, 1.9, 0.1, 0, 1.6, 0.08, 80, '6 sztuk', ['lowkcal', 'keto', 'vegan']],
    ['fb-por', 'Por świeży (biała część)', 'Warzywa', 61, 1.5, 14.2, 3.9, 0.3, 0, 1.8, 0.05, 80, '1/2 pora', ['lowkcal', 'vegan']],
    ['fb-dynia-hokkaido', 'Dynia Hokkaido ze skórką (surowa)', 'Warzywa', 38, 1.5, 7.5, 3.0, 0.2, 0, 1.5, 0.01, 250, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-oliwki-kalamata', 'Oliwki Kalamata w zalewie', 'Warzywa', 235, 1.6, 3.8, 0, 23.0, 3.1, 3.8, 3.2, 35, '8 sztuk', ['keto', 'vegan']],
    ['fb-suszony-groch', 'Groch łuskany połówki (suchy)', 'Strączki', 341, 23.8, 52.0, 3.0, 1.4, 0.2, 15.0, 0.02, 70, '1 porcja', ['highp', 'fiber', 'vegan']],
    ['fb-maslo-laskowe', 'Pasta z orzechów laskowych 100%', 'Orzechy', 628, 15.0, 16.7, 4.3, 60.8, 4.5, 9.7, 0, 20, '1 łyżka', ['keto', 'fiber', 'vegan']],
    ['fb-orzechy-pekan', 'Orzechy Pekan', 'Orzechy', 691, 9.2, 13.9, 4.0, 72.0, 6.2, 9.6, 0, 20, '1 mała garść', ['keto', 'vegan']],
    ['fb-mak-niebieski', 'Mak niebieski / mielony', 'Orzechy', 525, 18.0, 28.1, 3.0, 41.6, 4.5, 19.5, 0.03, 15, '1 łyżka', ['keto', 'fiber', 'vegan']],
    ['fb-chip-bialkowy', 'Chipsy proteinowe z soczewicy', 'Przekąski', 404, 21.0, 44.0, 2.5, 13.0, 1.5, 9.5, 1.8, 40, '1 paczka', ['highp', 'vegan', 'quick']],
    ['fb-lody-proteinowe', 'Lody wysokobiałkowe słony karmel / wanilia', 'Przekąski', 115, 8.5, 15.0, 7.5, 2.5, 1.5, 2.0, 0.18, 150, '1/2 kubeczka', ['lowkcal', 'quick']],
    ['fb-dzem-100', 'Dżem bez dodatku cukru (100% owoców)', 'Sosy', 110, 0.6, 25.0, 22.0, 0.2, 0, 2.5, 0.02, 25, '1 łyżka', ['lowkcal', 'vegan']],
    ['fb-sos-teriyaki', 'Sos Teriyaki / Marynata japońska', 'Sosy', 135, 3.5, 29.0, 22.0, 0.1, 0, 0.3, 6.8, 20, '1 łyżka', ['vegan']],
    ['fb-bulion-warzywny', 'Bulion drobiowy / warzywny domowy', 'Sosy', 18, 1.8, 1.2, 0.5, 0.6, 0.2, 0, 0.7, 250, '1 szklanka', ['lowkcal']],
    ['fb-creatine-powder', 'Monohydrat kreatyny czysty (5g = 0 kcal)', 'Suplementy', 0, 0, 0, 0, 0, 0, 0, 0, 5, '1 miarka (5g)', ['lowkcal', 'vegan']],
    ['fb-cytrulina', 'Jabłczan cytruliny (przedtreningówka)', 'Suplementy', 0, 0, 0, 0, 0, 0, 0, 0, 8, '1 miarka (8g)', ['lowkcal', 'vegan']],
    ['fb-kawa-latte-skyr', 'Kawa mrożona z mlekiem 1.5% (bez syropu)', 'Napoje', 29, 2.0, 3.0, 3.0, 0.9, 0.5, 0, 0.08, 300, '1 duża szklanka', ['lowkcal', 'quick']],
    ['fb-piwo-0', 'Piwo bezalkoholowe 0.0% / Radler 0%', 'Napoje', 25, 0.3, 5.5, 2.5, 0, 0, 0, 0.01, 500, '1 butelka', ['lowkcal', 'vegan']],
    ['fb-kokos-jogurt', 'Jogurt kokosowy wegański naturalny', 'Nabiał', 142, 1.6, 5.4, 2.0, 12.5, 11.2, 1.2, 0.06, 150, '1 kubek', ['vegan', 'lactosefree', 'keto']],
    ['fb-ser-camembert', 'Ser Camembert lekki / klasyczny', 'Nabiał', 280, 20.5, 0.5, 0.5, 22.0, 14.5, 0, 1.7, 60, '1/2 krążka', ['highp', 'keto']],
    ['fb-kotlety-z-indyka-sznycel', 'Sznycel z piersi indyka', 'Mięso', 105, 23.8, 0, 0, 0.9, 0.3, 0, 0.12, 150, '1 sznycel', ['highp', 'lowkcal']],
    ['fb-rostbef-gotowy', 'Pieczony rostbef w plastrach (chuda wędlina)', 'Mięso', 132, 24.5, 0.8, 0.5, 3.2, 1.3, 0, 1.8, 60, '4 plastry', ['highp', 'quick']],
    ['fb-maka-migdalowa', 'Mąka migdałowa (Keto / Bezglutenowa)', 'Zboża', 590, 21.0, 12.0, 4.2, 51.0, 4.0, 11.0, 0.01, 40, '1 porcja', ['keto', 'glutenfree', 'fiber', 'vegan']],
    ['fb-maka-kokosowa', 'Mąka kokosowa wysokobłonnikowa', 'Zboża', 388, 17.5, 22.0, 16.0, 14.0, 12.5, 36.0, 0.1, 30, '2 łyżki', ['glutenfree', 'fiber', 'vegan']],
    ['fb-platki-jaglana', 'Płatki jaglane błyskawiczne', 'Zboża', 355, 10.5, 70.0, 1.0, 3.2, 0.5, 3.0, 0.01, 60, '1 porcja', ['glutenfree', 'vegan', 'quick']],
    ['fb-bulki-do-burgera', 'Bułka do burgera pszenna / brioszka', 'Pieczywo', 298, 9.2, 51.0, 6.5, 5.8, 1.8, 2.4, 1.25, 75, '1 bułka', ['quick']],
    ['fb-pizza-spod-pinza', 'Spód rzymski Pinsa Romana', 'Pieczywo', 248, 8.2, 48.0, 1.8, 2.0, 0.3, 2.8, 1.25, 230, '1 placek', ['vegan']],
    ['fb-awokado-olej', 'Olej z awokado tłoczony', 'Tłuszcze', 884, 0, 0, 0, 100.0, 12.0, 0, 0, 10, '1 łyżka', ['keto', 'vegan']],
    ['fb-ocet-balsamiczny', 'Ocet balsamiczny / Krem balsamiczny', 'Sosy', 98, 0.5, 21.0, 18.0, 0, 0, 0, 0.05, 15, '1 łyżka', ['lowkcal', 'vegan']],
    ['fb-parmezan-platki', 'Mozzarella tarta do zapiekania Light', 'Nabiał', 218, 24.5, 2.5, 1.0, 12.0, 7.8, 0, 1.2, 40, '1 garść', ['highp', 'keto']],

    ['fb-pilos-skyr-pitny', 'Skyr pitny owoce leśne / truskawka (Pilos/Fruvita)', 'Nabiał', 57, 7.6, 5.8, 5.2, 0.2, 0.1, 0.3, 0.1, 330, '1 butelka', ['highp', 'lowkcal', 'quick']],
    ['fb-kvarg-waniliowy', 'Kvarg proteinowy waniliowy bez cukru', 'Nabiał', 62, 10.5, 4.1, 3.8, 0.3, 0.2, 0, 0.12, 150, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-pudding-protein-czek', 'Pudding proteinowy czekoladowy (Go Active / Ehrmann)', 'Nabiał', 76, 10.0, 5.2, 4.0, 1.5, 1.0, 0.6, 0.14, 200, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-pudding-protein-karmel', 'Pudding proteinowy słony karmel', 'Nabiał', 78, 10.0, 5.6, 4.2, 1.6, 1.1, 0.2, 0.22, 200, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-mus-protein-kaszka', 'Kaszka proteinowa High Protein wanilia', 'Nabiał', 89, 8.0, 9.8, 4.4, 1.9, 1.2, 0.4, 0.12, 180, '1 kubek', ['quick']],
    ['fb-twarog-klinek-chudy', 'Twaróg klinek chudy 0% (krajanka)', 'Nabiał', 86, 17.5, 3.6, 3.6, 0.3, 0.2, 0, 0.09, 250, '1 kostka', ['highp', 'lowkcal']],
    ['fb-twarog-poltlusty', 'Twaróg półtłusty klinek', 'Nabiał', 132, 18.2, 3.5, 3.5, 4.7, 3.0, 0, 0.1, 200, '1 kostka', ['highp', 'keto']],
    ['fb-twarog-tlusty', 'Twaróg tłusty do serników', 'Nabiał', 165, 17.0, 3.2, 3.2, 9.2, 6.0, 0, 0.1, 200, '1 kostka', ['highp', 'keto']],
    ['fb-serek-wiejski-lekki-150', 'Serek wiejski lekki 3% tłuszczu (Piątnica / Pilos)', 'Nabiał', 81, 11.0, 2.4, 2.4, 3.0, 1.9, 0, 0.7, 150, '1 kubek', ['highp', 'lowkcal', 'quick']],
    ['fb-ser-halloumi-light', 'Ser Halloumi grillowy Light', 'Nabiał', 248, 25.0, 2.2, 1.5, 15.0, 10.2, 0, 2.3, 100, '1/2 kostki', ['highp', 'keto']],
    ['fb-ser-brie', 'Ser pleśniowy Brie klasyczny', 'Nabiał', 334, 20.8, 0.5, 0.5, 27.7, 17.4, 0, 1.6, 50, '2 plastry', ['highp', 'keto']],
    ['fb-ser-burrata', 'Ser Burrata śmietankowy', 'Nabiał', 252, 15.5, 2.0, 1.5, 20.5, 13.8, 0, 0.75, 125, '1 kulka', ['keto']],
    ['fb-ser-krolewski-light', 'Ser Królewski / Edamski Light (plastry)', 'Nabiał', 256, 30.0, 1.2, 0.5, 14.5, 9.2, 0, 1.7, 45, '3 plastry', ['highp', 'keto', 'quick']],
    ['fb-mleko-bez-laktozy', 'Mleko UHT bez laktozy 1.5%', 'Nabiał', 46, 3.3, 4.8, 4.8, 1.5, 0.9, 0, 0.1, 250, '1 szklanka', ['lowkcal', 'lactosefree', 'quick']],
    ['fb-mleko-owsiane-barista', 'Napój owsiany Barista bez dodatku cukru', 'Nabiał', 52, 1.0, 7.2, 3.6, 2.1, 0.4, 0.8, 0.1, 200, '1 szklanka', ['lowkcal', 'vegan', 'lactosefree']],
    ['fb-smie-kremowka-30', 'Śmietanka 30% do sosów i deserów', 'Nabiał', 292, 2.2, 3.2, 3.2, 30.0, 19.5, 0, 0.08, 60, '4 łyżki', ['keto']],
    ['fb-jajo-przepiorcze', 'Jaja przepiórcze surowe', 'Nabiał', 158, 13.1, 0.4, 0.4, 11.1, 3.6, 0, 0.35, 60, '5 sztuk', ['keto']],

    ['fb-poledwiczki-kurczak', 'Polędwiczki z piersi kurczaka surowe', 'Mięso', 105, 23.2, 0, 0, 1.2, 0.3, 0, 0.14, 150, '4 polędwiczki', ['highp', 'lowkcal', 'keto']],
    ['fb-udko-indyka', 'Udziec z indyka bez skóry (mięso mielone / gulasz)', 'Mięso', 129, 20.4, 0, 0, 4.9, 1.4, 0, 0.18, 160, '1 porcja', ['highp', 'keto']],
    ['fb-piers-kaczki-bez-skory', 'Pierś z kaczki bez skóry', 'Mięso', 135, 22.8, 0, 0, 4.5, 1.5, 0, 0.16, 150, '1 pierś', ['highp', 'keto']],
    ['fb-antrykot-wolowy', 'Antrykot wołowy (stek surowy)', 'Mięso', 188, 21.2, 0, 0, 11.5, 4.8, 0, 0.15, 200, '1 stek', ['highp', 'keto']],
    ['fb-polędwica-wolowa', 'Polędwica wołowa chuda', 'Mięso', 142, 22.8, 0, 0, 5.2, 2.0, 0, 0.13, 180, '1 medalion', ['highp', 'keto']],
    ['fb-wolowina-gulaszowa', 'Wołowina łopatka / gulaszowa surowa', 'Mięso', 148, 20.5, 0, 0, 7.1, 2.8, 0, 0.16, 160, '1 porcja', ['highp', 'keto']],
    ['fb-szynka-parmenska', 'Szynka parmeńska / szwarcwaldzka (dojrzewająca)', 'Mięso', 238, 27.5, 0.5, 0.2, 14.0, 5.2, 0, 4.5, 45, '3 plastry', ['highp', 'keto', 'quick']],
    ['fb-bresaola', 'Bresaola wołowa suszona plastry', 'Mięso', 151, 32.0, 0.5, 0.2, 2.0, 0.8, 0, 3.8, 50, '5 plastrów', ['highp', 'keto', 'quick']],
    ['fb-boczek-z-indyka', 'Boczek z piersi indyka (wędzony)', 'Mięso', 118, 18.5, 1.2, 0.5, 4.2, 1.2, 0, 2.2, 60, '4 plastry', ['highp', 'lowkcal']],
    ['fb-kielbasa-drobiowa-chuda', 'Kiełbasa z piersi kurczaka / Krakowska drobiowa', 'Mięso', 124, 21.0, 1.4, 0.6, 3.8, 1.1, 0, 2.1, 70, '1 porcja', ['highp', 'quick']],
    ['fb-kabanosy-kurczak', 'Kabanosy 100% z piersi kurczaka Tarczyński Exclusive', 'Mięso', 412, 34.0, 3.5, 1.5, 29.0, 8.2, 0, 3.6, 40, '3 sztuki', ['highp', 'keto', 'quick']],
    ['fb-watrobka-drobiowa', 'Wątróbka drobiowa surowa', 'Mięso', 119, 17.5, 0.9, 0, 4.8, 1.5, 0, 0.19, 150, '1 porcja', ['highp', 'lowkcal', 'keto']],

    ['fb-losos-wedzony-na-zimno', 'Łosoś atlantycki wędzony na zimno (plastry)', 'Ryby', 192, 22.0, 0, 0, 11.4, 2.4, 0, 2.9, 80, '4 plastry', ['highp', 'keto', 'quick']],
    ['fb-pstrag-wedzony', 'Pstrąg tęczowy filet wędzony na gorąco', 'Ryby', 148, 21.8, 0, 0, 6.4, 1.5, 0, 1.6, 125, '1 filet', ['highp', 'keto', 'quick']],
    ['fb-makrela-wedzona', 'Makrela wędzona bez ości', 'Ryby', 221, 20.7, 0, 0, 15.3, 3.9, 0, 2.1, 100, '1 filet', ['highp', 'keto', 'quick']],
    ['fb-sledz-matias', 'Śledź a la Matjas w zalewie (odsączony)', 'Ryby', 215, 17.5, 0.8, 0.5, 15.8, 3.5, 0, 3.4, 100, '2 filety', ['highp', 'keto']],
    ['fb-morszczuk-filet', 'Morszczuk / Mintaj filet biały mrożony', 'Ryby', 76, 17.2, 0, 0, 0.8, 0.2, 0, 0.22, 180, '1 filet', ['highp', 'lowkcal']],
    ['fb-krewetki-koktajlowe', 'Krewetki koktajlowe obgotowane (odmrożone)', 'Ryby', 85, 18.8, 0.4, 0, 0.9, 0.2, 0, 0.85, 150, '1 porcja', ['highp', 'lowkcal', 'quick']],
    ['fb-tunczyk-olej', 'Tuńczyk w oleju roślinnym (odsączony)', 'Ryby', 198, 24.5, 0, 0, 11.0, 1.8, 0, 1.1, 130, '1 puszka', ['highp', 'keto', 'quick']],
    ['fb-sardynki-pomidory', 'Sardynki w sosie pomidorowym (puszka)', 'Ryby', 162, 18.5, 2.0, 1.5, 8.8, 2.1, 0.4, 1.0, 110, '1 puszka', ['highp', 'quick']],

    ['fb-ryz-do-sushi', 'Ryż kleisty do sushi (suchy)', 'Zboża', 348, 6.8, 78.5, 0.4, 0.6, 0.2, 1.2, 0.01, 80, '1 porcja', ['vegan', 'glutenfree']],
    ['fb-makaron-ryzowy', 'Makaron ryżowy Pad Thai / Vermicelli (suchy)', 'Zboża', 355, 6.5, 80.0, 0.4, 0.8, 0.2, 1.8, 0.02, 70, '1 porcja', ['vegan', 'glutenfree']],
    ['fb-makaron-udon', 'Makaron Udon japoński pszenny (ugotowany próżniowo)', 'Zboża', 132, 3.2, 28.0, 0.5, 0.4, 0.1, 1.2, 0.65, 200, '1 paczka', ['vegan', 'quick']],
    ['fb-makaron-proteinowy', 'Makaron proteinowy z soczewicy / grochu (suchy)', 'Zboża', 344, 25.0, 51.0, 2.5, 2.0, 0.4, 8.5, 0.02, 75, '1 porcja', ['highp', 'fiber', 'vegan', 'glutenfree']],
    ['fb-kuskus-pelnoziarnisty', 'Kuskus pełnoziarnisty / Kasza bulgur gruba (sucha)', 'Zboża', 346, 12.8, 66.0, 1.2, 1.8, 0.3, 10.5, 0.02, 70, '1 porcja', ['fiber', 'vegan', 'quick']],
    ['fb-komosa-czerwona', 'Komosa ryżowa trójkolorowa (sucha)', 'Zboża', 368, 14.1, 57.2, 2.5, 6.1, 0.7, 7.0, 0.01, 70, '1 porcja', ['fiber', 'vegan', 'glutenfree']],
    ['fb-kleik-ryzowy', 'Kleik ryżowy naturalny instant (Cream of Rice)', 'Zboża', 362, 6.9, 81.5, 0.2, 0.7, 0.2, 1.2, 0.01, 55, '1 porcja', ['vegan', 'glutenfree', 'quick']],
    ['fb-manna-blyskawiczna', 'Kasza manna pszenna błyskawiczna', 'Zboża', 348, 10.5, 72.8, 0.8, 1.1, 0.2, 3.2, 0.01, 50, '1 porcja', ['vegan', 'quick']],
    ['fb-granola-bez-cukru', 'Granola pełnoziarnista chrupiąca bez cukru', 'Zboża', 415, 11.5, 52.0, 6.0, 15.0, 2.5, 9.8, 0.15, 50, '1 porcja', ['fiber', 'vegan', 'quick']],
    ['fb-panko-panierka', 'Bułka tarta japońska Panko', 'Zboża', 376, 11.2, 76.0, 3.8, 1.8, 0.4, 3.0, 0.85, 25, '2 łyżki', ['vegan']],
    ['fb-gnocchi-ziemniaczane', 'Kluseczki ziemniaczane Gnocchi świeże', 'Zboża', 162, 3.8, 34.0, 0.8, 0.6, 0.1, 2.0, 0.9, 250, '1 porcja', ['vegan', 'quick']],

    ['fb-bulka-kajzerka', 'Bułka Kajzerka pszenna klasyczna', 'Pieczywo', 292, 8.9, 57.5, 2.5, 2.2, 0.4, 2.6, 1.2, 55, '1 bułka', ['vegan', 'quick']],
    ['fb-bulka-grahamka', 'Bułka Grahamka pełnoziarnista', 'Pieczywo', 252, 9.2, 47.0, 2.1, 2.1, 0.4, 6.2, 1.15, 70, '1 bułka', ['fiber', 'vegan', 'quick']],
    ['fb-tost-zytni', 'Chleb tostowy pełnoziarnisty / 3 ziarna', 'Pieczywo', 258, 9.5, 45.0, 3.5, 3.8, 0.8, 5.5, 1.2, 56, '2 tosty', ['fiber', 'vegan', 'quick']],
    ['fb-bajgiel-pszenny', 'Bajgiel pszenny / z sezamem', 'Pieczywo', 275, 10.2, 53.0, 4.5, 2.0, 0.4, 2.5, 1.1, 85, '1 bajgiel', ['quick']],
    ['fb-tortilla-protein', 'Placki Tortilla wysokobiałkowe (High Protein)', 'Pieczywo', 268, 22.0, 28.0, 2.0, 6.2, 1.4, 9.0, 1.35, 62, '1 placek', ['highp', 'fiber', 'quick']],
    ['fb-tortilla-kukurydziana', 'Małe placki Tortilla kukurydziane do Tacos', 'Pieczywo', 228, 5.8, 44.5, 1.4, 2.8, 0.5, 4.2, 0.7, 60, '2 sztuki', ['glutenfree', 'vegan', 'quick']],
    ['fb-wasa-zytnie', 'Pieczywo chrupkie żytnie Wasa 100%', 'Pieczywo', 338, 9.5, 63.0, 2.0, 2.0, 0.4, 19.0, 1.1, 30, '3 kromki', ['fiber', 'vegan', 'quick']],

    ['fb-pomarancza', 'Pomarańcza świeża obrana', 'Owoce', 47, 0.9, 11.8, 9.4, 0.1, 0, 2.4, 0, 200, '1 duża sztuka', ['lowkcal', 'vegan', 'quick']],
    ['fb-mandarynki', 'Mandarynki / Klementynki', 'Owoce', 53, 0.8, 13.3, 10.6, 0.3, 0, 1.8, 0, 140, '2 sztuki', ['lowkcal', 'vegan', 'quick']],
    ['fb-grejpfrut', 'Grejpfrut różowy (miąższ)', 'Owoce', 42, 0.8, 10.7, 6.9, 0.1, 0, 1.6, 0, 220, '1 cały owoc', ['lowkcal', 'vegan', 'quick']],
    ['fb-ananas-swiezy', 'Ananas świeży (kostka)', 'Owoce', 50, 0.5, 13.1, 9.9, 0.1, 0, 1.4, 0, 150, '1 porcja', ['lowkcal', 'vegan']],
    ['fb-arbuz', 'Arbuz czerwony (miąższ bez pestek)', 'Owoce', 30, 0.6, 7.6, 6.2, 0.2, 0, 0.4, 0, 300, '1 duży kawałek', ['lowkcal', 'vegan', 'quick']],
    ['fb-visnie-mrozone', 'Wiśnie drylowane mrożone (do owsianki)', 'Owoce', 50, 1.0, 12.2, 8.5, 0.3, 0, 1.6, 0, 100, '1 garść', ['lowkcal', 'vegan']],
    ['fb-daktyle-suszone', 'Daktyle suszone Medjool (naturalny karmel)', 'Owoce', 277, 1.8, 75.0, 66.0, 0.2, 0, 6.7, 0, 30, '3 daktyle', ['fiber', 'vegan', 'quick']],
    ['fb-rodzynki', 'Rodzynki sułtańskie suszone', 'Owoce', 299, 3.1, 79.0, 59.0, 0.5, 0.1, 3.7, 0.03, 30, '2 łyżki', ['vegan', 'quick']],
    ['fb-zurawina-suszona', 'Żurawina suszona (słodzona sokiem jabłkowym)', 'Owoce', 308, 0.2, 82.0, 65.0, 1.1, 0.1, 5.7, 0.01, 25, '2 łyżki', ['fiber', 'vegan']],

    ['fb-szparagi', 'Szparagi zielone świeże', 'Warzywa', 20, 2.2, 3.9, 1.9, 0.1, 0, 2.1, 0.01, 150, '6 pędów', ['lowkcal', 'keto', 'vegan']],
    ['fb-kalafior-swiezy', 'Kalafior świeży / różyczki (ryż z kalafiora)', 'Warzywa', 25, 1.9, 5.0, 1.9, 0.3, 0, 2.0, 0.03, 250, '1 porcja', ['lowkcal', 'keto', 'vegan']],
    ['fb-fasolka-szparagowa', 'Fasolka szparagowa zielona (świeża / mrożona)', 'Warzywa', 31, 1.8, 7.0, 3.3, 0.2, 0, 2.7, 0.01, 180, '1 porcja', ['lowkcal', 'keto', 'vegan']],
    ['fb-kukurydza-puszka', 'Kukurydza konserwowa słodka (odsączona)', 'Warzywa', 96, 3.0, 19.0, 4.5, 1.2, 0.2, 2.4, 0.45, 70, '3 łyżki', ['lowkcal', 'vegan', 'quick']],
    ['fb-groszek-mrozony', 'Groszek zielony mrożony', 'Warzywa', 81, 5.4, 14.4, 5.7, 0.4, 0.1, 5.5, 0.01, 100, '1 porcja', ['lowkcal', 'fiber', 'vegan']],
    ['fb-buraki-gotowane', 'Buraki gotowane na parze (próżniowo)', 'Warzywa', 44, 1.7, 10.0, 7.9, 0.2, 0, 2.0, 0.1, 150, '2 buraki', ['lowkcal', 'vegan', 'quick']],
    ['fb-pieczarki', 'Pieczarki białe świeże', 'Warzywa', 22, 3.1, 3.3, 2.0, 0.3, 0, 1.0, 0.01, 150, '1 porcja', ['lowkcal', 'keto', 'vegan']],
    ['fb-ogorki-kiszone', 'Ogórki kiszone naturalne domowe', 'Warzywa', 12, 1.0, 2.0, 0.5, 0.1, 0, 1.2, 2.1, 120, '2 sztuki', ['lowkcal', 'keto', 'vegan', 'quick']],
    ['fb-kapusta-kiszona', 'Kapusta kiszona surowa (probiotyk)', 'Warzywa', 19, 1.1, 3.6, 1.8, 0.2, 0, 2.9, 1.6, 150, '1 garść', ['lowkcal', 'keto', 'vegan', 'quick']],
    ['fb-kimchi', 'Kimchi pikantne fermentowane', 'Warzywa', 23, 1.5, 4.0, 1.8, 0.5, 0.1, 2.4, 1.8, 80, '1 porcja', ['lowkcal', 'keto', 'vegan', 'quick']],
    ['fb-kukurydza-mini-cebula', 'Cebula czerwona / biała świeża', 'Warzywa', 40, 1.1, 9.3, 4.2, 0.1, 0, 1.7, 0.01, 80, '1 średnia', ['lowkcal', 'vegan']],
    ['fb-czosnek', 'Czosnek świeży obrany', 'Warzywa', 149, 6.4, 33.0, 1.0, 0.5, 0.1, 2.1, 0.02, 10, '2 ząbki', ['vegan']],
    ['fb-imbir-swiezy', 'Korzeń imbiru świeży', 'Warzywa', 80, 1.8, 17.8, 1.7, 0.8, 0.2, 2.0, 0.01, 15, '1 kawałek', ['lowkcal', 'vegan']],

    ['fb-hummus-klasyczny', 'Hummus klasyczny z ciecierzycy i tahini', 'Strączki', 248, 7.8, 15.0, 0.8, 16.5, 2.2, 6.0, 1.0, 50, '2 łyżki', ['fiber', 'vegan', 'quick']],
    ['fb-fasolka-czerwona-puszka', 'Fasola czerwona konserwowa (odsączona)', 'Strączki', 112, 7.6, 17.5, 0.8, 0.6, 0.1, 6.4, 0.55, 120, '1/2 puszki', ['lowkcal', 'fiber', 'vegan', 'quick']],
    ['fb-fasola-biala', 'Fasola biała konserwowa (odsączona)', 'Strączki', 118, 7.8, 19.0, 0.6, 0.5, 0.1, 6.0, 0.55, 120, '1/2 puszki', ['lowkcal', 'fiber', 'vegan']],
    ['fb-boczniak-tofu-wedzone', 'Tofu wędzone (Polsoja / Go Vege)', 'Strączki', 144, 15.5, 1.8, 0.5, 8.2, 1.2, 1.0, 1.3, 180, '1 kostka', ['highp', 'keto', 'vegan', 'quick']],
    ['fb-tempeh-sojowy', 'Tempeh sojowy naturalny / marynowany', 'Strączki', 193, 20.3, 7.6, 0.5, 10.8, 2.2, 5.0, 0.02, 120, '1 porcja', ['highp', 'fiber', 'vegan']],

    ['fb-orzechy-laskowe', 'Orzechy laskowe surowe', 'Orzechy', 628, 15.0, 16.7, 4.3, 60.8, 4.5, 9.7, 0, 25, '1 garść', ['keto', 'fiber', 'vegan', 'quick']],
    ['fb-pestki-slonecznika', 'Nasiona słonecznika łuskane', 'Orzechy', 584, 20.8, 20.0, 2.6, 51.5, 4.5, 8.6, 0.01, 20, '2 łyżki', ['highp', 'keto', 'fiber', 'vegan']],
    ['fb-tahini', 'Pasta sezamowa Tahini 100%', 'Orzechy', 595, 17.0, 21.2, 0.5, 53.8, 7.5, 9.3, 0.1, 15, '1 łyżka', ['highp', 'keto', 'vegan']],
    ['fb-wiorki-kokosowe', 'Wiórki kokosowe niesiarkowane', 'Orzechy', 660, 6.9, 23.7, 7.4, 64.5, 57.2, 16.3, 0.04, 15, '2 łyżki', ['keto', 'fiber', 'vegan']],

    ['fb-baton-barebells', 'Baton proteinowy 55g (bez dodatku cukru ~20g B)', 'Przekąski', 370, 36.4, 30.0, 2.8, 14.5, 7.8, 3.5, 0.45, 55, '1 baton', ['highp', 'quick']],
    ['fb-ciastko-proteinowe', 'Ciasteczko proteinowe Double Chocolate', 'Przekąski', 395, 32.0, 34.0, 4.0, 15.0, 8.0, 4.5, 0.65, 60, '1 ciastko', ['highp', 'quick']],
    ['fb-popcorn-solo', 'Popcorn do mikrofali / solony lekki', 'Przekąski', 410, 9.5, 65.0, 1.0, 12.0, 5.2, 11.0, 1.9, 40, '1 duża miska', ['fiber', 'vegan', 'quick']],
    ['fb-czekolada-70', 'Czekolada gorzka 70–75% kakao', 'Przekąski', 562, 8.2, 34.0, 26.0, 42.0, 25.0, 9.0, 0.02, 20, '2 kostki', ['vegan', 'quick']],
    ['fb-paluszki-slone', 'Paluszki słone klasyczne (Lajkonik)', 'Przekąski', 395, 10.5, 72.0, 2.5, 6.2, 1.2, 3.2, 2.8, 45, '1 porcja', ['vegan', 'quick']],
    ['fb-chrupki-kukurydziane', 'Chrupki kukurydziane naturalne Flips', 'Przekąski', 385, 7.5, 83.0, 1.2, 1.8, 0.3, 2.5, 0.65, 30, '1 garść', ['glutenfree', 'vegan', 'quick']],
    ['fb-pizza-margherita-kawalek', 'Pizza Margherita (szacunek restauracja / 1 kawałek ~135g)', 'Przekąski', 252, 10.8, 31.5, 2.8, 8.8, 4.4, 1.9, 1.35, 135, '1 duży kawałek', ['quick']],
    ['fb-kebab-tortilla', 'Kebab w bułce / rollo z kurczakiem i sosami (szacunek całość)', 'Przekąski', 208, 11.5, 21.0, 2.4, 8.4, 2.5, 1.8, 1.45, 420, '1 duży kebab', ['quick']],
    ['fb-burger-klasyk', 'Burger wołowy klasyczny z serem (szacunek)', 'Przekąski', 265, 15.2, 20.5, 3.8, 13.5, 5.8, 1.5, 1.3, 280, '1 burger', ['highp', 'quick']],
    ['fb-sushi-zestaw', 'Sushi Maki / Nigiri mix łosoś-ogórek', 'Przekąski', 152, 7.2, 25.5, 3.2, 2.2, 0.4, 1.0, 1.4, 240, '8 kawałków', ['quick']],

    ['fb-przyprawa-gyros', 'Przyprawa Gyros / Kurczak Złocisty (sucha mieszanka)', 'Sosy', 220, 7.5, 35.0, 8.0, 4.5, 0.8, 12.0, 32.0, 5, '1 łyżeczka', ['vegan']],
    ['fb-sos-sweet-chili', 'Sos słodko-ostry Sweet Chili TaoTao', 'Sosy', 195, 0.5, 46.5, 42.0, 0.2, 0, 0.6, 2.9, 25, '2 łyżki', ['vegan', 'quick']],
    ['fb-passata-bazylia', 'Passata pomidorowa gęsta w butelce (Dawtona/Mutti)', 'Sosy', 32, 1.5, 5.2, 4.2, 0.2, 0, 1.4, 0.45, 200, '1 szklanka', ['lowkcal', 'vegan', 'quick']],
    ['fb-chrzan-tarty', 'Chrzan tarty stołowy', 'Sosy', 82, 2.4, 14.5, 6.0, 1.4, 0.2, 4.8, 1.2, 15, '1 łyżka', ['lowkcal', 'vegan']],
    ['fb-olej-kokosowy', 'Olej kokosowy nierafinowany / MCT', 'Tłuszcze', 892, 0, 0, 0, 99.8, 86.5, 0, 0, 10, '1 łyżka', ['keto', 'vegan']],
    ['fb-olej-sezamowy', 'Olej sezamowy prażony (do kuchni azjatyckiej)', 'Tłuszcze', 884, 0, 0, 0, 100.0, 14.2, 0, 0, 5, '1 łyżeczka', ['keto', 'vegan']],
    ['fb-smalec-gesi', 'Masło sklarowane Ghee 99.8%', 'Tłuszcze', 898, 0, 0, 0, 99.8, 63.0, 0, 0, 10, '1 łyżeczka', ['keto', 'lactosefree']],

    ['fb-elektrolity-tabletka', 'Elektrolity musujące (Sód + Potas + Magnez, bez cukru)', 'Suplementy', 12, 0, 1.8, 0.2, 0, 0, 0, 12.5, 4, '1 tabletka', ['lowkcal', 'vegan', 'quick']],
    ['fb-kolagen-hydrolizat', 'Kolagen wołowy / rybi hydrolizat proszek', 'Suplementy', 360, 90.0, 0, 0, 0, 0, 0, 0.3, 10, '1 miarka (10g)', ['highp', 'keto']],
    ['fb-eaa-bcaa', 'Aminokwasy EAA / BCAA proszek bez cukru', 'Suplementy', 340, 82.0, 2.0, 0, 0, 0, 0, 0.1, 12, '1 miarka (12g)', ['highp', 'lowkcal', 'vegan']],
    ['fb-bialko-kazeina', 'Odżywka białkowa Kazeina Micelarna (nocna)', 'Suplementy', 368, 78.0, 6.0, 4.5, 2.8, 1.6, 0.5, 0.4, 30, '1 miarka (30g)', ['highp']],
    ['fb-zielona-herbata', 'Herbata zielona / Matcha czysta (napar)', 'Napoje', 2, 0.2, 0.3, 0, 0, 0, 0, 0, 250, '1 kubek', ['lowkcal', 'vegan', 'quick']],
    ['fb-monster-ultra-zero', 'Napój energetyczny Zero Cukru (Ultra / 0 kcal)', 'Napoje', 3, 0, 0.8, 0, 0, 0, 0, 0.18, 500, '1 puszka', ['lowkcal', 'vegan', 'quick']],
    ['fb-kombucha-bez-cukru', 'Kombucha naturalna imbir / klasyczna', 'Napoje', 18, 0.1, 4.2, 3.6, 0, 0, 0, 0.02, 330, '1 butelka', ['lowkcal', 'vegan', 'quick']]
  ];

  const BUILTIN_FOODS = RAW_CATALOG.map(buildItem);

  function getCategories() {
    return CATEGORIES;
  }

  function guessAisle(ingredientName) {
    const n = ' ' + normalizeText(ingredientName) + ' ';
    for (let i = 0; i < AISLE_RULES.length; i++) {
      const rule = AISLE_RULES[i];
      if (rule.keys.some((k) => n.includes(normalizeText(k)))) {
        return rule.aisle;
      }
    }
    return 'Przyprawy, sosy i inne';
  }

  function groupShoppingByAisle(items) {
    const groups = new Map();
    const order = [
      'Mięso i ryby',
      'Nabiał i jaja',
      'Owoce i warzywa',
      'Produkty suche i zboża',
      'Tłuszcze, orzechy i pestki',
      'Przyprawy, sosy i inne'
    ];
    order.forEach((a) => groups.set(a, []));

    (items || []).forEach((item, index) => {
      const aisle = item.aisle || guessAisle(item.name);
      if (!groups.has(aisle)) groups.set(aisle, []);
      groups.get(aisle).push({ ...item, _idx: index, aisle });
    });

    return Array.from(groups.entries())
      .map(([aisle, list]) => ({ aisle, items: list }))
      .filter((g) => g.items.length > 0);
  }

  function rateFoodQuality(food) {
    const kcal = Math.max(1, Number(food.kcal_100g || 0));
    const p = Number(food.protein_100g || 0);
    const s = Number(food.sugar_100g || 0);
    const fib = Number(food.fiber_100g || 0);
    const pRatio = Math.round(((p * 4) / kcal) * 100);
    const fibPer100 = Math.round((fib / kcal) * 1000) / 10;

    let label = 'Zbilansowany';
    let tone = 'neutral';
    let score = 68;

    if (kcal <= 55 && s <= 6) {
      label = 'Bardzo niska kaloryczność';
      tone = 'emerald';
      score = 92;
    } else if (pRatio >= 45) {
      label = `Źródło białka (${pRatio}% kcal)`;
      tone = 'brand';
      score = Math.min(98, 72 + Math.round(pRatio / 3));
    } else if (fib >= 6) {
      label = `Wysoki błonnik (${fib}g/100g)`;
      tone = 'sky';
      score = 86;
    } else if (s >= 22 && p < 8) {
      label = 'Wysoki poziom cukrów';
      tone = 'warn';
      score = 42;
    } else if (kcal >= 520 && p < 15) {
      label = 'Wysoka gęstość kcal';
      tone = 'amber';
      score = 58;
    }

    return { label, tone, score, proteinPct: pRatio, fiberPer100Kcal: fibPer100 };
  }

  function portionPresets(food) {
    const defG = Math.max(1, Math.round(Number(food.serving_g || 100)));
    const cat = food.category || food.brand || '';
    const list = [];
    const seen = new Set();

    function push(grams, label) {
      const g = Math.max(1, Math.round(grams));
      if (seen.has(g)) return;
      seen.add(g);
      list.push({ grams: g, label });
    }

    push(defG, `${food.unit_label || 'Porcja'} (${defG}g)`);
    if (cat === 'Tłuszcze' || cat === 'Sosy' || cat === 'Orzechy') {
      push(5, 'Łyżeczka (5g)');
      push(15, 'Łyżka (15g)');
      push(30, '2 łyżki (30g)');
      push(100, '100g');
    } else if (cat === 'Napoje') {
      push(150, 'Mała (150ml)');
      push(250, 'Szklanka (250ml)');
      push(330, 'Puszka (330ml)');
      push(500, 'Butelka (500ml)');
    } else if (cat === 'Suplementy') {
      push(5, '5g (miarka mała)');
      push(30, 'Miarka (30g)');
      push(45, '1.5 miarki (45g)');
      push(100, '100g');
    } else {
      push(Math.max(10, Math.round(defG * 0.5)), `1/2 porcji (${Math.max(10, Math.round(defG * 0.5))}g)`);
      push(100, '100g');
      push(Math.round(defG * 1.5), `1.5x (${Math.round(defG * 1.5)}g)`);
      push(defG * 2, `2x (${defG * 2}g)`);
    }
    return list.slice(0, 5);
  }

  function search(query, category = 'all', tagFilter = 'all', customFoods = []) {
    const all = [...(customFoods || []), ...BUILTIN_FOODS];
    const q = normalizeText(query);

    return all
      .filter((f) => {
        const fCat = f.category || f.brand || '';
        if (category !== 'all' && fCat !== category) return false;
        if (tagFilter === 'highp' && Number(f.protein_100g || 0) < 15) return false;
        if (tagFilter === 'lowkcal' && Number(f.kcal_100g || 0) > 120) return false;
        if (tagFilter === 'fiber' && Number(f.fiber_100g || 0) < 5) return false;
        if (tagFilter === 'quick' && !(f.tags || []).includes('quick')) return false;
        if (tagFilter === 'vegan' && !(f.tags || []).includes('vegan')) return false;
        if (!q) return true;
        const nameNorm = normalizeText(f.name);
        const brandNorm = normalizeText(f.brand);
        const catNorm = normalizeText(fCat);
        const barcodeNorm = normalizeText(f.barcode);
        return nameNorm.includes(q) || brandNorm.includes(q) || catNorm.includes(q) || barcodeNorm.includes(q);
      })
      .sort((a, b) => {
        if (!q) return 0;
        const an = normalizeText(a.name);
        const bn = normalizeText(b.name);
        const aStarts = an.startsWith(q) ? 1 : 0;
        const bStarts = bn.startsWith(q) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        return an.length - bn.length;
      });
  }

  function computeNutrition(food, grams) {
    const g = Math.max(1, Number(grams || 100));
    const factor = g / 100;
    return {
      grams: Math.round(g * 10) / 10,
      kcal: Math.round(Number(food.kcal_100g || 0) * factor * 10) / 10,
      protein_g: Math.round(Number(food.protein_100g || 0) * factor * 10) / 10,
      carbs_g: Math.round(Number(food.carbs_100g || 0) * factor * 10) / 10,
      sugar_g: Math.round(Number(food.sugar_100g || 0) * factor * 10) / 10,
      fat_g: Math.round(Number(food.fat_100g || 0) * factor * 10) / 10,
      fiber_g: Math.round(Number(food.fiber_100g || 0) * factor * 10) / 10,
      salt_g: Math.round(Number(food.salt_100g || 0) * factor * 100) / 100
    };
  }

  return {
    CATEGORIES,
    BUILTIN_FOODS,
    normalizeText,
    getCategories,
    guessAisle,
    groupShoppingByAisle,
    rateFoodQuality,
    portionPresets,
    search,
    computeNutrition
  };
})();
