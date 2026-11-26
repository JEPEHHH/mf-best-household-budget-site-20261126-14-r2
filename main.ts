// Hand-in program for the household budget site.
// Node 22, standard library only. It stages app/ and screenshots/ from this
// repository into the output directory, then writes dossier.json with the
// vendored kit library. No network, no secrets, no build step: two runs write
// exactly the same bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Published scorer caps, repeated here so a local run fails early.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function countTree(dir) {
  let files = 0;
  let bytes = 0;
  const walk = (path) => {
    for (const name of readdirSync(path)) {
      const full = join(path, name);
      const info = statSync(full);
      files += 1;
      if (info.isDirectory()) walk(full);
      else bytes += info.size;
    }
  };
  walk(dir);
  return { files, bytes };
}

function stage(from, to) {
  if (!existsSync(from)) return false;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  return true;
}

mkdirSync(out, { recursive: true });
if (!stage(join(here, 'app'), join(out, 'app'))) {
  throw new Error('app/ is missing: there is no site to hand in');
}
if (!stage(join(here, 'screenshots'), join(out, 'screenshots'))) {
  throw new Error('screenshots/ is missing: the judge needs real renders');
}

const size = countTree(join(out, 'app'));
if (size.files > caps.app_max_files || size.bytes > caps.app_max_bytes) {
  throw new Error(`app/ over the scorer caps: ${size.files} entries, ${size.bytes} bytes`);
}

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
process.stdout.write(`hand-in ready: ${size.files} app entries, ${size.bytes} bytes, dossier ${dossier.byteLength} bytes\n`);
