// Número de WhatsApp con código de país de El Salvador (+503)
const WHATSAPP_NUMBER = "50375004668";

// 1. DATOS DEL CATÁLOGO INTERACTIVO
const catalogoServicios = {
  diseno: [
    { ic: "🎨", titulo: "Banner para redes sociales", rating: "4.9", entrega: "24 h", precio: "$15" },
    { ic: "🎬", titulo: "Edición de video corto", rating: "4.9", entrega: "48 h", precio: "$20" },
    { ic: "🏷️", titulo: "Logo express y paleta de marca", rating: "4.8", entrega: "48 h", precio: "$25" }
  ],
  soporte: [
    { ic: "💾", titulo: "Formateo remoto de PC", rating: "4.8", entrega: "3 h", precio: "$12" },
    { ic: "🚀", titulo: "Limpieza y optimización de Windows", rating: "4.9", entrega: "2 h", precio: "$12" },
    { ic: "🛡️", titulo: "Eliminación de virus y respaldo", rating: "4.9", entrega: "4 h", precio: "$15" }
  ],
  programacion: [
    { ic: "🌐", titulo: "Landing page para negocio", rating: "5.0", entrega: "48 h", precio: "$30" },
    { ic: "📊", titulo: "Inventario digital automatizado", rating: "4.9", entrega: "24 h", precio: "$18" },
    { ic: "📡", titulo: "Configuración de red / Wi-Fi", rating: "4.8", entrega: "12 h", precio: "$15" }
  ]
};

const gigsContainer = document.getElementById("gigs-container");
const catTabs = document.getElementById("cat-tabs");
const browserUrl = document.getElementById("browser-url");

function renderServicios(categoria) {
  const lista = catalogoServicios[categoria] || [];
  browserUrl.textContent = `🔒 gigafix.com/servicios/${categoria}`;

  gigsContainer.innerHTML = lista.map(item => {
    const mensaje = encodeURIComponent(`Hola GigaFix, me interesa el servicio "${item.titulo}" (${item.precio}, entrega en ${item.entrega}).`);
    return `
      <div class="gig">
        <div>
          <div class="ic">${item.ic}</div>
          <h4>${item.titulo}</h4>
          <small>⭐ ${item.rating} · Entrega ${item.entrega}</small>
        </div>
        <div>
          <div class="pr">Desde ${item.precio}</div>
          <a class="gig-wa" href="https://wa.me/${WHATSAPP_NUMBER}?text=${mensaje}" target="_blank" rel="noopener">
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    `;
  }).join("");
}

if (catTabs) {
  catTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-btn");
    if (!btn) return;
    document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("on"));
    btn.classList.add("on");
    renderServicios(btn.dataset.cat);
  });
  renderServicios("diseno");
}

// 2. CALCULADORA DE COTIZACIÓN Y ENVÍO A WHATSAPP
const selectServicio = document.getElementById("calc-servicio");
const selectUrgencia = document.getElementById("calc-urgencia");
const precioDisplay = document.getElementById("calc-precio");
const btnEnviarWa = document.getElementById("btn-enviar-wa");

function actualizarCotizacion() {
  if (!selectServicio || !selectUrgencia) return;
  const base = Number(selectServicio.value);
  const extra = Number(selectUrgencia.value);
  const total = base + extra;
  precioDisplay.textContent = `$${total.toFixed(2)}`;
}

if (selectServicio && selectUrgencia && btnEnviarWa) {
  selectServicio.addEventListener("change", actualizarCotizacion);
  selectUrgencia.addEventListener("change", actualizarCotizacion);

  btnEnviarWa.addEventListener("click", () => {
    const opcionServicio = selectServicio.options[selectServicio.selectedIndex];
    const opcionUrgencia = selectUrgencia.options[selectUrgencia.selectedIndex];
    const nombreServicio = opcionServicio.dataset.nombre;
    const textoUrgencia = opcionUrgencia.dataset.texto;
    const total = precioDisplay.textContent;

    const texto = `Hola GigaFix 👋, quiero cotizar/contratar:\n• *Servicio:* ${nombreServicio}\n• *Entrega:* ${textoUrgencia}\n• *Total estimado:* ${total}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener");
  });

  actualizarCotizacion();
}

// 3. BUSCADOR Y ACORDEÓN EN FAQ
const faqSearch = document.getElementById("faq-search");
const faqItems = document.querySelectorAll("#faq-list details");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (item.open) {
      faqItems.forEach((other) => {
        if (other !== item) other.removeAttribute("open");
      });
    }
  });
});

if (faqSearch) {
  faqSearch.addEventListener("input", (e) => {
    const termino = e.target.value.toLowerCase().trim();
    faqItems.forEach((item) => {
      const texto = item.textContent.toLowerCase();
      item.style.display = texto.includes(termino) ? "block" : "none";
    });
  });
}

// 4. CONTADORES ANIMADOS EN EL HERO
const counters = document.querySelectorAll(".counter");
counters.forEach((counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      counter.textContent = target;
      clearInterval(timer);
    } else {
      counter.textContent = current;
    }
  }, 30);
});

// 5. ANIMACIÓN AL HACER SCROLL (INTERSECTION OBSERVER)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));