// Compila o backend em bin/ (o mesmo que executar.sh/executar.cmd fazem), de forma
// que funcione igual no Windows e no Linux, sem depender de `find` no shell.
import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

function fontesJava(pasta) {
  return readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const caminho = join(pasta, item.name);
    if (item.isDirectory()) return fontesJava(caminho);
    return item.name.endsWith('.java') ? [caminho] : [];
  });
}

const resultado = spawnSync('javac', ['-encoding', 'UTF-8', '-d', 'bin', ...fontesJava('src')], { stdio: 'inherit' });
process.exit(resultado.status ?? 1);
