// Comprueba el contenido del portfolio y la página ya pintada en Chrome.
// Uso: node check.mjs   → código 0 si todo bien, 1 si falta algo.
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const dir = dirname(fileURLToPath(import.meta.url));
const problems = [];
const fail = (msg) => problems.push(msg);
const finish = () => {
  if (problems.length) {
    console.error(`FALLO (${problems.length}):\n- ` + problems.join('\n- '));
    process.exit(1);
  }
};

// ---------- 1. Datos ----------
const dataPath = join(dir, 'data.js');
if (!existsSync(dataPath)) { fail('no existe portfolio/data.js'); finish(); }
const ctx = { window: {} };
vm.runInNewContext(readFileSync(dataPath, 'utf8'), ctx);
const P = ctx.window.PORTFOLIO;
if (!P) { fail('data.js no define window.PORTFOLIO'); finish(); }

const SKILLS = {
  'Frontend': ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React / React Native (Expo)'],
  'Backend': ['Node.js', 'PHP', 'Java'],
  'Bases de datos': ['SQL / MySQL', 'Firebase'],
  'Herramientas': ['Git y GitHub', 'GitHub Actions', 'Linux', 'VS Code', 'Figma', 'Herramientas de IA'],
};
const ALL_SKILLS = Object.values(SKILLS).flat();
const groups = (P.skills || []).map((g) => g.group);
if (JSON.stringify(groups) !== JSON.stringify(Object.keys(SKILLS))) fail(`grupos de skills: ${groups.join(', ')}`);
for (const g of P.skills || []) {
  const names = g.items.map((i) => i.name);
  if (JSON.stringify(names) !== JSON.stringify(SKILLS[g.group])) fail(`skills de ${g.group}: ${names.join(', ')}`);
  for (const i of g.items) if (!i.note || !i.note.trim()) fail(`skill sin descripción: ${i.name}`);
}
const C = P.contact || {};
const expect = (label, got, want) => { if (got !== want) fail(`${label}: "${got}" ≠ "${want}"`); };
expect('email', C.email, 'jduboscq03@gmail.com');
expect('teléfono', C.phone, '+34 664 394 378');
expect('github', C.github, 'https://github.com/JADM03');
expect('linkedin', C.linkedin, 'https://www.linkedin.com/in/joaquinduboscq');
expect('cv', C.cv, 'Joaquin-Duboscq-CV.pdf');
expect('repo', P.project && P.project.repo, 'https://github.com/JADM03/GameFeed');
expect('nombre', P.profile && P.profile.name, 'Joaquín Alejandro Duboscq Martínez');
for (const f of ['retrato.jpg', 'Joaquin-Duboscq-CV.pdf', 'index.html', 'main.js', 'styles.css']) {
  if (!existsSync(join(dir, f))) fail(`no existe portfolio/${f}`);
}
finish();

// ---------- 2. Página pintada ----------
const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
];
const browser = browsers.find(existsSync);
if (!browser) { fail('no encuentro Chrome ni Edge'); finish(); }
const url = pathToFileURL(join(dir, 'index.html')).href;
const dump = (extra = []) => execFileSync(browser, [
  '--headless', '--disable-gpu', '--virtual-time-budget=6000', ...extra, '--dump-dom', url,
], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] });

const dom = dump();
const mustHave = [
  'id="ficha"', 'id="habilidades"', 'id="proyecto"', 'id="sobre-mi"', 'id="contacto"',
  ...ALL_SKILLS.map((s) => s.replace('&', '&amp;')),
  'GameFeed', 'Universidad de Palermo', 'DigitechFP', 'THAIMUN', 'PANAMUN', 'Ecuador',
  'Habilidades', 'Proyecto', 'Sobre mí', 'Contacto',
  'href="mailto:jduboscq03@gmail.com"', 'href="Joaquin-Duboscq-CV.pdf"',
  'href="https://www.linkedin.com/in/joaquinduboscq"', 'href="https://github.com/JADM03/GameFeed"',
];
for (const t of mustHave) if (!dom.includes(t)) fail(`falta en la página: ${t}`);

const visibleText = dom.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').toLowerCase();
for (const banned of ['dark souls', 'fromsoftware', 'elden', 'hollow', 'estus', 'bonfire', 'hoguera']) {
  if (visibleText.includes(banned)) fail(`término prohibido en la página: "${banned}"`);
}

// ---------- 3. Efectos (Task 2) ----------
if (process.env.SKIP_EFFECTS !== '1') {
  if (!dom.includes('id="intro"')) fail('falta id="intro"');
  if (!/id="intro"[\s\S]*?Joaquín Duboscq[\s\S]*?<\/div>/.test(dom)) fail('la intro no muestra el nombre');
  if (!/<button[^>]*>[^<]*Saltar/.test(dom)) fail('falta el botón "Saltar"');
  if (/has muerto|you died/i.test(dom)) fail('la intro no debe copiar textos de otro juego');
  if (/crea tu personaje/i.test(dom)) fail('"Crea tu personaje" debería estar eliminado');
  if (!dom.includes('id="brasas"')) fail('falta id="brasas"');
  const reduced = dump(['--force-prefers-reduced-motion']);
  if (!/id="intro"[^>]*\bhidden\b|\bhidden\b[^>]*id="intro"/.test(reduced)) fail('con movimiento reducido la intro no está oculta (hidden)');
  if (!/id="brasas"[^>]*\bhidden\b|\bhidden\b[^>]*id="brasas"/.test(reduced)) fail('con movimiento reducido las brasas no están ocultas (hidden)');
}

finish();
console.log(`OK: datos correctos (${ALL_SKILLS.length} tecnologías), página pintada con todas las secciones${process.env.SKIP_EFFECTS === '1' ? '' : ' y efectos'}.`);
