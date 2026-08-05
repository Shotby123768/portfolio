// Com `output: "standalone"`, o Next gera .next/standalone/server.js mas NÃO copia
// os assets estáticos para lá — isso fica a cargo do deploy (normalmente o Dockerfile).
// Este script faz a cópia para que `npm start` funcione localmente também.
import { cp, access } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const standalone = join(root, ".next", "standalone");

try {
  await access(standalone);
} catch {
  console.log("postbuild: .next/standalone não existe, nada a copiar.");
  process.exit(0);
}

await cp(join(root, ".next", "static"), join(standalone, ".next", "static"), {
  recursive: true,
});
await cp(join(root, "public"), join(standalone, "public"), { recursive: true });

console.log("postbuild: static e public copiados para .next/standalone.");
