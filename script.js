// Bilder: Wikimedia Commons (Urheber & Lizenz auf der Dateiseite)
const img = (file, w = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`;
const page = (file) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

const COLORS = ["#ff3d7f", "#ff8a00", "#e8a400", "#00b8a9", "#2d9cdb", "#6c4cff", "#a855f7", "#ff3d7f", "#00b8a9"];

// Stationen in der Reihenfolge des Rundgangs
const STOPS = [
  {
    name: "Kreuztor", lat: 48.7666, lng: 11.4189, year: "1385", tag: "Wahrzeichen",
    file: "Ingolstadt Kreuztor 1.JPG",
    text: "Das schönste erhaltene Tor der Stadtmauer: Backstein, Türmchen und spitze Dächer. Es war Teil der zweiten Stadtbefestigung und ist heute das Symbol Ingolstadts.",
  },
  {
    name: "Alte Anatomie", lat: 48.7672, lng: 11.4200, year: "1723–1736", tag: "Museum",
    file: "Alte Anatomie Ingolstadt.JPG",
    text: "Hier lernten Medizinstudenten der Universität – ganz in Frankensteins Nähe. Heute: Deutsches Medizinhistorisches Museum mit wunderschönem Arzneipflanzengarten.",
  },
  {
    name: "Liebfrauenmünster", lat: 48.7648, lng: 11.4207, year: "ab 1425", tag: "Gotik",
    file: "Ingolstadt Liebfrauenmuenster 55 20080624.jpg",
    text: "Herzog Ludwig der Gebartete ließ die mächtige Hallenkirche bauen. Die zwei schräg gestellten Türme sind einzigartig, innen beeindrucken spätgotische Gewölbe.",
  },
  {
    name: "Asamkirche Maria de Victoria", lat: 48.7656, lng: 11.4222, year: "1732–1736", tag: "Barock",
    file: "Asamkirche Maria de Victoria Ingolstadt 20230721 (13).JPG",
    text: "Außen schlicht, innen ein Feuerwerk: Das riesige Deckenfresko von Cosmas Damian Asam spielt mit Perspektive – Figuren scheinen dir zu folgen.",
  },
  {
    name: "Moritzkirche", lat: 48.7636, lng: 11.4250, year: "14. Jh.", tag: "Älteste Kirche",
    file: "Moritzkirche Ingolstadt 1.JPG",
    text: "Die älteste Pfarrkirche der Stadt. Daneben steht der Pfeifturm, von dem früher der Türmer nach Feuer und Feinden Ausschau hielt.",
  },
  {
    name: "Rathausplatz & Altes Rathaus", lat: 48.7631, lng: 11.4262, year: "Umbau 1882", tag: "Altstadt",
    file: "Ingolstadt - Rathausplatz mit Altem Rathaus und Turm der Moritzkirche.jpg",
    text: "Das Herz der Altstadt: Märkte, Feste und der Christkindlmarkt. Das Alte Rathaus wurde im 19. Jahrhundert im Stil der Neorenaissance umgestaltet.",
  },
  {
    name: "Neues Schloss", lat: 48.7637, lng: 11.4302, year: "ab 1418", tag: "Armeemuseum",
    file: "Neues Schloss Ingolstadt 01.jpg",
    text: "Die Burg der Herzöge von Bayern-Ingolstadt mit dicken Mauern und gotischen Sälen. Heute zeigt hier das Bayerische Armeemuseum u. a. den „Schwedenschimmel“.",
  },
  {
    name: "Stadttheater", lat: 48.7621, lng: 11.4283, year: "1966", tag: "Moderne",
    file: "Blick auf das Stadttheater von Ingolstadt.jpg",
    text: "Sichtbeton trifft Donau: Der Bau von Hardt-Waltherr Hämer ist ein Klassiker der Nachkriegsmoderne und steht unter Denkmalschutz.",
  },
  {
    name: "Klenzepark", lat: 48.7592, lng: 11.4270, year: "1992", tag: "Park & Festung",
    file: "Klenzepark in Ingolstadt 2024.jpg",
    text: "Grüne Oase südlich der Donau rund um die Festungsbauten von Leo von Klenze (Reduit Tilly). Entstanden zur Landesgartenschau 1992 – perfekt zum Abschluss.",
  },
];

/* ---------- Karte ---------- */
const map = L.map("map", { scrollWheelZoom: false }).setView([48.7635, 11.4245], 15);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const route = STOPS.map((s) => [s.lat, s.lng]);
L.polyline(route, { color: "#ffffff", weight: 9, opacity: 0.9 }).addTo(map);
L.polyline(route, { color: "#ff3d7f", weight: 5, dashArray: "10 8" }).addTo(map);

const markers = STOPS.map((s, i) => {
  const icon = L.divIcon({
    className: "map-pin",
    html: `<div class="num" style="background:${COLORS[i]}">${i + 1}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
  return L.marker([s.lat, s.lng], { icon, title: s.name })
    .addTo(map)
    .bindPopup(
      `<img src="${img(s.file, 400)}" alt="${s.name}" loading="lazy"><strong>${i + 1}. ${s.name}</strong><br>${s.year} · ${s.tag}<br><a href="#stop-${i}">Mehr lesen ↓</a>`
    );
});
map.fitBounds(L.latLngBounds(route).pad(0.12));

/* ---------- Legende ---------- */
const legend = document.getElementById("legend");
STOPS.forEach((s, i) => {
  const li = document.createElement("li");
  li.tabIndex = 0;
  li.innerHTML = `<span class="num" style="background:${COLORS[i]}">${i + 1}</span><div><strong>${s.name}</strong><small>${s.year} · ${s.tag}</small></div>`;
  const open = () => {
    map.setView([s.lat, s.lng], 17, { animate: true });
    markers[i].openPopup();
    document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "center" });
  };
  li.addEventListener("click", open);
  li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  legend.appendChild(li);
});

/* ---------- Karten der Stationen ---------- */
const cards = document.getElementById("cards");
STOPS.forEach((s, i) => {
  const el = document.createElement("article");
  el.className = "card";
  el.id = `stop-${i}`;
  el.innerHTML = `
    <div class="card-img">
      <img src="${img(s.file)}" alt="${s.name}" loading="lazy" data-full="${img(s.file, 1600)}" data-caption="${s.name}">
      <span class="num" style="background:${COLORS[i]}">${i + 1}</span>
    </div>
    <div class="card-body">
      <h3>${s.name}</h3>
      <div class="meta"><span class="chip">📅 ${s.year}</span><span class="chip">🏷️ ${s.tag}</span></div>
      <p>${s.text}</p>
      <span class="credit">Foto: <a href="${page(s.file)}" target="_blank" rel="noopener">Wikimedia Commons</a></span>
    </div>`;
  cards.appendChild(el);
});

/* ---------- Galerie ---------- */
const EXTRA = [
  { name: "Kreuztor bei Tag", file: "Ingolstadt Kreuztor 290 20080624.jpg" },
  { name: "Deckenfresko Asamkirche", file: "Deckenfresco Asien Asamkirche Maria de Victoria Ingolstadt 20230721.jpg" },
  { name: "Neues Schloss – Front", file: "Neues Schloss Ingolstadt Front.JPG" },
  { name: "Spaziergang im Klenzepark", file: "Spaziergang im Klenzepark 2024.jpg" },
  { name: "Stadttheater", file: "Stadttheater IN.JPG" },
  { name: "Altar der Asamkirche", file: "Altar Asamkirche Maria de Victoria Ingolstadt 20230721.JPG" },
  { name: "Medizinhistorisches Museum", file: "Ingolstadt Medizinhistorisches Museum.jpg" },
  { name: "Liebfrauenmünster", file: "Liebfrauenmuenster.jpg" },
];
const gallery = document.getElementById("gallery");
EXTRA.forEach((g) => {
  const f = document.createElement("figure");
  f.innerHTML = `<img src="${img(g.file, 500)}" alt="${g.name}" loading="lazy" data-full="${img(g.file, 1600)}" data-caption="${g.name}"><figcaption>${g.name}</figcaption>`;
  gallery.appendChild(f);
});

/* ---------- Lightbox ---------- */
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector(".lb-caption");
document.addEventListener("click", (e) => {
  const t = e.target.closest("img[data-full]");
  if (!t) return;
  lbImg.src = t.dataset.full;
  lbImg.alt = t.alt;
  lbCap.textContent = t.dataset.caption;
  lb.hidden = false;
});
const closeLb = () => { lb.hidden = true; lbImg.src = ""; };
lb.addEventListener("click", (e) => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

/* ---------- Mobile-Menü ---------- */
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { links.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }
});
