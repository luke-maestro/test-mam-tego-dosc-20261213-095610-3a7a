#!/usr/bin/env node
// Instaluje zależności (npm ci), gdy ich brak albo package-lock.json jest nowszy niż node_modules.
// Dzięki temu świeży klon przechodzi polecenie sprawdzające i testy bez plików z innego komputera.
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lock = path.join(root, "package-lock.json");
const marker = path.join(root, "node_modules", ".package-lock.json");

const aktualne = existsSync(marker) && statSync(marker).mtimeMs >= statSync(lock).mtimeMs;
if (aktualne) {
  process.exit(0);
}

console.log("Instaluję zależności (npm ci)...");
const wynik = spawnSync("npm", ["ci", "--no-audit", "--no-fund"], { cwd: root, stdio: "inherit" });
process.exit(wynik.status ?? 1);
