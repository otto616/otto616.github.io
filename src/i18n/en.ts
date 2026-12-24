import type { Content } from './types';
import { repos } from './site';
import watt from '../assets/wattperweather.jpg';
import voice from '../assets/voice-agents.jpg';
import anima from '../assets/anima-brodada.jpg';

export const en: Content = {
  meta: {
    title: 'Otto Biel Ródenas, software developer',
    description:
      'Software developer at Teixidó Associats and Computer Engineering student at the University of Lleida. Backend systems, AI agents and internal tools.',
  },
  nav: {
    label: 'Main',
    work: 'Work',
    experience: 'Experience',
    contact: 'Contact',
    skip: 'Skip to content',
    language: 'Language',
  },
  hero: {
    title: 'I build backend systems and AI agents for everyday work.',
    intro:
      'I’m Otto Biel Ródenas, a software developer at Teixidó Associats in Balaguer. I’m also in the fourth year of Computer Engineering at the University of Lleida, specialising in computation and artificial intelligence.',
    cv: 'Download CV',
    email: 'Write to me',
    photoAlt: 'Portrait of Otto Biel Ródenas',
  },
  work: {
    title: 'Selected work',
    featured: [
      {
        name: 'WattPerWeather',
        image: watt,
        alt: 'WattPerWeather: 3D map of Catalonia with each county coloured by its potential for new renewable energy',
        context: 'University project, team of two, December 2026',
        summary:
          'Where in Catalonia is it worth building solar, wind or small hydro plants? The platform compares sun, wind and river flow in the 43 counties with the plants that already exist, and ranks where there is still room to build.',
        points: [
          'REST API with roles and JWT access, plus a separate data loading service that it calls over gRPC.',
          'It keeps answering with stored data when a source or the loading service is down.',
          'Caching cut the 95th percentile response time from 31 to 8 ms with 50 simultaneous users.',
        ],
        stack: ['Python', 'FastAPI', 'gRPC', 'PostgreSQL', 'Docker'],
        links: [{ label: 'WattPerWeather code', href: repos.watt }],
      },
      {
        name: 'Voice agents for farmers',
        image: voice,
        alt: 'Farm dashboard listing what to do today, ordered by urgency, with simulated data',
        context: 'HackEPS 2026, Vall Companys challenge, team of four',
        summary:
          'A farmer talks to a smartwatch to order feed or set a reminder. The language model only interprets the sentence. Code checks every rule, and nothing is created until the farmer confirms it.',
        points: [
          'I built the reminders agent, the watch interface and the recommendations on what each farm should do first.',
          'I cut the first reply on a feed order from 5.2 to 3.0 seconds by loading farm data while the model thinks.',
        ],
        stack: ['Python', 'Flask', 'LLM agents', 'C++'],
        links: [{ label: 'Voice agents code', href: repos.voice }],
      },
      {
        name: 'Ànima Brodada',
        image: anima,
        alt: 'Home page of Ànima Brodada, with an embroidered denim jacket in the background',
        context: 'Live website for an embroidery brand, 2026',
        summary:
          'The website of a handmade embroidery brand, in Catalan and Spanish: collections, wedding pieces, workshops and a request form with its own private panel.',
        points: [
          'Requests are stored in a European database, with spam protection and scheduled deletion of old data.',
          'I handled the domain, the hosting move from Vercel to Cloudflare, and a security and accessibility review.',
        ],
        stack: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1'],
        links: [{ label: 'Visit animabrodada.com', href: 'https://animabrodada.com' }],
      },
    ],
    moreTitle: 'Other projects',
    more: [
      {
        name: 'OnTrack',
        summary: 'Prototype to manage contractors’ legal documents: a checklist per contractor type and alerts before anything expires.',
        stack: 'Java, Spring Boot, Thymeleaf',
        link: { label: 'OnTrack code', href: repos.onTrack },
      },
      {
        name: 'GestioEPIs',
        summary: 'Prototype to track protective equipment: stock, purchases and what was handed to each worker. Built in a team of two.',
        stack: 'Java, Spring Boot, Flyway',
        link: { label: 'GestioEPIs code', href: repos.epis },
      },
      {
        name: 'SAT solver',
        summary: 'Local search solver (WalkSAT) written in plain Python for a speed race in the Advanced Programming in AI course.',
        stack: 'Python',
        link: { label: 'SAT solver code', href: repos.sat },
      },
      {
        name: 'DealHunter',
        summary: 'Video game price comparison site with wishlists. In a team of six, I added the login-only features, semantic markup and end-to-end tests.',
        stack: 'Django, RDFa, Docker',
        link: { label: 'DealHunter code', href: repos.dealHunter },
      },
      {
        name: 'AI Creator API',
        summary: 'API that summarises, translates and suggests titles and hashtags with Hugging Face models. You can try it below.',
        stack: 'Python, FastAPI, Docker',
        link: { label: 'AI Creator API code', href: repos.api },
      },
    ],
  },
  demo: {
    title: 'Try the AI Creator API',
    intro: 'This form calls my API on a free server. If nobody has used it for a while, the first answer takes about a minute.',
    toolLabel: 'What to do with the text',
    tools: { summarize: 'Summarise', titles: 'Suggest titles', hashtags: 'Suggest hashtags', translate: 'Translate to English' },
    inputLabel: 'Your text',
    placeholder: 'Paste at least 15 characters',
    sampleButton: 'Use a sample text',
    sample:
      'The Urgell canal opened in the 1860s and turned a dry plain in western Catalonia into farmland. Its water reaches dozens of towns, and today the region grows a large share of the fruit produced in the country. Modernising the irrigation network is one of the main public works planned for the coming years.',
    submit: 'Process text',
    copy: 'Copy result',
    copied: 'Copied',
    result: 'Result',
    status: {
      tooShort: 'Write at least 15 characters.',
      working: 'Processing the text…',
      waking: 'The server is starting up. This can take about a minute.',
      rateLimited: 'Too many requests in one minute. Wait a moment and try again.',
      timeout: 'The server took too long to answer. Try again: it should be awake now.',
      failed: 'The API could not process the text. Try again in a few minutes.',
    },
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        role: 'Software Developer',
        company: 'Teixidó Associats',
        dates: 'October 2026 to present',
        place: 'Balaguer',
        points: [
          'Develop AI agents for the company’s departments.',
          'Build and maintain internal web applications.',
          'Automate repetitive tasks and processes.',
          'Support the team with IT issues, devices and users.',
        ],
      },
      {
        role: 'IT Technician, summer internship',
        company: 'Grup Voltes',
        dates: 'June to August 2026',
        place: 'Balaguer',
        points: [
          'Solved hardware and software issues in person and remotely.',
          'Interviewed employees with other interns to find repetitive tasks, and built prototypes to automate some of them.',
          'Set up laptops, phones, tablets and printers, and wrote manuals for common procedures.',
        ],
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        title: 'Bachelor’s Degree in Computer Engineering, computation and AI',
        place: 'University of Lleida',
        dates: '2023 to 2027 (expected)',
      },
      { title: 'Scientific and technological baccalaureate', place: 'Institut Ciutat de Balaguer', dates: '2021 to 2023' },
    ],
    languagesTitle: 'Languages',
    languages: ['Catalan and Spanish, native', 'English, B2 First (Cambridge, 2022)'],
    skillsTitle: 'What I work with',
    skills: [
      { name: 'Languages', items: 'Python, Java, JavaScript, TypeScript, C, SQL' },
      { name: 'Backend', items: 'FastAPI, Django, Flask, Spring Boot, gRPC, PostgreSQL' },
      { name: 'AI', items: 'LLM agents, Hugging Face models, search algorithms' },
      { name: 'Web', items: 'Astro, Tailwind CSS, Thymeleaf, Bootstrap' },
      { name: 'Infrastructure', items: 'Docker, Linux, Git, GitHub Actions, Cloudflare, AWS' },
    ],
  },
  contact: {
    title: 'Let’s talk',
    text: 'Email is the quickest way to reach me. I answer in Catalan, Spanish or English.',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    cv: 'CV in English (PDF)',
  },
  notFound: {
    title: 'This page doesn’t exist',
    text: 'The link may be old or mistyped.',
    back: 'Go to the home page',
  },
};
