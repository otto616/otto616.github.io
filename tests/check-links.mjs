// Checks that every internal link, file and #anchor in dist/ exists. Run after the build.
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const SITE = 'https://otto616.github.io';
const problems = [];

function fileFor(path) {
  const file = join(dist, decodeURIComponent(path));
  return existsSync(file) && statSync(file).isDirectory() ? join(file, 'index.html') : file;
}

for (const page of globSync(`${dist}/**/*.html`)) {
  const html = readFileSync(page, 'utf8');
  const srcsets = [...html.matchAll(/srcset="([^"]+)"/g)].flatMap(([, set]) => set.split(',').map((s) => s.trim().split(' ')[0]));
  const targets = [...html.matchAll(/(?:href="|src="|content="(?=http))([^"]+)"/g)].map(([, target]) => target).concat(srcsets);

  for (const target of new Set(targets)) {
    const internal = target.startsWith(SITE) ? target.slice(SITE.length) || '/' : target;
    if (!/^[/#](?!\/)/.test(internal)) continue;
    const [path, anchor] = internal.split('#');
    const file = path ? fileFor(path) : page;
    if (!existsSync(file)) problems.push(`${page}: ${target} does not exist`);
    else if (anchor && !readFileSync(file, 'utf8').includes(`id="${anchor}"`)) problems.push(`${page}: no id "${anchor}"`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('All internal links work.');
