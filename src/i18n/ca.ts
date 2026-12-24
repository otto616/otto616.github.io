import type { Content } from './types';
import { repos } from './site';
import watt from '../assets/wattperweather.jpg';
import voice from '../assets/voice-agents.jpg';
import anima from '../assets/anima-brodada.jpg';

export const ca: Content = {
  meta: {
    title: 'Otto Biel Ródenas, desenvolupador de software',
    description:
      'Desenvolupador de software a Teixidó Associats i estudiant d’Enginyeria Informàtica a la Universitat de Lleida. Sistemes backend, agents d’IA i eines internes.',
  },
  nav: {
    label: 'Principal',
    work: 'Projectes',
    experience: 'Experiència',
    contact: 'Contacte',
    skip: 'Ves al contingut',
    language: 'Idioma',
  },
  hero: {
    title: 'Creo sistemes backend i agents d’IA per a la feina de cada dia.',
    intro:
      'Soc l’Otto Biel Ródenas, desenvolupador de software a Teixidó Associats, a Balaguer. També faig quart d’Enginyeria Informàtica a la Universitat de Lleida, en l’especialitat de computació i intel·ligència artificial.',
    cv: 'Descarrega el CV',
    email: 'Escriu-me',
    photoAlt: 'Retrat de l’Otto Biel Ródenas',
  },
  work: {
    title: 'Projectes destacats',
    featured: [
      {
        name: 'WattPerWeather',
        image: watt,
        alt: 'WattPerWeather: mapa 3D de Catalunya amb cada comarca pintada segons el potencial per a noves energies renovables',
        context: 'Projecte universitari, equip de dues persones, desembre de 2026',
        summary:
          'On val la pena construir plantes solars, eòliques o minihidràuliques a Catalunya? La plataforma compara el sol, el vent i el cabal dels rius de les 43 comarques amb les plantes que ja existeixen, i ordena on encara hi ha marge per construir.',
        points: [
          'API REST amb rols i accés JWT, i un servei de càrrega de dades a part, al qual crida per gRPC.',
          'Continua responent amb les dades desades quan cau una font o el servei de càrrega.',
          'La memòria cau va reduir el percentil 95 del temps de resposta de 31 a 8 ms amb 50 usuaris simultanis.',
        ],
        stack: ['Python', 'FastAPI', 'gRPC', 'PostgreSQL', 'Docker'],
        links: [{ label: 'Codi de WattPerWeather', href: repos.watt }],
      },
      {
        name: 'Agents de veu per a grangers',
        image: voice,
        alt: 'Panell de granges amb el que cal fer avui, per ordre d’urgència, amb dades simulades',
        context: 'HackEPS 2026, repte de Vall Companys, equip de quatre persones',
        summary:
          'Un granger parla a un rellotge per demanar pinso o posar un recordatori. El model de llenguatge només interpreta la frase. El codi comprova totes les regles i no es crea res fins que el granger ho confirma.',
        points: [
          'Vaig fer l’agent de recordatoris, la interfície del rellotge i les recomanacions sobre què ha de fer primer cada granja.',
          'Vaig reduir la primera resposta d’una comanda de 5,2 a 3,0 segons, carregant les dades de la granja mentre el model pensa.',
        ],
        stack: ['Python', 'Flask', 'Agents LLM', 'C++'],
        links: [{ label: 'Codi dels agents de veu', href: repos.voice }],
      },
      {
        name: 'Ànima Brodada',
        image: anima,
        alt: 'Pàgina d’inici d’Ànima Brodada, amb una jaqueta texana brodada de fons',
        context: 'Web en funcionament d’una marca de brodats, 2026',
        summary:
          'La web d’una marca de brodats fets a mà, en català i castellà: col·leccions, peces de casament, tallers i un formulari de sol·licituds amb un panell privat.',
        points: [
          'Les sol·licituds es desen en una base de dades europea, amb protecció contra el correu brossa i esborrat programat de les dades antigues.',
          'Em vaig ocupar del domini, del canvi d’allotjament de Vercel a Cloudflare i d’una revisió de seguretat i accessibilitat.',
        ],
        stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1'],
        links: [{ label: 'Visita animabrodada.com', href: 'https://animabrodada.com' }],
      },
    ],
    moreTitle: 'Altres projectes',
    more: [
      {
        name: 'OnTrack',
        summary: 'Prototip per gestionar la documentació legal de contractistes: una llista de requisits per tipus de contractista i avisos abans que res caduqui.',
        stack: 'Java, Spring Boot, Thymeleaf',
        link: { label: 'Codi d’OnTrack', href: repos.onTrack },
      },
      {
        name: 'GestioEPIs',
        summary: 'Prototip per controlar els equips de protecció: estoc, compres i què s’ha entregat a cada treballador. Fet en un equip de dues persones.',
        stack: 'Java, Spring Boot, Flyway',
        link: { label: 'Codi de GestioEPIs', href: repos.epis },
      },
      {
        name: 'Solucionador SAT',
        summary: 'Solucionador de cerca local (WalkSAT) escrit només amb Python per a una cursa de velocitat de l’assignatura Programació Avançada en IA.',
        stack: 'Python',
        link: { label: 'Codi del solucionador SAT', href: repos.sat },
      },
      {
        name: 'DealHunter',
        summary: 'Comparador de preus de videojocs amb llista de desitjos. En un equip de sis, vaig fer les funcions amb inici de sessió, el marcatge semàntic i les proves d’extrem a extrem.',
        stack: 'Django, RDFa, Docker',
        link: { label: 'Codi de DealHunter', href: repos.dealHunter },
      },
      {
        name: 'AI Creator API',
        summary: 'API que resumeix, tradueix i proposa títols i etiquetes amb models de Hugging Face. La pots provar aquí sota.',
        stack: 'Python, FastAPI, Docker',
        link: { label: 'Codi d’AI Creator API', href: repos.api },
      },
    ],
  },
  demo: {
    title: 'Prova l’AI Creator API',
    intro: 'Aquest formulari crida la meva API en un servidor gratuït. Si fa estona que ningú no la fa servir, la primera resposta triga cosa d’un minut.',
    toolLabel: 'Què vols fer amb el text',
    tools: { summarize: 'Resumir', titles: 'Proposar títols', hashtags: 'Proposar etiquetes', translate: 'Traduir a l’anglès' },
    inputLabel: 'El teu text',
    placeholder: 'Enganxa com a mínim 15 caràcters',
    sampleButton: 'Fes servir un text d’exemple',
    sample:
      'The Urgell canal opened in the 1860s and turned a dry plain in western Catalonia into farmland. Its water reaches dozens of towns, and today the region grows a large share of the fruit produced in the country. Modernising the irrigation network is one of the main public works planned for the coming years.',
    submit: 'Processa el text',
    copy: 'Copia el resultat',
    copied: 'Copiat',
    result: 'Resultat',
    status: {
      tooShort: 'Escriu com a mínim 15 caràcters.',
      working: 'S’està processant el text…',
      waking: 'El servidor s’està engegant. Pot trigar cosa d’un minut.',
      rateLimited: 'Massa peticions en un minut. Espera un moment i torna-ho a provar.',
      timeout: 'El servidor ha trigat massa a respondre. Torna-ho a provar: ara ja hauria d’estar engegat.',
      failed: 'L’API no ha pogut processar el text. Torna-ho a provar d’aquí a uns minuts.',
    },
  },
  experience: {
    title: 'Experiència',
    jobs: [
      {
        role: 'Desenvolupador de software',
        company: 'Teixidó Associats',
        dates: 'Des de l’octubre de 2026',
        place: 'Balaguer',
        points: [
          'Desenvolupo agents d’IA per als departaments de l’empresa.',
          'Creo i mantinc aplicacions web internes.',
          'Automatitzo tasques i processos repetitius.',
          'Dono suport informàtic a l’equip amb incidències, equips i usuaris.',
        ],
      },
      {
        role: 'Tècnic informàtic, pràctiques d’estiu',
        company: 'Grup Voltes',
        dates: 'De juny a agost de 2026',
        place: 'Balaguer',
        points: [
          'Vaig resoldre incidències de maquinari i programari, en persona i en remot.',
          'Amb altres companys de pràctiques, vaig entrevistar empleats per detectar tasques repetitives i vam fer prototips per automatitzar-ne algunes.',
          'Vaig preparar portàtils, mòbils, tauletes i impressores, i vaig escriure manuals dels procediments habituals.',
        ],
      },
    ],
    educationTitle: 'Formació',
    education: [
      {
        title: 'Grau en Enginyeria Informàtica, computació i IA',
        place: 'Universitat de Lleida',
        dates: 'De 2023 a 2027 (previst)',
      },
      { title: 'Batxillerat científic i tecnològic', place: 'Institut Ciutat de Balaguer', dates: 'De 2021 a 2023' },
    ],
    languagesTitle: 'Idiomes',
    languages: ['Català i castellà, natius', 'Anglès, B2 First (Cambridge, 2022)'],
    skillsTitle: 'Amb què treballo',
    skills: [
      { name: 'Llenguatges', items: 'Python, Java, JavaScript, TypeScript, C, SQL' },
      { name: 'Backend', items: 'FastAPI, Django, Flask, Spring Boot, gRPC, PostgreSQL' },
      { name: 'IA', items: 'Agents LLM, models de Hugging Face, algorismes de cerca' },
      { name: 'Web', items: 'Astro, Tailwind CSS, Thymeleaf, Bootstrap' },
      { name: 'Infraestructura', items: 'Docker, Linux, Git, GitHub Actions, Cloudflare, AWS' },
    ],
  },
  contact: {
    title: 'Parlem',
    text: 'El correu és la manera més ràpida de trobar-me. Responc en català, castellà o anglès.',
    copyEmail: 'Copia l’adreça',
    copied: 'Copiada',
    cv: 'CV en català (PDF)',
  },
  notFound: {
    title: 'Aquesta pàgina no existeix',
    text: 'Potser l’enllaç és antic o està mal escrit.',
    back: 'Ves a la pàgina d’inici',
  },
};
