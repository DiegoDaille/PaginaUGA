/* explora.js — filtra, pagina y renderiza las tarjetas de NEGOCIOS */
(function () {
  const POR_PAGINA = 5;
  let paginaActual = 1;
  let filtrados = [...NEGOCIOS];

  const input = document.getElementById("buscador-input");
  const grid = document.getElementById("results-grid");
  const countEl = document.getElementById("results-count");
  const pagEl = document.getElementById("pagination");
  const jumpForm = document.getElementById("page-jump-form");
  const jumpInput = document.getElementById("page-jump-input");

  /* Si viene ?q= desde index.html, lo carga en el buscador */
  const qInicial = new URLSearchParams(location.search).get("q") || "";
  if (qInicial) input.value = qInicial;

  function aMin(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
  }

  function estaAbierto(horario) {
    const ahora = new Date();
    const h = horario[ahora.getDay()];
    if (!h) return false;
    const min = ahora.getHours() * 60 + ahora.getMinutes();
    return min >= aMin(h.abre) && min < aMin(h.cierra);
  }

  function filtrar() {
    const q = input.value.trim().toLowerCase();
    filtrados = NEGOCIOS.filter(n => {
      if (!q) return true;
      const texto = [
        n.Nombre_Negocio,
        n.Categoria,
        n.Rubro,
        n.Comuna,
        n.Region,
        n.Direccion_Negocio,
        ...(n.etiquetas || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return texto.includes(q);
    });
    paginaActual = 1;
    render();
  }

  function render() {
    const total = filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(total / POR_PAGINA));
    if (paginaActual > totalPaginas) paginaActual = totalPaginas;

    const inicio = (paginaActual - 1) * POR_PAGINA;
    const fin = Math.min(inicio + POR_PAGINA, total);
    const items = filtrados.slice(inicio, fin);

    countEl.textContent =
      total === 0
        ? "Sin resultados para tu búsqueda"
        : `Mostrando ${inicio + 1}–${fin} de ${total} resultados`;

    if (total === 0) {
      grid.innerHTML = `<p style="padding:24px; text-align:center; color:var(--gray);">No encontramos negocios con ese criterio. Prueba con otra palabra.</p>`;
    } else {
      grid.innerHTML = items
        .map(d => {
          const abierto = estaAbierto(d.horario);
          const consulta = encodeURIComponent(`${d.Direccion_Negocio}, ${d.Comuna}, Chile`);
          const urlMaps = `https://google.com{consulta}`;

          return `
            <div class="result-card" onclick="location.href='ficha.html?id=${d.id}'" style="display:block; cursor:pointer;">
              <div class="result-top">
                <span class="status-dot" style="${abierto ? "" : "background:var(--danger);"}"></span>
                <span class="status-text" style="${abierto ? "" : "color:var(--danger);"}">${abierto ? "Abierto" : "Cerrado"}</span>
              </div>
              <div class="result-category">${d.Categoria}${d.Rubro ? " · " + d.Rubro : ""}</div>
              <h3>${d.Nombre_Negocio}</h3>
              <p class="result-meta"><strong>Dirección:</strong> ${d.Direccion_Negocio}</p>
              <p class="result-meta">${d.Comuna}, ${d.Region}</p>
              <div class="result-actions" onclick="event.stopPropagation();">
                <a href="tel:+${d.tel_link}" class="btn btn-outline">Llamar</a>
                <a href="${urlMaps}" target="_blank" rel="noopener" class="btn btn-outline">Mapa</a>
              </div>
              <a href="ficha.html?id=${d.id}" class="btn btn-gold" style="margin-top:8px;">Ver ficha completa</a>
            </div>
          `;
        })
        .join("");
    }

    /* Render de paginación */
    jumpInput.max = totalPaginas;
    let botones = `<button type="button" class="page-btn" style="border-color:transparent;" ${paginaActual === 1 ? "disabled" : ""} data-page="${paginaActual - 1}">&lt;</button>`;
    for (let p = 1; p <= totalPaginas; p++) {
      botones += `<button type="button" class="page-btn ${p === paginaActual ? "active" : ""}" data-page="${p}">${p}</button>`;
    }
    botones += `<button type="button" class="page-btn" style="border-color:transparent;" ${paginaActual === totalPaginas ? "disabled" : ""} data-page="${paginaActual + 1}">&gt;</button>`;
    pagEl.innerHTML = botones;
  }

  input.addEventListener("input", filtrar);

  pagEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    paginaActual = Number(btn.dataset.page);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  jumpForm.addEventListener("submit", e => {
    e.preventDefault();
    const val = Number(jumpInput.value);
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
    if (val >= 1 && val <= totalPaginas) {
      paginaActual = val;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  filtrar();
})();
