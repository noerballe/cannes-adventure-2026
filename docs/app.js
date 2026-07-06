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

function stop(id, name, area, note, type, tags, mapQuery, tripArea) {
  return { id, name, area, note, type, tags, mapQuery, tripArea };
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
  const count = day.stops.filter((item) => done[item.id]).length;
  const root = document.querySelector("#todayCard");
  root.innerHTML = `
    <div class="today-title">
      <div>
        <h3>${day.title}</h3>
        <p class="route-note">${day.note}</p>
      </div>
      <span class="date-pill">${day.label}</span>
    </div>
    <p class="route-note">${count}/${day.stops.length} klaret på ${profileName(getProfile())}</p>
    <div class="stop-list">${day.stops.map((item) => stopTemplate(item, done[item.id])).join("")}</div>
  `;
}

function renderWeek(done) {
  const root = document.querySelector("#weekPlan");
  root.innerHTML = days.map((day) => {
    const count = day.stops.filter((item) => done[item.id]).length;
    return `
      <article class="day-card">
        <div class="day-title">
          <div>
            <p class="eyebrow">${day.label}</p>
            <h3>${day.title}</h3>
          </div>
          <span class="count-pill">${count}/${day.stops.length}</span>
          <p class="day-note">${day.note}</p>
        </div>
        <div class="stop-list">${day.stops.map((item) => stopTemplate(item, done[item.id])).join("")}</div>
      </article>
    `;
  }).join("");
}

function renderSpecials() {
  const allStops = days.flatMap((day) => day.stops.map((item) => ({ ...item, day: day.label })));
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
      </article>
    `;
  }).join("");
}

function stopTemplate(item, checked) {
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
        </div>
      </div>
    </article>
  `;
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
