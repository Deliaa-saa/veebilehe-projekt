/* ==========================================================
   kiirtellimus.js — kiirtellimus tootekoodiga avalehel (index.html)
   Kasutaja kirjutab koodi (nt D8) ja koguse, toode lisatakse korvi.
   Kasutab faile tooteandmed.js (TOOTED) ja tootekaart.js (leiaToode, loeKorv, salvestaKorv).
   Allikad:
   - submit sündmus: https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event
   - parseInt: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
   - textContent ja innerHTML: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
   ========================================================== */

// Leiame lehelt vormi ja koha, kuhu vastuse kirjutame
const kiirVorm = document.getElementById("kiir-vorm");
const kiirVastus = document.getElementById("kiir-vastus");

kiirVorm.addEventListener("submit", function (sundmus) {
  // Ei lase vormil lehte uuesti laadida
  sundmus.preventDefault();

  // Loeme koodi ja koguse (kui kogus on tühi, võtame 1)
  const kood = document.getElementById("kiir-kood").value.trim();
  const kogus = parseInt(document.getElementById("kiir-kogus").value, 10) || 1;

  // Otsime toote koodi järgi (funktsioon on failis tootekaart.js)
  const toode = leiaToode(kood);

  if (toode) {
    // Lisame toote korvi: loeme korvi, suurendame kogust ja salvestame
    const korv = loeKorv();
    korv[toode.kood] = (korv[toode.kood] || 0) + kogus;
    salvestaKorv(korv);

    // Näitame, mis lisati, ja anname lingi toote lehele
    kiirVastus.innerHTML = "✓ " + kogus + " × " + ohutu(toode.nimi) + " lisatud korvi. " +
      '<a href="toode.html?id=' + toode.grupp + "&amp;v=" + toode.kood + '">Vaata toodet →</a>';
    kiirVorm.reset();
  } else {
    // Sellise koodiga toodet pole
    kiirVastus.textContent = "✗ Koodiga „" + kood + "“ toodet ei leitud";
  }
});