// ---------- Language switch (EN / IT) ----------
// Every translatable element in the HTML has a data-i18n="key" attribute.
// The text written in the HTML is the English default.

const translations = {
  en: {
    "nav.home": "Home",
    "nav.about": "About us",
    "nav.services": "Services",
    "nav.reviews": "Reviews",
    "nav.book": "Book",     "nav.book": "Book",
    "hero.eyebrow": "Milan apartment",
    "hero.text": "An entire, light-filled apartment in Milan, all to yourselves. Two bedrooms, room for four, and the city on your doorstep.",
    "hero.badge1": "2 bedrooms",
    "hero.badge2": "Sleeps 4",     "hero.badge2": "Sleeps 4",     "hero.badge3": "Entire apartment",
    "cta.whatsapp": "Ask us on WhatsApp",
    "cta.check": "Check availability",
    "wa.message": "Hello CasaMia! We would like to check availability.", "photo.living": "Living area",
    "photo.kitchen": "Kitchen",
    "photo.bedroom": "Bedroom",
    "photo.balcony": "Balcony",
    "photo.bedroom1": "First bedroom",
    "photo.bedroom2": "Second bedroom",
    "photo.bathroom": "Bathroom",
     "concept.eyebrow": "Your home in Milan",
    "concept.title1": "A little nest,",
    "concept.title2": "all of it yours.",
    "concept.p1": "CasaMia is not a hotel room and not a shared flat. It is a whole apartment that is yours for as long as you stay: your own keys, your own kitchen, your own balcony over the city.",
    "concept.p2": "Close the door behind you and it feels like coming home, only in Milan, between the Navigli and the universities.",
        "services.eyebrow": "The apartment",
    "services.title1": "Everything you need,",
    "services.title2": "already there.",
    "services.more": "See all services",
    "f1.title": "Free Wi-Fi",
    "f1.text": "Stay connected throughout the apartment.",
    "f2.title": "Free garage parking",
    "f2.text": "Handy if you arrive by car.",
    "f3.title": "Lift",
    "f3.text": "Easy with luggage, whatever the floor.",
    "f4.title": "Air conditioning and heating",
    "f4.text": "Comfortable in every season.",
    "f5.title": "Fully equipped kitchen",
    "f5.text": "Oven, dishwasher, hob, microwave, fridge, coffee machine and kettle.",
    "f6.title": "Living area",
    "f6.text": "Sofa and flat-screen TV.",
    "f7.title": "Balcony",
    "f7.text": "A balcony overlooking the city.",
    "f8.title": "Private bathroom",
    "f8.text": "With bidet and hairdryer.",
    "f9.title": "Linen and towels",
    "f9.text": "Provided for every bedroom. A non-smoking home.",
    "gallery.eyebrow": "Gallery",
    "gallery.title1": "Every room,",
    "gallery.title2": "at a glance.",
    "gallery.all": "All",
    "gallery.living": "Living area",
    "gallery.kitchen": "Kitchen",
    "gallery.bedrooms": "Bedrooms",
    "gallery.bathroom": "Bathroom",
    "gallery.balcony": "Balcony",
    "gallery.count": "Showing {n} of {total} photos",
    "reviews.eyebrow": "Reviews",
    "reviews.title1": "Kind words from",
    "reviews.title2": "our guests.",
    "reviews.all": "Read all reviews",
    "reviews.sample": "Sample",
    "reviews.note": "Layout placeholders: to be replaced with real guest reviews, shared with the guests' permission.",
    "reviews.more": "Read all reviews",
    "r1.text": "Clean apartment with full facilities and a private garage just a few meters away. Ludovica was an amazing host. I would definitely stay here again and recommend it to my friends.",
    "r2.text": "The apartment was exactly as shown in the photos: beautiful, spotless and comfortable. Ludovica was extremely friendly, helpful and quick to respond.",
    "r3.text": "The apartment was exactly as described, extremely clean and pleasant. Ludovica responded quickly, gave us useful local recommendations and helped us with public transport.",
    "r1.author": "Burhan · January 2025",
    "r2.author": "Glenn · October 2026",
    "r3.author": "Nino · September 2026",
    "location.eyebrow": "Location",
    "location.title1": "A calm home between",
    "location.title2": "the canals and the campuses.",
    "location.text": "Come back from an aperitivo on the Navigli or a day of lectures and find a quiet place to land.",
    "location.address": "Address",
    "location.open": "Open in Google Maps",
    "cta2.title1": "Ready to stay?",
    "cta2.title2": "Just write to us.",
    "cta2.text": "Tell us your dates and we will reply personally.",
    "cta2.email": "Write by email",
     "footer.pages": "Pages",
    "footer.contact": "Contact"
  },
  it: {
    "nav.home": "Home",
    "nav.about": "Chi siamo",
    "nav.services": "Servizi",
    "nav.reviews": "Recensioni",
    "nav.book": "Prenota",     "nav.book": "Prenota",
    "hero.eyebrow": "Appartamento a Milano",
    "hero.text": "Un appartamento intero e luminoso a Milano, tutto per voi. Due camere da letto, posto per quattro e la città a due passi.",
    "hero.badge1": "2 camere da letto",
    "hero.badge2": "4 posti letto",     "hero.badge2": "4 posti letto",     "hero.badge3": "Appartamento intero", 
    "cta.whatsapp": "Scrivici su WhatsApp",
    "cta.check": "Verifica disponibilità",
    "wa.message": "Ciao CasaMia! Vorremmo verificare la disponibilità.",  "photo.living": "Zona giorno",
    "photo.kitchen": "Cucina",
    "photo.bedroom": "Camera da letto",
    "photo.balcony": "Balcone",
    "photo.bedroom1": "Prima camera",
    "photo.bedroom2": "Seconda camera",
    "photo.bathroom": "Bagno",
    "concept.eyebrow": "La tua casa a Milano", 
     "concept.title1": "Un piccolo rifugio,",
    "concept.title2": "tutto per te.",
    "concept.p1": "CasaMia non è una camera d'albergo e non è un appartamento condiviso. È una casa intera che è tua per tutto il tempo del soggiorno: le tue chiavi, la tua cucina, il tuo balcone sulla città.",
    "concept.p2": "Chiudi la porta alle tue spalle e ti senti a casa, solo che sei a Milano, tra i Navigli e le università.",
        "services.eyebrow": "L'appartamento",
    "services.title1": "Tutto ciò che ti serve,",
    "services.title2": "già qui.",
    "services.more": "Tutti i servizi",
    "f1.title": "Wi-Fi gratuito",
    "f1.text": "Sempre connesso in tutto l'appartamento.",
    "f2.title": "Parcheggio in garage gratuito",
    "f2.text": "Comodo se arrivi in auto.",
    "f3.title": "Ascensore",
    "f3.text": "Comodo con i bagagli, a qualunque piano.",
    "f4.title": "Aria condizionata e riscaldamento",
    "f4.text": "Confortevole in ogni stagione.",
    "f5.title": "Cucina completamente attrezzata",
    "f5.text": "Forno, lavastoviglie, piano cottura, microonde, frigorifero, macchina del caffè e bollitore.",
    "f6.title": "Zona giorno",
    "f6.text": "Divano e TV a schermo piatto.",
    "f7.title": "Balcone",
    "f7.text": "Un balcone che si affaccia sulla città.",
    "f8.title": "Bagno privato",
    "f8.text": "Con bidet e asciugacapelli.",
    "f9.title": "Biancheria e asciugamani",
    "f9.text": "Forniti per ogni camera. Casa non fumatori.",
     "gallery.eyebrow": "Galleria",
    "gallery.title1": "Ogni stanza,",
    "gallery.title2": "a colpo d'occhio.",
    "gallery.all": "Tutte",
    "gallery.living": "Zona giorno",
    "gallery.kitchen": "Cucina",
    "gallery.bedrooms": "Camere da letto",
    "gallery.bathroom": "Bagno",
    "gallery.balcony": "Balcone",
    "gallery.count": "{n} foto su {total}",
    "reviews.eyebrow": "Recensioni",
    "reviews.title1": "Parole gentili",
    "reviews.title2": "dai nostri ospiti.",
    "reviews.all": "Leggi tutte le recensioni",
    "reviews.sample": "Esempio",
    "reviews.note": "Segnaposto di layout: da sostituire con recensioni reali degli ospiti, pubblicate con il loro permesso.",
    "reviews.more": "Leggi tutte le recensioni",
    "r1.text": "Appartamento pulito e completamente attrezzato, con un garage privato a pochi metri. Ludovica è stata un'host fantastica. Tornerei sicuramente e lo consiglierei ai miei amici.",
    "r2.text": "L'appartamento era esattamente come nelle foto: molto bello, pulitissimo e confortevole. Ludovica è stata estremamente cordiale, disponibile e veloce nel rispondere.",
    "r3.text": "L'appartamento era esattamente come descritto, estremamente pulito e piacevole. Ludovica ha risposto rapidamente, ci ha dato ottimi consigli locali e ci ha aiutato con i mezzi pubblici.",
    "r1.author": "Burhan · Gennaio 2025",
    "r2.author": "Glenn · Ottobre 2026",
    "r3.author": "Nino · Settembre 2026",
    "location.eyebrow": "Dove siamo",
    "location.title1": "Una casa tranquilla tra",
    "location.title2": "i Navigli e i campus.",
    "location.text": "Torna da un aperitivo sui Navigli o da una giornata di lezioni e trova un posto tranquillo dove fermarti.",
    "location.address": "Indirizzo",
    "location.open": "Apri in Google Maps",
     "cta2.title1": "Pronti a partire?",
    "cta2.title2": "Scrivici subito.",
    "cta2.text": "Dicci le tue date e ti rispondiamo di persona.",
    "cta2.email": "Scrivici per email",
    "footer.pages": "Pagine",
    "footer.contact": "Contatti"
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
    // Update every WhatsApp link with the message in the chosen language
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = "https://wa.me/393925213921?text=" +
      encodeURIComponent(translations[lang]["wa.message"]);
  });

  // The button shows the language you can switch TO
  const button = document.getElementById("lang-toggle");
  button.textContent = lang === "en" ? "IT" : "EN";
  updateGalleryCount();
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {
    // storage not available: the site still works
  }
}

document.getElementById("lang-toggle").addEventListener("click", function () {
  const current = document.documentElement.lang;
  setLanguage(current === "en" ? "it" : "en");
});

// Restore the language chosen on a previous visit
let saved = "en";
try {
  saved = localStorage.getItem("lang") || "en";
} catch (e) {}
setLanguage(saved);

// ---------- Gallery filter ----------
function updateGalleryCount() {
  const grid = document.getElementById("gallery-grid");
  const label = document.getElementById("gallery-count");
  if (!grid || !label) return;   // this page has no gallery

  const lang = document.documentElement.lang;
  const tiles = Array.from(grid.children);
  const visible = tiles.filter(function (tile) { return !tile.hidden; }).length;

  label.textContent = translations[lang]["gallery.count"]
    .replace("{n}", visible)
    .replace("{total}", tiles.length);
}

function applyGalleryFilter(filter) {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  Array.from(grid.children).forEach(function (tile) {
    tile.hidden = filter !== "all" && tile.dataset.category !== filter;
  });

  document.querySelectorAll(".chip").forEach(function (chip) {
    const on = chip.dataset.filter === filter;
    chip.classList.toggle("active", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  });

  updateGalleryCount();
}

document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    applyGalleryFilter(chip.dataset.filter);
  });
});