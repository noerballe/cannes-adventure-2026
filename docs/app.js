const HOME = "99 Avenue du Docteur Raymond Picaud, Cannes, France";
const STORE_PROFILE = "cannes-adventure-2026-profile";
const STORE_DONE_PREFIX = "cannes-adventure-2026-done:";

const icons = {
  beach: "🏖️",
  cars: "🏎️",
  gokart: "🏁",
  food: "🍽️",
  football: "⚽",
  shopping: "🧀",
  meal: "🥐",
  walk: "🌙",
  rain: "☔"
};

const days = [
  {
    id: "mon",
    date: "2026-07-06",
    label: "Mandag 6/7",
    title: "Rolig ankomst",
    note: "Pak ud, land i huset og tag kun en let Riviera-tur, hvis energien er der.",
    stops: [
      stop("mon-home", "Ankomst til huset", "Basecamp", "check-in, vand, opladere og rolig aftensmad", "walk", ["must", "low"], HOME, "Cannes"),
      stop("mon-midi", "Plage du Midi ved solnedgang", "Cannes", "kort strandluft tæt på basen", "beach", ["low"], "Plage du Midi, Cannes, France", "Cannes"),
      stop("mon-suquet-dinner", "Le Suquet aftentur", "Cannes", "gamle gader, udsigt og nem madjagt", "food", ["rain"], "Le Suquet, Cannes, France", "Cannes")
    ]
  },
  {
    id: "tue",
    date: "2026-07-07",
    label: "Tirsdag 7/7",
    title: "Cannes, strand og marked",
    note: "Klassisk Cannes-dag: strand, marked, gamle gader og lidt bilspotting ved havnen.",
    stops: [
      stop("tue-midi", "Plage du Midi", "Cannes", "morgenbad og lav start", "beach", ["must", "low"], "Plage du Midi, Cannes, France", "Cannes"),
      stop("tue-forville", "Marché Forville", "Cannes", "frugt, snacks, ost og lokale specialvarer", "shopping", ["must", "low", "rain"], "Marché Forville, 6 Rue du Marché Forville, Cannes, France", "Cannes"),
      stop("tue-suquet", "Le Suquet", "Cannes", "frokost, trapper og udsigt over Cannes", "food", ["must"], "Le Suquet, Cannes, France", "Cannes"),
      stop("tue-palais", "Palais des Festivals", "Cannes", "rød løber og Croisette-start", "walk", ["low", "rain"], "Palais des Festivals, Cannes, France", "Cannes"),
      stop("tue-vieux-port", "Vieux-Port de Cannes", "Cannes", "supercar- og yacht-radar", "cars", ["must", "low"], "Vieux-Port de Cannes, France", "Cannes")
    ]
  },
  {
    id: "wed",
    date: "2026-07-08",
    label: "Onsdag 8/7",
    title: "Gokart og Antibes",
    note: "Høj energi først, derefter kyst og gamle Antibes, hvis alle stadig er med.",
    stops: [
      stop("wed-kart", "Karting-kandidat nær Cannes", "Cannes/Antibes", "book før afgang; brug Tripadvisor til at vælge aktuel bane", "gokart", ["must", "high", "rain"], "karting Cannes Antibes France", "Cannes"),
      stop("wed-antibes", "Vieil Antibes", "Antibes", "gamle gader, havn og ispause", "walk", ["low"], "Vieil Antibes, Antibes, France", "Antibes"),
      stop("wed-cap", "Cap d'Antibes", "Antibes", "kystvej, udsigt og badestop", "beach", ["must", "high"], "Cap d'Antibes, France", "Antibes"),
      stop("wed-garoupe", "Plage de la Garoupe", "Antibes", "strandvalg hvis vejret spiller", "beach", ["low"], "Plage de la Garoupe, Antibes, France", "Antibes")
    ]
  },
  {
    id: "thu",
    date: "2026-07-09",
    label: "Torsdag 9/7",
    title: "Rolig dag og Frankrig-kamp",
    note: "Hold dagen let. Kampen Frankrig - Marokko starter kl. 22 lokal tid.",
    stops: [
      stop("thu-beach", "Lav energi strandvalg", "Cannes", "bad, lur og ingen lang køretur", "beach", ["low"], "Plage du Midi, Cannes, France", "Cannes"),
      stop("thu-cheese", "Ostejagt ved Forville", "Cannes", "find ost, charcuteri og snacks til aften", "shopping", ["must", "low", "rain"], "Marché Forville, Cannes, France", "Cannes"),
      stop("thu-tartare", "Tartar & Steak-jagt", "Cannes", "vælg sted fra Tripadvisor før middag", "food", ["must", "rain"], "steak tartare Cannes France", "Cannes"),
      stop("thu-football", "Frankrig - Marokko kl. 22", "Cannes", "find TV, snacks og god plads i tide", "football", ["must", "low", "rain"], "sports bar Cannes France", "Cannes")
    ]
  },
  {
    id: "fri",
    date: "2026-07-10",
    label: "Fredag 10/7",
    title: "Monaco og F1-rute",
    note: "Den store bildag: F1-gader, museum, casino, havn og La Turbie på toppen.",
    stops: [
      stop("fri-circuit", "Circuit de Monaco", "Monaco", "kør eller gå bidder af F1-ruten", "cars", ["must", "high"], "Circuit de Monaco, Monaco", "Monaco"),
      stop("fri-museum", "Collection de Voitures du Prince", "Monaco", "bilmuseum ved Port Hercule", "cars", ["must", "rain"], "La Collection Automobile de S.A.S. le Prince de Monaco, 54 Route de la Piscine, Monaco", "Monaco"),
      stop("fri-casino", "Casino Square", "Monte-Carlo", "supercar-radar og klassisk Monaco", "cars", ["must", "low"], "Casino Square, Monte Carlo, Monaco", "Monaco"),
      stop("fri-port", "Port Hercule", "Monaco", "yachter, F1-stemning og aftengåtur", "cars", ["low"], "Port Hercule, Monaco", "Monaco"),
      stop("fri-turbie", "La Turbie", "Frankrig", "udsigt over Monaco og ro efter byen", "walk", ["high"], "La Turbie, France", "La Turbie")
    ]
  },
  {
    id: "sat",
    date: "2026-07-11",
    label: "Lørdag 11/7",
    title: "Verdon eller Saint-Tropez",
    note: "Vælg efter energi og vejr: Verdon er eventyr, Saint-Tropez/Port Grimaud er Riviera.",
    stops: [
      stop("sat-verdon", "Gorges du Verdon", "Provence", "høj energi: canyon, udsigt og lang køretur", "beach", ["must", "high"], "Gorges du Verdon, France", "Verdon"),
      stop("sat-sainte-croix", "Lac de Sainte-Croix", "Verdon", "bad og vandfarve som postkort", "beach", ["high"], "Lac de Sainte-Croix, France", "Verdon"),
      stop("sat-sttropez", "Saint-Tropez", "Var", "lavere eventyr: havn, biler og byliv", "cars", ["low"], "Saint-Tropez, France", "Saint-Tropez"),
      stop("sat-grimaud", "Port Grimaud", "Var", "kanaler og nemmere tempo", "walk", ["low", "rain"], "Port Grimaud, France", "Port Grimaud")
    ]
  },
  {
    id: "sun",
    date: "2026-07-12",
    label: "Søndag 12/7",
    title: "Nice og Villefranche",
    note: "By, udsigt, bad og afslappet søndag langs kysten.",
    stops: [
      stop("sun-nice-old", "Vieux Nice", "Nice", "gamle gader, is og markedstemning", "food", ["must", "low", "rain"], "Vieux Nice, Nice, France", "Nice"),
      stop("sun-promenade", "Promenade des Anglais", "Nice", "klassisk havfront og gåtur", "walk", ["low"], "Promenade des Anglais, Nice, France", "Nice"),
      stop("sun-villefranche", "Villefranche-sur-Mer", "Villefranche", "badested og smuk bugt", "beach", ["must", "low"], "Villefranche-sur-Mer, France", "Villefranche-sur-Mer"),
      stop("sun-darse", "Port de la Darse", "Villefranche", "rolig havnepause", "walk", ["low"], "Port de la Darse, Villefranche-sur-Mer, France", "Villefranche-sur-Mer")
    ]
  },
  {
    id: "next-mon",
    date: "2026-07-13",
    label: "Mandag 13/7",
    title: "Buffer og specialvarer",
    note: "Brug dagen på det, der manglede: ost, snacks, gavejagt eller ekstra bad.",
    stops: [
      stop("next-forville", "Marché Forville retur", "Cannes", "specialvarer, frugt og sidste ostejagt", "shopping", ["must", "low", "rain"], "Marché Forville, Cannes, France", "Cannes"),
      stop("next-meynardier", "Rue Meynadier", "Cannes", "madbutikker og lokale indkøb", "shopping", ["low", "rain"], "Rue Meynadier, Cannes, France", "Cannes"),
      stop("next-midi", "Sidste Plage du Midi", "Cannes", "bufferbad og rolig afslutning", "beach", ["low"], "Plage du Midi, Cannes, France", "Cannes")
    ]
  }
];

const specials = [
  { id: "supercar", title: "Supercar Radar", icon: "cars", text: "Vieux-Port, Croisette, Casino Square, Port Hercule og Saint-Tropez er de bedste bilzoner." },
  { id: "tartare", title: "Tartar & Steak", icon: "food", text: "Brug torsdag som madmission: søg aktuelt på Cannes-steder og vælg efter åbningstid og rating." },
  { id: "cheese", title: "Ostejagt", icon: "shopping", text: "Marché Forville og Rue Meynadier er oplagte til ost, charcuteri, frugt og specialvarer." },
  { id: "swim", title: "Badesteder", icon: "beach", text: "Plage du Midi, Cap d'Antibes, Lac de Sainte-Croix og Villefranche giver fire meget forskellige badedage." },
  { id: "motorsport", title: "Motorsport / gokart", icon: "gokart", text: "Monaco er F1-dagen. Gokart kræver aktuel bookingkontrol før afgang." },
  { id: "football", title: "Fodbold torsdag aften", icon: "football", text: "Frankrig - Marokko kl. 22 lokal tid. Hold dagen lav energi og find TV-sted før aftensmad." }
];

const mealPlans = {
  mon: {
    lunch: meal("mon", "lunch", "Middagsmad: nem ankomst", "Hjemme: baguette, skinke, Comté, tomat og chips. Ude: Le Suquet-café hvis alle er sultne.", ["low"], "Marché Forville, Cannes, France", "Cannes", [
      "Hjemmevariant: lav mini-pan bagnat med tun, æg, tomat, oliven og olivenolie.",
      "Sødt: madeleines, financiers eller små tartelettes fra nærmeste boulangerie.",
      "Hvis I går ud: vælg Le Suquet for stemning uden lang transport."
    ]),
    dinner: meal("mon", "dinner", "Aftensmad ude: Le Suquet", "Rolig bistro/grill-aften efter ankomst.", ["rain"], "Le Maschou, Cannes, France", "Cannes", [
      "Le Maschou passer godt til grill, kød og gammel-by-stemning.",
      "Bestil tidligt eller gå forbi først; Le Suquet kan blive tæt pakket om aftenen.",
      "Specialitet-bud: grillet kød/steak, pommes og enkel dessert."
    ])
  },
  tue: {
    lunch: meal("tue", "lunch", "Middagsmad: marked eller strand", "Hjemme: Forville-sandwich. Ude: Poissonnerie Forville eller Da Laura.", ["must", "low"], "Poissonnerie Forville, Cannes, France", "Cannes", [
      "Hjemmevariant: baguette med chèvre, honning, tomat, rucola og jambon cru.",
      "Ude: Poissonnerie Forville er oplagt til fisk/skaldyr tæt på markedet.",
      "Sødt: køb frugt på Forville og supplér med Niva-gelato senere."
    ]),
    dinner: meal("tue", "dinner", "Aftensmad ude: Da Laura / Bella", "Italiensk tryghed eller rooftop med havblik.", ["low", "rain"], "Da Laura Cannes, France", "Cannes", [
      "Da Laura matcher pasta/pizza-tryghed og børn/teenagere bedre end fine dining.",
      "Bella på Hôtel Belle Plage er bedre som pæn aften: del fisk, carpaccio og dessert.",
      "Specialitet-bud: pasta med pesto/arrabbiata hos Da Laura; hel fisk eller carpaccio hos Bella."
    ])
  },
  wed: {
    lunch: meal("wed", "lunch", "Middagsmad: gokart-pause", "Hjemme: køletaske-sandwich. Ude: Antibes-havn eller Vieil Antibes.", ["high"], "Vieil Antibes, Antibes, France", "Antibes", [
      "Hjemmevariant: baguette med kylling, mayo, cornichons, salat og chips.",
      "Ude: gå efter en terrasse i Vieil Antibes med moules/frites eller pizza.",
      "Sødt: ispause før Cap d'Antibes, ikke efter alle er trætte."
    ]),
    dinner: meal("wed", "dinner", "Aftensmad ude: Antibes", "Efter gokart: enkel mad i gamle Antibes.", ["low"], "Vieil Antibes restaurants, Antibes, France", "Antibes", [
      "Vælg restaurant efter ledige udendørspladser og korte ventetider.",
      "Specialitet-bud: moules/frites, pizza eller dagens fisk.",
      "Tip: parker først, gå derefter rundt og vælg stedet visuelt."
    ])
  },
  thu: {
    lunch: meal("thu", "lunch", "Middagsmad: lav energi", "Hjemme: ostebord-sandwich. Ude: Rue Meynadier-snack.", ["low", "rain"], "Rue Meynadier, Cannes, France", "Cannes", [
      "Hjemmevariant: Comté/brie, salami, cornichons, tomat og god sennep i baguette.",
      "Sødt: køb chokolade, macarons eller lokale biscuits på Rue Meynadier.",
      "Hold frokosten let, så der er energi til kamp kl. 22."
    ]),
    dinner: meal("thu", "dinner", "Aftensmad ude: Tartar & Steak", "Find steak tartare, steak/frites eller burger før kampen.", ["must", "rain"], "New York New York Cannes, France", "Cannes", [
      "New York New York er et trygt bud, hvis alle skal kunne finde noget.",
      "Table 22 er et mere voksent bud tæt på Le Suquet, hvis I vil gøre tartar/steak til aftenens mission.",
      "Specialitet-bud: steak tartare med frites, eller steak/frites hvis nogen ikke vil have råt kød."
    ])
  },
  fri: {
    lunch: meal("fri", "lunch", "Middagsmad: Monaco bilpause", "Ude: La Condamine/Port Hercule. Hjemmevariant kun hvis I pakker køletaske.", ["must", "high"], "La Condamine Market, Monaco", "Monaco", [
      "Ude: La Condamine er hurtigere og billigere end Casino Square.",
      "Hjemmevariant: baguette med roastbeef, cornichons, sennep og salat.",
      "Sødt: find pizza-slice, is eller patisserie nær Port Hercule før bilmuseet."
    ]),
    dinner: meal("fri", "dinner", "Aftensmad ude: Port Hercule / Condamine", "Casual Monaco-aften uden at sprænge budgettet.", ["high"], "Port Hercule restaurants, Monaco", "Monaco", [
      "Match jeres biltema: spis ved Port Hercule, så der stadig er supercar/yacht-radar.",
      "Specialitet-bud: pizza, deli-sandwich, seafood eller steak afhængigt af energien.",
      "Hvis I vil opgradere: se mod Casino Square, men forvent turistpriser."
    ])
  },
  sat: {
    lunch: meal("sat", "lunch", "Middagsmad: Verdon eller Saint-Tropez", "Hjemme: roadtrip-sandwich. Ude: vælg efter ruten.", ["high"], "Moustiers-Sainte-Marie restaurants, France", "Verdon", [
      "Verdon-hjemmevariant: baguette med chèvre, pesto, tomat og jambon cru.",
      "Saint-Tropez-variant: spis sent i Port Grimaud for lavere puls.",
      "Sødt: køb nougat, frugt eller små kager før den lange tur hjem."
    ]),
    dinner: meal("sat", "dinner", "Aftensmad ude: rutevalg", "Verdon: Moustiers/Castellane. Riviera: Port Grimaud/Saint-Tropez.", ["high"], "Port Grimaud restaurants, France", "Port Grimaud", [
      "Efter Verdon: vælg enkel terrassemad frem for lang restaurantseance.",
      "Efter Saint-Tropez: Port Grimaud kan være roligere end selve havnen.",
      "Specialitet-bud: Provence-grill, pizza, salat niçoise eller dagens fisk."
    ])
  },
  sun: {
    lunch: meal("sun", "lunch", "Middagsmad: Nice-snacks", "Ude: Vieux Nice. Hjemme: strand-sandwich til Villefranche.", ["low"], "Cours Saleya, Nice, France", "Nice", [
      "Ude: gå efter socca, pissaladière eller pan bagnat i Vieux Nice.",
      "Hjemmevariant: tuna/æg/oliven-tomat-sandwich til Villefranche.",
      "Sødt: gelato i gamle Nice før I kører videre."
    ]),
    dinner: meal("sun", "dinner", "Aftensmad ude: Villefranche eller Nice", "Bugt, fisk og roligere søndagsslutning.", ["must", "low"], "Villefranche-sur-Mer restaurants, France", "Villefranche-sur-Mer", [
      "Villefranche matcher badedagen bedst: spis tæt på vandet hvis muligt.",
      "Specialitet-bud: dagens fisk, moules/frites eller pasta med skaldyr.",
      "Hvis børnene er trætte: tag Nice/Villefranche tidligt og undgå sen køretur."
    ])
  },
  "next-mon": {
    lunch: meal("next-mon", "lunch", "Middagsmad: specialvare-picnic", "Hjemme: sidste store sandwich-bord. Ude: Rue Meynadier.", ["must", "low"], "Rue Meynadier, Cannes, France", "Cannes", [
      "Sandwichbord: 2 oste, 2 slags charcuteri, tomater, cornichons, chips og frugt.",
      "Sødt: financiers, macarons eller chokolade til hjemturen.",
      "Køb også små gaver: olivenolie, salt, nougat eller lokale biscuits."
    ]),
    dinner: meal("next-mon", "dinner", "Aftensmad ude: Fred l'Écailler / Bella", "Sidste aften: fisk, rooftop eller nem bistro.", ["low"], "Fred l'Ecailler Cannes, France", "Cannes", [
      "Fred l'Écailler er stærkt hvis I vil have skaldyr/fisk som finale.",
      "Bella er mere udsigt og delbare middelhavsretter.",
      "Specialitet-bud: østers/skaldyr hos Fred; hel fisk/carpaccio hos Bella."
    ])
  }
};

const defaultTips = {
  beach: [
    "Tag badetøj og håndklæde i en lille taske, så I kan bade uden at pakke hele bilen ud.",
    "Lav 20-minutters reglen: hvis ingen er i vandet efter 20 minutter, videre til næste stop.",
    "Køb koldt vand før stranden; strandkiosker kan være dyre og langsomme."
  ],
  cars: [
    "Gå langsomt forbi hotelindkørsler, havnefront og p-anlæg; de bedste biler står ofte stille i 2 minutter.",
    "Lav en mini-challenge: hvem spotter først Ferrari, Lamborghini, Porsche GT og Rolls-Royce.",
    "Hold jer på fortovet og tag billeder diskret, især ved hoteller og private biler."
  ],
  gokart: [
    "Ring eller book før I kører; baner kan have alders-/højdekrav og heat-tider.",
    "Tag lukkede sko og vand. Undgå strandtøj direkte på banen.",
    "Lav resultatliste på telefonen og giv dagens titel til hurtigste omgang."
  ],
  food: [
    "Tjek menu og seneste anmeldelser samme dag; Riviera-steder kan skifte åbningstider.",
    "Hvis alle er trætte: vælg kort transport og enkel mad frem for perfekt restaurant.",
    "Bestil én lokal ting til deling, så måltidet også bliver en oplevelse."
  ],
  meal: [
    "Brug kortet som madanker: vælg hjemme eller ude efter energi, vejr og køretid.",
    "Køb altid vand, frugt og lidt sødt før lange ture.",
    "Hvis stedet er fuldt, brug Tripadvisor-knappen og vælg nærmeste alternativ med mange nyere anmeldelser."
  ],
  shopping: [
    "Køb små mængder af flere ting: ost, charcuteri, frugt, oliven og noget sødt.",
    "Spørg efter en lokal ost eller specialitet; det gør indkøbet til en minioplevelse.",
    "Tag en lille køletaske hvis I skal videre til strand eller roadtrip."
  ],
  football: [
    "Find TV-sted før aftensmad, ikke kl. 21.55.",
    "Lav snack-kit hjemmefra: chips, vand, frugt og noget sødt.",
    "Hvis barerne er fyldte, se kampen hjemme og gør det til sofa-stadion."
  ],
  walk: [
    "Sæt ét lille mål: udsigtspunkt, is, foto eller bilspot. Så bliver gåturen ikke bare transport.",
    "Gå op først og ned bagefter, især i Le Suquet og La Turbie.",
    "Stop mens alle stadig synes det er hyggeligt."
  ]
};

const stopTips = {
  "tue-forville": [
    "Forville er jeres bedste base for picnic: ost, tomater, frugt, brød og charcuteri samme sted.",
    "Køb én ukendt ost og lav familietest hjemme: lugt, tekstur, smag, vinder.",
    "Hvis det regner, er markedet stadig en god indendørs/overdækket mission."
  ],
  "tue-palais": [
    "P-anlæg: Parking Palais des Festivals er perfekt til rød løber, Croisette og hurtig bilradar.",
    "Tag foto på trapperne og gå derefter mod Vieux-Port for biler/yachter.",
    "Hvis der er event, kan området være kaotisk; brug det som stemning, ikke som lang stop."
  ],
  "tue-vieux-port": [
    "Supercar-rute: Vieux-Port → Palais des Festivals → Croisette-hoteller → Parking Gray d'Albion.",
    "Gode garage-navne at søge: Parking Palais des Festivals og Parking Gray d'Albion.",
    "Bedste tid er sen eftermiddag/aften, når folk kører til middag."
  ],
  "fri-circuit": [
    "F1-mini-rute: Sainte-Dévote → Casino Square → Fairmont-hårnålen → tunnel → Port Hercule.",
    "Lav pitstop ved Fairmont-hårnålen; det er den mest genkendelige del for F1-fans.",
    "Hvis trafikken er tæt, så parker og gå dele af ruten i stedet."
  ],
  "fri-museum": [
    "La Collection ligger ved Port Hercule og passer perfekt sammen med F1-ruten.",
    "Kig efter Monaco Grand Prix-historien: ældre F1-biler, rallybiler og sjældne klassikere.",
    "Regnvejrsbonus: det er et stærkt indendørs stop, når strandplaner falder."
  ],
  "fri-casino": [
    "Supercar-spot: Place du Casino, Hôtel de Paris og Café de Paris.",
    "P-anlæg: Parking du Casino er det mest oplagte garage-navn at søge.",
    "Gå en runde, vent 10 minutter, gå samme runde igen; bilerne skifter hurtigt her."
  ],
  "fri-port": [
    "Port Hercule giver både yachter, F1-strækning og bilspot på samme stop.",
    "P-anlæg at søge: Parking de la Condamine eller parkering omkring Port Hercule.",
    "Gå forbi Yacht Club de Monaco og bilmuseet, hvis I vil forlænge biltemaet."
  ],
  "next-meynardier": [
    "Rue Meynadier er god til madgaver: olivenolie, kiks, chokolade, nougat og krydderier.",
    "Lav en 'bedste hjemturs-snack'-mission for alle fire.",
    "Køb brød sidst, så det ikke bliver mast i posen."
  ]
};

const specialTips = {
  supercar: [
    "Cannes: Parking Palais des Festivals og Parking Gray d'Albion er gode p-anlæg at søge på.",
    "Monaco: Parking du Casino, Casino Square, Hôtel de Paris og Port Hercule er de stærkeste spots.",
    "Lav en bil-bingo med Ferrari, Lamborghini, Porsche GT, McLaren, Rolls-Royce og G-Wagon."
  ],
  tartare: [
    "Match præferencen: vælg steder med både steak tartare, steak/frites og burger, så alle kan være med.",
    "Tjek seneste brugeranmeldelser samme dag for ventetid, aircondition og portionsstørrelser.",
    "Specialitet-fokus: tartare med frites, peberbøf eller grillretter."
  ],
  cheese: [
    "Køb én sikker ost og én mærkelig ost, så jagten bliver sjov uden at ødelægge frokosten.",
    "Til sandwich: Comté/brie + jambon cru + tomat + cornichons + sennep.",
    "Til sødt: financiers, madeleines, nougat, chokolade eller små tartelettes."
  ],
  swim: [
    "Lav badesteds-rangliste: vandfarve, bølger, adgang, ismulighed og parkeringsstress.",
    "Plage du Midi er nemmest fra basen; Villefranche og Sainte-Croix er mere oplevelse.",
    "Pak altid vand og tør T-shirt i bilen."
  ],
  motorsport: [
    "Monaco-ruten bliver bedst som gåtur i bidder, ikke nødvendigvis som én lang køretur.",
    "Book gokart før I kører, og tjek højde/alder for Storm/Ludvig.",
    "Lav hurtigste-omgang-scorekort og gem resultatet som feriehistorie."
  ],
  football: [
    "Find kampsted før aftensmad, og hav hjemmebackup klar.",
    "Snack-kit: chips, frugt, vand, noget sødt og evt. ost/charcuteri fra Forville.",
    "Hvis I ser den hjemme, så gør stuen til stadion med faste pladser og pause-snacks."
  ]
};

function stop(id, name, area, note, type, tags, mapQuery, tripArea, options = {}) {
  return { id, name, area, note, type, tags, mapQuery, tripArea, ...options };
}

function meal(dayId, slot, name, note, tags, mapQuery, tripArea, tips) {
  return stop(`meal-${dayId}-${slot}`, name, "Madplan", note, "meal", tags, mapQuery, tripArea, {
    mealSlot: slot,
    tips
  });
}

function breakfastFor(day) {
  return meal(day.id, "breakfast", "Morgenmad hjemme", "Spis hjemme: yoghurt, frugt, baguette, croissant og kaffe før dagens plan.", ["low"], HOME, "Cannes", [
    "Køb croissanter tidligt og lav resten hjemme, så I ikke starter dagen i kø.",
    "God base: yoghurt, frugt, juice, kaffe, baguette, smør og marmelade.",
    "På store køredage: pak vand og en lille pose sødt allerede ved morgenmaden."
  ]);
}

function stopsForDay(day) {
  const meals = mealPlans[day.id];
  return [
    breakfastFor(day),
    ...day.stops,
    ...(meals ? [meals.lunch, meals.dinner] : [])
  ];
}

function mapUrl(query) {
  return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}

function tripUrl(stopItem) {
  const query = `${stopItem.name} ${stopItem.tripArea || stopItem.area} Tripadvisor`;
  return `https://www.tripadvisor.com/Search?q=${encodeURIComponent(query)}`;
}

function tagLabel(tag) {
  return {
    must: "★ Must do",
    low: "Lav energi",
    high: "Høj energi",
    rain: "Regn"
  }[tag] || tag;
}

function getProfile() {
  return localStorage.getItem(STORE_PROFILE) || "iphone-1";
}

function doneKey() {
  return `${STORE_DONE_PREFIX}${getProfile()}`;
}

function getDone() {
  try {
    return JSON.parse(localStorage.getItem(doneKey())) || {};
  } catch {
    return {};
  }
}

function setDone(done) {
  localStorage.setItem(doneKey(), JSON.stringify(done));
}

function activeDay() {
  const today = new Date();
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return days.find((day) => day.date === iso) || days[0];
}

function render() {
  const done = getDone();
  syncProfileSelects();
  renderToday(done);
  renderWeek(done);
  renderSpecials();
}

function renderToday(done) {
  const day = activeDay();
  const stops = stopsForDay(day);
  const count = stops.filter((item) => done[item.id]).length;
  const root = document.querySelector("#todayCard");
  root.innerHTML = `
    <div class="today-title">
      <div>
        <h3>${day.title}</h3>
        <p class="route-note">${day.note}</p>
      </div>
      <span class="date-pill">${day.label}</span>
    </div>
    <p class="route-note">${count}/${stops.length} klaret på ${profileName(getProfile())}</p>
    <div class="stop-list">${stops.map((item) => stopTemplate(item, done[item.id])).join("")}</div>
  `;
}

function renderWeek(done) {
  const root = document.querySelector("#weekPlan");
  root.innerHTML = days.map((day) => {
    const stops = stopsForDay(day);
    const count = stops.filter((item) => done[item.id]).length;
    return `
      <article class="day-card">
        <div class="day-title">
          <div>
            <p class="eyebrow">${day.label}</p>
            <h3>${day.title}</h3>
          </div>
          <span class="count-pill">${count}/${stops.length}</span>
          <p class="day-note">${day.note}</p>
        </div>
        <div class="stop-list">${stops.map((item) => stopTemplate(item, done[item.id])).join("")}</div>
      </article>
    `;
  }).join("");
}

function renderSpecials() {
  const allStops = days.flatMap((day) => stopsForDay(day).map((item) => ({ ...item, day: day.label })));
  document.querySelector("#specialSections").innerHTML = specials.map((section) => {
    const matches = allStops.filter((item) => {
      if (section.id === "supercar") return item.type === "cars";
      if (section.id === "tartare") return item.id.includes("tartare") || item.type === "food";
      if (section.id === "cheese") return item.type === "shopping";
      if (section.id === "swim") return item.type === "beach";
      if (section.id === "motorsport") return item.type === "gokart" || item.id.includes("circuit") || item.id.includes("museum");
      if (section.id === "football") return item.type === "football";
      return false;
    }).slice(0, 7);

    return `
      <article class="special-card">
        <span class="icon">${icons[section.icon]}</span>
        <h3>${section.title}</h3>
        <p>${section.text}</p>
        <div class="mini-stops">
          ${matches.map((item) => `<span class="mini-stop">${item.name}</span>`).join("")}
        </div>
        <button class="tip-button special-tip-button" type="button" aria-expanded="false">🤩 Tips</button>
        <div class="tips-panel" hidden>
          <h5>Oplevelse i oplevelsen</h5>
          <ul>
            ${tipsForSpecial(section).map((tip) => `<li>${tip}</li>`).join("")}
          </ul>
        </div>
      </article>
    `;
  }).join("");
}

function stopTemplate(item, checked) {
  const tips = tipsForStop(item);
  return `
    <article class="stop" data-stop-id="${item.id}">
      <button class="check" type="button" aria-label="Marker ${item.name} som klaret" aria-pressed="${checked ? "true" : "false"}"></button>
      <div class="stop-main">
        <div class="stop-head">
          <h4 class="stop-name">${item.name}</h4>
          <span class="icon" aria-hidden="true">${icons[item.type] || icons.walk}</span>
        </div>
        <p class="stop-meta">${item.area} · ${item.note}</p>
        <div class="chips">${item.tags.map((tag) => `<span class="chip ${tag}">${tagLabel(tag)}</span>`).join("")}</div>
        <div class="actions">
          <a class="maps-link" href="${mapUrl(item.mapQuery)}" target="_blank" rel="noopener">Apple Maps</a>
          <a class="trip-link" href="${tripUrl(item)}" target="_blank" rel="noopener">Tripadvisor</a>
          <button class="tip-button" type="button" aria-expanded="false">🤩 Tips</button>
        </div>
        <div class="tips-panel" hidden>
          <h5>Oplevelse i oplevelsen</h5>
          <ul>
            ${tips.map((tip) => `<li>${tip}</li>`).join("")}
          </ul>
        </div>
      </div>
    </article>
  `;
}

function tipsForStop(item) {
  return item.tips || stopTips[item.id] || defaultTips[item.type] || defaultTips.walk;
}

function tipsForSpecial(section) {
  return specialTips[section.id] || defaultTips.walk;
}

function profileName(profile) {
  return {
    "iphone-1": "Sune",
    "iphone-2": "Michael",
    "iphone-3": "Ludvig",
    "iphone-4": "Storm"
  }[profile] || "Denne telefon";
}

function syncProfileSelects() {
  document.querySelectorAll(".phone-select").forEach((select) => {
    select.value = getProfile();
  });
}

document.addEventListener("click", (event) => {
  const tipButton = event.target.closest(".tip-button");
  if (tipButton) {
    const container = tipButton.closest(".stop-main") || tipButton.closest(".special-card");
    const panel = container.querySelector(".tips-panel");
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    tipButton.setAttribute("aria-expanded", String(!isOpen));
    tipButton.textContent = isOpen ? "🤩 Tips" : "Luk tips";
    return;
  }

  const button = event.target.closest(".check");
  if (!button) return;

  const card = button.closest("[data-stop-id]");
  const id = card.dataset.stopId;
  const done = getDone();
  done[id] = !done[id];
  if (!done[id]) delete done[id];
  setDone(done);
  render();
});

document.querySelectorAll(".phone-select").forEach((select) => {
  select.addEventListener("change", (event) => {
    localStorage.setItem(STORE_PROFILE, event.target.value);
    render();
  });
});

document.querySelector("#resetDone").addEventListener("click", () => {
  localStorage.removeItem(doneKey());
  render();
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}

render();
