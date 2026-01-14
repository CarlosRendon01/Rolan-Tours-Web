document.addEventListener("DOMContentLoaded", function () {
  let currentSlide = 0;
  const tarjetas = document.querySelectorAll(".tarjeta-tour");
  const seccionTours = document.querySelector(".seccion-tours-experiencias");

  if (!seccionTours || tarjetas.length === 0) return;

  function initCarousel() {
    const existingArrows = seccionTours.querySelector(
      ".carousel-arrows-experiencias"
    );
    if (existingArrows) existingArrows.remove();

    if (window.innerWidth <= 1024) {
      currentSlide = 0;

      tarjetas.forEach((tarjeta, index) => {
        if (index === 0) {
          tarjeta.style.display = "flex";
          tarjeta.style.opacity = "1";
          tarjeta.style.transform = "translateX(0) scale(1) rotateY(0deg)";
        } else {
          tarjeta.style.display = "none";
          tarjeta.style.opacity = "0";
        }
      });

      const arrowsContainer = document.createElement("div");
      arrowsContainer.className = "carousel-arrows-experiencias";
      arrowsContainer.innerHTML = `
        <button class="carousel-arrow-experiencias carousel-arrow-left-experiencias">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button class="carousel-arrow-experiencias carousel-arrow-right-experiencias">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      `;
      seccionTours.appendChild(arrowsContainer);

      const leftArrow = document.querySelector(
        ".carousel-arrow-left-experiencias"
      );
      const rightArrow = document.querySelector(
        ".carousel-arrow-right-experiencias"
      );

      if (leftArrow) leftArrow.addEventListener("click", prevSlide);
      if (rightArrow) rightArrow.addEventListener("click", nextSlide);
    } else {
      currentSlide = 0;

      tarjetas.forEach((tarjeta) => {
        tarjeta.style.display = "flex";
        tarjeta.style.opacity = "1";
        tarjeta.style.transform = "translateX(0) scale(1) rotateY(0deg)";
      });
    }
  }

  function nextSlide() {
    if (tarjetas.length === 0 || window.innerWidth > 1024) return;

    tarjetas[currentSlide].style.opacity = "0";
    tarjetas[currentSlide].style.transform =
      "translateX(-100px) scale(0.8) rotateY(-15deg)";

    setTimeout(() => {
      tarjetas[currentSlide].style.display = "none";
      currentSlide = (currentSlide + 1) % tarjetas.length;
      tarjetas[currentSlide].style.transform =
        "translateX(100px) scale(0.8) rotateY(15deg)";
      tarjetas[currentSlide].style.opacity = "0";
      tarjetas[currentSlide].style.display = "flex";

      setTimeout(() => {
        tarjetas[currentSlide].style.opacity = "1";
        tarjetas[currentSlide].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  function prevSlide() {
    if (tarjetas.length === 0 || window.innerWidth > 1024) return;

    tarjetas[currentSlide].style.opacity = "0";
    tarjetas[currentSlide].style.transform =
      "translateX(100px) scale(0.8) rotateY(15deg)";

    setTimeout(() => {
      tarjetas[currentSlide].style.display = "none";
      currentSlide = (currentSlide - 1 + tarjetas.length) % tarjetas.length;
      tarjetas[currentSlide].style.transform =
        "translateX(-100px) scale(0.8) rotateY(-15deg)";
      tarjetas[currentSlide].style.opacity = "0";
      tarjetas[currentSlide].style.display = "flex";

      setTimeout(() => {
        tarjetas[currentSlide].style.opacity = "1";
        tarjetas[currentSlide].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  initCarousel();

  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initCarousel, 250);
  });
});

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
