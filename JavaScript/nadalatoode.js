/* ==========================================================
   nadalatoode.js — nädala toote taimer avalehel (index.html)
   Näitab, kui palju aega on jäänud järgmise esmaspäeva keskööni,
   mil tuleb uus nädala toode.
   Allikad:
   - Date objekt: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
   - setInterval: https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
   - padStart (nt 7 -> "07"): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart
   ========================================================== */

// Leiame lehelt neli lahtrit, kuhu numbrid kirjutame
const paevad = document.getElementById("taimer-paevad");
const tunnid = document.getElementById("taimer-tunnid");
const minutid = document.getElementById("taimer-minutid");
const sekundid = document.getElementById("taimer-sekundid");

// Arvutab järgmise esmaspäeva kesköö (kell 00:00)
function jargmineEsmaspaev() {
  const aeg = new Date();
  // getDay(): pühapäev = 0, esmaspäev = 1, ..., laupäev = 6
  const paevi = (8 - aeg.getDay()) % 7 || 7;
  aeg.setDate(aeg.getDate() + paevi);
  aeg.setHours(0, 0, 0, 0);
  return aeg;
}

// Uuendab taimeri numbreid
function uuendaTaimerit() {
  // Mitu millisekundit on jäänud
  const jaanud = jargmineEsmaspaev() - new Date();

  // Teisendame millisekundid päevadeks, tundideks, minutiteks ja sekunditeks
  const p = Math.floor(jaanud / (1000 * 60 * 60 * 24));
  const h = Math.floor(jaanud / (1000 * 60 * 60)) % 24;
  const m = Math.floor(jaanud / (1000 * 60)) % 60;
  const s = Math.floor(jaanud / 1000) % 60;

  // Kirjutame numbrid lehele kahekohaliselt (nt 05, mitte 5)
  paevad.textContent = String(p).padStart(2, "0");
  tunnid.textContent = String(h).padStart(2, "0");
  minutid.textContent = String(m).padStart(2, "0");
  sekundid.textContent = String(s).padStart(2, "0");
}

// Näitame aega kohe ja siis uuendame iga sekundi järel
uuendaTaimerit();
setInterval(uuendaTaimerit, 1000);