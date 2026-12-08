// Minimal deterministic factory renderer: same spec -> same bytes, sorted manifest, zero timestamps.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sha256 = (text: string) => createHash('sha256').update(text).digest('hex');
const fill = (tpl: string, vars: Record<string, string | number>) => {
  const out = tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in vars ? String(vars[k]) : `{{${k}}}`));
  if (/\{\{\w+\}\}/.test(out)) throw new Error(`Unfilled placeholder in rendered output: ${out}`);
  return out;
};

export function renderCopy(specPath: string, outDir: string) {
  const spec = JSON.parse(readFileSync(specPath, 'utf8')) as Record<string, string | number>;
  const files: Record<string, string> = {
    'README.md': fill('# {{name}}\n\nOwner: {{owner}}\nPort: {{port}}\n', spec),
    'service.json': `${JSON.stringify({ name: spec.name, owner: spec.owner, port: spec.port }, null, 2)}\n`,
  };
  mkdirSync(outDir, { recursive: true });
  const entries = Object.keys(files).sort().map(path => {
    writeFileSync(join(outDir, path), files[path]!);
    return { path, sha256: sha256(files[path]!) };
  });
  const manifest = { files: entries };
  writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
}
