const btnTransporte = document.querySelector(".btn-transporte");
document.addEventListener("DOMContentLoaded", function () {
  const dropdownTours = document.querySelector(".menu-desplegable-tours");
  const btnTours = document.querySelector(".btn-tours");
  const botonScroll = document.getElementById("botonScroll");
  const botonScroll2 = document.getElementById("botonScroll2");
  const botonScroll3 = document.getElementById("botonScroll3");
  const contenidoSiguiente = document.getElementById("contenidoSiguiente");
  const seccionAdicional = document.getElementById("seccionAdicional");
  const seccionAdicional3 = document.getElementById("seccionAdicional3");
  const btnExploraServicios = document.querySelector(".explora-servicios");
  const btnContactanos = document.querySelector(".contactanos");
  const numeroWhatsApp = "5219516145411";

  function enviarWhatsApp(mensaje) {
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      mensaje
    )}`;
    window.open(url, "_blank");
  }

  btnTours.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdownTours.classList.toggle("active");
  });

  document.addEventListener("click", function (e) {
    if (!dropdownTours.contains(e.target)) {
      dropdownTours.classList.remove("active");
    }
  });

  if (botonScroll) {
    botonScroll.addEventListener("click", function () {
      contenidoSiguiente.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (botonScroll2) {
    botonScroll2.addEventListener("click", function () {
      seccionAdicional.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  if (botonScroll3) {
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
      window.location.href = "ExplorarTours.html";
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
