// Toggle do menu mobile
const toggle = document.querySelector(".navbar__toggle");
const links = document.querySelector(".navbar__links");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Smooth scroll para âncoras (browsers antigos)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Reveal on scroll: fade-in + slide-up
(function setupRevealOnScroll() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Grupos de elementos a animar — cada grupo recebe stagger (atraso incremental)
  const groups = [
    [".hero__content", ".hero__media"],
    [".about .section-head", ".about__text", ".about__media"],
    [".solutions .section-head", ".solutions__grid .card", ".solutions .btn"],
    [".method .section-head", ".method__steps .step"],
    [".cta__card"],
    [".footer__channels", ".footer__copy"],
  ];

  const STAGGER_MS = 120;

  groups.forEach((selectors) => {
    let index = 0;
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        el.classList.add("reveal");
        el.style.setProperty("--reveal-delay", `${index * STAGGER_MS}ms`);
        index++;
      });
    });
  });

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})()

// script-about.js
document.addEventListener("DOMContentLoaded", function() {
  const track = document.getElementById('logo-track');
  if (!track) return;

  // A CORREÇÃO ESTÁ AQUI: Array.from() "congela" a lista para não dar loop infinito
  const originalItems = Array.from(track.children);
  
  // Clona os itens originais uma vez para criar o loop
  for (let i = 0; i < originalItems.length; i++) {
    const clone = originalItems[i].cloneNode(true);
    // Adiciona o clone no DOM para fins de acessibilidade (opcional)
    clone.setAttribute('aria-hidden', 'true'); 
    track.appendChild(clone);
  }

  // Define a animação precisa com base no tamanho do conjunto original
  const calculateAndSetScroll = () => {
    // Obter o valor do gap do CSS
    const gap = parseInt(window.getComputedStyle(track).getPropertyValue('gap')) || 0;
    
    // Somar a largura dos itens originais + gaps
    let originalSetWidth = 0;
    for (let i = 0; i < originalItems.length; i++) {
      originalSetWidth += originalItems[i].offsetWidth + gap;
    }

    // Definir a variável CSS para a distância de rolagem exata
    track.style.setProperty('--scroll-distance', `${originalSetWidth}px`);

    // Definir a animação via JS para usar a variável e ajustar a velocidade
    track.style.animation = `logo-scroll-js ${originalSetWidth * 0.015}s linear infinite`;
  };

  // Executar após um pequeno delay para garantir que as larguras foram renderizadas
  setTimeout(calculateAndSetScroll, 100);
  
  // Recalcular no redimensionamento da janela
  window.addEventListener('resize', calculateAndSetScroll);
});

;
