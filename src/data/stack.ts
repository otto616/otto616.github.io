export type Group = 'languages' | 'backend' | 'ai' | 'web' | 'infra';

export const stack = {
  python: { name: 'Python', group: 'languages' },
  java: { name: 'Java', group: 'languages' },
  javascript: { name: 'JavaScript', group: 'languages' },
  typescript: { name: 'TypeScript', group: 'languages' },
  c: { name: 'C', group: 'languages' },
  cplusplus: { name: 'C++', group: 'languages' },
  fastapi: { name: 'FastAPI', group: 'backend' },
  django: { name: 'Django', group: 'backend' },
  flask: { name: 'Flask', group: 'backend' },
  spring: { name: 'Spring Boot', group: 'backend' },
  grpc: { name: 'gRPC', group: 'backend' },
  postgresql: { name: 'PostgreSQL', group: 'backend' },
  sqlite: { name: 'SQLite', group: 'backend' },
  claude: { name: 'Claude', group: 'ai' },
  grokbot: { name: 'Grok Bot', group: 'ai' },
  gemini: { name: 'Gemini', group: 'ai' },
  huggingface: { name: 'Hugging Face', group: 'ai' },
  react: { name: 'React', group: 'web' },
  astro: { name: 'Astro', group: 'web' },
  tailwindcss: { name: 'Tailwind CSS', group: 'web' },
  bootstrap: { name: 'Bootstrap', group: 'web' },
  docker: { name: 'Docker', group: 'infra' },
  linux: { name: 'Linux', group: 'infra' },
  git: { name: 'Git', group: 'infra' },
  githubactions: { name: 'GitHub Actions', group: 'infra' },
  cloudflare: { name: 'Cloudflare', group: 'infra' },
  amazonwebservices: { name: 'AWS', group: 'infra' },
} satisfies Record<string, { name: string; group: Group }>;

export type TechId = keyof typeof stack;
export const techIds = Object.keys(stack) as TechId[];
