const de = {
  // Step-by-Step Mode
  stepMode: {
    startCooking: 'Kochmodus starten',
    startActivity: 'Aktivität starten',
    step: 'Schritt',
    next: 'Weiter',
    back: 'Zurück',
    done: 'Fertig',
    stepDone: 'Erledigt',
    stepsCompleted: 'Schritte erledigt',
    finish: (stars: number) => `Geschafft! +${stars} Sterne verdienen`,
    alreadyCompleted: 'Bereits abgeschlossen',
  },

  // Shop
  shop: {
    title: 'Shop',
    intro: 'Alles für deinen Lernturm, direkt aus der App bestellen.',
    sections: {
      appExclusive: 'Nur in der App',
      towers: 'Lerntürme',
      sets: 'Sets',
      cloths: 'Startertücher',
      accessories: 'Zubehör',
    } as Record<string, string>,
    from: 'ab',
    soldOut: 'Ausverkauft',
    addToCart: 'In den Warenkorb',
    added: 'Im Warenkorb',
    cart: 'Warenkorb',
    emptyCart: 'Dein Warenkorb ist leer.',
    toShop: 'Zum Shop',
    subtotal: 'Zwischensumme',
    total: 'Total',
    shippingNote: 'Versand und allfällige Rabatte werden im Checkout berechnet.',
    checkout: 'Zur Kasse',
    discountCode: 'Rabattcode',
    apply: 'Einlösen',
    codeNotValid: 'Dieser Code gilt für deinen Warenkorb nicht.',
    country: 'Lieferland',
    countries: { CH: 'Schweiz', DE: 'Deutschland', AT: 'Österreich', LI: 'Liechtenstein' } as Record<string, string>,
    loadError: 'Der Shop konnte nicht geladen werden. Bitte prüfe deine Verbindung.',
    retry: 'Nochmals versuchen',
    notFound: 'Dieses Produkt gibt es nicht mehr.',
    quantity: 'Anzahl',
    remove: 'Entfernen',
    secureCheckout: 'Sicher bezahlen über tuki.ch',
  },

  // Navigation
  nav: {
    home: 'Home',
    recipes: 'Rezepte',
    activities: 'Aktivitäten',
    community: 'Community',
    profile: 'Profil',
    favorites: 'Favoriten',
    weeklyPlan: 'Wochenplan',
    fridgeCheck: 'Zutaten-Check',
    development: 'Entwicklung',
    starShop: 'Sterne-Shop',
    foodTracker: 'Lebensmittel',
    dailyAmounts: 'Tagesmengen',
    shop: 'Shop',
  },

  // Common
  common: {
    all: 'Alle',
    back: 'Zurück',
    cancel: 'Abbrechen',
    save: 'Speichern',
    add: 'Hinzufügen',
    delete: 'Löschen',
    share: 'Teilen',
    min: 'Min.',
    years: 'Jahre',
    yearsShort: 'J.',
    stars: 'Sterne',
    showAll: 'Alle anzeigen',
    noResults: 'Keine Ergebnisse gefunden.',
    tryOtherFilter: 'Versuch einen anderen Filter!',
    recipe: 'Rezept',
    activity: 'Aktivität',
  },

  // Header
  header: {
    title: 'Tuki Family',
  },

  // Notifications
  notifications: {
    title: 'Benachrichtigungen',
    markAllRead: 'Alle gelesen',
    footer: 'Das sind deine neuesten Updates',
    empty: 'Keine neuen Benachrichtigungen',
  },

  // Age Filter
  ageFilter: {
    all: 'Alle',
    ranges: ['1-2 J.', '2-3 J.', '3-5 J.', '5-8 J.'],
  },

  // Difficulty
  difficulty: {
    leicht: 'Leicht',
    mittel: 'Mittel',
    fortgeschritten: 'Fortgeschritten',
    filterAll: 'Alle',
    filterEasy: '⚡ Leicht',
    filterMedium: '🔥 Mittel',
    filterPro: '🌟 Pro',
  },

  // Home Page
  home: {
    greetings: {
      morning: 'Guten Morgen',
      noon: 'Mahlzeit',
      afternoon: 'Guten Nachmittag',
      evening: 'Guten Abend',
    },
    heroQuestion: (name: string) => `Was entdeckt ${name} heute?`,
    heroQuestionGeneric: 'Was entdecken wir heute zusammen?',
    starsLabel: 'Sterne',
    completedLabel: 'Abgeschlossen',
    quickActions: {
      recipes: 'Rezepte',
      activities: 'Aktivitäten',
      development: 'Entwicklung',
      community: 'Community',
    },
    seasonalRecipes: (season: string) => `${season}s-Rezepte`,
    seasonalIdeasFor: (count: number, name: string) => `${count} passende Ideen für ${name}`,
    seasonalIdeasGeneric: (count: number) => `${count} saisonale Ideen für euch entdecken`,
    recipesFor: (name: string) => `Rezepte für ${name}`,
    popularRecipes: 'Beliebte Rezepte',
    activitiesFor: (name: string) => `Aktivitäten für ${name}`,
    activitiesToday: 'Aktivitäten für heute',
    tipOfDay: 'Tuki-Tipp des Tages',
    levelProgress: (level: number) => `Level ${level}/5`,
    starsToNext: (count: number) => `Noch ${count} Sterne bis zum nächsten Level`,
    addChild: 'Kind hinzufügen',
    addChildDesc: 'Für personalisierte Inhalte & Altersempfehlungen',
  },

  // Seasons
  seasons: {
    spring: 'Frühling',
    summer: 'Sommer',
    autumn: 'Herbst',
    winter: 'Winter',
  },

  seasonalTip: {
    spring: { emoji: '🌷', title: 'Frühlings-Tipp', text: 'Ab nach draussen: Pfützen, erste Blumen und Vogelstimmen sind tolle Entdeckungen. Eine dünne Jacke reicht meist, das Wetter wechselt schnell.' },
    summer: { emoji: '🌡️', title: 'Hitze-Tipp für heisse Tage', text: 'Biete deinem Kind regelmässig Wasser an, plant Spielzeit in den Schatten und meidet die pralle Mittagssonne (ca. 11-15 Uhr). Leichte, luftige Kleidung, Sonnenhut und ein kühles Fussbad oder Planschbecken helfen gegen die Hitze.' },
    autumn: { emoji: '🍂', title: 'Herbst-Tipp', text: 'Bunte Blätter sammeln, durch Laub raschen und Kastanien suchen macht Spass. Zwiebellook anziehen, morgens ist es frisch, mittags oft noch warm.' },
    winter: { emoji: '❄️', title: 'Winter-Tipp', text: 'Auch bei Kälte tut frische Luft gut: warm einpacken, Mütze nicht vergessen. Drinnen helfen Bewegungsspiele gegen den Lagerkoller.' },
  },

  // Phase Insights
  phases: {
    discovery: {
      title: 'Entdeckungsphase',
      text: 'Dein Baby entdeckt die Welt mit allen Sinnen. Einfache Texturen und Geschmäcker sind jetzt perfekt!',
    },
    littleSteps: {
      title: 'Kleine Schritte, grosse Abenteuer',
      text: 'Dein Kind wird immer selbstständiger. Lass es Zutaten anfassen und einfache Aufgaben übernehmen.',
    },
    creative: {
      title: 'Kreative Entfaltung',
      text: 'Die Fantasie blüht! Rühren, kneten und dekorieren — dein Kind liebt es, aktiv mitzumachen.',
    },
    explorer: {
      title: 'Kleine Forscher',
      text: 'Warum ist das so? Dein Kind stellt viele Fragen. Nutze Kochen und Basteln zum spielerischen Lernen.',
    },
    miniChef: {
      title: 'Mini-Chef im Einsatz',
      text: 'Dein Kind kann schon richtig mithelfen! Einfache Rezepte selbst zubereiten stärkt das Selbstvertrauen.',
    },
  },

  // Daily Tips
  dailyTips: [
    'Lass dein Kind die Zutaten für das Abendessen aus dem Kühlschrank holen — im Tuki erreicht es alles auf Augenhöhe.',
    'Kinder lieben Rituale: Eine feste Koch-Zeit am Wochenende stärkt die Familienbindung.',
    'Tipp: Benenne Farben und Formen beim Kochen — so lernt dein Kind ganz nebenbei.',
    'Lass dein Kind den Tisch decken — das fördert Zählen, Sortieren und Stolz auf die eigene Leistung.',
    'Gemeinsam einkaufen gehen: Lass dein Kind Obst und Gemüse auswählen und dabei die Sinne nutzen.',
    'Heute mal ein Picknick im Wohnzimmer? Kinder lieben kreative Essorte!',
    'Lass dein Kind mitbestimmen, was heute gekocht wird — das steigert die Freude am Essen.',
  ],

  // Levels
  levels: [
    'Kleiner Entdecker',
    'Küchenhelfer',
    'Nachwuchskoch',
    'Familien-Star',
    'Küchenchef',
  ],

  // Recipes Page
  recipesPage: {
    title: 'Rezepte',
    searchPlaceholder: 'Rezept suchen...',
    resultsCount: (count: number, name?: string) =>
      `${count} Rezepte ${name ? `für ${name} ` : ''}gefunden`,
    noResults: 'Keine Rezepte gefunden.',
    done: 'Erledigt',
  },

  // Recipe Detail
  recipeDetail: {
    notFound: 'Rezept nicht gefunden',
    backToRecipes: 'Zurück zu Rezepten',
    duration: 'Dauer',
    age: 'Alter',
    level: 'Level',
    servings: 'Portionen',
    tukiTip: 'Tuki-Tipp',
    ingredients: '🛒 Zutaten',
    preparation: '👩‍🍳 Zubereitung',
    completed: (stars: number) => `Geschafft! +${stars} Sterne verdient`,
    completeButton: (stars: number) => `⭐ Rezept geschafft — ${stars} Sterne verdienen`,
  },

  // Activities Page
  activitiesPage: {
    title: 'Aktivitäten',
    resultsCount: (count: number, name?: string) =>
      `${count} Aktivitäten ${name ? `für ${name} ` : ''}gefunden`,
    noResults: 'Keine Aktivitäten gefunden.',
  done: 'Erledigt',
  },

  // Activity Detail
  activityDetail: {
    notFound: 'Aktivität nicht gefunden',
    backToActivities: 'Zurück zu Aktivitäten',
    stars: 'Sterne',
    tukiTip: 'Tuki-Tipp',
    learningGoals: '🎓 Das lernt dein Kind',
    materials: '🧰 Das brauchst du',
    steps: '📋 So geht\'s',
    completed: (stars: number) => `Geschafft! +${stars} Sterne verdient`,
    completeButton: (stars: number) => `⭐ Aktivität geschafft — ${stars} Sterne verdienen`,
  },

  // Activity Categories
  categories: {
    motorik: 'Motorik',
    sensorik: 'Sensorik',
    kreativität: 'Kreativität',
    sprache: 'Sprache',
    mathe: 'Zahlen & Logik',
    natur: 'Natur & Wissen',
  },

  // Development Page
  development: {
    title: 'Entwicklung',
    disclaimer: '📋 Jedes Kind entwickelt sich in seinem eigenen Tempo. Diese Meilensteine dienen als Orientierung — nicht als Checkliste. Bei Fragen sprecht mit eurer Kinderärztin.',
    achieved: (count: number, total: number) => `${count}/${total} erreicht`,
    allAchieved: '🎉 Alle Meilensteine dieser Phase erreicht!',
    ageGroups: ['12-18 Mon.', '18-24 Mon.', '2-3 Jahre', '3-5 Jahre', '5-8 Jahre'],
    milestoneCategories: {
      motorik: 'Motorik',
      feinmotorik: 'Feinmotorik',
      sprache: 'Sprache',
      selbstständigkeit: 'Selbstständigkeit',
      kognition: 'Kognition',
      sozial: 'Sozial',
    },
    developmentOf: (name: string) => `Entwicklung von ${name}`,
    trackIndividually: 'Meilensteine individuell tracken',
    milestones: {
      m1: { title: 'Erste Schritte alleine', description: 'Dein Kind läuft die ersten Schritte ohne Hilfe.' },
      m2: { title: 'Turm aus 2-3 Klötzen', description: 'Kann Bauklötze stapeln und einen kleinen Turm bauen.' },
      m3: { title: 'Erste Wörter (5-10)', description: 'Sagt bewusst erste Wörter wie Mama, Papa, Ball, Hund...' },
      m4: { title: 'Aus Becher trinken', description: 'Kann mit beiden Händen aus einem offenen Becher trinken.' },
      m5: { title: 'Treppe steigen (mit Hilfe)', description: 'Geht Treppen hoch, hält sich dabei am Geländer oder an der Hand.' },
      m6: { title: '2-Wort-Sätze', description: 'Mama da, Ball haben, Mehr Milch: erste Zwei-Wort-Kombinationen.' },
      m7: { title: 'Mit Löffel essen', description: 'Kann (meistens) selbst mit dem Löffel essen, auch wenn es kleckert!' },
      m8: { title: 'Kritzeln mit Stift', description: 'Hält einen Stift und macht bewusste Kritzelstriche auf Papier.' },
      m9: { title: 'Rennen & Hüpfen', description: 'Kann rennen ohne hinzufallen und versucht zu hüpfen.' },
      m10: { title: 'Farben benennen', description: 'Erkennt und benennt mindestens 3-4 Grundfarben.' },
      m11: { title: 'Sich selbst anziehen (teilweise)', description: 'Kann Schuhe, Mütze oder Jacke (teilweise) selbst an- und ausziehen.' },
      m12: { title: 'Bis 10 zählen', description: 'Zählt (mit oder ohne Fehler) bis mindestens 10.' },
      m13: { title: 'Mit Schere schneiden', description: 'Kann mit einer Kinderschere entlang einer Linie schneiden.' },
      m14: { title: 'Eigenen Namen schreiben', description: 'Schreibt (vielleicht spiegelverkehrt) den eigenen Namen.' },
      m15: { title: 'Freundschaften schliessen', description: 'Spielt gezielt mit bestimmten Kindern und nennt sie Freund.' },
      m16: { title: 'Geschichten nacherzählen', description: 'Kann eine einfache Geschichte in eigenen Worten nacherzählen.' },
      m17: { title: 'Fahrrad fahren (ohne Stützräder)', description: 'Fährt sicher Fahrrad ohne Stützräder.' },
      m18: { title: 'Uhr lesen (volle Stunden)', description: 'Kann die Uhr lesen und volle Stunden benennen.' },
      m19: { title: 'Eigene Meinung vertreten', description: 'Kann eigene Wünsche und Meinungen klar formulieren.' },
      m20: { title: 'Kleine Texte lesen', description: 'Liest einfache Wörter und kurze Sätze selbstständig.' },
    },
  },

  // Community Page
  community: {
    title: 'Community',
    feedTab: '📱 Feed',
    clubTab: '🔒 Tuki Club beitreten',
    timeAgo: {
      hours: (n: number) => `vor ${n} Std.`,
      days: (n: number) => n === 1 ? 'vor 1 Tag' : `vor ${n} Tagen`,
    },
    postTags: {
      rezept: 'Rezept',
      tipp: 'Tipp',
      frage: 'Frage',
      aktivität: 'Aktivität',
    } as Record<string, string>,
    share: 'Teilen',
    clubTitle: 'Tuki Family Club',
    clubDescription: 'Werde Teil unserer exklusiven Community! Tausche dich mit anderen Tuki-Familien aus, erhalte exklusive Rezepte, frühzeitigen Zugang zu neuen Produkten und vieles mehr.',
    clubFeatures: [
      'Private Eltern-Community',
      'Exklusive Premium-Rezepte',
      'Frühzeitiger Zugang zu neuen Produkten',
      'Direkte Linie zum Tuki-Team',
      'Monatliche Foto-Challenges',
    ],
    joinFree: 'Kostenlos beitreten',
    joinNote: 'Für alle Tuki-Besitzer kostenlos. Registrierung mit Kaufbeleg.',
    commentPlaceholder: 'Kommentar schreiben...',
    commentJustNow: 'gerade eben',
  },

  // Profile Page
  profilePage: {
    title: 'Profil',
    ourChildren: 'Unsere Kinder',
    addChild: 'Kind hinzufügen',
    editChild: 'Kind bearbeiten',
    active: 'Aktiv',
    current: 'Aktuell',
    explorerLevel: 'Entdecker-Level',
    tukiStars: 'Tuki-Sterne',
    completed: 'Abgeschlossen',
    favorites: 'Favoriten',
    myFavorites: 'Meine Favoriten',
    settings: 'Einstellungen',
    language: 'Sprache',
    languageValue: 'Deutsch',
    notifications: 'Benachrichtigungen',
    notificationsValue: 'An',
    appearance: 'Erscheinungsbild',
    appearanceValue: 'Hell',
    appVersion: 'App-Version',
    visitWebsite: 'tuki.ch besuchen',
    deleteConfirmTitle: 'Kind entfernen?',
    deleteConfirmText: 'Alle Favoriten und Fortschritte dieses Kindes werden gelöscht.',
    childAge: {
      months: 'Monate',
      year: 'Jahr',
      years: 'Jahre',
    },
    modal: {
      chooseAvatar: 'Avatar wählen',
      name: 'Name',
      birthDate: 'Geburtsdatum',
    },
  },

  // Account Settings
  accountSettings: {
    title: 'Kontoeinstellungen',
    profileSection: 'Profil',
    changeAvatar: 'Avatar ändern',
    tapToChange: 'Tippen zum Ändern',
    displayName: 'Anzeigename',
    namePlaceholder: 'Name eingeben',
    saveProfile: 'Profil speichern',
    emailSection: 'E-Mail-Adresse',
    currentEmail: 'Aktuelle E-Mail',
    newEmail: 'Neue E-Mail',
    newEmailPlaceholder: 'neue@email.ch',
    changeEmail: 'E-Mail ändern',
    emailSuccess: 'Bestätigungsmail gesendet! Bitte prüfe dein Postfach.',
    passwordSection: 'Passwort',
    currentPassword: 'Aktuelles Passwort',
    newPassword: 'Neues Passwort',
    newPasswordPlaceholder: 'Mind. 6 Zeichen',
    confirmPassword: 'Passwort bestätigen',
    confirmPasswordPlaceholder: 'Nochmal eingeben',
    changePassword: 'Passwort ändern',
    passwordSuccess: 'Passwort erfolgreich geändert!',
    passwordTooShort: 'Passwort muss mindestens 6 Zeichen haben.',
    passwordMismatch: 'Passwörter stimmen nicht überein.',
    logout: 'Abmelden',
    dangerZone: 'Gefahrenzone',
    deleteWarning: 'Wenn du dein Konto löschst, werden alle deine Daten, Favoriten und Fortschritte unwiderruflich gelöscht.',
    deleteAccount: 'Konto löschen',
    deleteConfirmPrompt: 'Tippe "{word}" ein, um zu bestätigen:',
    deleteConfirmWord: 'LÖSCHEN',
    deleteForever: 'Endgültig löschen',
  },

  // Star Shop
  starShop: {
    title: 'Sterne-Shop',
    all: 'Alle',
    badges: 'Badges',
    titles: 'Titel',
    activities: 'Aktivitäten',
    yourBalance: 'Dein Guthaben',
    totalEarned: 'Insgesamt verdient',
    spent: 'Ausgegeben',
    redeemed: 'Eingelöst!',
    owned: 'Erhalten',
    noStarsTitle: 'Noch keine Sterne',
    noStarsDesc: 'Schliesse Rezepte und Aktivitäten ab, um Sterne zu verdienen!',
    rewards: {
      'badge-chef': { name: 'Chefkoch-Badge', desc: 'Zeige dein Koch-Talent' },
      'badge-star': { name: 'Superstar-Badge', desc: 'Du bist ein Superstar' },
      'badge-rocket': { name: 'Raketen-Badge', desc: 'Ab in die Sterne' },
      'badge-crown': { name: 'Kronen-Badge', desc: 'König der Küche' },
      'badge-rainbow': { name: 'Regenbogen-Badge', desc: 'Farbenfroh kochen' },
      'badge-heart': { name: 'Herz-Badge', desc: 'Mit Liebe gekocht' },
      'title-explorer': { name: 'Entdecker-Titel', desc: 'Neuer Titel fürs Profil' },
      'title-superchef': { name: 'Superchef-Titel', desc: 'Der ultimative Titel' },
      'activity-baking': { name: 'Back-Abenteuer', desc: 'Bonus-Aktivität freischalten' },
      'activity-painting': { name: 'Mal-Abenteuer', desc: 'Kreativ werden' },
      'activity-garden': { name: 'Garten-Abenteuer', desc: 'Pflanzen entdecken' },
      'activity-music': { name: 'Musik-Abenteuer', desc: 'Rhythmus erleben' },
    } as Record<string, { name: string; desc: string }>,
  },
}

export type Translations = typeof de
export default de
