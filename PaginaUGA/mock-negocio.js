/* mock-negocio.js — negocios de prueba. Mismos nombres de campo que usará la BD.
   TODO: reemplazar por fetch(`/api/negocios/${id}`) cuando exista el backend.
   horario: índice 0 = domingo (igual que Date.getDay()); null = cerrado todo el día.
   Campos opcionales (web, whatsapp, redes, etiquetas, video_url): si faltan, el JS oculta esa parte. */
const SEM = { abre: "09:00", cierra: "22:00" };
const SEMANA = { abre: "08:00", cierra: "20:00" };

const NEGOCIOS = [
  {
    id: 1,
    Nombre_Negocio: "Farmacia Bienestar",
    Categoria: "Salud y bienestar",
    Rubro: "Farmacia",
    Direccion_Negocio: "Gran Av. José Miguel Carrera 8766",
    Comuna: "La Cisterna",
    Region: "Región Metropolitana",
    Telefono_Negocio: "+56 9 1111 2222",
    tel_link: "56911112222",
    whatsapp: "56911112222",
    Pagina_Web_Negocio: "https://farmaciabienestar.cl",
    redes: [
      { tipo: "Instagram", url: "https://instagram.com/farmaciabienestar" },
      { tipo: "Facebook", url: "https://facebook.com/farmaciabienestar" }
    ],
    etiquetas: ["Delivery", "Reservas"],
    video_url: "",
    visitas: 1111,
    Descripcion_Negocio: "Farmacia de barrio con atención cercana, despacho a domicilio y horario extendido todos los días de la semana.",
    verificado: true,
    horario: [null, SEM, SEM, SEM, SEM, SEM, SEM],
    resenas: [
      { id: 11, autor: "Persona", puntaje: 3, texto: "Reseña hecha por la persona que escribió el comentario." },
      { id: 12, autor: "Persona", puntaje: 5, texto: "Muy buena atención y despachan rápido." },
      { id: 13, autor: "Persona", puntaje: 5, texto: "Siempre tienen lo que necesito." },
      { id: 14, autor: "Persona", puntaje: 1, texto: "Me atendieron mal." }
    ]
  },
  {
    id: 2,
    Nombre_Negocio: "Ferretería El Tornillo",
    Categoria: "Hogar y construcción",
    Rubro: "Ferretería",
    Direccion_Negocio: "Av. Libertador Bernardo O'Higgins 1000",
    Comuna: "Santiago",
    Region: "Región Metropolitana",
    Telefono_Negocio: "+56 2 2555 1234",
    tel_link: "56225551234",
    Descripcion_Negocio: "Herramientas, materiales de construcción y asesoría para proyectos del hogar.",
    verificado: false,
    visitas: 240,
    horario: [
      null,
      { abre: "09:00", cierra: "18:30" },
      { abre: "09:00", cierra: "18:30" },
      { abre: "09:00", cierra: "18:30" },
      { abre: "09:00", cierra: "18:30" },
      { abre: "09:00", cierra: "18:30" },
      { abre: "09:00", cierra: "13:30" }
    ],
    resenas: []
  },
  {
    id: 3,
    Nombre_Negocio: "Café Sur",
    Categoria: "Alimentación",
    Rubro: "Cafetería",
    Direccion_Negocio: "Paseo Atkinson 200, Cerro Concepción",
    Comuna: "Valparaíso",
    Region: "Región de Valparaíso",
    Telefono_Negocio: "+56 9 1234 5678",
    tel_link: "56912345678",
    whatsapp: "56912345678",
    Pagina_Web_Negocio: "https://cafesur.cl",
    etiquetas: ["Reservas"],
    video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    visitas: 530,
    Descripcion_Negocio: "Café de especialidad con vista al puerto. Abierto todos los días.",
    verificado: true,
    horario: [
      { abre: "10:00", cierra: "19:00" },
      { abre: "09:00", cierra: "21:00" },
      { abre: "09:00", cierra: "21:00" },
      { abre: "09:00", cierra: "21:00" },
      { abre: "09:00", cierra: "21:00" },
      { abre: "09:00", cierra: "22:00" },
      { abre: "10:00", cierra: "22:00" }
    ],
    resenas: [{ id: 31, autor: "Persona", puntaje: 5, texto: "Lo mejor del cerro." }]
  },
  {
    id: 4,
    Nombre_Negocio: "Panadería Los Aromos",
    Categoria: "Alimentación",
    Rubro: "Panadería artesanal",
    Comuna: "Providencia",
    Region: "Región Metropolitana",
    Direccion_Negocio: "Av. Los Leones 1234",
    Telefono_Negocio: "+56 9 8765 4321",
    tel_link: "56987654321",
    Descripcion_Negocio: "Panadería de barrio con más de 20 años en Providencia. Pan amasado, pastelería tradicional y pedidos para eventos.",
    verificado: true,
    visitas: 0,
    horario: [null, SEMANA, SEMANA, SEMANA, SEMANA, SEMANA, { abre: "09:00", cierra: "14:00" }],
    resenas: []
  }
];
