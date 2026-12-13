#!/usr/bin/env node
// Uruchomienie lokalne: sprawdza wymagania komputera, przygotowuje zasoby lokalne tego folderu
// i uruchamia aplikację. Używa zmiennych PORT (domyślnie 3000) i HOST (domyślnie 127.0.0.1).
import { spawn, spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function wersja(program, argumenty) {
  const wynik = spawnSync(program, argumenty, { encoding: "utf8" });
  if (wynik.error || wynik.status !== 0) return null;
  return (wynik.stdout || wynik.stderr).trim().split("\n")[0];
}

// 1. Wymagania komputera (sekcja „Wymagania komputera” w context/foundation/start.md).
const braki = [];
const wymagania = [
  ["git", ["--version"], "zabezpieczenia projektu i commity"],
  ["python3", ["--version"], "zabezpieczenia projektu"],
  ["gitleaks", ["version"], "skan sekretów w poleceniu sprawdzającym (np. brew install gitleaks)"],
  ["npm", ["--version"], "menedżer pakietów (przychodzi z Node.js 22)"],
];
for (const [program, argumenty, po_co] of wymagania) {
  if (!wersja(program, argumenty)) braki.push(`- brak programu ${program}: ${po_co}`);
}
const nodeGlowna = Number(process.versions.node.split(".")[0]);
if (nodeGlowna !== 22) {
  braki.push(`- potrzebny Node.js 22 (jest ${process.versions.node}); wpis w mise.toml: mise install`);
}
if (braki.length > 0) {
  console.error("Brakuje wymagań komputera:\n" + braki.join("\n"));
  process.exit(1);
}

// 2. Zależności projektu.
const zaleznosci = spawnSync(process.execPath, [path.join(root, "scripts", "zaleznosci.mjs")], { stdio: "inherit" });
if (zaleznosci.status !== 0) process.exit(zaleznosci.status ?? 1);

// 3. Zasoby lokalne z nazwą z folderu roboczego: kopia kodu w innym folderze ma własne dane.
const skrot = createHash("sha1").update(root).digest("hex").slice(0, 8);
const folderDanych = path.join(root, ".lokalne", skrot);
mkdirSync(folderDanych, { recursive: true });
const plikTokenu = path.join(folderDanych, "lista-token");
if (!existsSync(plikTokenu)) {
  writeFileSync(plikTokenu, randomBytes(32).toString("hex") + "\n");
  chmodSync(plikTokenu, 0o600);
}
const srodowisko = {
  ...process.env,
  DATABASE_FILE: process.env.DATABASE_FILE ?? path.join(folderDanych, "zapisy.sqlite"),
  LISTA_TOKEN: process.env.LISTA_TOKEN ?? readFileSync(plikTokenu, "utf8").trim(),
};

// 4. Port i adres. Usług pomocniczych nie ma: baza to plik SQLite.
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);

function wolny(portDoSprawdzenia) {
  return new Promise((resolve, reject) => {
    const serwer = net.createServer();
    serwer.once("error", (blad) => (blad.code === "EADDRINUSE" ? resolve(false) : reject(blad)));
    serwer.once("listening", () => serwer.close(() => resolve(true)));
    serwer.listen(portDoSprawdzenia, host);
  });
}

function ktoZajmuje(portZajety) {
  const lsof = spawnSync("lsof", ["-ti", `tcp:${portZajety}`, "-sTCP:LISTEN"], { encoding: "utf8" });
  if (lsof.status === 0 && lsof.stdout.trim()) return lsof.stdout.trim().split("\n")[0];
  const ss = spawnSync("ss", ["-ltnpH", `sport = :${portZajety}`], { encoding: "utf8" });
  const trafienie = /pid=(\d+)/.exec(ss.stdout ?? "");
  return trafienie ? trafienie[1] : null;
}

if (!(await wolny(port))) {
  let inny = port + 1;
  while (inny < port + 50 && !(await wolny(inny))) inny += 1;
  const pid = ktoZajmuje(port);
  console.error(`Port ${port} na ${host} jest zajęty${pid ? ` przez proces ${pid}` : ""} (zapewne inny projekt).`);
  if (pid) console.error(`Zwolnij go:  kill ${pid}`);
  console.error(`Albo użyj innego portu:  PORT=${inny} npm run lokalnie`);
  process.exit(1);
}

console.log(`Warsztaty Glina: http://${host}:${port} (dane lokalne: ${path.relative(root, folderDanych)})`);
const next = path.join(root, "node_modules", ".bin", "next");
const dziecko = spawn(next, ["dev", "-H", host, "-p", String(port)], { cwd: root, env: srodowisko, stdio: "inherit" });
for (const sygnal of ["SIGINT", "SIGTERM"]) process.on(sygnal, () => dziecko.kill(sygnal));
dziecko.on("exit", (kod, sygnal) => process.exit(kod ?? (sygnal ? 1 : 0)));
