(() => {
  const trips = [...window.TRIPS]
    .map((t) => ({ ...t, year: +t.date.slice(0, 4) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const years = [...new Set(trips.map((t) => t.year))].sort();
  const $ = (id) => document.getElementById(id);
  const PALETTE = ["#7c3aed", "#ff5d73", "#0d9488", "#f59e0b", "#2563eb"];
  const yearColor = {};
  years.forEach((y, i) => (yearColor[y] = PALETTE[i % PALETTE.length]));
  trips.forEach((t) => (t.color = yearColor[t.year]));

  const map = new maplibregl.Map({
    container: "map",
    style: window.MAP_STYLE,
    center: [-30, 30],
    zoom: 1.4,
    attributionControl: { compact: true }
  });

    let current = null;
  const markers = {};

  map.on("style.load", () => {
    map.setProjection({ type: "globe" });
    map.setSky({
      "sky-color": "#3b6fb6", "horizon-color": "#9cc4f0", "fog-color": "#0a1230",
      "sky-horizon-blend": 0.6, "horizon-fog-blend": 0.5, "fog-ground-blend": 0.2,
      "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 5, 1, 7, 0]
    });
  });

  // Piny
  trips.forEach((t) => {
    const el = document.createElement("div");
    el.className = "pin-wrap";
    el.innerHTML = '<div class="pin"></div><span class="pin-label"></span>';
    const dot = el.firstChild;
    dot.style.background = t.color;
    dot.style.color = t.color;
    el.lastChild.textContent = t.title;
    el.addEventListener("click", (e) => { e.stopPropagation(); open(t); });
    markers[t.id] = new maplibregl.Marker({ element: el }).setLngLat(t.coords).addTo(map);
  });

  // Legenda: barva = rok
  let selected = null; // null = všechny roky
  const legend = $("years");
  legend.innerHTML = `<button data-y="">Vše</button>` +
    years.map((y) => `<button data-y="${y}"><i style="background:${yearColor[y]}"></i>${y}</button>`).join("");
  legend.querySelectorAll("button").forEach((b) => (b.onclick = () => {
    const y = b.dataset.y ? +b.dataset.y : null;
    selected = y === selected ? null : y;
    applyFilter(true);
  }));
  const visible = () => trips.filter((t) => selected === null || t.year === selected);
  function applyFilter(fly) {
    legend.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("active", (b.dataset.y ? +b.dataset.y : null) === selected));
    trips.forEach((t) => {
      const show = selected === null || t.year === selected;
      markers[t.id].getElement().style.display = show ? "" : "none";
      tlButtons[t.id].style.display = show ? "" : "none";
    });
    if (fly) fitTrips(visible());
  }

  // Časová osa se všemi výlety
  const tl = $("timeline");
  const tlButtons = {};
  trips.forEach((t) => {
    const b = document.createElement("button");
    tlButtons[t.id] = b;
    b.innerHTML = `<i style="background:${t.color}"></i>${t.title}<small>${t.dateText}</small>`;
    b.onclick = () => open(t);
    tl.appendChild(b);
  });

  function fitTrips(list) {
    const b = new maplibregl.LngLatBounds();
    list.forEach((t) => b.extend(t.coords));
    map.fitBounds(b, { padding: { top: 150, bottom: 140, left: 50, right: 50 }, maxZoom: 2.6, duration: 2200, pitch: 0 });
  }

  function open(t) {
    current = t;
    document.body.classList.add("sheet-open");
    $("s-title").textContent = t.title;
    $("s-place").textContent = t.place;
    $("s-date").textContent = t.dateText;
    $("s-note").textContent = t.note;
    renderGallery(t);
    const sh = $("sheet");
    sh.classList.add("open");
    sh.setAttribute("aria-hidden", "false");
    sh.scrollTop = 0;
    const narrow = innerWidth < 700;
    map.flyTo({
      center: t.coords, zoom: 6.2, pitch: 40, speed: 0.8, curve: 1.6, essential: true,
      padding: narrow ? { bottom: innerHeight * 0.45 } : { right: 440 }
    });
  }

  function closeSheet() {
    current = null;
    document.body.classList.remove("sheet-open");
    $("sheet").classList.remove("open");
    $("sheet").setAttribute("aria-hidden", "true");
    map.flyTo({ center: map.getCenter(), pitch: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 }, speed: 0.8 });
    fitTrips(visible());
  }

  function renderGallery(t) {
    const g = $("gallery");
    g.innerHTML = "";
    const photos = t.photos && t.photos.length ? t.photos : null;
    const n = photos ? photos.length : 5;
    for (let i = 0; i < n; i++) {
      const d = document.createElement("div");
      d.className = "ph";
      if (photos) {
        d.style.backgroundImage = `url("photos/${t.id}/${photos[i]}")`;
        d.onclick = () => lightbox(`photos/${t.id}/${photos[i]}`);
      } else {
        d.style.backgroundImage = `linear-gradient(135deg, ${t.color}, hsl(${(i * 28) % 360} 60% 35%))`;
        d.textContent = `Zástupná fotka ${i + 1}`;
        d.style.cursor = "default";
      }
      g.appendChild(d);
    }
  }

  function lightbox(src) { $("lightbox").hidden = false; $("lightbox").querySelector("img").src = src; }
  $("lb-close").onclick = () => ($("lightbox").hidden = true);
  $("lightbox").onclick = (e) => { if (e.target.id === "lightbox") $("lightbox").hidden = true; };
  $("close").onclick = closeSheet;

  // Přepínač globus / plochá mapa
  let flat = false;
  $("proj").onclick = () => {
    flat = !flat;
    map.setProjection({ type: flat ? "mercator" : "globe" });
    $("proj").textContent = flat ? "Globus" : "Plochá mapa";
    fitTrips(visible());
  };

  map.on("load", () => applyFilter(true));
})();
