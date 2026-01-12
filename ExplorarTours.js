const btnopcioncard1 = document.querySelector(".opcion-card1");
const btnopcioncard2 = document.querySelector(".opcion-card2");
const btnopcioncard3 = document.querySelector(".opcion-card3");

if (btnopcioncard1) {
  btnopcioncard1.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "ToursImperdibles.html";
  });
}

if (btnopcioncard2) {
  btnopcioncard2.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "DiaDeMuertos.html";
  });
}
if (btnopcioncard3) {
  btnopcioncard3.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "Experiencias.html";
  });
}
