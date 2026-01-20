const btnTransporte = document.querySelector(".btn-transporte");
const btnTours = document.querySelector(".btn-tours");
const dropdownTours = document.querySelector(".menu-desplegable-tours");

const btnHamburguesa = document.getElementById("btnHamburguesa");
const btnCerrarSidebar = document.getElementById("btnCerrarSidebar");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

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
if (btnToursSidebar) {
  btnToursSidebar.addEventListener("click", function (e) {
    e.stopPropagation();
    menuDesplegableToursSidebar.classList.toggle("active");
  });
}

if (btnTransporteSidebar) {
  btnTransporteSidebar.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "index.html";
  });
}

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && sidebar.classList.contains("active")) {
    cerrarSidebar();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const botonScroll = document.getElementById("botonScroll");
  const botonScroll2 = document.getElementById("botonScroll2");
  const botonScroll3 = document.getElementById("botonScroll3");
  const contenidoSiguiente = document.getElementById("contenidoSiguiente");
  const seccionAdicional = document.getElementById("seccionAdicional");
  const seccionAdicional3 = document.getElementById("seccionAdicional3");
  const btnExploraServicios = document.querySelector(".explora-servicios");
  const btnContactanos = document.querySelector(".contactanos");
  const numeroWhatsApp = "5210101010100101";

  let currentSlide = 0;
  let carouselActive = false;

  const tarjetas = contenidoSiguiente
    ? contenidoSiguiente.querySelectorAll(".cuadricula-tarjetas > .tarjeta")
    : [];

  function resetCarousel() {
    tarjetas.forEach((tarjeta) => {
      tarjeta.style.display = "";
      tarjeta.style.opacity = "";
      tarjeta.style.transform = "";
    });

    if (contenidoSiguiente) {
      const arrows = contenidoSiguiente.querySelector(".carousel-arrows");
      if (arrows) arrows.remove();
    }

    currentSlide = 0;
    carouselActive = false;
  }

  function initCarousel() {
    if (!contenidoSiguiente || tarjetas.length === 0) return;

    if (window.innerWidth <= 834) {
      if (!carouselActive) {
        carouselActive = true;

        tarjetas.forEach((tarjeta, index) => {
          if (index === 0) {
            tarjeta.style.display = "block";
            tarjeta.style.opacity = "1";
            tarjeta.style.transform = "translateX(0) scale(1) rotateY(0deg)";
          } else {
            tarjeta.style.display = "none";
          }
        });

        if (!contenidoSiguiente.querySelector(".carousel-arrows")) {
          const arrowsContainer = document.createElement("div");
          arrowsContainer.className = "carousel-arrows";
          arrowsContainer.innerHTML = `
            <button class="carousel-arrow carousel-arrow-left">
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <button class="carousel-arrow carousel-arrow-right">
              <i class="fa-solid fa-chevron-right"></i>
            </button>
          `;
          contenidoSiguiente.appendChild(arrowsContainer);

          const leftArrow = contenidoSiguiente.querySelector(
            ".carousel-arrow-left",
          );
          const rightArrow = contenidoSiguiente.querySelector(
            ".carousel-arrow-right",
          );

          if (leftArrow) leftArrow.addEventListener("click", prevSlide);
          if (rightArrow) rightArrow.addEventListener("click", nextSlide);
        }
      }
    } else {
      resetCarousel();
    }
  }

  function nextSlide() {
    if (tarjetas.length === 0 || !carouselActive) return;

    tarjetas[currentSlide].style.opacity = "0";
    tarjetas[currentSlide].style.transform =
      "translateX(-100px) scale(0.8) rotateY(-15deg)";

    setTimeout(() => {
      tarjetas[currentSlide].style.display = "none";
      currentSlide = (currentSlide + 1) % tarjetas.length;
      tarjetas[currentSlide].style.transform =
        "translateX(100px) scale(0.8) rotateY(15deg)";
      tarjetas[currentSlide].style.opacity = "0";
      tarjetas[currentSlide].style.display = "block";

      setTimeout(() => {
        tarjetas[currentSlide].style.opacity = "1";
        tarjetas[currentSlide].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  function prevSlide() {
    if (tarjetas.length === 0 || !carouselActive) return;

    tarjetas[currentSlide].style.opacity = "0";
    tarjetas[currentSlide].style.transform =
      "translateX(100px) scale(0.8) rotateY(15deg)";

    setTimeout(() => {
      tarjetas[currentSlide].style.display = "none";
      currentSlide = (currentSlide - 1 + tarjetas.length) % tarjetas.length;
      tarjetas[currentSlide].style.transform =
        "translateX(-100px) scale(0.8) rotateY(-15deg)";
      tarjetas[currentSlide].style.opacity = "0";
      tarjetas[currentSlide].style.display = "block";

      setTimeout(() => {
        tarjetas[currentSlide].style.opacity = "1";
        tarjetas[currentSlide].style.transform =
          "translateX(0) scale(1) rotateY(0deg)";
      }, 50);
    }, 400);
  }

  function enviarWhatsApp(mensaje) {
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      mensaje,
    )}`;
    window.open(url, "_blank");
  }

  if (contenidoSiguiente && tarjetas.length > 0) {
    initCarousel();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initCarousel();
      }, 250);
    });
  }

  if (botonScroll && contenidoSiguiente) {
    botonScroll.addEventListener("click", function () {
      contenidoSiguiente.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (botonScroll2 && seccionAdicional) {
    botonScroll2.addEventListener("click", function () {
      seccionAdicional.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (botonScroll3 && seccionAdicional3) {
    botonScroll3.addEventListener("click", function () {
      seccionAdicional3.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (btnExploraServicios) {
    btnExploraServicios.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "./Explorar_Tours/ExplorarTours.html";
    });
  }

  if (btnContactanos) {
    btnContactanos.addEventListener("click", function (e) {
      e.preventDefault();
      const mensaje = `Hola equipo de Rolan Tours!

Vi su página web y me encantaría saber más sobre sus servicios de transporte y tours.

¿Tienen disponibilidad para platicar?`;
      enviarWhatsApp(mensaje);
    });
  }
});

if (btnTransporte) {
  btnTransporte.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "index.html";
  });
}

if (btnTours) {
  btnTours.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdownTours.classList.toggle("active");
  });
}

document.addEventListener("click", function (e) {
  if (dropdownTours && !dropdownTours.contains(e.target)) {
    dropdownTours.classList.remove("active");
  }
});
