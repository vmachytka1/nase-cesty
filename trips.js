// Data výletů. Fotky přidej do složky photos/<id>/ a vypiš je do pole "photos".
// Pokud "photos" chybí nebo je prázdné, zobrazí se zástupné barevné obrázky.
window.TRIPS = [
  {
    id: "argentina",
    title: "Argentina",
    place: "Buenos Aires, Argentina",
    date: "2025-02-08",
    dateText: "8.–16. února 2025",
    coords: [-58.38, -34.6],
    color: "#38bdf8",
    note: "Tango, steaky a nekonečné ulice Buenos Aires.",
    photos: []
  },
  {
    id: "brazilie",
    title: "Brazílie",
    place: "Rio de Janeiro, Brazílie",
    date: "2025-02-17",
    dateText: "17.–24. února 2025",
    coords: [-43.17, -22.91],
    color: "#4ade80",
    note: "Pláže, Pão de Açúcar a výhled z Krista Spasitele.",
    photos: []
  },
  {
    id: "amsterdam",
    title: "Amsterdam",
    place: "Nizozemsko",
    date: "2025-04-12",
    dateText: "12.–15. dubna 2025",
    coords: [4.9, 52.37],
    color: "#f472b6",
    note: "Kanály, kola a tulipány.",
    photos: []
  },
  {
    id: "dolomity",
    title: "Dolomity",
    place: "Itálie",
    date: "2025-08-23",
    dateText: "23.–30. srpna 2025",
    coords: [11.85, 46.43],
    color: "#facc15",
    note: "Zubaté štíty, chaty a nejlepší cappuccino v horách.",
    photos: []
  },
  {
    id: "nyc",
    title: "New York",
    place: "New York City, USA",
    date: "2026-03-14",
    dateText: "14.–18. března 2026",
    coords: [-74.0, 40.71],
    color: "#000",
    note: "Central Park, pizza na ulici a světla Times Square.",
    photos: []
  },
  {
    id: "azory",
    title: "Azory",
    place: "São Miguel, Portugalsko",
    date: "2026-05-10",
    dateText: "10.–17. května 2026",
    coords: [-25.5, 37.78],
    color: "#2dd4bf",
    note: "Zelené kopce, modrá jezera a horké prameny. Tady jsme poprvé zjistily, že nás nezastaví ani déšť.",
    photos: []
  },
  {
    id: "banff",
    title: "Národní park Banff",
    place: "Alberta, Kanada",
    date: "2026-07-05",
    dateText: "5.–12. července 2026",
    coords: [-115.57, 51.18],
    color: "#60a5fa",
    note: "Tyrkysová jezera a hory, které vypadají jako z pohlednice. Lake Louise za východu slunce.",
    photos: []
  },
  {
    id: "glacier",
    title: "Národní park Glacier",
    place: "Montana, USA",
    date: "2026-07-13",
    dateText: "13.–18. července 2026",
    coords: [-113.8, 48.7],
    color: "#a78bfa",
    note: "Going-to-the-Sun Road a medvědí stopy, které jsme naštěstí viděly jen na zemi.",
    photos: []
  },
  {
    id: "georgia",
    title: "Georgia",
    place: "Gruzie",
    date: "2026-09-20",
    dateText: "20.–27. září 2026",
    coords: [44.79, 41.72],
    color: "#fb923c",
    note: "Chačapuri, víno a hory Kavkazu. Nejlepší jídlo celého roku.",
    photos: []
  }
];
