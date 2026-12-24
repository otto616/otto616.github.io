import type { Content } from './types';
import { repos } from './site';
import watt from '../assets/wattperweather.jpg';
import voice from '../assets/voice-agents.jpg';
import anima from '../assets/anima-brodada.jpg';

export const es: Content = {
  meta: {
    title: 'Otto Biel Ródenas, desarrollador de software',
    description:
      'Desarrollador de software en Teixidó Associats y estudiante de Ingeniería Informática en la Universidad de Lleida. Sistemas backend, agentes de IA y herramientas internas.',
  },
  nav: {
    label: 'Principal',
    work: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',
    skip: 'Ir al contenido',
    language: 'Idioma',
  },
  hero: {
    title: 'Creo sistemas backend y agentes de IA para el trabajo diario.',
    intro:
      'Soy Otto Biel Ródenas, desarrollador de software en Teixidó Associats, en Balaguer. También curso cuarto de Ingeniería Informática en la Universidad de Lleida, en la especialidad de computación e inteligencia artificial.',
    cv: 'Descargar el CV',
    email: 'Escríbeme',
    photoAlt: 'Retrato de Otto Biel Ródenas',
  },
  work: {
    title: 'Proyectos destacados',
    featured: [
      {
        name: 'WattPerWeather',
        image: watt,
        alt: 'WattPerWeather: mapa 3D de Cataluña con cada comarca coloreada según su potencial para nuevas energías renovables',
        context: 'Proyecto universitario, equipo de dos personas, diciembre de 2026',
        summary:
          '¿Dónde vale la pena construir plantas solares, eólicas o minihidráulicas en Cataluña? La plataforma compara el sol, el viento y el caudal de los ríos de las 43 comarcas con las plantas que ya existen, y ordena dónde queda margen para construir.',
        points: [
          'API REST con roles y acceso JWT, y un servicio de carga de datos aparte, al que llama por gRPC.',
          'Sigue respondiendo con los datos guardados cuando cae una fuente o el servicio de carga.',
          'La caché redujo el percentil 95 del tiempo de respuesta de 31 a 8 ms con 50 usuarios simultáneos.',
        ],
        stack: ['Python', 'FastAPI', 'gRPC', 'PostgreSQL', 'Docker'],
        links: [{ label: 'Código de WattPerWeather', href: repos.watt }],
      },
      {
        name: 'Agentes de voz para granjeros',
        image: voice,
        alt: 'Panel de granjas con lo que hay que hacer hoy, por orden de urgencia, con datos simulados',
        context: 'HackEPS 2026, reto de Vall Companys, equipo de cuatro personas',
        summary:
          'Un granjero habla a un reloj para pedir pienso o poner un recordatorio. El modelo de lenguaje solo interpreta la frase. El código comprueba todas las reglas y no se crea nada hasta que el granjero lo confirma.',
        points: [
          'Hice el agente de recordatorios, la interfaz del reloj y las recomendaciones sobre qué debe hacer primero cada granja.',
          'Reduje la primera respuesta de un pedido de 5,2 a 3,0 segundos, cargando los datos de la granja mientras el modelo piensa.',
        ],
        stack: ['Python', 'Flask', 'Agentes LLM', 'C++'],
        links: [{ label: 'Código de los agentes de voz', href: repos.voice }],
      },
      {
        name: 'Ànima Brodada',
        image: anima,
        alt: 'Página de inicio de Ànima Brodada, con una chaqueta vaquera bordada de fondo',
        context: 'Web en funcionamiento de una marca de bordados, 2026',
        summary:
          'La web de una marca de bordados hechos a mano, en catalán y castellano: colecciones, piezas de boda, talleres y un formulario de solicitudes con un panel privado.',
        points: [
          'Las solicitudes se guardan en una base de datos europea, con protección contra el spam y borrado programado de los datos antiguos.',
          'Me ocupé del dominio, del cambio de alojamiento de Vercel a Cloudflare y de una revisión de seguridad y accesibilidad.',
        ],
        stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1'],
        links: [{ label: 'Visitar animabrodada.com', href: 'https://animabrodada.com' }],
      },
    ],
    moreTitle: 'Otros proyectos',
    more: [
      {
        name: 'OnTrack',
        summary: 'Prototipo para gestionar la documentación legal de contratistas: una lista de requisitos por tipo de contratista y avisos antes de que algo caduque.',
        stack: 'Java, Spring Boot, Thymeleaf',
        link: { label: 'Código de OnTrack', href: repos.onTrack },
      },
      {
        name: 'GestioEPIs',
        summary: 'Prototipo para controlar los equipos de protección: stock, compras y qué se ha entregado a cada trabajador. Hecho en un equipo de dos personas.',
        stack: 'Java, Spring Boot, Flyway',
        link: { label: 'Código de GestioEPIs', href: repos.epis },
      },
      {
        name: 'Solucionador SAT',
        summary: 'Solucionador de búsqueda local (WalkSAT) escrito solo con Python para una carrera de velocidad de la asignatura Programación Avanzada en IA.',
        stack: 'Python',
        link: { label: 'Código del solucionador SAT', href: repos.sat },
      },
      {
        name: 'DealHunter',
        summary: 'Comparador de precios de videojuegos con lista de deseos. En un equipo de seis, hice las funciones con inicio de sesión, el marcado semántico y las pruebas de extremo a extremo.',
        stack: 'Django, RDFa, Docker',
        link: { label: 'Código de DealHunter', href: repos.dealHunter },
      },
      {
        name: 'AI Creator API',
        summary: 'API que resume, traduce y propone títulos y hashtags con modelos de Hugging Face. Puedes probarla aquí abajo.',
        stack: 'Python, FastAPI, Docker',
        link: { label: 'Código de AI Creator API', href: repos.api },
      },
    ],
  },
  demo: {
    title: 'Prueba la AI Creator API',
    intro: 'Este formulario llama a mi API en un servidor gratuito. Si hace rato que nadie la usa, la primera respuesta tarda alrededor de un minuto.',
    toolLabel: 'Qué quieres hacer con el texto',
    tools: { summarize: 'Resumir', titles: 'Proponer títulos', hashtags: 'Proponer hashtags', translate: 'Traducir al inglés' },
    inputLabel: 'Tu texto',
    placeholder: 'Pega al menos 15 caracteres',
    sampleButton: 'Usar un texto de ejemplo',
    sample:
      'The Urgell canal opened in the 1860s and turned a dry plain in western Catalonia into farmland. Its water reaches dozens of towns, and today the region grows a large share of the fruit produced in the country. Modernising the irrigation network is one of the main public works planned for the coming years.',
    submit: 'Procesar el texto',
    copy: 'Copiar el resultado',
    copied: 'Copiado',
    result: 'Resultado',
    status: {
      tooShort: 'Escribe al menos 15 caracteres.',
      working: 'Procesando el texto…',
      waking: 'El servidor se está iniciando. Puede tardar alrededor de un minuto.',
      rateLimited: 'Demasiadas peticiones en un minuto. Espera un momento y vuelve a intentarlo.',
      timeout: 'El servidor ha tardado demasiado en responder. Vuelve a intentarlo: ahora ya debería estar activo.',
      failed: 'La API no ha podido procesar el texto. Vuelve a intentarlo dentro de unos minutos.',
    },
  },
  experience: {
    title: 'Experiencia',
    jobs: [
      {
        role: 'Desarrollador de software',
        company: 'Teixidó Associats',
        dates: 'Desde octubre de 2026',
        place: 'Balaguer',
        points: [
          'Desarrollo agentes de IA para los departamentos de la empresa.',
          'Creo y mantengo aplicaciones web internas.',
          'Automatizo tareas y procesos repetitivos.',
          'Doy soporte informático al equipo con incidencias, equipos y usuarios.',
        ],
      },
      {
        role: 'Técnico informático, prácticas de verano',
        company: 'Grup Voltes',
        dates: 'De junio a agosto de 2026',
        place: 'Balaguer',
        points: [
          'Resolví incidencias de hardware y software, en persona y en remoto.',
          'Con otros compañeros de prácticas, entrevisté a empleados para detectar tareas repetitivas e hicimos prototipos para automatizar algunas.',
          'Preparé portátiles, móviles, tabletas e impresoras, y escribí manuales de los procedimientos habituales.',
        ],
      },
    ],
    educationTitle: 'Formación',
    education: [
      {
        title: 'Grado en Ingeniería Informática, computación e IA',
        place: 'Universidad de Lleida',
        dates: 'De 2023 a 2027 (previsto)',
      },
      { title: 'Bachillerato científico y tecnológico', place: 'Institut Ciutat de Balaguer', dates: 'De 2021 a 2023' },
    ],
    languagesTitle: 'Idiomas',
    languages: ['Catalán y castellano, nativos', 'Inglés, B2 First (Cambridge, 2022)'],
    skillsTitle: 'Con qué trabajo',
    skills: [
      { name: 'Lenguajes', items: 'Python, Java, JavaScript, TypeScript, C, SQL' },
      { name: 'Backend', items: 'FastAPI, Django, Flask, Spring Boot, gRPC, PostgreSQL' },
      { name: 'IA', items: 'Agentes LLM, modelos de Hugging Face, algoritmos de búsqueda' },
      { name: 'Web', items: 'Astro, Tailwind CSS, Thymeleaf, Bootstrap' },
      { name: 'Infraestructura', items: 'Docker, Linux, Git, GitHub Actions, Cloudflare, AWS' },
    ],
  },
  contact: {
    title: 'Hablemos',
    text: 'El correo es la forma más rápida de contactar conmigo. Respondo en catalán, castellano o inglés.',
    copyEmail: 'Copiar la dirección',
    copied: 'Copiada',
    cv: 'CV en castellano (PDF)',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace sea antiguo o esté mal escrito.',
    back: 'Ir a la página de inicio',
  },
};
