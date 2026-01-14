const btnopcioncard1 = document.querySelector(".opcion-card1");
const btnopcioncard2 = document.querySelector(".opcion-card2");
const btnopcioncard3 = document.querySelector(".opcion-card3");

if (btnopcioncard1) {
  btnopcioncard1.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../Tours_Imperdibles/ToursImperdibles.html";
  });
}

if (btnopcioncard2) {
  btnopcioncard2.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../Dia_Muertos/DiaDeMuertos.html";
  });
}

if (btnopcioncard3) {
  btnopcioncard3.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../Experiencias/Experiencias.html";
  });
}

const btnHamburguesa = document.getElementById("btnHamburguesa");
const btnCerrarSidebar = document.getElementById("btnCerrarSidebar");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const btnTransporte = document.querySelector(".btn-transporte");
const btnTours = document.querySelector(".btn-tours");
const dropdownTours = document.querySelector(".menu-desplegable-tours");
const btnTransporteSidebar = document.querySelector(".btn-transporte-sidebar");
const btnToursSidebar = document.querySelector(".btn-tours-sidebar");
const menuDesplegableToursSidebar = document.querySelector(
  ".menu-desplegable-tours-sidebar"
);

function abrirSidebar() {
  sidebar.classList.add("active");
  sidebarOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function cerrarSidebar() {
  sidebar.classList.remove("active");
  sidebarOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

if (btnHamburguesa) {
  btnHamburguesa.addEventListener("click", abrirSidebar);
}

if (btnCerrarSidebar) {
  btnCerrarSidebar.addEventListener("click", cerrarSidebar);
}

if (sidebarOverlay) {
  sidebarOverlay.addEventListener("click", cerrarSidebar);
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && sidebar.classList.contains("active")) {
    cerrarSidebar();
  }
});

if (btnTransporte) {
  btnTransporte.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../index.html";
  });
}

if (btnTours && dropdownTours) {
  btnTours.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdownTours.classList.toggle("active");
  });

  document.addEventListener("click", function (e) {
    if (!dropdownTours.contains(e.target)) {
      dropdownTours.classList.remove("active");
    }
  });
}

if (btnTransporteSidebar) {
  btnTransporteSidebar.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "../index.html";
  });
}

if (btnToursSidebar && menuDesplegableToursSidebar) {
  btnToursSidebar.addEventListener("click", function (e) {
    e.stopPropagation();
    menuDesplegableToursSidebar.classList.toggle("active");
  });
}
