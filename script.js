// =================================
// CONFIGURAÇÕES DO WHATSAPP
// =================================

// Substitua pelo número real da clínica.
// Formato: código do país + DDD + número.
// Exemplo: 5581999999999

const whatsappNumber = "5581999999999";

const whatsappMessage =
  "Olá! Gostaria de saber mais sobre os tratamentos da OdontoCare e agendar uma consulta.";

const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

// Adiciona o link a todos os botões de WhatsApp

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.href = whatsappURL;
  button.target = "_blank";
  button.rel = "noopener noreferrer";
});

// =================================
// MENU MOBILE
// =================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu ao clicar em um link

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// Fecha o menu ao pressionar ESC

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
});

// =================================
// CARROSSEL DE DEPOIMENTOS
// =================================

const track = document.getElementById("testimonial-track");
const testimonials = document.querySelectorAll(".testimonial-card");
const prevButton = document.getElementById("prev-testimonial");
const nextButton = document.getElementById("next-testimonial");
const dotsContainer = document.getElementById("slider-dots");

let currentIndex = 0;

// Cria os indicadores do carrossel

testimonials.forEach((_, index) => {
  const dot = document.createElement("button");

  dot.setAttribute("aria-label", `Ir para o depoimento ${index + 1}`);

  dot.addEventListener("click", () => {
    currentIndex = index;
    updateCarousel();
  });

  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function updateCarousel() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
    dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
  });
}

nextButton.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateCarousel();
});

prevButton.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;

  updateCarousel();
});

updateCarousel();

// =================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// =================================

const revealElements = document.querySelectorAll(
  ".about-content, .treatment-card, .differential-item, " +
    ".team-card, .testimonial-card, .contact-grid, .section-heading",
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// =================================
// ANO AUTOMÁTICO NO RODAPÉ
// =================================

document.getElementById("current-year").textContent = new Date().getFullYear();
