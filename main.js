// Estrella de Misiones N° 41 — comportamiento mínimo
(function () {
  // Menú móvil
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Aureola de color en la portada: la máscara radial sigue al puntero
  var hero = document.querySelector(".hero-media");
  if (hero) {
    var raf = null, px = 0, py = 0;
    var track = function (e) {
      var r = hero.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (!raf) {
        raf = requestAnimationFrame(function () {
          hero.style.setProperty("--x", px + "px");
          hero.style.setProperty("--y", py + "px");
          raf = null;
        });
      }
      hero.classList.add("is-active");
    };
    hero.addEventListener("pointerenter", track);
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerdown", track);
    hero.addEventListener("pointerleave", function () {
      hero.classList.remove("is-active");
    });
  }

  // Modal de contacto
  var modal = document.getElementById("contacto-modal");
  if (modal) {
    document.querySelectorAll("[data-contacto]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        modal.showModal();
      });
    });
    modal.querySelector(".contact-modal__close").addEventListener("click", function () {
      modal.close();
    });
    // Clic en el backdrop: cierra
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.close();
    });
  }

  // Formulario de login (sin backend aún): valida y muestra el aviso
  var loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("login-note");
      if (note) note.classList.add("show");
    });
  }

  // Año del copyright
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
