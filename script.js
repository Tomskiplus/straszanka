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
