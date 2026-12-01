/* ==========================================================
   uudiskiri.js — uudiskirjaga liitumise vorm avalehel (index.html)
   Õppeprojektis e-kirju päriselt ei saadeta: näitame ainult aitäh-teadet.
   Allikad:
   - submit sündmus: https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event
   - preventDefault: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
   - form.reset(): https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reset
   ========================================================== */

// Leiame lehelt vormi ja teate, mida pärast liitumist näitame
const uudiskirjaVorm = document.getElementById("uudiskirja-vorm");
const uudiskirjaTeade = document.getElementById("uudiskirja-teade");

// Kui vajutatakse "Liitu" (brauser on enne kontrollinud, et e-post on õige kujuga)
uudiskirjaVorm.addEventListener("submit", function (sundmus) {
  // Ei lase lehte uuesti laadida
  sundmus.preventDefault();

  // Näitame aitäh-teadet ja tühjendame e-posti välja
  uudiskirjaTeade.hidden = false;
  uudiskirjaVorm.reset();
});