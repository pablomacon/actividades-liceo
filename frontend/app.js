const API_BASE_URL = "https://backend-actividades-liceo.vercel.app/api";

const actividadesAlgoritmos = [
  {
    slug: "botellas-algoritmos-01",
    titulo: "Misión 1: Ordenar botellas",
    descripcion:
      "Intercambiá botellas de lugar para encontrar el orden correcto usando pistas.",
    url: "2026/cc7/algoritmos/botellas/index.html",
  },
  {
    slug: "candado-numerico-01",
    titulo: "Misión 2: Candado numérico",
    descripcion:
      "Probá combinaciones, analizá las luces de pista y abrí el candado usando descarte.",
    url: "2026/cc7/algoritmos/candado/index.html",
  },
  {
    slug: "candado-nivel-2",
    titulo: "Misión 3: Candado nivel 2",
    descripcion:
      "Abrí un candado de 4 cifras usando solamente la cantidad de posiciones correctas como pista.",
    url: "2026/cc7/algoritmos/candado-nivel-2/index.html",
  },
  {
    slug: "candado-nivel-3",
    titulo: "Misión 4: Candado nivel 3",
    descripcion:
      "Explorá un candado de 5 cifras sin pistas para comprender la búsqueda por fuerza bruta.",
    url: "2026/cc7/algoritmos/candado-nivel-3/index.html",
  },
  {
    slug: "radar-puerto-01",
    titulo: "Misión 5: El Radar del Puerto",
    descripcion:
      "Encontrá un barco perdido usando pistas de Este/Oeste y reduciendo el espacio de búsqueda.",
    url: "2026/cc7/algoritmos/radar-puerto/index.html",
  },

  {
    slug: "almacen-central-01",
    titulo: "Misión 6: El Almacén Central",
    descripcion:
      "Compará buscar caja por caja con usar un índice para encontrar información más rápido.",
    url: "2026/cc7/algoritmos/almacen-central/index.html",
  },

  {
    slug: "criptografos-01",
    titulo: "Misión 7: Criptógrafos",
    descripcion:
      "Encontrá una ruta para enviar un mensaje cifrado con la menor interferencia posible.",
    url: "2026/cc7/algoritmos/criptografos/index.html",
  },
  {
  slug: "detective-patrones-01",
  titulo: "Misión 8: Detective de patrones",
  descripcion:
    "Analizá pistas, descartá sospechosos y descubrí quién es el Saboteador.",
  url: "2026/cc7/algoritmos/detective-patrones/index.html",
},
  {
    slug: null,
    titulo: "Búsqueda y pistas",
    descripcion:
      "Próximamente: nuevos desafíos para comparar estrategias, buscar soluciones y mejorar paso a paso.",
    url: null,
    proxima: true,
  },
];

const actividadesBloques = [
  {
    slug: "bucles-edublocks-01",
    titulo: "Bucles en EduBlocks",
    descripcion:
      "Descubrí cómo for y range(n) permiten repetir instrucciones sin escribirlas una por una.",
    url: "2026/cc7/programacion/bucles/index.html",
  },
];

const actividadesAPE = [{
  slug: "ape-bidones-01",
  titulo: "El desafío de los bidones",
  descripcion: "Construí y probá una lista de acciones para resolver el desafío de los bidones.",
  url: "2026/cc7/ape/bidones/index.html",
}, {
  slug: "ape-robot-01",
  titulo: "El robot recolector",
  descripcion: "Construí y probá algoritmos para un robot que recorre distintos caminos.",
  url: "2026/cc7/ape/robot-recolector/index.html",
}, {
  slug: "ape-ascensor-01",
  titulo: "El ascensor inteligente",
  descripcion: "Construí programas para recorrer un edificio y responder a distintos pisos solicitados.",
  url: "2026/cc7/ape/ascensor/index.html",
}, {
  slug: "ape-tanque-01",
  titulo: "El tanque automático",
  descripcion: "Construí un programa para controlar el llenado de un tanque.",
  url: "2026/cc7/ape/tanque/index.html",
}];

let mostrarTodasLasActividades = false;
let estadosJuegos = new Map();

document.addEventListener("DOMContentLoaded", () => {
  prepararBotonAlgoritmos();
  renderizarAlgoritmos();
  renderizarBloques();
  renderizarAPE();
  controlarDisponibilidadJuegos();
});

function prepararBotonAlgoritmos() {
  const boton = document.querySelector("#toggleAlgoritmos");

  if (!boton) return;

  boton.addEventListener("click", () => {
    mostrarTodasLasActividades = !mostrarTodasLasActividades;
    boton.textContent = mostrarTodasLasActividades
      ? "Ver solo actividades activas"
      : "Ver todas las actividades";
    renderizarAlgoritmos();
  });
}

function renderizarBloques() {
  const contenedor = document.querySelector("#bloquesGrid");
  if (!contenedor) return;

  contenedor.innerHTML = "";
  const visibles = actividadesBloques.filter((actividad) => {
    const estado = estadosJuegos.get(actividad.slug);
    return !estado || estado.visible_en_hub !== false;
  });

  if (visibles.length === 0) {
    contenedor.innerHTML = `
      <article class="card card-programacion card-disabled full-width-card">
        <h3>No hay actividades de bloques activas</h3>
        <p>El docente habilitará la unidad cuando comience el trabajo en clase.</p>
        <span class="btn btn-disabled">Actividad cerrada</span>
      </article>
    `;
    return;
  }

  visibles.forEach((actividad) => {
    const tarjeta = crearTarjetaActividad(actividad);
    tarjeta.classList.remove("card-algoritmos");
    tarjeta.classList.add("card-programacion");
    contenedor.appendChild(tarjeta);
  });

  aplicarEstadosGuardados();
}

function renderizarAlgoritmos() {
  const contenedor = document.querySelector("#algoritmosGrid");

  if (!contenedor) return;

  contenedor.innerHTML = "";

  const actividadesVisibles = actividadesAlgoritmos.filter((actividad) => {
    if (mostrarTodasLasActividades) return true;
    if (actividad.proxima) return false;

    const estado = estadosJuegos.get(actividad.slug);

    // Mientras se consulta la base, se muestran las actividades registradas.
    if (!estado) return true;

    return estado.visible_en_hub !== false && estado.activo === true;
  });

  if (actividadesVisibles.length === 0) {
    contenedor.innerHTML = `
      <article class="card card-algoritmos card-disabled full-width-card">
        <h3>No hay actividades activas</h3>
        <p>El docente habilitará una misión cuando comience el trabajo en clase.</p>
        <span class="btn btn-disabled">Actividad cerrada</span>
      </article>
    `;
    return;
  }

  for (const actividad of actividadesVisibles) {
    contenedor.appendChild(crearTarjetaActividad(actividad));
  }

  aplicarEstadosGuardados();
}

function crearTarjetaActividad(actividad) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "card card-algoritmos";

  if (actividad.slug) {
    tarjeta.dataset.juegoSlug = actividad.slug;
  }

  const titulo = document.createElement("h3");
  titulo.textContent = actividad.titulo;

  const descripcion = document.createElement("p");
  descripcion.textContent = actividad.descripcion;

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(descripcion);

  if (actividad.proxima || !actividad.url) {
    const etiqueta = document.createElement("span");
    etiqueta.className = "btn btn-disabled";
    etiqueta.textContent = "Próximamente";
    tarjeta.appendChild(etiqueta);
    return tarjeta;
  }

  const boton = document.createElement("a");
  boton.className = "btn";
  boton.href = actividad.url;
  boton.textContent = "Ingresar";

  const estado = document.createElement("p");
  estado.className = "estado-juego";
  estado.textContent = "Verificando disponibilidad...";

  tarjeta.appendChild(boton);
  tarjeta.appendChild(estado);

  return tarjeta;
}

function renderizarAPE() {
  const contenedor = document.querySelector("#apeGrid");
  if (!contenedor) return;
  contenedor.replaceChildren();
  for (const actividad of actividadesAPE) {
    const tarjeta = crearTarjetaActividad(actividad);
    tarjeta.classList.remove("card-algoritmos");
    tarjeta.classList.add("card-programacion");
    const estado = estadosJuegos.get(actividad.slug);
    if (!estado || estado.visible_en_hub !== false) contenedor.appendChild(tarjeta);
    if (!estado) bloquearTarjeta(tarjeta, tarjeta.querySelector("a.btn"), tarjeta.querySelector(".estado-juego"), "Verificando disponibilidad...");
  }
  aplicarEstadosGuardados();

  // El acceso de revisión existe solo en el equipo local y no representa
  // una habilitación ni una entrega en la plataforma.
  if (["localhost", "127.0.0.1", "::1", "[::1]"].includes(location.hostname)) {
    const revision = document.createElement("article");
    revision.className = "card card-programacion";
    const titulo = document.createElement("h3");
    titulo.textContent = "El desafío de los bidones";
    const nota = document.createElement("p");
    nota.textContent = "Vista previa local para revisión docente. Las entregas aún no se envían al docente.";
    const enlace = document.createElement("a");
    enlace.className = "btn";
    enlace.href = actividadesAPE[0].url;
    enlace.textContent = "Abrir vista previa local";
    revision.append(titulo, nota, enlace);
    const integrado = document.createElement("a");
    integrado.className = "btn";
    integrado.href = `${actividadesAPE[0].url}?integrado=1`;
    integrado.textContent = "Probar circuito integrado local";
    revision.append(integrado);
    const robot = document.createElement("article");
    robot.className = "card card-programacion";
    const tituloRobot = document.createElement("h3");
    tituloRobot.textContent = "El robot recolector";
    const notaRobot = document.createElement("p");
    notaRobot.textContent = "Vista previa local para revisi\u00f3n docente. Las entregas todav\u00eda no est\u00e1n disponibles.";
    const enlaceRobot = document.createElement("a");
    enlaceRobot.className = "btn";
    enlaceRobot.href = "2026/cc7/ape/robot-recolector/index.html";
    enlaceRobot.textContent = "Abrir vista previa local";
    robot.append(tituloRobot, notaRobot, enlaceRobot);
    const integradoRobot = document.createElement("a"); integradoRobot.className = "btn"; integradoRobot.href = `${enlaceRobot.href}?integrado=1`; integradoRobot.textContent = "Probar circuito integrado local"; robot.append(integradoRobot);
    const ascensor = document.createElement("article");
    ascensor.className = "card card-programacion";
    const tituloAscensor = document.createElement("h3");
    tituloAscensor.textContent = "El ascensor inteligente";
    const notaAscensor = document.createElement("p");
    notaAscensor.textContent = "Vista previa local para revisi\u00f3n docente. Las entregas todav\u00eda no est\u00e1n disponibles.";
    const enlaceAscensor = document.createElement("a");
    enlaceAscensor.className = "btn";
    enlaceAscensor.href = "2026/cc7/ape/ascensor/index.html";
    enlaceAscensor.textContent = "Abrir vista previa local";
    ascensor.append(tituloAscensor, notaAscensor, enlaceAscensor);
    const integradoAscensor = document.createElement("a"); integradoAscensor.className = "btn"; integradoAscensor.href = `${enlaceAscensor.href}?integrado=1`; integradoAscensor.textContent = "Probar circuito integrado local"; ascensor.append(integradoAscensor);
    const tanque = document.createElement("article");
    tanque.className = "card card-programacion";
    const tituloTanque = document.createElement("h3");
    tituloTanque.textContent = "El tanque automático";
    const notaTanque = document.createElement("p");
    notaTanque.textContent = "Vista previa local para revisión docente. Las entregas todavía no están disponibles.";
    const enlaceTanque = document.createElement("a");
    enlaceTanque.className = "btn";
    enlaceTanque.href = "2026/cc7/ape/tanque/index.html";
    enlaceTanque.textContent = "Abrir vista previa local";
    tanque.append(tituloTanque, notaTanque, enlaceTanque);
    const integradoTanque = document.createElement("a"); integradoTanque.className = "btn"; integradoTanque.href = `${enlaceTanque.href}?integrado=1`; integradoTanque.textContent = "Probar circuito integrado local"; tanque.append(integradoTanque);
    contenedor.replaceChildren(revision, robot, ascensor, tanque);
  }
}

async function controlarDisponibilidadJuegos() {
  const juegos = [...actividadesAlgoritmos, ...actividadesBloques, ...actividadesAPE].filter(
    (actividad) => actividad.slug && !actividad.proxima,
  );

  for (const actividad of juegos) {
    try {
      const respuesta = await fetch(`${API_BASE_URL}/juego?slug=${actividad.slug}`);

      if (!respuesta.ok) {
        estadosJuegos.set(actividad.slug, {
          activo: false,
          visible_en_hub: true,
          mensaje_inactivo: "No disponible por ahora.",
        });
        continue;
      }

      const juego = await respuesta.json();
      estadosJuegos.set(actividad.slug, juego);
    } catch (error) {
      console.error("Error al consultar disponibilidad del juego:", error);
      estadosJuegos.set(actividad.slug, {
        activo: false,
        visible_en_hub: true,
        mensaje_inactivo: "No se pudo verificar la actividad.",
      });
    }
  }

  renderizarAlgoritmos();
  renderizarBloques();
  renderizarAPE();
}

function aplicarEstadosGuardados() {
  const tarjetas = document.querySelectorAll("[data-juego-slug]");

  for (const tarjeta of tarjetas) {
    const slug = tarjeta.dataset.juegoSlug;
    const boton = tarjeta.querySelector("a.btn");
    const estado = tarjeta.querySelector(".estado-juego");
    const juego = estadosJuegos.get(slug);

    if (!slug || !boton || !estado || !juego) continue;

    if (juego.visible_en_hub === false) {
      tarjeta.remove();
      continue;
    }

    if (!juego.activo) {
      bloquearTarjeta(
        tarjeta,
        boton,
        estado,
        juego.mensaje_inactivo || "Actividad cerrada por el docente.",
      );
      continue;
    }

    if (slug.startsWith("ape-")) {
      const actividad = actividadesAPE.find((item) => item.slug === slug);
      if (actividad) boton.href = `${actividad.url}?integrado=1`;
    }
    habilitarTarjeta(boton, estado, juego.max_intentos_por_estudiante);
  }
}

function bloquearTarjeta(tarjeta, boton, estado, mensaje) {
  tarjeta.classList.add("card-disabled");

  boton.textContent = "Actividad cerrada";
  boton.removeAttribute("href");
  boton.setAttribute("aria-disabled", "true");
  boton.classList.add("btn-disabled");

  estado.textContent = mensaje;
}

function habilitarTarjeta(boton, estado, maxIntentos) {
  const tarjeta = boton.closest(".card");

  if (tarjeta) {
    tarjeta.classList.remove("card-disabled");
  }

  boton.textContent = "Ingresar";
  boton.classList.remove("btn-disabled");
  boton.removeAttribute("aria-disabled");

  if (maxIntentos) {
    estado.textContent = `Disponible. Máximo: ${maxIntentos} intentos.`;
  } else {
    estado.textContent = "Disponible.";
  }
}
