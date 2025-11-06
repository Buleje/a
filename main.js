// main.js

// ===== NAV MÓVIL =====
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.addEventListener("click", (e) => {
    if (e.target.classList.contains("nav__link")) {
      mainNav.classList.remove("open");
    }
  });
}

// ===== ACTIVAR LINK SEGÚN SCROLL =====
const navLinks = document.querySelectorAll(".nav__link[href^='#']");

function setActiveLink() {
  const scrollY = window.pageYOffset;

  navLinks.forEach((link) => {
    const hash = link.getAttribute("href");
    const section = document.querySelector(hash);
    if (!section) return;

    const offsetTop = section.offsetTop - 120;
    const offsetBottom = offsetTop + section.offsetHeight;

    if (scrollY >= offsetTop && scrollY < offsetBottom) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);

// ===== BOTÓN "VER PLANES 2025" =====
const btnScrollPrecios = document.getElementById("btnScrollPrecios");
if (btnScrollPrecios) {
  btnScrollPrecios.addEventListener("click", () => {
    const precios = document.getElementById("precios");
    if (precios) precios.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== SLIDER RESEÑAS =====
const reviewsTrack = document.getElementById("reviewsTrack");
const reviewPrev = document.getElementById("reviewPrev");
const reviewNext = document.getElementById("reviewNext");

if (reviewsTrack && reviewPrev && reviewNext) {
  let currentReview = 0;
  const totalReviews = reviewsTrack.children.length;

  function updateReviewSlider() {
    const offset = -currentReview * 100;
    reviewsTrack.style.transform = `translateX(${offset}%)`;
    reviewsTrack.style.transition = "transform 0.25s ease-out";
  }

  reviewPrev.addEventListener("click", () => {
    currentReview = (currentReview - 1 + totalReviews) % totalReviews;
    updateReviewSlider();
  });

  reviewNext.addEventListener("click", () => {
    currentReview = (currentReview + 1) % totalReviews;
    updateReviewSlider();
  });
}

// ===== FAQ ACCORDION =====
const faqItems = document.querySelectorAll(".faq__item");

faqItems.forEach((item) => {
  const btn = item.querySelector(".faq__question");
  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((i) => i.classList.remove("open"));
    if (!isOpen) item.classList.add("open");
  });
});

// ===== FORMULARIO DE CONTACTO (SIMULADO) =====
const contactForm = document.getElementById("contactForm");
const contactNote = document.getElementById("contactNote");

if (contactForm && contactNote) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    contactNote.textContent =
      "Gracias por tu mensaje. Te contactaremos en las próximas horas al correo que nos indicaste.";
    contactForm.reset();

    setTimeout(() => {
      contactNote.textContent = "";
    }, 6000);
  });
}

// ===== BOTÓN SCROLL TOP =====
const scrollTopBtn = document.getElementById("scrollTopBtn");

function toggleScrollTop() {
  if (!scrollTopBtn) return;
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = "flex";
  } else {
    scrollTopBtn.style.display = "none";
  }
}

window.addEventListener("scroll", toggleScrollTop);

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== CONTADORES EN HERO =====
const counters = document.querySelectorAll("[data-counter]");
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  counters.forEach((el) => {
    const target = Number(el.getAttribute("data-counter")) || 0;
    let current = 0;
    const increment = Math.max(1, Math.floor(target / 60));

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current + (target >= 100 ? "+" : "");
    }, 25);
  });
}

// Usamos IntersectionObserver para disparar los contadores
const heroStatsSection = document.querySelector(".hero__bottom");
if (heroStatsSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounters();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );
  observer.observe(heroStatsSection);
}

// ===== CLIC EN BOTÓN "SOLICITAR SERVICIO" RELLENA MENSAJE =====
const planButtons = document.querySelectorAll(".plan__btn");

planButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.getAttribute("data-plan") || "Diseño web";
    const mensaje = document.getElementById("mensaje");
    const tipoProyecto = document.getElementById("tipoProyecto");

        if (tipoProyecto) {
      const map = {
        Emprendedor: "corporativa",
        "Tienda virtual": "tienda",
        Hoteles: "corporativa",
      };
      const value = map[plan] || "";
      if (value) tipoProyecto.value = value;
    }



    if (mensaje) {
      mensaje.value = `Estoy interesado en el plan "${plan}" y me gustaría recibir más información.`;
      mensaje.focus();
    }

    const contacto = document.getElementById("contacto");
    if (contacto) contacto.scrollIntoView({ behavior: "smooth" });
  });
});


// ===== FILTRO DE PORTAFOLIO (PÁGINA portafolio.html) =====
const filterButtons = document.querySelectorAll(".portfolio-filter-btn");
const portfolioCards = document.querySelectorAll(".portfolio-card");

if (filterButtons.length && portfolioCards.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      // activar botón
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // mostrar / ocultar cards
      portfolioCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || filter === cat) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}
