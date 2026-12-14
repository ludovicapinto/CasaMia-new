// ---------- Room page: one template, six rooms ----------
// The address room.html?room=kitchen tells us which room to show.
// All the room texts live in the ROOMS object below, in English and Italian.

Object.assign(translations.en, {
  "room.back": "All services",
  "room.about": "About this room",
  "room.items": "In this room",
  "room.cta.title": "Like what you see?",
  "room.cta.text": "The whole apartment is yours. Write to us with your dates.",
  "room.cta.build": "Or build your message"
});

Object.assign(translations.it, {
  "room.back": "Tutti i servizi",
  "room.about": "Su questa stanza",
  "room.items": "In questa stanza",
  "room.cta.title": "Ti piace quello che vedi?",
  "room.cta.text": "L'intero appartamento è tuo. Scrivici con le tue date.",
  "room.cta.build": "Oppure costruisci il tuo messaggio"
});

const ROOM_ORDER = ["living", "kitchen", "bedroom1", "bedroom2", "bathroom", "balcony"];

const ROOMS = {
  living: {
    photos: 8,
    photoPrefix: "living",
    en: {
      name: "Living area",
      lead: "Sofa and flat-screen TV, for slow evenings in.",
      desc: "The living area is where the apartment slows down: a sofa, a flat-screen TV and plenty of light, a place to sit back after a day out in Milan.",
      items: ["Sofa", "Flat-screen TV", "Air conditioning and heating", "Free Wi-Fi"]
    },
    it: {
      name: "Zona giorno",
      lead: "Divano e TV a schermo piatto, per le serate in casa.",
      desc: "La zona giorno è il punto in cui l'appartamento rallenta: un divano, una TV a schermo piatto e tanta luce, per rilassarsi dopo una giornata a Milano.",
      items: ["Divano", "TV a schermo piatto", "Aria condizionata e riscaldamento", "Wi-Fi gratuito"]
    }
  },
  kitchen: {
    photos: 6,
    photoPrefix: "kitchen",
    en: {
      name: "Kitchen",
      lead: "Fully equipped, ready for a real breakfast or a home-cooked dinner.",
      desc: "A complete kitchen, so you can cook, share a table and live the apartment like a home rather than a hotel room.",
      items: ["Oven and hob", "Dishwasher", "Microwave and fridge", "Coffee machine and kettle"]
    },
    it: {
      name: "Cucina",
      lead: "Completamente attrezzata, pronta per una vera colazione o una cena fatta in casa.",
      desc: "Una cucina completa, per cucinare, condividere la tavola e vivere l'appartamento come una casa e non come una camera d'albergo.",
      items: ["Forno e piano cottura", "Lavastoviglie", "Microonde e frigorifero", "Macchina del caffè e bollitore"]
    }
  },
  bedroom1: {
    photos: 4,
    photoPrefix: "room1",
    en: {
      name: "First bedroom",
      lead: "Spacious and bright, with every modern comfort.",
      desc: "The first of the two bedrooms: spacious, bright and calm, with bed linen and towels provided.",
      items: ["Bed linen and towels", "Air conditioning and heating", "Free Wi-Fi"]
    },
    it: {
      name: "Prima camera",
      lead: "Spaziosa e luminosa, con ogni comfort moderno.",
      desc: "La prima delle due camere da letto: spaziosa, luminosa e tranquilla, con biancheria e asciugamani forniti.",
      items: ["Biancheria e asciugamani", "Aria condizionata e riscaldamento", "Wi-Fi gratuito"]
    }
  },
  bedroom2: {
    photos: 4,
    photoPrefix: "room2",
    en: {
      name: "Second bedroom",
      lead: "A second bedroom, so the apartment sleeps four.",
      desc: "The second bedroom makes room for everyone: together with the first, the apartment sleeps four guests.",
      items: ["Bed linen and towels", "Air conditioning and heating", "Free Wi-Fi"]
    },
    it: {
      name: "Seconda camera",
      lead: "Una seconda camera, così l'appartamento ospita quattro persone.",
      desc: "La seconda camera fa spazio a tutti: insieme alla prima, l'appartamento ospita quattro persone.",
      items: ["Biancheria e asciugamani", "Aria condizionata e riscaldamento", "Wi-Fi gratuito"]
    }
  },
  bathroom: {
    photos: 4,
    photoPrefix: "bathroom",
    en: {
      name: "Bathroom",
      lead: "Private, with everything you need.",
      desc: "A private bathroom for the guests of the apartment, with bidet, hairdryer and towels provided.",
      items: ["Private bathroom", "Bidet", "Hairdryer", "Towels provided"]
    },
    it: {
      name: "Bagno",
      lead: "Privato, con tutto il necessario.",
      desc: "Un bagno privato per gli ospiti dell'appartamento, con bidet, asciugacapelli e asciugamani forniti.",
      items: ["Bagno privato", "Bidet", "Asciugacapelli", "Asciugamani forniti"]
    }
  },
  balcony: {
    photos: 2,
    photoPrefix: "balcony",
    en: {
      name: "Balcony",
      lead: "A balcony overlooking the city.",
      desc: "A balcony with a view over the city, for a coffee in the morning or a quiet moment at the end of the day.",
      items: ["Balcony over the city", "Lift in the building"]
    },
    it: {
      name: "Balcone",
      lead: "Un balcone che si affaccia sulla città.",
      desc: "Un balcone con vista sulla città, per un caffè al mattino o un momento di calma a fine giornata.",
      items: ["Balcone sulla città", "Ascensore nel palazzo"]
    }
  }
};

// Which room? Default to the living area if the address is missing or wrong.
const roomParams = new URLSearchParams(window.location.search);
let roomId = roomParams.get("room");
if (!ROOMS[roomId]) {
  roomId = "living";
}

// Build the photo slides once (they do not depend on the language)
function buildCarousel() {
  const room = ROOMS[roomId];
  const indicators = document.getElementById("room-indicators");
  const slides = document.getElementById("room-slides");

  for (let i = 0; i < room.photos; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("data-bs-target", "#roomCarousel");
    dot.setAttribute("data-bs-slide-to", String(i));
    if (i === 0) {
      dot.className = "active";
      dot.setAttribute("aria-current", "true");
    }
    indicators.appendChild(dot);

    const item = document.createElement("div");
    item.className = "carousel-item" + (i === 0 ? " active" : "");
    const photo = document.createElement("img");
    photo.src = "imgs/" + room.photoPrefix + "_" + (i + 1) + ".jpg";
    photo.alt = room.en.name + " at CasaMia";
    photo.className = "d-block w-100 rounded-photo";
    photo.loading = "lazy";

item.appendChild(photo);
    slides.appendChild(item);
  }
}

// Fill in the texts in the current language
function renderRoom() {
  const lang = document.documentElement.lang === "it" ? "it" : "en";
  const data = ROOMS[roomId][lang];

  document.title = data.name + " – CasaMia";
  document.getElementById("room-title").textContent = data.name;
  document.getElementById("room-lead").textContent = data.lead;
  document.getElementById("room-desc").textContent = data.desc;

  const list = document.getElementById("room-items");
  list.innerHTML = "";
  data.items.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });

  const photoWord = lang === "it" ? "Foto" : "Photo";
  document.querySelectorAll("#room-slides .photo-placeholder").forEach(function (photo, i) {
    photo.setAttribute("aria-label", data.name + " – " + photoWord + " " + (i + 1));
  });
  document.querySelectorAll("#room-indicators button").forEach(function (dot, i) {
    dot.setAttribute("aria-label", photoWord + " " + (i + 1));
  });

  // Previous / next room links
  const index = ROOM_ORDER.indexOf(roomId);
  const prevId = ROOM_ORDER[(index + ROOM_ORDER.length - 1) % ROOM_ORDER.length];
  const nextId = ROOM_ORDER[(index + 1) % ROOM_ORDER.length];

  const prev = document.getElementById("prev-room");
  prev.href = "room.html?room=" + prevId;
  prev.textContent = "← " + ROOMS[prevId][lang].name;

  const next = document.getElementById("next-room");
  next.href = "room.html?room=" + nextId;
  next.textContent = ROOMS[nextId][lang].name + " →";
}

buildCarousel();
renderRoom();

// When the language button changes <html lang>, draw the page again
new MutationObserver(renderRoom).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});

// Translate the static labels of this page
setLanguage(document.documentElement.lang);