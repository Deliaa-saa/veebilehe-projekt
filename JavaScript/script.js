/* ==========================================================
   script.js — sisselogimise akna avamine/sulgemine (kõik lehed)
   ja avalehe slaidiesitlus (index.html)
   Allikad:
   - querySelector: https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector
   - addEventListener: https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
   - classList (klassi lisamine/eemaldamine): https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
   - setInterval: https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
   ========================================================== */

/* ---------- 1) Sisselogimise aken ---------- */

// Leiame lehelt akna ja nupud, millega akent juhitakse
const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');

// "Registreeru" link: vahetame akna registreerumise vormi vastu
registerLink.addEventListener('click', ()=> {
  wrapper.classList.add('active');
});

// "Logi sisse" link registreerumise vormis: läheme tagasi sisselogimise vormi
loginLink.addEventListener('click', ()=> {
  wrapper.classList.remove('active');
});

// Päise nupp "Logi sisse": avame akna
btnPopup.addEventListener('click', ()=> {
  wrapper.classList.add('active-popup');
});

// Ristike akna nurgas: sulgeme akna
iconClose.addEventListener('click', ()=> {
  wrapper.classList.remove('active-popup');
});

/* ---------- 2) Avalehe slaidiesitlus ---------- */

// Mitmes slaid on praegu näha (loendamine algab nullist)
let currentSlide = 0;

// Näitab järgmist slaidi ja peidab teised
function showSlides() {
    const slides = document.querySelectorAll('.slide');

    // Kui lehel slaide pole (nt Meist leht), ei tee midagi
    if (slides.length === 0) return;

    // Peidame kõik slaidid
    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    // Näitame ainult praegust slaidi
    slides[currentSlide].classList.add('active');

    // Järgmine kord näitame järgmist slaidi
    currentSlide++;

    // Pärast viimast slaidi alustame jälle algusest
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
}

// Näitame esimest slaidi kohe ja vahetame slaidi iga 4 sekundi järel
showSlides();

setInterval(showSlides, 4000);


/* ---------- 3) "Tooted" rippmenüü päises ---------- */
// "Tooted" peale vajutades ei minda kohe toodete lehele, vaid avaneb menüü
// kõigi kategooriatega. Klõps mujale või Esc klahv paneb menüü kinni.
// Allikas: https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault

const rippNupp = document.querySelector('#rippmenyy-nupp');
const rippMenyy = document.querySelector('.rippmenyy');

// Avab või sulgeb menüü ja ütleb ekraanilugejale, kas see on lahti
function seaRippAvatud(avatud) {
  rippMenyy.classList.toggle('avatud', avatud);
  rippNupp.setAttribute('aria-expanded', avatud);
}

rippNupp.addEventListener('click', (sundmus) => {
  sundmus.preventDefault(); // ära mine lingiga tooted.html lehele
  seaRippAvatud(!rippMenyy.classList.contains('avatud'));
});

// Klõps väljaspool menüüd sulgeb selle
document.addEventListener('click', (sundmus) => {
  if (!rippMenyy.contains(sundmus.target)) {
    seaRippAvatud(false);
  }
});

// Esc klahv sulgeb menüü
document.addEventListener('keydown', (sundmus) => {
  if (sundmus.key === 'Escape') {
    seaRippAvatud(false);
  }
});

/* ---------- 4) Korvi arv päises ---------- */
// Loeme brauseri mälust (localStorage), mis korvis on, ja kirjutame
// päise korvi nupule, mitu toodet seal kokku on.
// Allikas: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

function naitaKorviArvu() {
  let korv = {};
  try {
    korv = JSON.parse(localStorage.getItem('doversoft-korv')) || {};
  } catch (viga) {
    // Kui mälu ei saa lugeda (nt privaatne aken), on korv tühi
  }

  // Liidame kõigi toodete kogused kokku
  let kokku = 0;
  for (const kood in korv) {
    kokku += korv[kood];
  }

  document.querySelectorAll('.korvi-arv').forEach((koht) => {
    koht.textContent = kokku;
  });
}

naitaKorviArvu();