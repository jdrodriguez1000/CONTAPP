import { readFile } from "node:fs/promises";
import { createServer, type IncomingHttpHeaders, type ServerResponse } from "node:http";
import type { AddressInfo, Socket } from "node:net";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// The server of the tests of F-009 (plan VS-006 §3 "Convenciones" and §5.3). The network is
// cut here and not with the tools of Playwright, which do not see what a service worker asks
// for in WebKit (L-121). It sees everything that reaches the network. Not a spec file.

type Network = "online" | "down" | "silent";

export type SeenRequest = {
  method: string;
  path: string;
  headers: Record<string, string>;
  body: string;
};

export type AppServer = {
  url: string;
  setNetwork(mode: Network): void;
  publishVersion(version: 1 | 2): void;
  requests: SeenRequest[];
  close(): Promise<void>;
};

type Answer = { status: number; headers: Record<string, string>; body: Buffer };

const DIST = fileURLToPath(new URL("../../dist", import.meta.url));

const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json",
};

const NOT_FOUND: Answer = {
  status: 404,
  headers: { "Content-Type": "text/plain", "Cache-Control": "no-cache" },
  body: Buffer.from("not found"),
};

// The marks that only the test sees, so two published versions can be told apart (TC-128).
// In version 2 every file of /assets/ has another name, as in a real deployment.
function marked(path: string, content: Buffer, version: 1 | 2): Buffer {
  const type = extname(path);
  const isAsset = path.startsWith("/assets/");
  if (type !== ".html" && type !== ".css" && !(type === ".js" && isAsset)) return content;
  let text = content.toString("utf8");
  if (version === 2) text = text.replaceAll("/assets/", "/assets/v2-");
  if (type === ".html") {
    if (!text.includes("</head>")) throw new Error(`no </head> in ${path}`);
    text = text.replace("</head>", `<meta name="test-version" content="${version}"></head>`);
  } else if (type === ".css") {
    text += `\n:root{--test-version:"${version}"}\n`;
  } else {
    text += `\n;document.documentElement.dataset.testVersion="${version}";\n`;
  }
  return Buffer.from(text, "utf8");
}

// The name of the file of dist/ behind an address; null when that version does not have it.
function fileOf(path: string, version: 1 | 2): string | null {
  if (path === "/") return "/index.html";
  if (version === 1 || !path.startsWith("/assets/")) return path;
  return path.startsWith("/assets/v2-") ? path.replace("/assets/v2-", "/assets/") : null;
}

async function fromDist(address: string, version: 1 | 2): Promise<Answer> {
  const path = decodeURIComponent(new URL(address, "http://localhost").pathname);
  const name = fileOf(path, version);
  if (name === null) return NOT_FOUND;
  const file = resolve(DIST, `.${name}`);
  if (!file.startsWith(DIST + sep)) return NOT_FOUND;
  const content = await readFile(file).catch(() => null);
  if (content === null) return NOT_FOUND;
  return {
    status: 200,
    headers: {
      "Content-Type": TYPES[extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-cache",
    },
    body: marked(name, content, version),
  };
}

const NOT_FORWARDED = ["host", "connection", "keep-alive", "content-length", "transfer-encoding"];
const NOT_RETURNED = ["content-encoding", "content-length", "transfer-encoding"];

function oneValueEach(headers: IncomingHttpHeaders): Record<string, string> {
  return Object.fromEntries(
    Object.entries(headers).map(([name, value]) => [name, [value ?? ""].flat().join(", ")]),
  );
}

// Passes the request to a published address and returns its answer as it is (P-9).
async function fromUpstream(upstream: string, seen: SeenRequest, body: Buffer): Promise<Answer> {
  const headers = Object.entries(seen.headers).filter(([name]) => !NOT_FORWARDED.includes(name));
  const response = await fetch(new URL(seen.path, upstream), {
    method: seen.method,
    headers: Object.fromEntries(headers),
    body: ["GET", "HEAD"].includes(seen.method) ? undefined : new Uint8Array(body),
    redirect: "manual",
  });
  return {
    status: response.status,
    headers: Object.fromEntries(
      [...response.headers].filter(([name]) => !NOT_RETURNED.includes(name)),
    ),
    body: Buffer.from(await response.arrayBuffer()),
  };
}

function send(response: ServerResponse, answer: Answer) {
  response.writeHead(answer.status, answer.headers);
  response.end(answer.body);
}

export async function startAppServer(options: { upstream?: string } = {}): Promise<AppServer> {
  const { upstream } = options;
  let network: Network = "online";
  let version: 1 | 2 = 1;
  const requests: SeenRequest[] = [];
  const sockets = new Set<Socket>();

  const server = createServer((request, response) => {
    const seen: SeenRequest = {
      method: request.method ?? "",
      path: request.url ?? "",
      headers: oneValueEach(request.headers),
      body: "",
    };
    requests.push(seen);
    const chunks: Buffer[] = [];
    request.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
      seen.body = Buffer.concat(chunks).toString("utf8");
    });
    request.on("end", () => {
      // A network that does not answer: the request stays open, with no answer ever.
      if (network !== "online") return;
      const answer = upstream
        ? fromUpstream(upstream, seen, Buffer.concat(chunks))
        : fromDist(seen.path, version);
      answer.then(
        (ready) => {
          if (network === "online") send(response, ready);
        },
        () => response.destroy(),
      );
    });
  });
  server.on("connection", (socket) => {
    if (network === "down") {
      socket.destroy();
      return;
    }
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });
  const cutAll = () => sockets.forEach((socket) => socket.destroy());

  await new Promise<void>((listening) => server.listen(0, "localhost", listening));
  const { port } = server.address() as AddressInfo;

  return {
    url: `http://localhost:${port}/`,
    requests,
    setNetwork(mode) {
      network = mode;
      // As in airplane mode: the open connections are cut too, not only the new ones.
      if (mode === "down") cutAll();
    },
    publishVersion(published) {
      if (upstream) throw new Error("publishVersion only serves the files of dist/");
      version = published;
    },
    async close() {
      const closed = new Promise<void>((done) => server.close(() => done()));
      cutAll();
      await closed;
    },
  };
}
