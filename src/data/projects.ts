import type { TechId } from './stack';

interface Project {
  stack: TechId[];
  code?: string;
  site?: string;
}

export const projects = {
  watt: { stack: ['python', 'fastapi', 'grpc', 'postgresql', 'docker', 'githubactions'], code: 'https://github.com/otto616/WattPerWeather' },
  voice: { stack: ['python', 'flask', 'claude', 'cplusplus', 'typescript', 'react', 'githubactions'], code: 'https://github.com/EliasBalcells/reto_vallcompanys' },
  sat: { stack: ['python'], code: 'https://github.com/otto616/SolverRace' },
  anima: { stack: ['astro', 'typescript', 'cloudflare'], site: 'https://animabrodada.com' },
  dealHunter: { stack: ['python', 'django', 'bootstrap', 'sqlite', 'docker'], code: 'https://github.com/DealHunterOrgan/DealHunter' },
  api: { stack: ['python', 'fastapi', 'huggingface', 'docker'], code: 'https://github.com/otto616/ai-creator-api' },
} satisfies Record<string, Project>;

export type ProjectId = keyof typeof projects;
export const projectIds = Object.keys(projects) as ProjectId[];
