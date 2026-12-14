// ---------- Cookies: banner, consent and consent-based map ----------

Object.assign(translations.en, {
  "ck.title": "Your privacy",
  "ck.text": "We only store your language choice on your device. The map is provided by Google, which may set cookies: we load it only if you accept.",
  "ck.more": "Read the cookie policy",
  "ck.accept": "Accept",
  "ck.reject": "Reject",
  "ck.settings": "Cookie settings",
  "ck.map.text": "The map is provided by Google Maps, which may set cookies. Accept to see it here, or open it directly in Google Maps.",
  "ck.map.load": "Accept and load the map",

  "ck.page.eyebrow": "Legal",
  "ck.page.title1": "Cookies and",
  "ck.page.title2": "your privacy.",
  "ck.page.lead": "This page explains in plain words what this website stores on your device and which third parties it can load.",

  "ck.page.h1": "What we store",
  "ck.page.p1": "Language: when you press the language button, we remember your choice in your browser (key “lang”), so the next page opens in the same language. It never leaves your device.",
  "ck.page.p2": "Your cookie choice: we remember whether you accepted or rejected (key “cookie-consent”), so we do not ask you again on every page.",

  "ck.page.h2": "What third parties can do",
  "ck.page.p3": "Google Maps: the map on the home page is loaded only after you accept. Google may then set cookies and receive your IP address. If you reject, you can still open the address in Google Maps by choice.",
  "ck.page.p4": "Fonts and Bootstrap: to display the pages, your browser downloads fonts from Google Fonts and Bootstrap from a public content network. These servers receive your IP address, as for any file downloaded from the web. We do not use analytics or advertising.",

  "ck.page.h3": "Change your mind",
  "ck.page.p5": "You can change your choice at any time with “Cookie settings” in the footer of every page, or by clearing the data of this site in your browser.",

  "ck.page.h4": "Contact",
  "ck.page.p6": "Questions about privacy: info@casamianavigli.it"
});

Object.assign(translations.it, {
  "ck.title": "La tua privacy",
  "ck.text": "Salviamo sul tuo dispositivo solo la lingua scelta. La mappa è fornita da Google, che può impostare cookie: la carichiamo solo se accetti.",
  "ck.more": "Leggi la cookie policy",
  "ck.accept": "Accetta",
  "ck.reject": "Rifiuta",
  "ck.settings": "Impostazioni cookie",
  "ck.map.text": "La mappa è fornita da Google Maps, che può impostare cookie. Accetta per vederla qui, oppure aprila direttamente su Google Maps.",
  "ck.map.load": "Accetta e carica la mappa",

  "ck.page.eyebrow": "Informazioni legali",
  "ck.page.title1": "Cookie e",
  "ck.page.title2": "la tua privacy.",
  "ck.page.lead": "Questa pagina spiega con parole semplici cosa questo sito salva sul tuo dispositivo e quali servizi di terze parti può caricare.",

  "ck.page.h1": "Cosa salviamo",
  "ck.page.p1": "Lingua: quando premi il pulsante della lingua, ricordiamo la tua scelta nel browser (chiave “lang”), così la pagina successiva si apre nella stessa lingua. Non lascia mai il tuo dispositivo.",
  "ck.page.p2": "La tua scelta sui cookie: ricordiamo se hai accettato o rifiutato (chiave “cookie-consent”), così non te lo chiediamo di nuovo a ogni pagina.",

  "ck.page.h2": "Cosa possono fare le terze parti",
  "ck.page.p3": "Google Maps: la mappa nella home viene caricata solo dopo che accetti. Google può quindi impostare cookie e ricevere il tuo indirizzo IP. Se rifiuti, puoi comunque aprire l'indirizzo su Google Maps di tua scelta.",
  "ck.page.p4": "Font e Bootstrap: per mostrare le pagine, il tuo browser scarica i font da Google Fonts e Bootstrap da una rete pubblica di distribuzione. Questi server ricevono il tuo indirizzo IP, come per qualsiasi file scaricato dal web. Non usiamo analytics né pubblicità.",

  "ck.page.h3": "Cambiare idea",
  "ck.page.p5": "Puoi cambiare scelta in qualsiasi momento con “Impostazioni cookie” nel footer di ogni pagina, oppure cancellando i dati di questo sito dal browser.",

  "ck.page.h4": "Contatti",
  "ck.page.p6": "Domande sulla privacy: info@casamianavigli.it"
});
const CONSENT_KEY = "cookie-consent";

function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch (e) {
    return null;
  }
}

function saveConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch (e) {}
}
function updateMap() {
  const frame = document.getElementById("map-frame");
  const box = document.getElementById("map-consent");

  if (!frame || !box) return;

  const accepted = getConsent() === "accepted";

  if (accepted && !frame.getAttribute("src")) {
    frame.setAttribute("src", frame.dataset.src);
  }

  frame.hidden = !accepted;
  box.hidden = accepted;
}
// Build the banner with JavaScript, so it is the same on every page
const banner = document.createElement("div");
banner.className = "cookie-banner";
banner.setAttribute("role", "region");
banner.setAttribute("aria-label", "Cookies");
banner.hidden = true;

banner.innerHTML =
  '<p class="cookie-title" data-i18n="ck.title">Your privacy</p>' +
  '<p class="cookie-text"><span data-i18n="ck.text"></span> ' +
  '<a href="cookies.html" data-i18n="ck.more">Read the cookie policy</a></p>' +
  '<div class="cookie-actions">' +
  '<button type="button" class="btn btn-outline-secondary" id="cookie-reject" data-i18n="ck.reject">Reject</button>' +
  '<button type="button" class="btn btn-outline-secondary" id="cookie-accept" data-i18n="ck.accept">Accept</button>' +
  '</div>';

document.body.appendChild(banner);
function choose(value) {
  saveConsent(value);
  banner.hidden = true;
  updateMap();
}
document.getElementById("cookie-accept").addEventListener("click", function () {
  choose("accepted");
});

document.getElementById("cookie-reject").addEventListener("click", function () {
  choose("rejected");
});
const mapLoad = document.getElementById("map-load");

if (mapLoad) {
  mapLoad.addEventListener("click", function () {
    choose("accepted");
  });
}
// "Cookie settings" link in the footer lets the visitor change their mind
const footerBottom = document.querySelector(".footer-bottom");

if (footerBottom) {
  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "link-button";
  settings.id = "cookie-settings";
  settings.setAttribute("data-i18n", "ck.settings");
  settings.textContent = "Cookie settings";

  settings.addEventListener("click", function () {
    banner.hidden = false;
  });

  footerBottom.appendChild(settings);
}
// First visit: ask. Later visits: remember the answer.
banner.hidden = getConsent() !== null;
updateMap();
setLanguage(document.documentElement.lang);