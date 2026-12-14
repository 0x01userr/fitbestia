window.FitIcons = (function () {
  const PATHS = {
    flame: '<path d="M12 2.5c.6 3.2-1.8 5.2-3.2 7.2-1.1 1.6-1.3 3.6-.3 5.2.9 1.5 2.5 2.4 4.2 2.1 2-.3 3.3-2 3.3-4.1 0-2.1-1.3-3.7-2.2-5.1 2.7 1.2 4.7 4 4.7 7.1 0 4.2-3.3 7.6-7.5 7.6S3.5 19.1 3.5 14.9c0-4.4 3.4-7.9 8.5-12.4z"/>',
    scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><rect x="7" y="8" width="10" height="8" rx="1.5"/><line x1="10" y1="10" x2="10" y2="14"/><line x1="14" y1="10" x2="14" y2="14"/>',
    utensils: '<path d="M6 3v7a3 3 0 0 0 6 0V3M9 3v18M17 3c1.7 1.8 2.5 4.2 2.5 7v2h-3V3zM16.5 12v9"/>',
    bolt: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
    trend: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.4-1.1L21 7H6"/>',
    droplet: '<path d="M12 2.8C8.4 7.7 5.5 11.3 5.5 14.8a6.5 6.5 0 0 0 13 0c0-3.5-2.9-7.1-6.5-12z"/>',
    dumbbell: '<path d="M6.5 7.5v9M17.5 7.5v9M4 9.5v5M20 9.5v5M6.5 12h11"/>',
    steps: '<path d="M8 14c-1.7 0-3 1.4-3 3.2S6.3 20 8 20s2.5-1.2 2.5-2.8S9.7 14 8 14zM16 4c-1.7 0-3 1.4-3 3.2S14.3 10 16 10s2.5-1.2 2.5-2.8S17.7 4 16 4z"/><path d="M9 11l1.5-2M14 14l1.5-2"/>',
    pill: '<path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 1 1 7-7l7 7a4.95 4.95 0 1 1-7 7z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 5H5a2 2 0 0 0-2 2v1a3 3 0 0 0 3 3h2M16 5h3a2 2 0 0 1 2 2v1a3 3 0 0 1-3 3h-2M12 13v4M8 20h8"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
    heart: '<path d="M12 20.5s-7.5-4.7-9.2-9C1.7 8.4 3.9 5 7.2 5c2 0 3.7 1 4.8 2.6C13.1 6 14.8 5 16.8 5c3.3 0 5.5 3.4 4.4 6.5-1.7 4.3-9.2 9-9.2 9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
    check: '<polyline points="5 12.5 10 17.5 19 7.5"/>',
    chevLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m5 0V4h4v2"/>',
    close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h2"/>',
    download: '<path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    upload: '<path d="M12 15V3m0 0-4 4m4-4 4 4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    scale: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 10a4 4 0 0 1 8 0l-4 2-4-2z"/><line x1="12" y1="10" x2="13.5" y2="7.5"/>',
    ruler: '<path d="M4 16 16 4l4 4L8 20z"/><line x1="9" y1="11" x2="11" y2="13"/><line x1="12" y1="8" x2="14" y2="10"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
    swap: '<polyline points="17 2 21 6 17 10"/><path d="M3 6h18"/><polyline points="7 22 3 18 7 14"/><path d="M21 18H3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    bowl: '<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M8 20h8"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
    cup: '<path d="M7 8h10l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H9.7A1.5 1.5 0 0 1 8.2 19L7 8z"/><path d="M6 8h12M12 3l1.5 5"/>',
    male: '<circle cx="10" cy="14" r="5"/><line x1="13.5" y1="10.5" x2="19" y2="5"/><polyline points="14 5 19 5 19 10"/>',
    female: '<circle cx="12" cy="9" r="5"/><line x1="12" y1="14" x2="12" y2="21"/><line x1="9" y1="18" x2="15" y2="18"/>',
    sliders: '<line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2"/>',
    run: '<circle cx="15" cy="5" r="2"/><path d="M9 19l2-5 3 2v4M7 12l4-3 3 2 3-1"/>',
    bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h4l4 7M10 9l2 4h5"/>',
    swim: '<path d="M3 18c2 1.2 4 1.2 6 0s4-1.2 6 0 4 1.2 6 0"/><circle cx="16" cy="7" r="2"/><path d="M6 13l4-3 4 2"/>',
    barChart: '<rect x="4" y="12" width="3.5" height="8" rx="1"/><rect x="10.25" y="7" width="3.5" height="13" rx="1"/><rect x="16.5" y="4" width="3.5" height="16" rx="1"/>',
    lightbulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.3 1 2.1h5c0-.8.3-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><line x1="10" y1="18.5" x2="14" y2="18.5"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/>',
    play: '<polygon points="7 4 19 12 7 20 7 4"/>',
    pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.5 15a9 9 0 1 1-2.6-9.6L23 10"/>',
    undo: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    star: '<polygon points="12 3 14.9 8.8 21.3 9.7 16.6 14.2 17.7 20.6 12 17.6 6.3 20.6 7.4 14.2 2.7 9.7 9.1 8.8 12 3"/>',
    sparkles: '<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM5 17l.8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.5"/>',
    filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
    shield: '<path d="M12 2l8 4v6c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V6l8-4z"/><polyline points="9 12 11 14 15 10"/>',
    list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    info: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    plate: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="2"/>',
    palette: '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
    command: '<path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"/>'
  };

  const DISH_SVGS = {
    chicken: '<path d="M6 15a5 5 0 0 1 7-6l4 4a5 5 0 0 1-7 6z" fill="currentColor" fill-opacity="0.18"/><path d="M6 15a5 5 0 0 1 7-6l4 4a5 5 0 0 1-7 6z"/><path d="M15.5 8.5 18 6m0 0a1.5 1.5 0 1 1 2 2l-2.5 2.5"/>',
    beef: '<ellipse cx="12" cy="12" rx="8" ry="5.5" fill="currentColor" fill-opacity="0.18"/><ellipse cx="12" cy="12" rx="8" ry="5.5"/><path d="M8.5 12c1.2-1.5 3.5-1.5 4.8 0M14.5 11.5h2"/>',
    fish: '<path d="M4 12s3.5-5 9-5c3.5 0 6 2.5 7 5-1 2.5-3.5 5-7 5-5.5 0-9-5-9-5z" fill="currentColor" fill-opacity="0.18"/><path d="M4 12s3.5-5 9-5c3.5 0 6 2.5 7 5-1 2.5-3.5 5-7 5-5.5 0-9-5-9-5z"/><path d="M4 12 2 9v6l2-3z"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/>',
    oats: '<path d="M4 13h16a8 8 0 0 1-16 0z" fill="currentColor" fill-opacity="0.18"/><path d="M4 13h16a8 8 0 0 1-16 0z"/><circle cx="9" cy="10" r="1.4"/><circle cx="13" cy="9.2" r="1.4"/><circle cx="15.5" cy="11" r="1.2"/>',
    eggs: '<circle cx="12" cy="12" r="7.5" fill="currentColor" fill-opacity="0.12"/><path d="M7 15c-2.2-1.5-2-5.5 0-7.5S13 4.5 16 6s4.5 5.5 2.5 8.5-4.5 4-7.5 3.5S8.5 16 7 15z"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>',
    toast: '<path d="M6 9a3.5 3.5 0 0 1-1-6h14a3.5 3.5 0 0 1-1 6v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9z" fill="currentColor" fill-opacity="0.16"/><path d="M6 9a3.5 3.5 0 0 1-1-6h14a3.5 3.5 0 0 1-1 6v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9z"/><rect x="9.5" y="10" width="5" height="5" rx="1"/>',
    pasta: '<path d="M4 14h16a8 8 0 0 1-16 0z" fill="currentColor" fill-opacity="0.18"/><path d="M4 14h16a8 8 0 0 1-16 0z"/><path d="M7 14c0-3 2-5 5-5s5 2 5 5"/><path d="M9 6l2 5M15 6l-2 5"/>',
    wrap: '<path d="M6 18 17 7a3.2 3.2 0 0 1 4.5 4.5L10.5 22.5a3.2 3.2 0 0 1-4.5-4.5z" fill="currentColor" fill-opacity="0.16"/><path d="M6 18 17 7a3.2 3.2 0 0 1 4.5 4.5L10.5 22.5a3.2 3.2 0 0 1-4.5-4.5z"/><path d="M13 11l3 3M9.5 14.5l3 3"/>',
    salad: '<path d="M4 13h16a8 8 0 0 1-16 0z" fill="currentColor" fill-opacity="0.18"/><path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M8 13c-.5-3 1.5-5.5 4-6 2.5.5 4.5 3 4 6"/><circle cx="9.5" cy="10" r="1"/><circle cx="14" cy="9.5" r="1"/>',
    shake: '<path d="M7.5 8h9l-1.3 12a1.5 1.5 0 0 1-1.5 1.3h-3.4A1.5 1.5 0 0 1 8.8 20L7.5 8z" fill="currentColor" fill-opacity="0.18"/><path d="M7.5 8h9l-1.3 12a1.5 1.5 0 0 1-1.5 1.3h-3.4A1.5 1.5 0 0 1 8.8 20L7.5 8z"/><path d="M6 8h12M12 3l1.5 5M9.5 13h5"/>',
    pancake: '<ellipse cx="12" cy="16" rx="7.5" ry="2.2" fill="currentColor" fill-opacity="0.18"/><ellipse cx="12" cy="16" rx="7.5" ry="2.2"/><ellipse cx="12" cy="12.5" rx="7.5" ry="2.2"/><ellipse cx="12" cy="9" rx="6.5" ry="2"/><rect x="10.5" y="6" width="3" height="2" rx="0.5" fill="currentColor"/>',
    pizza: '<path d="M12 3 4 19a14 14 0 0 0 16 0L12 3z" fill="currentColor" fill-opacity="0.16"/><path d="M12 3 4 19a14 14 0 0 0 16 0L12 3z"/><circle cx="11" cy="12" r="1.3" fill="currentColor"/><circle cx="14" cy="15.5" r="1.3" fill="currentColor"/><circle cx="9.5" cy="16.5" r="1.1"/>',
    burger: '<path d="M5 11a7 7 0 0 1 14 0H5z" fill="currentColor" fill-opacity="0.18"/><path d="M5 11a7 7 0 0 1 14 0H5z"/><line x1="4" y1="14" x2="20" y2="14"/><path d="M5 17h14v1.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V17z"/>',
    dessert: '<path d="M7 11h10l-1 9a2 2 0 0 1-2 1.8h-4A2 2 0 0 1 8 20l-1-9z" fill="currentColor" fill-opacity="0.18"/><path d="M7 11h10l-1 9a2 2 0 0 1-2 1.8h-4A2 2 0 0 1 8 20l-1-9z"/><path d="M8 11a4 4 0 0 1 8 0"/><circle cx="12" cy="5.5" r="1.5" fill="currentColor"/>',
    rice: '<path d="M4 13h16a8 8 0 0 1-16 0z" fill="currentColor" fill-opacity="0.18"/><path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M6.5 13c1-3.5 3-5 5.5-5s4.5 1.5 5.5 5"/><line x1="15" y1="4" x2="12" y2="10"/><line x1="18" y1="5" x2="14" y2="10"/>',
    snack: '<rect x="5" y="7" width="14" height="10" rx="3" fill="currentColor" fill-opacity="0.18"/><rect x="5" y="7" width="14" height="10" rx="3"/><line x1="9" y1="7" x2="9" y2="17"/><line x1="15" y1="7" x2="15" y2="17"/>'
  };

  function svg(name, size = 18, cls = '') {
    const body = PATHS[name] || PATHS.bolt;
    return `<svg class="fb-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function dishSvg(dishKey, size = 20, cls = '') {
    const body = DISH_SVGS[dishKey] || DISH_SVGS.rice;
    return `<svg class="fb-ico ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function mealDishIcon(meal) {
    if (meal?.dish && DISH_SVGS[meal.dish]) return meal.dish;
    const t = String(meal?.title || '').toLowerCase();
    if (t.includes('szejk') || t.includes('koktajl') || meal?.category === 'shake') return 'shake';
    if (t.includes('omlet') || t.includes('naleśnik') || t.includes('pancake') || t.includes('gofry')) return 'pancake';
    if (t.includes('owsiank') || t.includes('ryżank') || t.includes('kasz') || t.includes('jagl')) return 'oats';
    if (t.includes('jajk') || t.includes('szakszuk') || t.includes('jajecznic')) return 'eggs';
    if (t.includes('tost') || t.includes('kanapk') || t.includes('bajgiel') || t.includes('grzank')) return 'toast';
    if (t.includes('makaron') || t.includes('spaghetti') || t.includes('gnocchi') || t.includes('linguine')) return 'pasta';
    if (t.includes('wrap') || t.includes('tortill') || t.includes('burrito') || t.includes('kebab')) return 'wrap';
    if (t.includes('pizza') || t.includes('pinsa')) return 'pizza';
    if (t.includes('burger') || t.includes('mcmuffin')) return 'burger';
    if (t.includes('sałatk') || t.includes('bowl')) return 'salad';
    if (t.includes('łosoś') || t.includes('tuńczyk') || t.includes('dorsz') || t.includes('makrel') || t.includes('krewetk')) return 'fish';
    if (t.includes('wołowin') || t.includes('chili') || t.includes('polędwic') || t.includes('rostbef') || t.includes('stek')) return 'beef';
    if (t.includes('kurczak') || t.includes('indyk') || t.includes('schab')) return 'chicken';
    if (t.includes('pudding') || t.includes('deser') || t.includes('sernik') || t.includes('twaróg') || t.includes('tiramisu') || t.includes('mugcake')) return 'dessert';
    if (meal?.category === 'snack') return 'snack';
    return 'rice';
  }

  function mealDishBadge(meal, size = 20) {
    const key = mealDishIcon(meal);
    const cat = meal?.category || 'lunch';
    return `<span class="dish-badge cat-${cat}">${dishSvg(key, size)}</span>`;
  }

  function mealCategoryIcon(cat) {
    const map = {
      breakfast: 'sun',
      snack2: 'clock',
      lunch: 'bowl',
      dinner: 'moon',
      snack: 'utensils',
      shake: 'cup'
    };
    return map[cat] || 'utensils';
  }

  function workoutIcon(id) {
    const map = {
      gym: 'dumbbell',
      gym_heavy: 'dumbbell',
      run: 'run',
      run_fast: 'run',
      walk: 'steps',
      stairs: 'steps',
      bike: 'bike',
      hiit: 'bolt',
      boxing: 'bolt',
      swim: 'swim',
      row: 'trend',
      elliptical: 'steps',
      football: 'flame',
      mobility: 'heart'
    };
    return map[id] || 'dumbbell';
  }

  function injectStaticIcons() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.dataset.icon;
      const size = Number(el.dataset.iconSize || 18);
      el.innerHTML = svg(name, size);
    });
  }

  return { svg, dishSvg, mealDishIcon, mealDishBadge, mealCategoryIcon, workoutIcon, injectStaticIcons };
})();
