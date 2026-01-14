document.addEventListener("DOMContentLoaded", function () {
  let currentSlide = 0;
  const tarjetas = document.querySelectorAll(".tarjeta-tour");
  const seccionTours = document.querySelector(
    ".seccion-tours-dia-toursimperdibles"
  );

  if (!seccionTours || tarjetas.length === 0) return;

  function initCarousel() {
    const existingArrows = seccionTours.querySelector(".carousel-arrows-tours");
    if (existingArrows) existingArrows.remove();

    if (window.innerWidth <= 834) {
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
      arrowsContainer.className = "carousel-arrows-tours";
      arrowsContainer.innerHTML = `
        <button class="carousel-arrow-tours carousel-arrow-left-tours">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <button class="carousel-arrow-tours carousel-arrow-right-tours">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      `;
      seccionTours.appendChild(arrowsContainer);

      const leftArrow = document.querySelector(".carousel-arrow-left-tours");
      const rightArrow = document.querySelector(".carousel-arrow-right-tours");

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
    if (tarjetas.length === 0 || window.innerWidth > 834) return;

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
    if (tarjetas.length === 0 || window.innerWidth > 834) return;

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

  const btnTransporte = document.querySelector(".btn-transporte");
  const btnTransporteSidebar = document.querySelector(
    ".btn-transporte-sidebar"
  );

  if (btnTransporte) {
    btnTransporte.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "../index.html";
    });
  }

  if (btnTransporteSidebar) {
    btnTransporteSidebar.addEventListener("click", function (e) {
      e.preventDefault();
      window.location.href = "../index.html";
    });
  }
});
