import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = dirname(fileURLToPath(import.meta.url));
const paginas = {
  "index.html": readFileSync(join(raiz, "index.html")),
  "ceu/index.html": readFileSync(join(raiz, "ceu/index.html")),
  "trio/index.html": readFileSync(join(raiz, "trio/index.html")),
  "orbita/index.html": readFileSync(join(raiz, "orbita/index.html")),
  "verao/index.html": readFileSync(join(raiz, "verao/index.html")),
};

const porHost = {
  "vdspresente.vaidesorte.cc": "index.html",
  "vdspresente2.vaidesorte.cc": "ceu/index.html",
  "vdspresente3.vaidesorte.cc": "trio/index.html",
  "vdspresente4.vaidesorte.cc": "orbita/index.html",
  "vdspresente5.vaidesorte.cc": "verao/index.html",
};

const porCaminho = {
  "/": "index.html",
  "/ceu": "ceu/index.html",
  "/ceu/": "ceu/index.html",
  "/trio": "trio/index.html",
  "/trio/": "trio/index.html",
  "/orbita": "orbita/index.html",
  "/orbita/": "orbita/index.html",
  "/verao": "verao/index.html",
  "/verao/": "verao/index.html",
};

const cabecalhos = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "public, max-age=300",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
};

function hostDe(req) {
  return String(req.headers.host || "")
    .split(":")[0]
    .trim()
    .toLowerCase();
}

const porta = Number(process.env.PORT) || 8788;

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/health" && req.method === "GET") {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" });
    res.end("ok");
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }

  const arquivo = porHost[hostDe(req)] && (url.pathname === "/" || url.pathname === "")
    ? porHost[hostDe(req)]
    : porCaminho[url.pathname];

  if (!arquivo) {
    res.writeHead(404).end();
    return;
  }

  res.writeHead(200, cabecalhos);
  res.end(req.method === "HEAD" ? undefined : paginas[arquivo]);
}).listen(porta, "0.0.0.0", () => {
  console.log(`Landings em http://0.0.0.0:${porta}`);
});
