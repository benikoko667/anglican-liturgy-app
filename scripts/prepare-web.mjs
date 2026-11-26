/**
 * Prépare le dossier web embarqué par Capacitor.
 *
 * Le projet est une application statique sans build : on copie uniquement les
 * fichiers réellement servis. Les sources PDF, les tests, la documentation et
 * node_modules ne doivent jamais entrer dans l'APK.
 */

import { cp, mkdir, rm } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const output = join(root, 'www');
const entries = [
  'index.html',
  'reset-cache.html',
  'manifest.json',
  'sw.js',
  'css',
  'js',
  'assets'
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const entry of entries) {
  await cp(join(root, entry), join(output, entry), { recursive: true });
}

console.log(`www/ préparé : ${entries.length} entrées copiées.`);
