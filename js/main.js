/**
 * MAREA BURGERS - Interacciones principales
 * -----------------------------------------
 * CONFIGURACIÓN RÁPIDA
 *
 * 1) WhatsApp:
 *    - Reemplazá WHATSAPP_NUMBER por el número real (formato internacional, solo dígitos, sin +).
 *
 * 2) Burger de la semana (ESPECIAL_SEMANA):
 *    - Editá nombre, gancho, descripcion, precios, imagen y activa.
 *    - precios: lista de tamaños/valores (ej: { tamano: "Simple", valor: "$11.000" }).
 *    - imagen: ruta local (ej: "assets/img/especial-semana.jpg") o URL.
 *    - activa: true  -> muestra la sección y su enlace en el menú.
 *              false -> oculta la sección y su enlace en el menú (sin borrar código).
 *
 * 3) Tema navideño (TEMA_NAVIDAD):
 *    - activa: true/false para encender o apagar el efecto.
 *    - hasta: fecha límite (YYYY-MM-DD). Después de esa fecha se apaga solo.
 *    - densidad: 1 = normal, 0.5 = menos partículas, 1.5 = más partículas.
 */
const TEMA_NAVIDAD = {
  activa: true,
  hasta: "2027-01-06",   // después de esta fecha se apaga solo
  densidad: 1            // 1 = normal, 0.5 = menos, 1.5 = más
};

const WHATSAPP_NUMBER = "5492235172478";
const INSTAGRAM_URL = "https://www.instagram.com/mareaburgers/";

const ESPECIAL_SEMANA = {
  activa: true,
  nombre: "LA SACRA",
  gancho: "Dulce, salada y sin pedir permiso.",
  descripcion: "Blend de 110 g, triple cheddar, cebolla caramelizada, panceta crispy y salsa mil islas. En pan de sacramento pintado con almíbar.",
  precios: [
    { tamano: "Simple", valor: "$11.000" },
    { tamano: "Doble", valor: "$14.000" }
  ],
  imagen: "assets/img/especial-semana.jpg"
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll('.nav__link[href^="#"]'));
  const whatsappLinks = Array.from(document.querySelectorAll(".js-whatsapp-link"));

  /* -------------------- WhatsApp links -------------------- */
  function buildWhatsAppUrl(message) {
    const encodedMessage = encodeURIComponent(message || "Hola Marea Burgers, quiero hacer un pedido.");
    // Si el número sigue como placeholder, el enlace igual mantiene la estructura y el mensaje.
    // Reemplazar WHATSAPP_NUMBER por el número real para activar el canal directo.
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  }

  whatsappLinks.forEach((link) => {
    const message = link.getAttribute("data-wa-message") || "Hola Marea Burgers, quiero hacer un pedido.";
    link.setAttribute("href", buildWhatsAppUrl(message));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  /* -------------------- Instagram links -------------------- */
  const instagramLinks = Array.from(document.querySelectorAll(".js-instagram-link"));
  instagramLinks.forEach((link) => {
    link.setAttribute("href", INSTAGRAM_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
    link.setAttribute("aria-label", "Instagram de Marea Burgers");
  });

  /* -------------------- Mobile menu -------------------- */
  function openMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.add("is-open");
    navMenu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Cerrar menú");
    document.body.classList.add("nav-open");
  }

  function closeMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("nav-open");
  }

  function toggleMenu() {
    const isOpen = navToggle && navToggle.classList.contains("is-open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleMenu);

    // Cerrar al hacer click en un enlace del menú
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    // Cerrar también al tocar la marca/logo
    const brandLink = document.querySelector('.brand[href^="#"]');
    if (brandLink) {
      brandLink.addEventListener("click", () => {
        closeMenu();
      });
    }

    // Cerrar con Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Cerrar al hacer click fuera del menú (en mobile)
    document.addEventListener("click", (event) => {
      const isOpen = navToggle.classList.contains("is-open");
      if (!isOpen) return;

      const clickedInsideMenu = navMenu.contains(event.target);
      const clickedToggle = navToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }
    });

    // Si se vuelve a desktop, resetear estado
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) {
        closeMenu();
      }
    });
  }

  /* -------------------- Header scroll state -------------------- */
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* -------------------- Active section link -------------------- */
  const sections = Array.from(document.querySelectorAll("section[id]"));

  function setActiveLink() {
    const offset = 120;
    let currentId = "";

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const matches = href === `#${currentId}`;
      link.classList.toggle("is-active", matches);
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* -------------------- WhatsApp widget bubble -------------------- */
  const waWidget = document.getElementById("wa-widget");
  const waBubble = document.getElementById("wa-bubble");
  const waCat = document.querySelector(".wa-widget__cat");
  const heroSection = document.getElementById("inicio");
  const contactSection = document.getElementById("contacto");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let bubbleHideTimeout = null;
  let bubbleInterval = null;
  let pendingBubble = false;
  let hoverHoldingBubble = false;

  function showBubble(duration = 5000) {
    if (!waBubble) return;
    if (waWidget && waWidget.classList.contains("is-hidden")) {
      pendingBubble = true;
      return;
    }

    pendingBubble = false;
    window.clearTimeout(bubbleHideTimeout);
    waBubble.classList.add("is-visible");
    waBubble.setAttribute("aria-hidden", "false");

    if (duration > 0) {
      bubbleHideTimeout = window.setTimeout(() => {
        if (!hoverHoldingBubble) {
          hideBubble();
        }
      }, duration);
    }
  }

  function hideBubble() {
    if (!waBubble) return;
    window.clearTimeout(bubbleHideTimeout);
    waBubble.classList.remove("is-visible");
    waBubble.setAttribute("aria-hidden", "true");
  }

  // Mostrar 2s despues de cargar, visible 6s
  if (waBubble) {
    window.setTimeout(() => {
      showBubble(6000);
    }, 2000);

    // Reaparecer cada 30s por 5s
    bubbleInterval = window.setInterval(() => {
      if (!waBubble.classList.contains("is-visible") && !hoverHoldingBubble) {
        showBubble(5000);
      }
    }, 30000);
  }

  // Mostrar al pasar el cursor / enfocar / tocar el gato; ocultar al salir
  if (waCat && waBubble) {
    waCat.addEventListener("mouseenter", () => {
      hoverHoldingBubble = true;
      window.clearTimeout(bubbleHideTimeout);
      showBubble(0);
    });

    waCat.addEventListener("mouseleave", () => {
      hoverHoldingBubble = false;
      hideBubble();
    });

    waCat.addEventListener("focus", () => {
      hoverHoldingBubble = true;
      window.clearTimeout(bubbleHideTimeout);
      showBubble(0);
    });

    waCat.addEventListener("blur", () => {
      hoverHoldingBubble = false;
      hideBubble();
    });

    // Soporte tactil: mostrar al tocar y ocultar luego
    waCat.addEventListener("touchstart", () => {
      hoverHoldingBubble = true;
      window.clearTimeout(bubbleHideTimeout);
      showBubble(0);
    }, { passive: true });

    waCat.addEventListener("touchend", () => {
      hoverHoldingBubble = false;
      bubbleHideTimeout = window.setTimeout(() => {
        hideBubble();
      }, 1200);
    });

    waCat.addEventListener("touchcancel", () => {
      hoverHoldingBubble = false;
      hideBubble();
    });
  }

  // Reaparecer al llegar a la seccion de contacto
  if (contactSection && waBubble) {
    if ("IntersectionObserver" in window) {
      const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !waBubble.classList.contains("is-visible")) {
            showBubble(5000);
          }
        });
      }, { threshold: 0.35 });

      contactObserver.observe(contactSection);
    } else {
      window.addEventListener("scroll", () => {
        const rect = contactSection.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
        if (inView && !waBubble.classList.contains("is-visible")) {
          showBubble(5000);
        }
      }, { passive: true });
    }
  }

  // Ocultar el widget sobre el hero para no tapar CTAs principales
  function updateWidgetVisibility() {
    if (!waWidget || !heroSection) return;
    const heroRect = heroSection.getBoundingClientRect();
    const heroMostlyVisible = heroRect.bottom > window.innerHeight * 0.55 && heroRect.top < window.innerHeight * 0.2;
    const wasHidden = waWidget.classList.contains("is-hidden");
    waWidget.classList.toggle("is-hidden", heroMostlyVisible);

    if (wasHidden && !heroMostlyVisible && pendingBubble) {
      showBubble(5000);
    }
  }

  window.addEventListener("scroll", updateWidgetVisibility, { passive: true });
  window.addEventListener("resize", updateWidgetVisibility);
  updateWidgetVisibility();

  // prefers-reduced-motion: sin animaciones, pero el globo aparece igual
  if (prefersReducedMotion && waBubble) {
    waBubble.style.transition = "none";
    if (waWidget) waWidget.style.transition = "none";
  }

  /* -------------------- Burger de la semana -------------------- */
  const specialSection = document.getElementById("especial-semana");
  const specialNavItem = document.querySelector("[data-nav-especial]");

  function setupEspecialSemana() {
    if (!specialSection) return;

    const nameEl = specialSection.querySelector("[data-especial-nombre]");
    const hookEl = specialSection.querySelector("[data-especial-gancho]");
    const descEl = specialSection.querySelector("[data-especial-descripcion]");
    const pricesEl = specialSection.querySelector("[data-especial-precios]");
    const priceEl = specialSection.querySelector("[data-especial-precio]");
    const imgEl = specialSection.querySelector("[data-especial-imagen]");
    const ctaEl = specialSection.querySelector("[data-especial-cta]");

    if (ESPECIAL_SEMANA.activa) {
      if (nameEl) nameEl.textContent = ESPECIAL_SEMANA.nombre;
      if (hookEl) hookEl.textContent = ESPECIAL_SEMANA.gancho || "";
      if (descEl) descEl.textContent = ESPECIAL_SEMANA.descripcion;

      if (pricesEl) {
        pricesEl.innerHTML = "";
        const precios = Array.isArray(ESPECIAL_SEMANA.precios) ? ESPECIAL_SEMANA.precios : [];
        if (precios.length > 0) {
          precios.forEach((item) => {
            const priceItem = document.createElement("span");
            priceItem.className = "menu-item__price-item";

            const label = document.createElement("span");
            label.textContent = item.tamano || "";

            priceItem.appendChild(label);
            priceItem.appendChild(document.createTextNode(item.valor || ""));
            pricesEl.appendChild(priceItem);
          });
          pricesEl.style.display = "";
        } else if (ESPECIAL_SEMANA.precio) {
          const priceItem = document.createElement("span");
          priceItem.className = "menu-item__price-item";
          priceItem.textContent = ESPECIAL_SEMANA.precio;
          pricesEl.appendChild(priceItem);
          pricesEl.style.display = "";
        } else {
          pricesEl.style.display = "none";
        }
      } else if (priceEl) {
        priceEl.textContent = ESPECIAL_SEMANA.precio || "";
      }

      if (imgEl) {
        const placeholderBW = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80";
        imgEl.onerror = () => {
          imgEl.onerror = null;
          imgEl.src = placeholderBW;
        };
        imgEl.src = ESPECIAL_SEMANA.imagen || placeholderBW;
        imgEl.alt = ESPECIAL_SEMANA.nombre
          ? `Burger de la semana: ${ESPECIAL_SEMANA.nombre}`
          : "Burger de la semana";
      }
      if (ctaEl) {
        const msg = `Hola! Quiero ${ESPECIAL_SEMANA.nombre}, la burger de la semana`;
        ctaEl.setAttribute("data-wa-message", msg);
        ctaEl.setAttribute("href", buildWhatsAppUrl(msg));
      }
      specialSection.hidden = false;
      specialSection.style.display = "";
      if (specialNavItem) {
        specialNavItem.hidden = false;
        specialNavItem.style.display = "";
      }
    } else {
      specialSection.hidden = true;
      specialSection.style.display = "none";
      if (specialNavItem) {
        specialNavItem.hidden = true;
        specialNavItem.style.display = "none";
      }
    }
  }

  setupEspecialSemana();

  /* -------------------- Tema navideño (nieve / decoración) -------------------- */
  function initTemaNavidad() {
    const cfg = TEMA_NAVIDAD || {};
    if (!cfg.activa) return;

    // Apagado automático por fecha (fin del día local indicado)
    const hasta = cfg.hasta ? new Date(`${cfg.hasta}T23:59:59`) : null;
    if (hasta && !Number.isNaN(hasta.getTime()) && new Date() > hasta) return;

    // Respetar prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.className = "snow-canvas";
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "120"; // debajo del header (500) y del widget WhatsApp (450)
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 800ms ease";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let running = false;
    let started = false;
    let rafId = null;
    let lastTime = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;

    function isMobile() {
      return window.innerWidth <= 700;
    }

    function particleCount() {
      const base = isMobile() ? 20 : 45;
      const density = typeof cfg.densidad === "number" ? cfg.densidad : 1;
      return Math.max(8, Math.round(base * density));
    }

    function random(min, max) {
      return Math.random() * (max - min) + min;
    }

    function pickType() {
      const r = Math.random();
      // Mayoría copos chicos; motivos grandes pocos
      if (r < 0.72) return "snow";
      if (r < 0.84) return "star";
      if (r < 0.90) return "tree";
      if (r < 0.95) return "gift";
      return "cane";
    }

    function createParticle(spawnTop) {
      const type = pickType();
      let size;
      if (type === "snow") size = random(5, 12);
      else if (type === "star") size = random(7, 12);
      else size = random(9, 14); // arbolito/regalo/bastón: pocos y más chicos

      return {
        type,
        x: random(0, width),
        y: spawnTop ? random(-height, 0) : random(-40, -10),
        size,
        speed: random(0.35, 0.85) * (type === "snow" ? 1 : 0.85),
        drift: random(0.2, 0.7),
        phase: random(0, Math.PI * 2),
        rotation: random(0, Math.PI * 2),
        rotationSpeed: random(-0.008, 0.008),
        opacity: random(0.55, 0.95)
      };
    }

    function buildParticles() {
      const count = particleCount();
      particles = Array.from({ length: count }, () => createParticle(true));
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function drawSnowflake(p) {
      const r = p.size;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.strokeStyle = "rgba(0,0,0,0.55)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.2, r * 0.18), 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.45)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    function drawStar(p) {
      const outer = p.size;
      const inner = p.size * 0.45;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * (Math.PI / 5);
        const r = i % 2 === 0 ? outer : inner;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function drawTree(p) {
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.7, -s * 0.25);
      ctx.lineTo(s * 0.35, -s * 0.25);
      ctx.lineTo(s * 0.9, s * 0.45);
      ctx.lineTo(s * 0.35, s * 0.45);
      ctx.lineTo(s * 0.35, s);
      ctx.lineTo(-s * 0.35, s);
      ctx.lineTo(-s * 0.35, s * 0.45);
      ctx.lineTo(-s * 0.9, s * 0.45);
      ctx.lineTo(-s * 0.35, -s * 0.25);
      ctx.lineTo(-s * 0.7, -s * 0.25);
      ctx.closePath();
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.75)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Línea central simple
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.8);
      ctx.lineTo(0, s * 0.35);
      ctx.strokeStyle = "rgba(0,0,0,0.25)";
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    function drawGift(p) {
      const s = p.size * 0.9;
      ctx.beginPath();
      ctx.rect(-s, -s * 0.75, s * 2, s * 1.5);
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.75)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // cinta
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.75);
      ctx.lineTo(0, s * 0.75);
      ctx.moveTo(-s, 0);
      ctx.lineTo(s, 0);
      ctx.strokeStyle = "rgba(0,0,0,0.65)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // lazo
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.75);
      ctx.quadraticCurveTo(-s * 0.6, -s * 1.25, -s * 0.1, -s * 0.95);
      ctx.moveTo(0, -s * 0.75);
      ctx.quadraticCurveTo(s * 0.6, -s * 1.25, s * 0.1, -s * 0.95);
      ctx.strokeStyle = "rgba(0,0,0,0.7)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function drawCane(p) {
      const s = p.size;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // contorno oscuro
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, s);
      ctx.lineTo(-s * 0.2, -s * 0.25);
      ctx.quadraticCurveTo(-s * 0.2, -s * 0.9, s * 0.25, -s * 0.85);
      ctx.quadraticCurveTo(s * 0.7, -s * 0.8, s * 0.6, -s * 0.35);
      ctx.strokeStyle = "rgba(0,0,0,0.75)";
      ctx.lineWidth = s * 0.42;
      ctx.stroke();

      // relleno blanco
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, s);
      ctx.lineTo(-s * 0.2, -s * 0.25);
      ctx.quadraticCurveTo(-s * 0.2, -s * 0.9, s * 0.25, -s * 0.85);
      ctx.quadraticCurveTo(s * 0.7, -s * 0.8, s * 0.6, -s * 0.35);
      ctx.strokeStyle = "rgba(255,255,255,0.96)";
      ctx.lineWidth = s * 0.24;
      ctx.stroke();

      // rayas grises
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 1;
      for (let i = -0.8; i < 0.9; i += 0.35) {
        ctx.beginPath();
        ctx.moveTo(-s * 0.45, i * s);
        ctx.lineTo(s * 0.05, i * s - s * 0.22);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawParticle(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      switch (p.type) {
        case "star":
          drawStar(p);
          break;
        case "tree":
          drawTree(p);
          break;
        case "gift":
          drawGift(p);
          break;
        case "cane":
          drawCane(p);
          break;
        default:
          drawSnowflake(p);
      }

      ctx.restore();
    }

    function update(dt) {
      // El boost por scroll decae suavemente
      scrollBoost *= 0.92;
      if (scrollBoost < 0.01) scrollBoost = 0;

      const speedMultiplier = 1 + scrollBoost;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speed * speedMultiplier * dt * 0.06;
        p.x += Math.sin((p.y * 0.01) + p.phase) * p.drift * dt * 0.02;
        p.rotation += p.rotationSpeed * dt * 0.06;

        if (p.y > height + 30) {
          particles[i] = createParticle(false);
          particles[i].y = random(-40, -10);
          particles[i].x = random(0, width);
        }

        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
      }
    }

    function render(time) {
      if (!running) return;
      const dt = Math.min(40, time - lastTime || 16);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        drawParticle(particles[i]);
      }
      update(dt);

      rafId = window.requestAnimationFrame(render);
    }

    function start() {
      if (started) return;
      started = true;
      resizeCanvas();
      // Fade in suave
      requestAnimationFrame(() => {
        canvas.style.opacity = "1";
      });
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(render);
    }

    function stop() {
      running = false;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function onFirstScroll() {
      start();
      window.removeEventListener("scroll", onFirstScroll);
    }

    window.addEventListener("scroll", onFirstScroll, { passive: true });

    // Acelerar un poco con scroll rápido
    window.addEventListener("scroll", () => {
      if (!started) return;
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      if (delta > 0) {
        scrollBoost = Math.min(2.2, scrollBoost + Math.min(delta * 0.015, 0.35));
      }
    }, { passive: true });

    // Pausar/reanudar cuando la pestaña no está visible
    document.addEventListener("visibilitychange", () => {
      if (!started) return;
      if (document.hidden) {
        stop();
      } else if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    });

    // Ajustar canvas en resize
    let resizeTimeout = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        if (!started) return;
        resizeCanvas();
      }, 150);
    });
  }

  initTemaNavidad();

  /* -------------------- Footer year -------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
