document.addEventListener("DOMContentLoaded", function () {
  let currentSlideMuertos = 0;
  const tarjetasMuertos = document.querySelectorAll(".tarjeta-tour");
  const seccionMuertos = document.querySelector(".seccion-tours-dia-muertos");

  if (!seccionMuertos || tarjetasMuertos.length === 0) return;

  function initCarouselMuertos() {
    const existingArrows = seccionMuertos.querySelector(
      ".carousel-arrows-muertos",
    );
    if (existingArrows) existingArrows.remove();

    if (window.innerWidth <= 834) {
      currentSlideMuertos = 0;

      tarjetasMuertos.forEach((tarjeta, index) => {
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
      arrowsContainer.className = "carousel-arrows-muertos";
      arrowsContainer.innerHTML = `
        <button class="carousel-arrow-muertos carousel-arrow-left-muertos">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button class="carousel-arrow-muertos carousel-arrow-right-muertos">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      `;
      seccionMuertos.appendChild(arrowsContainer);

      const leftArrow = document.querySelector(".carousel-arrow-left-muertos");
      const rightArrow = document.querySelector(
        ".carousel-arrow-right-muertos",
      );

      if (leftArrow) leftArrow.addEventListener("click", prevSlideMuertos);
      if (rightArrow) rightArrow.addEventListener("click", nextSlideMuertos);
    } else {
      currentSlideMuertos = 0;

      tarjetasMuertos.forEach((tarjeta) => {
        tarjeta.style.display = "flex";
        tarjeta.style.opacity = "1";
        tarjeta.style.transform = "translateX(0) scale(1) rotateY(0deg)";
      });
    }
  }

  function nextSlideMuertos() {
    if (tarjetasMuertos.length === 0 || window.innerWidth > 834) return;

    tarjetasMuertos[currentSlideMuertos].style.opacity = "0";
    tarjetasMuertos[currentSlideMuertos].style.transform =
      "translateX(-100px) scale(0.8) rotateY(-15deg)";

    setTimeout(() => {
      tarjetasMuertos[currentSlideMuertos].style.display = "none";
      currentSlideMuertos = (currentSlideMuertos + 1) % tarjetasMuertos.length;
      tarjetasMuertos[currentSlideMuertos].style.transform =
        "translateX(100px) scale(0.8) rotateY(15deg)";
      tarjetasMuertos[currentSlideMuertos].style.opacity = "0";
      tarjetasMuertos[currentSlideMuertos].style.display = "flex";

      setTimeout(() => {
        tarjetasMuertos[currentSlideMuertos].style.opacity = "1";
        tarjetasMuertos[currentSlideMuertos].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  function prevSlideMuertos() {
    if (tarjetasMuertos.length === 0 || window.innerWidth > 834) return;

    tarjetasMuertos[currentSlideMuertos].style.opacity = "0";
    tarjetasMuertos[currentSlideMuertos].style.transform =
      "translateX(100px) scale(0.8) rotateY(15deg)";

    setTimeout(() => {
      tarjetasMuertos[currentSlideMuertos].style.display = "none";
      currentSlideMuertos =
        (currentSlideMuertos - 1 + tarjetasMuertos.length) %
        tarjetasMuertos.length;
      tarjetasMuertos[currentSlideMuertos].style.transform =
        "translateX(-100px) scale(0.8) rotateY(-15deg)";
      tarjetasMuertos[currentSlideMuertos].style.opacity = "0";
      tarjetasMuertos[currentSlideMuertos].style.display = "flex";

      setTimeout(() => {
        tarjetasMuertos[currentSlideMuertos].style.opacity = "1";
        tarjetasMuertos[currentSlideMuertos].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  initCarouselMuertos();

  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initCarouselMuertos, 250);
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
  ".menu-desplegable-tours-sidebar",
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
