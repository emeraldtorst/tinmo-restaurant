import type { TextBundle } from "@/content/text/en";

/** Deutsche Texte — gleiche Struktur wie en.ts (von TypeScript erzwungen). Hier Texte bearbeiten. */
export const de: TextBundle = {
  htmlLang: "de",
  ogLocale: "de_AT",
  meta: {
    title: "TINMO — Sushi & Asian Cuisine in Wien",
    description:
      "TINMO in der Wiener Innenstadt: Sushi, Dim Sum, Udon, Thai Curry und Pâtisserie, dazu Sake und hausgemachte Limonaden. Marc-Aurel-Straße 2a, 1010 Wien.",
    cuisine: "Sushi, Asiatische Küche",
    tagline: "Sushi | Asian Cuisine",
    menuTitle: "Speisekarte",
    menuDescription: "Die TINMO-Speisekarte: kleine Teller, Hauptgerichte, Beilagen und Süßes zum Teilen.",
    notFoundTitle: "Seite nicht gefunden",
  },
  ui: {
    skip: "Zum Inhalt springen",
    homeAria: "TINMO — Startseite",
    language: "Sprache",
    menuOpen: "Menü",
    menuClose: "Schließen",
    navPrimary: "Hauptnavigation",
    navMobile: "Mobile Navigation",
    navFooter: "Fußzeile",
    reserve: "Tisch reservieren",
    call: "Anrufen",
    getDirections: "Route planen",
    directionsPending: "Route — Adresse folgt",
    directionsPendingReason: "Die Route ist verfügbar, sobald die Adresse bestätigt ist.",
    imageUnavailable: "Bild nicht verfügbar",
    pauseVideo: "Hintergrundvideo pausieren",
    playVideo: "Hintergrundvideo abspielen",
    closed: "Geschlossen",
    backHome: "Zurück zur Startseite",
    backToTop: "Nach oben",
    photoOpen: "Foto vergrößern",
    photoPrev: "Vorheriges Foto",
    photoNext: "Nächstes Foto",
    photoClose: "Schließen",
    filmLabel: "Fotogalerie",
    filmPause: "Automatischen Wechsel anhalten",
    filmPlay: "Automatischen Wechsel starten",
  },
  nav: {
    menu: "Speisekarte",
    room: "Restaurant",
    visit: "Besuch",
    imprint: "Impressum",
    privacy: "Datenschutz",
  },
  placeholders: {
    address: "Adresse folgt",
    phone: "Telefonnummer folgt",
    email: "E-Mail-Adresse folgt",
    instagram: "Instagram — Link folgt",
  },
  dialog: {
    eyebrow: "Reservierungen",
    title: ["Tisch ", { em: "reservieren" }, "."],
    body: "Rufen Sie uns an oder schreiben Sie uns – wir finden einen Tisch für Sie.",
    call: "Anrufen",
    email: "E-Mail",
    close: "Schließen",
    openNewTab: "In neuem Tab öffnen",
    phoneHint: "Lieber telefonisch oder per E-Mail?",
  },
  hero: {
    line: "Wo asiatische Aromen auf die Wärme von Laternenlicht treffen. Genießen Sie frisch zubereitetes Sushi, feines Dim Sum und köstliche Udon an einem Ort, der zum Teilen, Genießen und Zusammenkommen gemacht ist. Willkommen bei TINMO, Wien.",
    menuLabel: "Speisekarte ansehen",
  },
  dishes: {
    heading: "Aus der Küche",
    intro: "Von kunstvoll zubereitetem Sushi und feinen Maki über handgemachte Dim Sum und aromatische Udon bis hin zu würzigen Thai Currys. Frisch zubereitet, voller Geschmack und mit Liebe zum Detail. Zum süßen Abschluss erwartet Sie eine feine Auswahl an Pâtisserie.",
    groups: ["Sushi","Warme Gerichte","Dim Sum & Vorspeisen","Pâtisserie"],
    lines: ["Nigiri, Uramaki und Signature Rolls.","Von Teriyaki über Ente bis Udon.","Dim Sum, Bao und frische Bowls.","Matcha-Terramisu, Pistazie und mehr."],
  },
  menus: {
    title: "Speisekarte",
    lunch: { name: "Lunch Menü", note: "Dienstag bis Freitag, 11–17 Uhr" },
    food: { name: "Speisekarte", note: "Sushi, Dim Sum, Udon, Curry, Sake und Getränke" },
    patisserie: { name: "Pâtisserie", note: "Matcha-Terramisu, Pistazie, Kumo und mehr" },
    view: "Ansehen",
    openPdf: "PDF öffnen",
    close: "Schließen",
    tabs: "Speisekarten",
  },
  gallery: {
    heading: "Unsere Story",
    paragraphs: [
      "TINMO steht für „Tiny Moment“ – die kleinen, besonderen Augenblicke, die das Leben schön machen. Denn wir glauben, dass es oft die einfachen Momente sind, die in Erinnerung bleiben: ein gutes Essen, ein gemeinsames Lachen oder eine schöne Zeit mit Familie und Freunden.",
      "Für uns ist TINMO mehr als nur ein Restaurant. Nach über 20 Jahren Erfahrung in der Gastronomie und zwölf Jahren in unserem kleinen Restaurant haben wir uns als Ehepaar einen lang gehegten Traum erfüllt: einen Ort zu schaffen, an dem gutes Essen und herzliche Gastfreundschaft zusammenkommen.",
      "Mitten in der Wiener Innenstadt vereint TINMO die Vielfalt der asiatischen Küche – von frisch zubereitetem Sushi und kreativen Signature Rolls über feine Dim Sum bis hin zu Udon, aromatischen Thai Currys und beliebten asiatischen Klassikern. Warme Holztöne, sanftes Licht und liebevolle Details schaffen eine gemütliche Atmosphäre, in der man gerne verweilt.",
      "Ob zum Mittagessen, zum Abendessen mit Freunden oder für besondere Momente mit der Familie – bei TINMO möchten wir aus kleinen Augenblicken schöne Erinnerungen machen."
    ],
    spreads: [
      {
        title: "Bambusfächer & Leinen",
        line: "Eine ruhige Ecke mit Holztischen und kleinen Lampen."
      },
      {
        title: "Kiefernwand & Laternen",
        line: "Papierlaternen vor der Wand mit Kiefernmotiv."
      },
      {
        title: "Die Bar",
        line: "Frische Blumen, gläserne Reihen und gemalte Papierbahnen."
      },
      {
        title: "Die rote Treppe",
        line: "Der Weg vorbei an der langen Holzbar."
      },
      {
        title: "Sushi im Raum",
        line: "Am Tisch, vor der Wand mit Blütenbäumen."
      }
    ],
  },
  visit: {
    heading: "Besuchen Sie uns",
    address: "Adresse",
    transitLabel: "Anfahrt",
    transit: "Gleich beim Schwedenplatz (U1, U4)",
    phone: "Telefon",
    email: "E-Mail",
    hoursLabel: "Öffnungszeiten",
    hoursNote: "",
    holidays: "Feiertage: 12:00–22:00 Uhr",
    days: {
      Monday: "Montag",
      Tuesday: "Dienstag",
      Wednesday: "Mittwoch",
      Thursday: "Donnerstag",
      Friday: "Freitag",
      Saturday: "Samstag",
      Sunday: "Sonntag",
    },
    map: {
      title: "TINMO auf der Karte",
      openInMaps: "In Google Maps öffnen",
    },
  },
  guests: {
    eyebrow: "Gäste & Presse",
    heading: "Freundliche Worte",
    ratingLine: "12 Bewertungen",
    original: "",
    allReviews: "Alle Bewertungen auf Google Maps",
    pressHeading: "In der Presse",
    readArticle: "Artikel lesen",
    stars: "5 von 5 Sternen",
    summaries: [
      "Ein neues Restaurant in der Innenstadt, geführt von Familie Chen: Sushi, Dim Sum, Udon und Thai-Currys in warmer Atmosphäre.",
      "Das Ehepaar hinter TINMO über sein Herzensprojekt, nach mehr als zwanzig Jahren in der Gastronomie."
    ]
  },
  reserve: {
    heading: "Ein Tisch für heute Abend",
    line: "Online reservieren – oder telefonisch und per E-Mail.",
  },
  footer: {
    visit: "Besuch",
    navigate: "Navigation",
    contact: "Kontakt",
    openingHours: "Öffnungszeiten",
    placeholderTimes: "Platzhalterzeiten",
    rights: "Alle Rechte vorbehalten.",
  },
  alt: {
    sushi3: "Sushi auf einem Holztisch vor der Wand mit Blütenbäumen, dahinter blaue Samtstühle.",
    heroVideo: "Ein Koch flämmt ein Nigiri mit dem Brenner, die Flamme züngelt über dem Sushi auf einer Schieferplatte.",
    dishRollsLong: "Lange Platte mit Uramaki-Rolls, belegt mit Lachs und Aal.",
    dishNigiriPlatter: "Nigiri mit Lachs, Garnele und Aal sowie Maki auf einem grünen Blatt, mit Ingwer und Wasabi.",
    dishNigiriPlate: "Nigiri mit Lachs, Garnele und Aal und zwei Maki auf einem rustikalen Keramikteller.",
    dishDragonRoll: "Sushi-Roll mit grünem Avocado-Topping auf einer dunklen Platte, daneben eine Schale Sojasauce.",
    dishRollsTea: "Lachs-Rolls mit Lachsrogen auf einer dunklen Platte, dahinter eine Teekanne und blaue Samtstühle.",
    dishChicken: "Knusprige Stücke in glänzender Sesamglasur mit frischem Spinat auf einem hellen Teller.",
    dishBowlBeef: "Schüssel mit dünn geschnittenem Rindfleisch, Frühlingszwiebeln, weichem Ei und Nori auf einem Holztablett.",
    dishTeriyaki: "Gebratene Stücke mit glänzender Sauce auf Gemüse, auf einem hellen Teller.",
    dishDuck: "Gebratene Ente in Scheiben mit einem Basilikumblatt und Sauce.",
    dishUdon: "Udon-Nudeln mit gebratenem Tofu, Frühlingszwiebeln, Ei und Nori in einer Keramikschale.",
    dishRamen: "Zwei Nudelschüsseln mit Ei und Frühlingszwiebeln auf Holztabletts, dazu Getränke mit Minze.",
    dishDimSum: "Dim Sum im Bambuskorb mit zwei Dips auf einem Holztablett.",
    dishBao: "Gedämpftes Bao-Brötchen mit knuspriger Füllung und Spinat in einem Bambuskörbchen.",
    dishTartare: "Lachs-Tatar mit Rogen in dunkler Sauce, dahinter Reischips, auf einem Teller mit Reliefstruktur.",
    dishBowlSalmon: "Bowl mit Lachswürfeln und Lachsrogen, Avocado, Edamame und Tomaten.",
    dishDessertPistachio: "Ein Dessert mit Pistazien und ein blütenförmiges Dessert in Orange und Gelb, dazu zwei Matcha-Getränke.",
    dishDessertClay: "Ein Schokoladen-Dessert und ein Matcha-Dessert mit Minze im Tontopf, dazu Matcha und ein Getränk mit Minze.",
    pines: "Der Gastraum vor der Wand mit Kiefernmotiv, darüber Papierlaternen, darunter graue Samtstühle und Holztische.",
    windowWall: "Der Gastraum unter weißen Lüftungsrohren und Papierlaternen, mit der Wand mit Kiefernmotiv und einem Fenster zur Straße.",
    barFlowers: "Die Bar mit einer Vase frischer Blumen, darüber hängende Weingläser und gemalte Papierbahnen über dem Gang.",
    stairs: "Die lange Holzbar mit grauen Hockern, links die rote Treppe und darüber hängende gemalte Papierbahnen.",
    corner: "Eine ruhige Ecke mit Holztischen und kleinen Lampen, einem Leinenvorhang und Bambusfächern neben der Wand mit Kiefernmotiv.",
  },
  legal: {
    imprint: {
      title: "Impressum",
      description: "Impressum der Website von TINMO.",
      intro: "Angaben gemäß § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB), § 63 Gewerbeordnung (GewO) und § 25 Mediengesetz.",
      rows: {
        operator: "Unternehmen, Medieninhaber und Herausgeber",
        legalForm: "Rechtsform",
        seat: "Sitz und Geschäftsanschrift",
        managing: "Geschäftsführer",
        contact: "Kontakt",
        register: "Firmenbuch",
        vat: "UID-Nummer",
        trade: "Gewerbe",
        authority: "Gewerbebehörde",
        chamber: "Kammerzugehörigkeit",
        regulations: "Anwendbare Vorschriften",
        regulationsValue: "Gewerbeordnung (GewO): www.ris.bka.gv.at",
        purpose: "Unternehmensgegenstand",
        purposeValue: "Betrieb des Restaurants TINMO (Gastronomiebetrieb).",
      },
    },
    privacy: {
      title: "Datenschutzerklärung",
      description: "Wie die TINMO-Website mit personenbezogenen Daten umgeht.",
      intro: "Hier erfahren Sie in einfachen Worten, welche Daten beim Besuch dieser Website verarbeitet werden – gemäß Datenschutz-Grundverordnung (DSGVO) und Datenschutzgesetz (DSG).",
      updated: "Stand: November 2026",
      sections: [
        {
          heading: "1. Verantwortlicher",
          paragraphs: [
            "Verantwortlich für diese Website ist {company}, {address}, Österreich (Firmenbuchnummer {register}). Kontakt: {email}, {phone}.",
          ],
        },
        {
          heading: "2. Hosting und Server-Logfiles",
          paragraphs: [
            "Beim Aufruf der Website verarbeitet unser Hosting-Anbieter technisch notwendige Daten (zum Beispiel IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp), um die Seite auszuliefern und sicher zu betreiben. Rechtsgrundlage: unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO).",
          ],
        },
        {
          heading: "3. Keine Cookies, kein Tracking",
          paragraphs: [
            "Diese Website setzt keine Cookies für Statistik oder Werbung und verwendet keine Analyse- oder Tracking-Dienste. Schriften, Bilder, Video und Speisekarten (PDF) werden von unserem eigenen Server geladen. Ausnahmen sind die Google-Karte (siehe Abschnitt 5) und das Reservierungssystem von TheFork, das erst nach Klick auf „Reservieren“ geladen wird (siehe Abschnitt 6).",
          ],
        },
        {
          heading: "4. Speisekarten (PDF)",
          paragraphs: [
            "Die Speisekarten werden als PDF-Dateien von unserem eigenen Server angezeigt. Dabei werden keine Daten an Dritte übermittelt.",
          ],
        },
        {
          heading: "5. Google Maps",
          paragraphs: [
            "Im Bereich „Besuch“ ist eine Google-Karte eingebunden. Beim Laden der Seite verbindet sich Ihr Browser mit Google, Ihre IP-Adresse wird an Google übermittelt, und Google kann Cookies setzen oder weitere Daten verarbeiten. Rechtsgrundlage: unser berechtigtes Interesse an einer übersichtlichen Darstellung unseres Standorts (Art. 6 Abs. 1 lit. f DSGVO). Datenschutzerklärung von Google: https://policies.google.com/privacy",
          ],
        },
        {
          heading: "6. Kontaktaufnahme und Reservierung",
          paragraphs: [
            "Wenn Sie uns per E-Mail oder Telefon kontaktieren oder einen Tisch reservieren, verarbeiten wir Ihre Angaben (zum Beispiel Name, Telefonnummer, Anzahl der Gäste, Datum und Uhrzeit), um Ihre Anfrage zu beantworten und die Reservierung zu organisieren (Art. 6 Abs. 1 lit. b oder f DSGVO). Wir löschen die Daten, sobald sie nicht mehr benötigt werden, und geben sie – außer bei Online-Reservierungen, siehe unten – nicht an Dritte weiter.",
            "Online-Reservierung über TheFork: Beim Klick auf „Reservieren“ öffnet sich das Buchungssystem von TheFork (TheFork SAS, Frankreich). Erst dann verbindet sich Ihr Browser mit TheFork, Ihre IP-Adresse wird übermittelt, und TheFork kann Cookies setzen. Ihre Buchungsdaten (zum Beispiel Name, Kontaktdaten, Datum, Uhrzeit, Personenzahl) verarbeitet TheFork und leitet sie an uns weiter, damit wir Ihre Reservierung bestätigen können (Art. 6 Abs. 1 lit. b DSGVO). Es gelten zusätzlich die Datenschutzhinweise von TheFork: https://www.thefork.at/datenschutz. Sie können ebenso gut telefonisch oder per E-Mail reservieren.",
          ],
        },
        {
          heading: "7. Speicherdauer",
          paragraphs: [
            "Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.",
          ],
        },
        {
          heading: "8. Ihre Rechte",
          paragraphs: [
            "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Wenden Sie sich dazu an {email}. Sie können sich außerdem bei der Österreichischen Datenschutzbehörde beschweren.",
          ],
        },
      ],
    },
  },
};
