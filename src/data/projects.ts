import type { ImageMetadata } from "astro";
import bravo from "../assets/bravo.webp";
import av from "../assets/av.webp";
import paloma from "../assets/paloma-blanca.webp";
import rqp from "../assets/rqp-bioclean.webp";
export interface CaseFact {
  value: string;
  label: string;
}
export interface CaseSection {
  title: string;
  paragraphs: string[];
  points?: { title: string; text: string; goal?: string }[];
  closing?: string;
}
export interface Project {
  slug: string;
  name: string;
  category: "Presencia" | "Sistemas";
  title: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  deliverables: string[];
  historical?: boolean;
  url?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  sources: string[];
  /** Cifras clave bajo la captura. Solo datos verificables. */
  facts?: CaseFact[];
  /** Si existe, sustituye a los bloques problema/solución/resultado en la ficha. */
  story?: CaseSection[];
}
// Las fuentes son notas editoriales internas; no son testimonios ni métricas de analítica.
export const projects: Project[] = [
  {
    slug: "rqp-bioclean",
    name: "RQP Bioclean",
    category: "Presencia",
    title: "De invisible en Google a indexada en tres idiomas en ocho días.",
    summary:
      "Cómo ayudé a R.Q., cristalero en la Costa Blanca, a pasar de una web que Google no veía a estar indexado en español, inglés y noruego en ocho días, con una página para cada tipo de cliente y su ficha de Google.",
    problem:
      "La web anterior nunca se había indexado en Google y tenía enlaces de spam inyectados. Una sola página de servicios hablaba a la vez a todos sus clientes, y solo en español.",
    solution:
      "Una web nueva en español, inglés y noruego, con una página por tipo de cliente, contacto a un toque y un trabajo de SEO local completo: ficha de Google, datos estructurados, idiomas bien enlazados y Search Console.",
    result:
      "La web se publicó el 12 de noviembre de 2026. Ocho días después, Search Console mostraba como indexadas 35 de las 36 páginas del sitemap.",
    facts: [
      {
        value: "8 días",
        label: "del lanzamiento a tener 35 de 36 páginas indexadas en Google",
      },
      {
        value: "3 idiomas",
        label:
          "español, inglés y noruego, con la misma información en los tres",
      },
      {
        value: "4 páginas",
        label:
          "una por tipo de cliente: hoteles, comunidades, locales y viviendas",
      },
      {
        value: "95+",
        label:
          "en las cuatro notas de Lighthouse en móvil antes del lanzamiento",
      },
    ],
    story: [
      {
        title: "Un cristalero al que Google no encontraba",
        paragraphs: [
          "R.Q. lleva más de 25 años limpiando cristales. Empezó en Noruega y hoy trabaja en la Costa Blanca, de Calpe a Alicante, con base en Polop. Sus clientes son hoteles, comunidades de vecinos, locales y viviendas, muchas de ellas de extranjeros con segunda residencia en la zona, buena parte noruegos.",
          "Cuando hablamos tenía una web, pero no le traía nada. No era una impresión: Google nunca la había indexado, así que para el buscador su negocio no existía. Al revisarla encontré algo peor. Alguien había colado enlaces de spam de relojes de imitación en sus páginas principales, uno de ellos dentro del titular de la portada. Un hotel que entrara a pedir presupuesto se habría encontrado con eso.",
          "Y aunque hubiera aparecido en Google, la web no le habría ayudado mucho: una sola página de servicios intentaba convencer a la vez a un director de hotel, a un administrador de fincas y a un propietario noruego, solo en español y con el teléfono escondido en la página de contacto.",
        ],
      },
      {
        title: "Primero, entender dónde se gana al cliente",
        paragraphs: [
          "Antes de proponerle nada a R.Q., analicé cómo buscan sus clientes y qué hace su competencia. Saqué tres conclusiones que marcaron todo el proyecto:",
        ],
        points: [
          {
            title: "En español, la batalla está en el mapa",
            text: "Para «limpieza de cristales Benidorm», los resultados normales de Google los copan directorios como habitissimo o Cronoshare, que venden el mismo contacto a varias empresas. Donde un negocio local puede ganar es en Google Maps.",
          },
          {
            title: "En inglés y en noruego hay hueco",
            text: "Solo un competidor directo tenía una página en inglés trabajada de verdad, y ninguno de los que analicé atendía en noruego. Justo los idiomas de una buena parte de los clientes de R.Q.",
          },
          {
            title: "Lo que más vale es el mantenimiento",
            text: "Hoteles y comunidades necesitan limpiezas periódicas, y casi ningún competidor vende planes de mantenimiento ni enseña trabajos reales. La web antigua apenas lo mencionaba.",
          },
        ],
        closing:
          "Con eso sobre la mesa, le propuse a R.Q. empezar de cero. Como su web nunca había estado indexada, cambiarla no le costaba ningún posicionamiento. Y como el alojamiento lo controlaba otra empresa, parchearla no garantizaba que el agujero del spam quedara cerrado. La web nueva vive en un alojamiento que gestiono yo.",
      },
      {
        title: "Una web pensada para cada cliente de R.Q.",
        paragraphs: [
          "La pregunta que guió cada decisión fue la misma: ¿qué necesita leer este cliente para escribirle a R.Q.?",
        ],
        points: [
          {
            title: "Una página para cada tipo de cliente",
            text: "Hoteles, comunidades, locales y viviendas tienen cada uno su página, con sus dudas reales: el hotel quiere saber si se adaptan a su horario antes y durante la temporada; el administrador, si puede pedir un presupuesto para todo el edificio al que los vecinos sumen sus ventanas; el propietario extranjero, si pueden limpiar aunque no esté en casa.",
            goal: "que cada cliente encuentre la respuesta sin buscarla y que Google sepa a qué búsqueda responde cada página.",
          },
          {
            title: "Español, inglés y noruego",
            text: "Las tres versiones dicen lo mismo, pero no son una traducción palabra por palabra: cada una está adaptada a quien la lee. R.Q. revisó personalmente los textos en inglés y en noruego antes de darlos por buenos.",
            goal: "llegar a su clientela extranjera, que busca en su idioma, y ocupar un hueco que la competencia ha dejado libre.",
          },
          {
            title: "Contacto a un toque",
            text: "WhatsApp y teléfono están en la cabecera de todas las páginas, y el mensaje de WhatsApp sale ya escrito en el idioma del visitante.",
            goal: "que pedir presupuesto cueste un toque desde el móvil, que es desde donde le contacta la mayoría.",
          },
          {
            title: "Presupuesto con fotos",
            text: "El formulario permite adjuntar fotos de las ventanas, la fachada o el escaparate.",
            goal: "que R.Q. pueda presupuestar sin desplazarse y contestar antes.",
          },
          {
            title: "Trabajos reales y planes de mantenimiento",
            text: "La web enseña vídeos de trabajos de R.Q. y explica las frecuencias de mantenimiento de cada tipo de cliente.",
            goal: "demostrar con hechos lo que otros solo prometen y convertir trabajos sueltos en clientes que repiten.",
          },
          {
            title: "Solo lo que es verdad",
            text: "No hay reseñas inventadas, contadores de clientes ni sellos ecológicos. Cada afirmación de la web la ha confirmado R.Q.",
            goal: "que nada de lo que lea un cliente se vuelva en contra cuando lo compruebe.",
          },
        ],
      },
      {
        title: "Cómo trabajé el SEO local",
        paragraphs: [
          "Una buena web no sirve de nada si Google no entiende qué hace R.Q., dónde y para quién. Este fue el trabajo para que lo entienda:",
        ],
        points: [
          {
            title: "Ficha de Google Business Profile",
            text: "La ficha está creada como negocio de área de servicio, con la dirección oculta porque el trabajo se hace en casa del cliente, y enlaza a la web con un enlace etiquetado. A la semana del lanzamiento, ese enlace ya aparecía en Search Console.",
            goal: "aparecer en Google Maps, donde se decide la búsqueda local, sin publicar el domicilio de R.Q., y saber qué visitas llegan desde allí.",
          },
          {
            title: "Los mismos datos en todas partes",
            text: "Nombre, teléfono y zona de trabajo son idénticos en la web, en la ficha de Google y en los datos que lee Google.",
            goal: "que Google no tenga dudas de que la web y la ficha son el mismo negocio, una de las señales con las que confía en un negocio local.",
          },
          {
            title: "Datos estructurados",
            text: "Cada página le dice a Google, en su propio formato, que RQP Bioclean es un negocio local de Polop que trabaja en los municipios de la zona, y qué servicio concreto describe esa página.",
            goal: "que Google entienda qué hace, dónde y para quién sin tener que deducirlo.",
          },
          {
            title: "Tres idiomas bien conectados",
            text: "Cada página indica a Google cuáles son sus versiones en los otros idiomas, y cada idioma enlaza solo a su idioma.",
            goal: "que quien busca en noruego llegue a la página en noruego y no acabe en el español a mitad de camino.",
          },
          {
            title: "Una página para cada búsqueda, sin relleno",
            text: "Los municipios de la zona aparecen en los textos de cada página, sin crear una página copiada para cada pueblo.",
            goal: "cubrir las búsquedas de cada tipo de cliente sin caer en el contenido duplicado que Google trata como relleno.",
          },
          {
            title: "Fuera el rastro del spam",
            text: "Las direcciones del spam le responden a Google que ya no existen, y las páginas antiguas que tenían equivalente redirigen a la nueva.",
            goal: "que el pasado de la web no lastre la confianza de Google en el dominio.",
          },
          {
            title: "Search Console desde el primer día",
            text: "Di de alta el dominio en Search Console, envié el mapa del sitio y revisé la indexación página a página. La web también está preparada para avisar a Bing de cada cambio, que es el índice que usan otros buscadores como Copilot.",
            goal: "comprobar con datos, y no a ojo, que Google y Bing ven la web.",
          },
          {
            title: "Rápida en el móvil y medible",
            text: "Antes del lanzamiento, la web sacaba 95 o más en rendimiento, accesibilidad, buenas prácticas y SEO en el móvil. Además está preparada para registrar cada llamada, cada WhatsApp y cada formulario enviado, sin cookies ni banner.",
            goal: "que cargue rápido donde se busca un servicio local y que R.Q. sepa cuántos contactos le trae la web.",
          },
        ],
      },
      {
        title: "El resultado",
        paragraphs: [
          "La web nueva se publicó el 12 de noviembre de 2026. El 20 de noviembre, ocho días después, Search Console mostraba 35 de las 36 páginas del sitemap como «Enviada e indexada», en los tres idiomas y sin tener que solicitarlo a mano. La que faltaba se pidió ese mismo día. En las semanas siguientes, la web ya aparecía en Google con búsquedas en los tres idiomas, desde «limpieza de cristales» hasta «window cleaners near me» o «vindusvask sameie».",
          "Para R.Q., eso significa que por primera vez su negocio existe en Google, y en los tres idiomas de sus clientes. Una semana después del lanzamiento hice una segunda auditoría para fijar el punto de partida real: la web en sí está bien resuelta, y lo que queda por mejorar ya está fuera del código.",
        ],
      },
      {
        title: "Lo que viene ahora",
        paragraphs: [
          "R.Q. ya tiene la base. Los siguientes pasos son las reseñas, con un mensaje de WhatsApp en español, inglés y noruego para pedirlas al terminar cada trabajo, y el alta con los mismos datos en directorios y guías para residentes extranjeros. Como sigo gestionando su web y su alojamiento, cada mejora se publica sin intermediarios.",
        ],
      },
    ],
    deliverables: [
      "Diagnóstico de presencia en búsqueda y competencia",
      "Web nueva en español, inglés y noruego",
      "Una página por tipo de cliente",
      "Formulario de presupuesto con fotos, WhatsApp y teléfono",
      "Ficha de Google Business Profile",
      "Datos estructurados, idiomas enlazados y mapa del sitio",
      "Search Console y seguimiento de la indexación",
      "Limpieza del spam heredado",
      "Alojamiento y mantenimiento de la web",
    ],
    url: "https://rqpbioclean.es/",
    image: rqp,
    imageAlt: "Captura de la web de RQP Bioclean",
    sources: [
      "Repositorio rqpbioclean.es: docs/02-contexto-rqp-bioclean.md (auditoría del 06-11-2026, competencia, decisiones), docs/dns-antes.md (lanzamiento el 12-11-2026), docs/search-console.md (35 de 36 URLs «Enviada e indexada» el 20-11-2026), docs/03-plan-y-backlog.md (M6.1: ficha de área de servicio; M3.4: enlace con UTM con impresiones), docs/qa-lanzamiento.md (Lighthouse móvil ≥ 95) y docs/seo/2026-11-19-auditoria.",
      "Search Console, exportación de David del 18-12-2026 (últimos 3 meses): consultas en ES, EN y NO con impresiones. Umami no se usa: los 5 eventos de contacto registrados parecen pruebas o rastreadores.",
      "Captura de la home en español, build de main del 17-12-2026.",
    ],
  },
  {
    slug: "bravo-trabajos-verticales",
    name: "Bravo Trabajos Verticales",
    category: "Presencia",
    title: "De no tener presencia online a recibir consultas de presupuesto.",
    summary:
      "Web, presencia en Google y una vía directa para pedir presupuesto a una empresa de trabajos en altura.",
    problem:
      "Bravo realizaba trabajos en altura con cuerda, pero no tenía presencia online. Necesitaba un lugar donde explicar sus servicios y facilitar el contacto a quienes buscaban profesionales en la Costa Blanca.",
    solution:
      "Creé una web que presenta sus servicios de rehabilitación de fachadas, limpieza en altura, sistemas antiaves y mantenimiento, con una galería de trabajos y un formulario de presupuesto. Completé esa presencia con una ficha de Google Business Profile y el contacto por correo corporativo.",
    result:
      "Al mes de poner en marcha su presencia online, Bravo ya estaba recibiendo consultas de presupuesto en el correo corporativo.",
    deliverables: [
      "Web de servicios y zona de actuación",
      "Galería de trabajos",
      "Formulario de presupuesto",
      "Google Business Profile y correo corporativo",
    ],
    url: "https://bravotrabajosverticales.es/",
    image: bravo,
    imageAlt: "Captura de la web de Bravo Trabajos Verticales",
    sources: [
      "David: situación inicial, intervención y consultas al mes.",
      "https://bravotrabajosverticales.es/: servicios, zona, galería y contacto revisados en septiembre de 2026.",
    ],
  },
  {
    slug: "menu-hub",
    name: "Menu-hub",
    category: "Sistemas",
    title: "Del menú impreso a una pantalla con el menú del día.",
    summary:
      "Una aplicación de cocina para gestionar platos y alérgenos y mostrar el menú en una pantalla del comedor.",
    problem:
      "El menú se imprimía en papel para que los comensales pudieran consultar qué había de comer. El equipo necesitaba una forma de gestionar esa información y mostrarla de manera dinámica.",
    solution:
      "Desarrollé una aplicación de gestión de menús con platos y alérgenos almacenados en base de datos. Una vista de kiosco muestra el menú del día en una pantalla que también instalamos en el comedor.",
    result:
      "El equipo dispone de un catálogo reutilizable de platos con sus alérgenos y puede presentar el menú del día en pantalla, en lugar de depender del papel para comunicarlo.",
    deliverables: [
      "Gestión de menús y platos",
      "Platos y alérgenos persistentes en base de datos",
      "Vista de kiosco para el menú del día",
      "Instalación de la pantalla",
    ],
    sources: [
      "David: aplicación, base de datos, alérgenos e instalación. No incluye inventario ni gestión de ingredientes. Capturas pendientes.",
    ],
  },
  {
    slug: "av-mantenimiento-integral",
    name: "AV Mantenimiento Integral",
    category: "Presencia",
    title: "Una presencia online para un negocio que empieza.",
    summary:
      "Una web para presentar los servicios de un autónomo y facilitar el contacto en Benidorm y la Marina Baixa.",
    problem:
      "Un profesional que comenzaba su actividad de mantenimiento y limpieza no tenía presencia online. Necesitaba explicar qué trabajos ofrecía y dar a sus posibles clientes una forma sencilla de contactar.",
    solution:
      "Creé una web que organiza sus servicios de jardinería, piscinas, limpieza de cristales, pintura, fontanería y mantenimiento. La zona de actuación y los accesos a WhatsApp, teléfono y email ayudan a pasar de la consulta al contacto.",
    result:
      "El negocio cuenta con una presencia online propia donde presentar sus servicios, indicar dónde trabaja y recibir solicitudes de presupuesto por sus canales de contacto.",
    deliverables: [
      "Web y páginas de servicios",
      "Zona de actuación: Benidorm y Marina Baixa",
      "Contacto por WhatsApp, teléfono y email",
    ],
    url: "https://avmantenimientointegral.es/",
    image: av,
    imageAlt: "Captura de la web de AV Mantenimiento Integral",
    sources: [
      "David: inicio de actividad y primera presencia online.",
      "https://avmantenimientointegral.es/: servicios, zona y canales revisados en septiembre de 2026. No hay datos de captación confirmados.",
    ],
  },
  {
    slug: "paloma-blanca",
    name: "Paloma Blanca",
    category: "Presencia",
    historical: true,
    title: "Dar presencia en internet a una empresa de eventos.",
    summary:
      "La primera web de una empresa de eventos. Un proyecto histórico cuyo negocio ya ha cerrado.",
    problem:
      "La empresa organizaba eventos, pero no contaba con presencia online para dar a conocer su actividad.",
    solution:
      "Creé una web para presentar la empresa y su actividad en internet, con un espacio propio al que dirigir a las personas interesadas.",
    result:
      "La empresa pasó a disponer de una web para presentar su actividad. El negocio ha cerrado y la web ya no está disponible; este caso recoge el trabajo realizado en su momento.",
    deliverables: [
      "Primera web de la empresa",
      "Presentación de su actividad de eventos",
    ],
    image: paloma,
    imageAlt: "Captura histórica de la web de La Paloma Blanca",
    sources: [
      "David: primera web y cierre del negocio.",
      "Captura histórica del portfolio existente; no se enlaza el antiguo dominio.",
    ],
  },
];
