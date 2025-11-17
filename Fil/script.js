// BURGERMENU - åbner/skjuler .site-nav (til mobil)
const burgerButtons = document.querySelectorAll(".burger");
burgerButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const nav = document.getElementById("site-nav");
    if (!nav) return;
    const expanded = nav.classList.toggle("active");
    // Opdater aria-expanded for alle burger knapper (multi header)
    document.querySelectorAll(".burger").forEach(b => b.setAttribute("aria-expanded", expanded));
  });
});

// LÆS OP funktion (genbruges på alle sider)
function speakText(text) {
  if (!('speechSynthesis' in window)) {
    alert('Din browser understøtter ikke tale-syntese.');
    return;
  }
  window.speechSynthesis.cancel(); // stop evt. igangværende tale
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = "da-DK";
  utt.rate = 0.95;
  utt.pitch = 1;
  window.speechSynthesis.speak(utt);
}

// Tilknyt knapper (der er en på hver side med forskellige id'er)
document.addEventListener("DOMContentLoaded", () => {
  const readHome = document.getElementById("readHome");
  const readAngst = document.getElementById("readAngst");
  const readContact = document.getElementById("readContact");

  if (readHome) {
    readHome.addEventListener("click", () => {
      const el = document.getElementById("heroText");
      if (el) speakText(el.innerText);
    });
  }

  if (readAngst) {
    readAngst.addEventListener("click", () => {
      const el = document.getElementById("angstText");
      if (el) speakText(el.innerText);
    });
  }

  if (readContact) {
    readContact.addEventListener("click", () => {
      const el = document.getElementById("contactIntro");
      if (el) speakText(el.innerText);
    });
  }
});

// Scroll to top helper (bruges af TO THE TOP)
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}



/****
 * KNAPFUNKTIONER PÅ FORSIDEN. Sæt ind i html også.
*************/

// Find din balance → fører til underside 1 (hvad er angst)
function goToBalance() {
  window.location.href = "underside1.html";
}

// Øvelser → går til underside 1 og scroller til videosektionen
function goToExercises() {
  window.location.href = "underside1.html#videoer";
}

// Kontakt os → fører til underside 2
function goToContact() {
  window.location.href = "underside2.html";
}
