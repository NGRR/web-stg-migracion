const timelineData = [
  {
    period: "Marzo 2025",
    items: [
      ["18 mar", "Desactivación preventiva de infraestructura", "Se aíslan servicios expuestos o comprometidos para reducir riesgo operacional."],
      ["20 mar", "Reporte de vulnerabilidades", "Se registran vulnerabilidades severas detectadas en el portal histórico."],
      ["mar", "Evaluación de continuidad", "Se revisa el impacto sobre el sitio institucional y la necesidad de mantener disponibilidad."],
      ["mar", "Definición preliminar de actualización", "Se instala la migración tecnológica como respuesta estructural, no sólo correctiva."]
    ]
  },
  {
    period: "Abril 2025",
    items: [
      ["abr", "Coordinación inicial interdepartamental", "Se activan conversaciones entre áreas funcionales y técnicas para encauzar el proyecto."],
      ["abr", "Levantamiento de requerimientos", "Se identifican condiciones necesarias para un entorno de pruebas seguro y controlado."],
      ["abr", "Evaluación de infraestructura", "Se revisan alternativas para disponer de una máquina virtual dedicada al desarrollo."]
    ]
  },
  {
    period: "Mayo 2025",
    items: [
      ["may", "Gestión de apoyo técnico especializado", "Se incorpora apoyo técnico de referencia para orientar la factibilidad y el curso de trabajo."],
      ["may", "Definición de canales de coordinación", "Se ordenan responsabilidades entre equipos técnicos, soporte y contraparte funcional."],
      ["may", "Revisión de compatibilidad futura", "Se consideran restricciones de Joomla, PHP, extensiones heredadas y seguridad."]
    ]
  },
  {
    period: "Junio 2025",
    items: [
      ["jun", "Planificación de ambiente aislado", "Se define trabajar fuera de producción para evitar impactos sobre el sitio vigente."],
      ["jun", "Análisis de impacto institucional", "Se priorizan servicios críticos, repositorio documental y continuidad de acceso público."],
      ["jun", "Priorización de componentes críticos", "Se identifican buscador, formularios, etiquetas, contenidos y estructura visual como zonas sensibles."]
    ]
  },
  {
    period: "Julio–Agosto 2025",
    items: [
      ["jul–ago", "Preparación de antecedentes técnicos", "Se consolidan datos necesarios para solicitar infraestructura y accesos de trabajo."],
      ["jul–ago", "Coordinación con plataforma y soporte", "Se avanza en las condiciones para habilitar administración, pruebas y respaldo."],
      ["jul–ago", "Validación de requerimientos de acceso", "Se consideran SSH, administración web, base de datos y restricciones sin intervención destructiva."]
    ]
  },
  {
    period: "Septiembre–Octubre 2025",
    items: [
      ["sep–oct", "Consolidación de información del sitio", "Se ordena información técnica disponible sobre estructura, contenidos y extensiones."],
      ["sep–oct", "Revisión de dependencias heredadas", "Se identifican componentes legacy con riesgo de incompatibilidad en Joomla 5."],
      ["sep–oct", "Identificación de riesgos de migración", "Se anticipan puntos frágiles: formularios, búsqueda, etiquetas, plantillas y módulos."]
    ]
  },
  {
    period: "Noviembre 2025",
    items: [
      ["nov", "Definición de arquitectura de trabajo", "Se perfila una metodología con diagnóstico, respaldo, cambio mínimo, validación y rollback."],
      ["nov", "Preparación de estrategia de recuperación", "Se instala el criterio de preservar evidencia técnica y mantener reversibilidad."]
    ]
  },
  {
    period: "Diciembre 2025",
    items: [
      ["02 dic", "Levantamiento de etiquetas", "Se identifica taxonomía usada en artículos, fichas y repositorio."],
      ["05 dic", "Revisión analítica GA4", "Se analiza tráfico, páginas críticas, descargas y uso del repositorio."],
      ["18 dic", "Habilitación del ambiente de desarrollo", "Se dispone entorno test02 para pruebas controladas de actualización."],
      ["dic", "Definición operativa del entorno", "Se fija webroot, base MariaDB, usuario DB, restricciones sin sudo y carpeta de resguardos."]
    ]
  },
  { period: "Enero 2026", separator: true },
  { period: "Febrero 2026", separator: true },
  {
    period: "Marzo 2026",
    items: [
      ["06 mar", "Material institucional asociado", "Se prepara soporte comunicacional vinculado a evaluación y gestión del proyecto."],
      ["mar", "Validación de estructura de contenidos", "Se revisa consistencia de contenidos y necesidades de actualización posterior."]
    ]
  },
  {
    period: "Abril 2026",
    items: [
      ["28 abr", "Inicio formal Joomla 4 → 5", "Comienza revisión técnica del sitio en ambiente de desarrollo."],
      ["abr", "Pre-Update Check", "Se detectan incompatibilidades críticas en extensiones y dependencias legacy."],
      ["abr", "Corrección de sitios de actualización", "Se reconstruyen fuentes de actualización para estabilizar paquetes."],
      ["abr", "Desactivación preventiva de extensiones", "Se aíslan componentes no compatibles antes de avanzar con pruebas de estabilidad."]
    ]
  },
  {
    period: "Mayo 2026",
    items: [
      ["may", "Recuperación de navegación", "Se corrige menú principal y estructura visible del sitio."],
      ["may", "Corrección de módulos", "Se reubican módulos y se estabilizan vistas principales."],
      ["may", "Consolidación de Smart Search", "Se mantiene com_finder como buscador activo y se abandona búsqueda legacy."],
      ["may", "Detección de brecha de contenidos", "Se identifica necesidad de actualizar desarrollo con datos productivos posteriores a diciembre de 2025."],
      ["may", "Brief de avance", "Se ordena el relato técnico para comunicación interna y jefaturas."]
    ]
  },
  {
    period: "Junio 2026",
    items: [
      ["08 jun", "Diagnóstico de tags", "Se compara producción y desarrollo para revisar fichas, etiquetas y visualización."],
      ["08 jun", "Mitigación de rutas expuestas", "Se bloquea exposición pública de rutas genéricas de tags mediante .htaccess."],
      ["08 jun", "Validación de endpoints", "Se comprueban rutas públicas 200 y rutas legacy esperadas en 404."],
      ["09 jun", "Diseño funcional de com_stgforms", "Se define reemplazo Joomla 5 para BreezingForms con UIkit, backend, correos y registros."],
      ["10 jun", "Validación SMTP institucional", "Se prueban variantes de envío por SMTP para formularios y notificaciones."],
      ["11 jun", "Revisión del paquete com_stgforms", "Se detecta que el constructor requiere mayor desarrollo visual y funcional."],
      ["11 jun", "Ordenamiento de archivos históricos", "Se trasladan archivos legacy, pesados y no públicos a purga o cuarentena."],
      ["11 jun", "Preparación de respaldo BreezingForms", "Se prepara extracción de registros históricos: formularios, usuarios, encuestas y consultas."],
      ["jun", "Solicitud de respaldo actualizado", "Se requiere base y archivos de producción para sincronizar desarrollo con contenido reciente."],
      ["jun", "Preparación de despliegue final", "Se deja instalada la ruta de coordinación con TI para migración controlada."]
    ]
  }
];

function renderTimeline(targetId, data) {
  const root = document.getElementById(targetId);
  if (!root) return;

  root.innerHTML = `
    <h2 class="stg-timeline__title">Línea de tiempo técnica y de gestión · Proyecto Joomla STG</h2>
    <p class="stg-timeline__lead">
      Registro sintético de hitos de seguridad, coordinación institucional, infraestructura,
      diagnóstico, migración, saneamiento técnico y preparación de despliegue.
    </p>
  `;

  data.forEach(group => {
    if (group.separator) {
      const sep = document.createElement("div");
      sep.className = "stg-period is-separator";
      sep.textContent = group.period;
      root.appendChild(sep);
      return;
    }

    const section = document.createElement("section");
    section.className = "stg-period";

    const label = document.createElement("h3");
    label.className = "stg-period__label";
    label.textContent = group.period;
    section.appendChild(label);

    group.items.forEach(([date, title, text]) => {
      const item = document.createElement("article");
      item.className = "stg-item";

      if (/despliegue|final|próxima/i.test(title)) {
        item.classList.add("is-future");
      }

      item.innerHTML = `
        <div class="stg-item__body">
          <span class="stg-item__date">${date}</span>
          <h4 class="stg-item__title">${title}</h4>
          <p class="stg-item__text">${text}</p>
        </div>
      `;

      section.appendChild(item);
    });

    root.appendChild(section);
  });

  const items = root.querySelectorAll(".stg-item");

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach((item, i) => {
    item.style.transitionDelay = `${Math.min(i * 35, 280)}ms`;
    observer.observe(item);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTimeline("stgTimeline", timelineData);
});
