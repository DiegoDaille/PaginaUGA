/* ficha.js — lee ?id= de la URL, busca el negocio y pinta toda la ficha dinámica. */
(function () {
  const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const $ = id => document.getElementById(id);

  /* ---- 1. Qué negocio mostrar (ficha.html?id=2). Sin id → el primero ---- */
  const id = new URLSearchParams(location.search).get("id") || "1";

  const negocio = NEGOCIOS.find(n => String(n.id) === id);
  if (!negocio) {
    document.querySelector("main").innerHTML =
      "<p style='padding:32px 20px; text-align:center;'>No encontramos este negocio.<br><a href='explora.html'>Volver a resultados</a></p>";
    return;
  }
  pintarFicha(negocio);

  function pintarFicha(d) {
    /* ---- Datos básicos ---- */
    document.title = d.Nombre_Negocio + " — Una Gran Avenida";
    $("f-nombre").textContent = d.Nombre_Negocio;
    $("f-categoria").textContent = d.Rubro ? `${d.Categoria} · ${d.Rubro}` : d.Categoria;
    $("f-dir").textContent = d.Direccion_Negocio + ", " + d.Comuna;
    $("f-desc").textContent = d.Descripcion_Negocio;
    $("f-verificado").hidden = !d.verificado;

    /* ---- Botones de acción (Llamar, WhatsApp, Web) ---- */
    $("f-llamar").href = "tel:+" + d.tel_link;

    const btnWsp = $("f-whatsapp");
    if (d.whatsapp) {
      btnWsp.href = "https://wa.me" + d.whatsapp;
      btnWsp.hidden = false;
    } else {
      btnWsp.hidden = true;
    }

    const btnWeb = $("f-web");
    if (d.Pagina_Web_Negocio) {
      btnWeb.href = d.Pagina_Web_Negocio;
      btnWeb.hidden = false;
    } else {
      btnWeb.hidden = true;
    }

    /* ---- Redes sociales ---- */
    const contRedes = $("f-redes");
    if (contRedes) {
      if (d.redes && d.redes.length > 0) {
        contRedes.hidden = false;
        contRedes.innerHTML =
          `<span>Redes sociales</span>` +
          d.redes
            .map(
              r => `<a href="${r.url}" target="_blank" rel="noopener" class="social-icon" title="${r.tipo}" aria-label="${r.tipo}">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                    </a>`
            )
            .join("");
      } else {
        contRedes.hidden = true;
      }
    }

    /* ---- Visitas ---- */
    const elVisitas = $("f-visitas");
    if (elVisitas) {
      const totalVisitas = Number(d.visitas || 0).toLocaleString("es-CL");
      elVisitas.textContent = `${totalVisitas} visitas`;
    }

    /* ---- Etiquetas ---- */
    const contEtiquetas = $("f-etiquetas");
    if (contEtiquetas) {
      if (d.etiquetas && d.etiquetas.length > 0) {
        contEtiquetas.hidden = false;
        contEtiquetas.innerHTML =
          `<span class="tag-ficha">Etiquetas</span><br>` +
          d.etiquetas
            .map(tag => `<span class="tag-ficha" style="border-color:var(--paper); color:var(--paper);">${tag}</span>`)
            .join(" ");
      } else {
        contEtiquetas.hidden = true;
      }
    }

    /* ---- Video "Conoce al dueño" ---- */
    const secVideo = $("sec-video");
    const contVideo = $("f-video");
    if (secVideo && contVideo) {
      if (d.video_url) {
        secVideo.hidden = false;
        contVideo.innerHTML = `<iframe src="${d.video_url}" title="Video de ${d.Nombre_Negocio}" style="width:100%; height:100%; border:0; border-radius:inherit;" allowfullscreen loading="lazy"></iframe>`;
      } else {
        secVideo.hidden = true;
      }
    }

    /* ---- "Abierto / Cerrado" calculado al momento ---- */
    function aMin(hhmm) {
      const [h, m] = hhmm.split(":").map(Number);
      return h * 60 + m;
    }
    function estaAbierto(horario, ahora) {
      const h = horario[ahora.getDay()];
      if (!h) return false;
      const min = ahora.getHours() * 60 + ahora.getMinutes();
      return min >= aMin(h.abre) && min < aMin(h.cierra);
    }
    const abierto = estaAbierto(d.horario, new Date());
    const dot = $("f-dot"),
      txt = $("f-estado");
    txt.textContent = abierto ? "Abierto" : "Cerrado";
    if (!abierto) {
      dot.style.background = "var(--danger)";
      txt.style.color = "var(--danger)";
    }

    /* ---- Tabla de horario (lunes a domingo, hoy resaltado) ---- */
    const hoy = new Date().getDay();
    $("f-horario").innerHTML = [1, 2, 3, 4, 5, 6, 0]
      .map(i => {
        const h = d.horario[i];
        return `<tr class="${i === hoy ? "today" : ""}"><td>${DIAS[i]}</td><td>${
          h ? h.abre + " – " + h.cierra : "Cerrado"
        }</td></tr>`;
      })
      .join("");

    /* ---- Mapa de Google por dirección ---- */
   const consulta = encodeURIComponent(`${d.Direccion_Negocio}, ${d.Comuna}, Chile`);
   $("mapa").src = `https://google.com{consulta}&output=embed`;
   $("f-como-llegar").href = `https://google.com{consulta}`;
    const urlMaps = "https://www.google.com/maps/dir/?api=1&destination=" + consulta;
    $("mapa").src = "https://maps.google.com/maps?q=" + consulta + "&output=embed";
    $("f-como-llegar").href = urlMaps;

    if ($("f-como-llegar-mapa")) $("f-como-llegar-mapa").href = urlMaps;
    if ($("f-direccion-detalle")) {
      $("f-direccion-detalle").innerHTML = `${d.Nombre_Negocio} — ${d.Direccion_Negocio}, ${d.Comuna}<br>${d.Telefono_Negocio}`;
    }

    /* ---- Reseñas y promedio de estrellas ---- */
    const resenas = d.resenas || [];
    const total = resenas.length;
    const contResenas = $("f-resenas-lista");

    if (contResenas) {
      if (total === 0) {
        $("f-rating-score").innerHTML = `0.0 <span style="font-size:15px; color:var(--gray);">/5</span>`;
        $("f-stars").textContent = "☆☆☆☆☆";
        $("f-rating-count").innerHTML = `<b>0</b> reseñas`;
        $("f-rating-bars").innerHTML = [5, 4, 3, 2, 1]
          .map(
            s => `<div class="rating-bar-row"><span class="num-star">${s}</span><div class="bar-track"><div class="bar-fill" style="width:0%;"></div></div><span class="num-left">0</span></div>`
          )
          .join("");
        contResenas.innerHTML = `<p style="font-size:13px; color:var(--gray); margin:12px 0;">Aún no hay reseñas para este negocio. ¡Sé el primero en opinar!</p>`;
      } else {
        const suma = resenas.reduce((acc, r) => acc + r.puntaje, 0);
        const promedio = (suma / total).toFixed(1);
        const llenas = Math.round(suma / total);

        $("f-rating-score").innerHTML = `${promedio} <span style="font-size:15px; color:var(--gray);">/5</span>`;
        $("f-stars").textContent = "★".repeat(llenas) + "☆".repeat(5 - llenas);
        $("f-rating-count").innerHTML = `<b>${total}</b> ${total === 1 ? "reseña" : "reseñas"}`;

        $("f-rating-bars").innerHTML = [5, 4, 3, 2, 1]
          .map(s => {
            const cant = resenas.filter(r => r.puntaje === s).length;
            const pct = Math.round((cant / total) * 100);
            return `<div class="rating-bar-row"><span class="num-star">${s}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%;"></div></div><span class="num-left">${cant}</span></div>`;
          })
          .join("");

        contResenas.innerHTML = resenas
          .map(
            r => `<a href="resena-detalle.html?id=${r.id}" class="review-card" style="display:block;">
                    <div class="review-top">${r.autor} <span>${r.puntaje}/5</span></div>
                    <p>${r.texto}</p>
                  </a>`
          )
          .join("");
      }
    }
  }
})();
