const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});