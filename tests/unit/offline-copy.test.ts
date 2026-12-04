// Acceptance unit tests of F-009, steps P-4 and P-5 (appFilesIn, saveCopy and pickOpening
// without a time limit; plan VS-006 §5.2). Written from the plan, before the code exists.
import { createHash } from "node:crypto";
import { afterEach, describe, expect, test, vi } from "vitest";
import { appFilesIn, COPY_PREFIX, pickOpening, saveCopy } from "../../src/offlineCopy";

// A page like the published one, with letters that are not ASCII.
const FILES = [
  "/manifest.webmanifest",
  "/apple-touch-icon.png",
  "/assets/index-AbC123.js",
  "/assets/index-XyZ789.css",
];
const HTML = `<!doctype html>
<html lang="es-CO">
  <head>
    <title>Contapp</title>
    <link rel="manifest" href="${FILES[0]}" />
    <link rel="apple-touch-icon" href="${FILES[1]}" />
    <script type="module" crossorigin src="${FILES[2]}"></script>
    <link rel="stylesheet" crossorigin href="${FILES[3]}">
  </head>
  <body><p>N\u{00FA}meros, ni\u{00F1}o \u{1F60A}</p></body>
</html>
`;
const OTHER_HTML = HTML.replace("index-AbC123", "index-NeW456");

// The name of the copy of a page, as the contract says it (plan §5.2), worked out here.
const copyName = (html: string) =>
  `contapp-${createHash("sha256").update(html, "utf8").digest("hex").slice(0, 16)}`;

describe("TC-125 — appFilesIn: the files of the app that a page names (CA-72, C-010)", () => {
  test("TC-125 — gives the paths of src and href, in the order they appear", () => {
    expect(appFilesIn(HTML)).toEqual(FILES);
  });

  test("TC-125 — keeps the order of appearance when src and href are mixed", () => {
    const html = '<img src="/z.png"><a href="/m.css">x</a><script src="/a.js"></script>';

    expect(appFilesIn(html)).toEqual(["/z.png", "/m.css", "/a.js"]);
  });

  test("TC-125 — gives each path once", () => {
    const html = '<link href="/a.css"><link href="/b.js"><script src="/b.js"></script><a href="/a.css">';

    expect(appFilesIn(html)).toEqual(["/a.css", "/b.js"]);
  });

  test('TC-125 — leaves out "/" alone, and keeps the shortest path after it', () => {
    expect(appFilesIn('<a href="/">home</a><img src="/a">')).toEqual(["/a"]);
  });

  test.each([
    ["a full address with https", '<script src="https://other.example/x.js"></script>'],
    ["a full address with http", '<a href="http://other.example/">x</a>'],
    ["an address that starts with two slashes", '<script src="//other.example/x.js"></script>'],
    ["a data: address", '<img src="data:image/png;base64,AAAA">'],
    ["an anchor", '<a href="#top">x</a>'],
    ["a relative path", '<img src="assets/x.png">'],
    ["a relative path with a dot", '<img src="./x.png"><img src="../y.png">'],
    ["an empty value", '<a href="">x</a>'],
    ["a path in another attribute", '<meta property="x" content="/x.png">'],
    ["a path in single quotes", "<img src='/x.png'>"],
    ["a path written as text", "<p>/x.png</p>"],
  ])("TC-125 — ignores %s", (_what, ignored) => {
    expect(appFilesIn(`${ignored}<img src="/kept.png">`)).toEqual(["/kept.png"]);
  });

  test.each([
    ["an empty page", ""],
    ["a page that names nothing", "<!doctype html><p>hola</p>"],
    ["a page cut in the middle of a path", '<img src="/x.png'],
  ])("TC-125 — gives an empty list for %s, without throwing", (_what, html) => {
    expect(appFilesIn(html)).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// A storage of caches in memory. It writes down what is asked of it.

const keyOf = (request: RequestInfo | URL) =>
  typeof request === "string"
    ? request
    : new URL(request instanceof URL ? request.href : request.url).pathname;

class FakeCache {
  entries = new Map<string, Response>();

  constructor(
    private name: string,
    private storage: FakeStorage,
  ) {}

  async match(request: RequestInfo | URL) {
    return this.entries.get(keyOf(request))?.clone();
  }

  async addAll(requests: Array<RequestInfo | URL>) {
    const paths = requests.map(keyOf);
    this.storage.log.push(`addAll ${this.name} ${paths.join(" ")}`);
    // As the real one: all of them or none.
    if (this.storage.addAllFails) throw this.storage.addAllFails;
    for (const path of paths) this.entries.set(path, new Response(`file ${path}`));
  }

  async add(request: RequestInfo | URL) {
    this.storage.log.push(`add ${this.name} ${keyOf(request)}`);
    if (this.storage.addAllFails) throw this.storage.addAllFails;
    this.entries.set(keyOf(request), new Response(`file ${keyOf(request)}`));
  }

  async put(request: RequestInfo | URL, response: Response) {
    this.storage.log.push(`put ${this.name} ${keyOf(request)}`);
    this.entries.set(keyOf(request), response);
  }

  async keys() {
    return [...this.entries.keys()].map((path) => new Request(`https://app.example${path}`));
  }

  async delete(request: RequestInfo | URL) {
    return this.entries.delete(keyOf(request));
  }
}

class FakeStorage {
  caches = new Map<string, FakeCache>();
  log: string[] = [];
  addAllFails: Error | null = null;

  async open(name: string) {
    const cache = this.caches.get(name) ?? new FakeCache(name, this);
    this.caches.set(name, cache);
    return cache;
  }

  async has(name: string) {
    return this.caches.has(name);
  }

  async delete(name: string) {
    this.log.push(`delete ${name}`);
    return this.caches.delete(name);
  }

  async keys() {
    return [...this.caches.keys()];
  }

  async match(request: RequestInfo | URL, options?: { cacheName?: string }) {
    for (const [name, cache] of this.caches) {
      if (options?.cacheName && options.cacheName !== name) continue;
      const found = await cache.match(request);
      if (found) return found;
    }
    return undefined;
  }

  // A copy that was already there before the call under test.
  async seed(name: string, paths: string[]) {
    const cache = await this.open(name);
    for (const path of paths) cache.entries.set(path, new Response(`old ${path}`));
  }

  pathsOf(name: string) {
    return [...(this.caches.get(name)?.entries.keys() ?? [])];
  }

  asCacheStorage() {
    return this as unknown as CacheStorage;
  }
}

const OLD_COPY = "contapp-0000000000000000";
const OLD_PATHS = ["/assets/old.js", "/"];

describe("TC-125 — saveCopy: the copy of one version, whole or nothing (CA-72, C-010)", () => {
  test('TC-125 — COPY_PREFIX is "contapp-"', () => {
    expect(COPY_PREFIX).toBe("contapp-");
  });

  test("TC-125 — names the copy with the first 16 hex digits of the SHA-256 of the page in UTF-8", async () => {
    const storage = new FakeStorage();

    await saveCopy(HTML, storage.asCacheStorage());

    expect(await storage.keys()).toEqual([copyName(HTML)]);
    expect(copyName(HTML)).toMatch(/^contapp-[0-9a-f]{16}$/);
  });

  test("TC-125 — two different pages go to two different names", async () => {
    const storage = new FakeStorage();

    await saveCopy(HTML, storage.asCacheStorage());
    await saveCopy(OTHER_HTML, storage.asCacheStorage());

    expect(copyName(OTHER_HTML)).not.toBe(copyName(HTML));
    expect(storage.pathsOf(copyName(OTHER_HTML))).toContain("/");
  });

  test('TC-125 — asks for all the files the page names at once, and only at the end puts "/"', async () => {
    const storage = new FakeStorage();

    await saveCopy(HTML, storage.asCacheStorage());

    const name = copyName(HTML);
    expect(storage.log).toEqual([`addAll ${name} ${FILES.join(" ")}`, `put ${name} /`]);
    expect(storage.pathsOf(name).sort()).toEqual(["/", ...FILES].sort());
  });

  test('TC-125 — the "/" of the copy is that page, as HTML in UTF-8', async () => {
    const storage = new FakeStorage();

    await saveCopy(HTML, storage.asCacheStorage());

    const root = (await storage.match("/", { cacheName: copyName(HTML) }))!;
    expect(root.status).toBe(200);
    expect(root.headers.get("Content-Type")).toBe("text/html; charset=utf-8");
    expect(await root.text()).toBe(HTML);
  });

  test('TC-125 — does nothing, and asks for no file, if that copy already has "/"', async () => {
    const storage = new FakeStorage();
    await storage.seed(copyName(HTML), ["/"]);

    await saveCopy(HTML, storage.asCacheStorage());

    expect(storage.log).toEqual([]);
    expect(await (await storage.match("/"))!.text()).toBe("old /");
  });

  test('TC-125 — completes a copy that was left without "/"', async () => {
    const storage = new FakeStorage();
    await storage.seed(copyName(HTML), [FILES[2]]);

    await saveCopy(HTML, storage.asCacheStorage());

    expect(storage.pathsOf(copyName(HTML)).sort()).toEqual(["/", ...FILES].sort());
    expect(await (await storage.match("/"))!.text()).toBe(HTML);
  });

  test("TC-125 — if a file cannot be had, the new copy is removed, the old one stays whole and the same error comes out", async () => {
    const storage = new FakeStorage();
    await storage.seed(OLD_COPY, OLD_PATHS);
    const failure = new TypeError("a file could not be fetched");
    storage.addAllFails = failure;

    await expect(saveCopy(HTML, storage.asCacheStorage())).rejects.toBe(failure);

    expect(await storage.keys()).toEqual([OLD_COPY]);
    expect(storage.pathsOf(OLD_COPY)).toEqual(OLD_PATHS);
    expect(storage.log.filter((line) => line.startsWith("put "))).toEqual([]);
  });

  test("TC-125 — if a file cannot be had and there was no copy, nothing is left", async () => {
    const storage = new FakeStorage();
    storage.addAllFails = new TypeError("a file could not be fetched");

    await expect(saveCopy(HTML, storage.asCacheStorage())).rejects.toThrow(
      "a file could not be fetched",
    );

    expect(await storage.keys()).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// pickOpening, rules 1 to 3 (the time limit arrives in P-7).

const page = (body: string, status = 200) => new Response(body, { status });

const copyOf = (response: Response | undefined) => vi.fn(async () => response);

describe("TC-122 — pickOpening: with what the app opens (CA-70)", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test.each([200, 204, 299])(
    "TC-122 — an answer of the network with status %i opens it, and the copy is not read",
    async (status) => {
      const fresh = new Response(null, { status });
      const readCopy = copyOf(page("copy"));

      const opening = await pickOpening(Promise.resolve(fresh), readCopy);

      expect(opening.response).toBe(fresh);
      expect(opening.fromNetwork).toBe(true);
      expect(readCopy).not.toHaveBeenCalled();
    },
  );

  test("TC-122 — a network that fails opens the copy", async () => {
    const copy = page("copy");
    const readCopy = copyOf(copy);

    const opening = await pickOpening(Promise.reject(new TypeError("no network")), readCopy);

    expect(opening.response).toBe(copy);
    expect(opening.fromNetwork).toBe(false);
    expect(readCopy).toHaveBeenCalledTimes(1);
  });

  test.each([300, 404, 500])(
    "TC-122 — an answer of the network with status %i, not ok, opens the copy",
    async (status) => {
      const copy = page("copy");

      const opening = await pickOpening(Promise.resolve(page("bad", status)), copyOf(copy));

      expect(opening.response).toBe(copy);
      expect(opening.fromNetwork).toBe(false);
    },
  );

  test("TC-122 — without a time limit, a slow network is waited for and the copy is not read", async () => {
    vi.useFakeTimers();
    const fresh = page("fresh");
    const network = new Promise<Response>((answer) => setTimeout(() => answer(fresh), 60_000));
    const readCopy = copyOf(page("copy"));
    let settled = false;
    const opening = pickOpening(network, readCopy);
    void opening.then(() => (settled = true));

    await vi.advanceTimersByTimeAsync(59_999);
    expect(settled, "settled before the network answers").toBe(false);
    expect(readCopy).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);

    expect((await opening).response).toBe(fresh);
    expect((await opening).fromNetwork).toBe(true);
    expect(readCopy).not.toHaveBeenCalled();
  });
});

describe("TC-123 — pickOpening without a copy: never opened with internet (CA-70)", () => {
  test("TC-123 — a network that fails and no copy: it is rejected with the error of the network", async () => {
    const failure = new TypeError("no network");
    const readCopy = copyOf(undefined);

    await expect(pickOpening(Promise.reject(failure), readCopy)).rejects.toBe(failure);

    expect(readCopy).toHaveBeenCalled();
  });

  test.each([404, 500])(
    "TC-123 — an answer with status %i and no copy: that answer comes out, as from the network",
    async (status) => {
      const bad = page("bad", status);
      const readCopy = copyOf(undefined);

      const opening = await pickOpening(Promise.resolve(bad), readCopy);

      expect(opening.response).toBe(bad);
      expect(opening.fromNetwork).toBe(true);
      expect(readCopy).toHaveBeenCalled();
    },
  );

  test("TC-123 — an answer that is ok and no copy: it opens from the network", async () => {
    const fresh = page("fresh");

    const opening = await pickOpening(Promise.resolve(fresh), copyOf(undefined));

    expect(opening).toEqual({ response: fresh, fromNetwork: true });
  });
});
