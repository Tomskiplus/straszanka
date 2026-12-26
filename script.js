// ===== PORÓWNYWARKA ROZMIARÓW =====
// Klikasz przycisk (np. "Samica"), a brązowy pasek wydłuża się do długości straszyka.

// Najdłuższy straszyk na linijce (w cm). Linijka ma 15 kratek = 15 cm.
const MAX_CM = 15;

// Znajdujemy na stronie elementy, których będziemy używać
const buttons = document.querySelectorAll(".size-buttons button"); // wszystkie przyciski
const sizeBar = document.getElementById("size-bar");               // brązowy pasek
const sizeLabel = document.getElementById("size-label");           // napis pod paskiem

// Funkcja (nasz klocek LEGO): pokazuje rozmiar dla jednego przycisku
function showSize(button) {
  // Odczytujemy dane zapisane w HTML w data-cm i data-name
  const cm = Number(button.dataset.cm);
  const name = button.dataset.name;

  // Liczymy, jaką część linijki ma zająć pasek (w procentach)
  const percent = (cm / MAX_CM) * 100;
  sizeBar.style.width = percent + "%";

  // Zmieniamy napis pod paskiem
  sizeLabel.textContent = name + ": ok. " + cm + " cm";

  // Podświetlamy tylko kliknięty przycisk
  buttons.forEach(function (b) {
    b.classList.remove("active");
  });
  button.classList.add("active");
}

// Pętla: każdemu przyciskowi "doklejamy" reakcję na kliknięcie
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    showSize(button);
  });
});

// ===== NAJCZĘSTSZE PYTANIA =====
// Kliknięcie pytania pokazuje odpowiedź, a drugie kliknięcie ją chowa.
// Działa jak płytka naciskowa w Minecrafcie: wciśniesz i drzwi się otwierają, wciśniesz znowu i się zamykają.

const questions = document.querySelectorAll(".faq-question");

// Funkcja: otwiera albo zamyka jedno pytanie
function toggleAnswer(question) {
  // Odpowiedź to element zaraz pod przyciskiem
  const answer = question.nextElementSibling;

  // Czy pytanie jest teraz otwarte? (aria-expanded to "true" albo "false")
  const isOpen = question.getAttribute("aria-expanded") === "true";

  // Odwracamy stan: otwarte -> zamknięte, zamknięte -> otwarte
  question.setAttribute("aria-expanded", String(!isOpen));
  answer.hidden = isOpen; // jeśli było otwarte, to teraz chowamy
}

// Każdemu pytaniu dodajemy reakcję na kliknięcie
questions.forEach(function (question) {
  question.addEventListener("click", function () {
    toggleAnswer(question);
  });
});
