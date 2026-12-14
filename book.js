// ---------- Booking page: WhatsApp message builder ----------
// The visitor fills in the form; we write the WhatsApp message for them
// and put it in the link. Nothing is sent until they press send in WhatsApp.

Object.assign(translations.en, {
  "bk.eyebrow": "Book",
  "bk.lead": "Tell us your dates and who is travelling. We reply personally and send you everything you need to know. No platform in between: you write, we answer.",
  "bk.form.title": "Tell us about your stay",
  "bk.form.text": "Fill in what you can: we build the WhatsApp message for you.",
  "bk.name": "Your name",
  "bk.arrive": "Arrival",
  "bk.depart": "Departure",
  "bk.warning": "Departure should be after arrival.",
  "bk.guests": "Guests",
  "bk.g1": "1 guest",
  "bk.g2": "2 guests",
  "bk.g3": "3 guests",
  "bk.g4": "4 guests",
  "bk.note": "Anything we should know?",
  "bk.optional": "(optional)",
  "bk.preview": "Your message",
  "bk.send": "Continue on WhatsApp",
  "bk.mail": "Send by email instead",
  "bk.sendnote": "This opens WhatsApp or your email app with the message ready to send. Nothing is sent until you press send there.",
  "bk.reply": "We will process your request as soon as possible to offer you the best rate on the market.",
  "bk.how.title": "How it works",
  "bk.how1": "Message us with your dates and number of guests.",
  "bk.how2": "We confirm availability and answer your questions.",
  "bk.how3": "You arrive and settle in.",
  "bk.direct.title": "Prefer to write directly?",
  "bk.direct.wa": "Write on WhatsApp",
  "bk.good.title": "Good to know",
  "bk.good1": "Entire apartment, sleeps 4 in two bedrooms",
  "bk.good2": "Free garage parking and free Wi-Fi",
  "bk.good3": "Non-smoking apartment"
});

Object.assign(translations.it, {
  "bk.eyebrow": "Prenota",
  "bk.lead": "Dicci le tue date e chi viaggia. Ti rispondiamo di persona e ti mandiamo tutto quello che serve sapere. Nessuna piattaforma in mezzo: tu scrivi, noi rispondiamo.",
  "bk.form.title": "Raccontaci il tuo soggiorno",
  "bk.form.text": "Compila quello che puoi: il messaggio WhatsApp lo scriviamo noi.",
  "bk.name": "Il tuo nome",
  "bk.arrive": "Arrivo",
  "bk.depart": "Partenza",
  "bk.warning": "La partenza deve essere dopo l'arrivo.",
  "bk.guests": "Ospiti",
  "bk.g1": "1 ospite",
  "bk.g2": "2 ospiti",
  "bk.g3": "3 ospiti",
  "bk.g4": "4 ospiti",
  "bk.note": "C'è qualcosa che dovremmo sapere?",
  "bk.optional": "(facoltativo)",
  "bk.preview": "Il tuo messaggio",
  "bk.send": "Continua su WhatsApp",
  "bk.mail": "Invia invece per email",
  "bk.sendnote": "Si apre WhatsApp o la tua app di posta con il messaggio pronto da inviare. Non viene inviato nulla finché non premi invio lì.",
  "bk.reply": "Elaboreremo la tua richiesta il prima possibile per offrirti la migliore tariffa del mercato.",
  "bk.how.title": "Come funziona",
  "bk.how1": "Scrivici le tue date e il numero di ospiti.",
  "bk.how2": "Ti confermiamo la disponibilità e rispondiamo alle tue domande.",
  "bk.how3": "Arrivi e ti senti a casa.",
  "bk.direct.title": "Preferisci scriverci direttamente?",
  "bk.direct.wa": "Scrivi su WhatsApp",
  "bk.good.title": "Da sapere",
  "bk.good1": "Appartamento intero, 4 posti letto in due camere",
  "bk.good2": "Parcheggio in garage e Wi-Fi gratuiti",
  "bk.good3": "Appartamento per non fumatori"
});

const bookingTexts = {
  en: {
    namePlaceholder: "Name and surname",
    notePlaceholder: "For example: arriving by car, a late check-in, a question about the apartment",
    mailSubject: "Availability request – CasaMia",
    locale: "en-GB"
  },
  it: {
    namePlaceholder: "Nome e cognome",
    notePlaceholder: "Per esempio: arrivo in auto, check-in tardivo, una domanda sull'appartamento",
    mailSubject: "Richiesta di disponibilità – CasaMia",
    locale: "it-IT"
  }
};

const fName = document.getElementById("f-name");
const fArrive = document.getElementById("f-arrive");
const fDepart = document.getElementById("f-depart");
const fGuests = document.getElementById("f-guests");
const fNote = document.getElementById("f-note");

function formatDate(iso, locale) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
}

function buildMessage(lang) {
  const name = fName.value.trim();
  const arrive = fArrive.value;
  const depart = fDepart.value;
  const guests = fGuests.value;
  const note = fNote.value.trim();
  const locale = bookingTexts[lang].locale;

  let msg;
  if (lang === "it") {
    msg = "Ciao CasaMia!";
    if (name) msg += " Mi chiamo " + name + ".";
    msg += " Vorremmo verificare la disponibilità";
    if (arrive && depart) msg += " dal " + formatDate(arrive, locale) + " al " + formatDate(depart, locale);
    else if (arrive) msg += " dal " + formatDate(arrive, locale);
    msg += " per " + guests + (guests === "1" ? " ospite." : " ospiti.");
  } else {
    msg = "Hello CasaMia!";
    if (name) msg += " My name is " + name + ".";
    msg += " We would like to check availability";
    if (arrive && depart) msg += " from " + formatDate(arrive, locale) + " to " + formatDate(depart, locale);
    else if (arrive) msg += " from " + formatDate(arrive, locale);
    msg += " for " + guests + (guests === "1" ? " guest." : " guests.");
  }
  if (note) msg += " " + note;
  return msg;
}

function updateBooking() {
  const lang = document.documentElement.lang === "it" ? "it" : "en";

  fName.placeholder = bookingTexts[lang].namePlaceholder;
  fNote.placeholder = bookingTexts[lang].notePlaceholder;

  // The departure date cannot be before the arrival date
  fDepart.min = fArrive.value;
  document.getElementById("date-warning").hidden =
    !(fArrive.value && fDepart.value && fDepart.value <= fArrive.value);

  const msg = buildMessage(lang);
  document.getElementById("wa-preview").textContent = msg;
  document.getElementById("wa-send").href =
    "https://wa.me/393925213921?text=" + encodeURIComponent(msg);
    document.getElementById("mail-send").href =
  "mailto:info@casamianavigli.it" +
  "?subject=" + encodeURIComponent(bookingTexts[lang].mailSubject) +
  "&body=" + encodeURIComponent(msg);
}
["wa-send", "mail-send"].forEach(function (id) {
  document.getElementById(id).addEventListener("click", function () {
    document.getElementById("reply-note").hidden = false;
  });
});

// Arrival cannot be in the past
const today = new Date();
fArrive.min = today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

[fName, fArrive, fDepart, fGuests, fNote].forEach(function (field) {
  field.addEventListener("input", updateBooking);
  field.addEventListener("change", updateBooking);
});

// Pressing Enter in a field must not reload the page
document.getElementById("booking-form").addEventListener("submit", function (e) {
  e.preventDefault();
});

// Redraw when the language button changes <html lang>
new MutationObserver(updateBooking).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"]
});

// Translate the static labels of this page, then draw the message
setLanguage(document.documentElement.lang);
updateBooking();