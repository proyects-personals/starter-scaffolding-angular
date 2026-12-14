/* Validador de workflows: sintaxis YAML, node 22 y nombres de job para el checklist del auto-pr. */
const fs = require('fs');
const path = require('path');
const YAML = require('yaml');

const dir = path.join(__dirname, '..', 'workflows');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'));
let failures = 0;

const jobNames = {};

for (const file of files) {
  const full = path.join(dir, file);
  try {
    const raw = fs.readFileSync(full, 'utf8');
    const doc = YAML.parse(raw);
    if (!doc || typeof doc !== 'object') throw new Error('empty or invalid document');
    if (!doc.jobs || Object.keys(doc.jobs).length === 0) throw new Error('no jobs defined');
    if (/node-version:\s*20\b/.test(raw)) {
      console.log(`  WARN ${file}: still uses node-version 20`);
      failures++;
    }
    for (const [jobId, job] of Object.entries(doc.jobs)) {
      jobNames[job.name || jobId] = file;
    }
    console.log(`OK   ${file} -> "${doc.name || file}" jobs: ${Object.keys(doc.jobs).join(', ')}`);
  } catch (e) {
    console.log(`FAIL ${file}: ${e.message}`);
    failures++;
  }
}

console.log('');
console.log('Job display names (auto-pr CI_CHECK_NAMES cross-check):');
for (const name of Object.keys(jobNames).sort()) {
  console.log(`  - "${name}" (${jobNames[name]})`);
}

const CHECK_NAMES = [
  'Compilación de producción',
  'ESLint y Prettier',
  'Type-check y Tests',
  'Security and Dependency Audit',
  'Validar mensajes de commit',
  'Detect and apply PR labels',
];
const missing = CHECK_NAMES.filter((n) => !jobNames[n]);
console.log('');
if (missing.length > 0) {
  console.log(`MISMATCH: CI_CHECK_NAMES sin job correspondiente: ${missing.join(', ')}`);
  failures++;
} else {
  console.log('MATCH: todos los CI_CHECK_NAMES tienen un job con ese nombre.');
}
process.exit(failures > 0 ? 1 : 0);
