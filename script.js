document.addEventListener("DOMContentLoaded", function () {
  const dropdownTours = document.querySelector(".dropdown-tours");
  const btnTours = document.querySelector(".btn-tours");
  const scrollBtn = document.getElementById("scrollBtn");
  const scrollBtn2 = document.getElementById("scrollBtn2");
  const scrollBtn3 = document.getElementById("scrollBtn3");

  const contenidoSiguiente = document.getElementById("contenidoSiguiente");
  const seccionAdicional = document.getElementById("seccionAdicional");
  const seccionAdicional3 = document.getElementById("seccionAdicional3");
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

  scrollBtn.addEventListener("click", function () {
    contenidoSiguiente.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

  scrollBtn2.addEventListener("click", function () {
    seccionAdicional.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
  scrollBtn3.addEventListener("click", function () {
    seccionAdicional3.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });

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
