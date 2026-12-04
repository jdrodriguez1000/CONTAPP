// Acceptance unit tests of F-009, steps P-4, P-5, P-7 and P-8 (appFilesIn, saveCopy and
// pickOpening; plan VS-006 §5.2). Written from the plan, before the code of each step exists.
import { createHash } from "node:crypto";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  appFilesIn,
  COPY_PREFIX,
  NETWORK_WAIT_MS,
  pickOpening,
  saveCopy,
} from "../../src/offlineCopy";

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
// saveCopy, P-8: when the copy of the new version is complete, the other copies go away.

const THIRD_HTML = HTML.replace("index-AbC123", "index-ThI789");
const OTHER_OLD_COPY = "contapp-ffffffffffffffff";
// Caches whose name does not start with "contapp-", however much it looks like it.
const NOT_COPIES = ["other", "contapp", "Contapp-0000000000000000", "my-contapp-1"];

describe("TC-128 — saveCopy: a new version replaces the whole copy (CA-75, C-017)", () => {
  test('TC-128 — the old copy is removed, and only after the new one is complete with its "/"', async () => {
    const storage = new FakeStorage();
    await storage.seed(OLD_COPY, OLD_PATHS);

    await saveCopy(HTML, storage.asCacheStorage());

    const name = copyName(HTML);
    expect(await storage.keys()).toEqual([name]);
    expect(storage.pathsOf(name).sort()).toEqual(["/", ...FILES].sort());
    expect(storage.log).toEqual([
      `addAll ${name} ${FILES.join(" ")}`,
      `put ${name} /`,
      `delete ${OLD_COPY}`,
    ]);
  });

  test("TC-128 — every other copy is removed, also one that was left halfway", async () => {
    const storage = new FakeStorage();
    await storage.seed(OLD_COPY, OLD_PATHS);
    await storage.seed(OTHER_OLD_COPY, ["/assets/half.js"]);

    await saveCopy(HTML, storage.asCacheStorage());

    expect(await storage.keys()).toEqual([copyName(HTML)]);
  });

  test('TC-128 — caches whose name does not start with "contapp-" are not touched', async () => {
    const storage = new FakeStorage();
    for (const name of NOT_COPIES) await storage.seed(name, ["/kept"]);
    await storage.seed(OLD_COPY, OLD_PATHS);

    await saveCopy(HTML, storage.asCacheStorage());

    expect((await storage.keys()).sort()).toEqual([...NOT_COPIES, copyName(HTML)].sort());
    for (const name of NOT_COPIES) expect(storage.pathsOf(name), name).toEqual(["/kept"]);
  });

  test("TC-128 — one version after another, and back to the first: always only the last one, whole", async () => {
    const storage = new FakeStorage();

    for (const html of [HTML, OTHER_HTML, THIRD_HTML, HTML]) {
      await saveCopy(html, storage.asCacheStorage());

      expect(await storage.keys()).toEqual([copyName(html)]);
      expect(storage.pathsOf(copyName(html))).toContain("/");
      expect(await (await storage.match("/"))!.text()).toBe(html);
    }
  });

  test("TC-128 — control: if a file of the new version cannot be had, only the old version is left, whole", async () => {
    const storage = new FakeStorage();
    await saveCopy(HTML, storage.asCacheStorage());
    const before = storage.pathsOf(copyName(HTML));
    const failure = new TypeError("a file of the new version could not be fetched");
    storage.addAllFails = failure;

    await expect(saveCopy(OTHER_HTML, storage.asCacheStorage())).rejects.toBe(failure);

    expect(await storage.keys()).toEqual([copyName(HTML)]);
    expect(storage.pathsOf(copyName(HTML))).toEqual(before);
    expect(await (await storage.match("/"))!.text()).toBe(HTML);
  });
});

// ---------------------------------------------------------------------------
// pickOpening, rules 1 to 3 (the time limit of P-7 goes further down).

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

// ---------------------------------------------------------------------------
// pickOpening, rules 2 to 4: how long the network is waited for (P-7). The clock is fake.

type Opening = Awaited<ReturnType<typeof pickOpening>>;

// A network that answers, or fails, after `ms`; with no `ms` it never does either.
function networkAfter(ms?: number, outcome?: Response | Error) {
  return new Promise<Response>((answer, fail) => {
    if (ms === undefined) return;
    setTimeout(() => (outcome instanceof Error ? fail(outcome) : answer(outcome!)), ms);
  });
}

// What the opening has come to so far, without waiting for it.
function watch(opening: Promise<Opening>) {
  const seen: { opening?: Opening; error?: unknown; settled: boolean } = { settled: false };
  opening.then(
    (value) => Object.assign(seen, { opening: value, settled: true }),
    (error: unknown) => Object.assign(seen, { error, settled: true }),
  );
  return seen;
}

describe("TC-127 — pickOpening: a network that does not answer (CA-74, A-003)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("TC-127 — NETWORK_WAIT_MS is 2500", () => {
    expect(NETWORK_WAIT_MS).toBe(2500);
  });

  test("TC-127 — with a copy: nothing at 2499 ms, and at 2500 ms it opens the copy", async () => {
    const copy = page("copy");
    const readCopy = copyOf(copy);
    const seen = watch(pickOpening(networkAfter(), readCopy, NETWORK_WAIT_MS));

    await vi.advanceTimersByTimeAsync(2499);
    expect(seen.settled, "settled at 2499 ms").toBe(false);
    expect(readCopy, "the copy read before the limit").not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1);

    expect(seen.settled, "settled at 2500 ms").toBe(true);
    expect(seen.opening?.response).toBe(copy);
    expect(seen.opening?.fromNetwork).toBe(false);
  });

  test("TC-127 — control: an ok answer at 2499 ms opens from the network, and the copy is not read", async () => {
    const fresh = page("fresh");
    const readCopy = copyOf(page("copy"));
    const seen = watch(pickOpening(networkAfter(2499, fresh), readCopy, NETWORK_WAIT_MS));

    await vi.advanceTimersByTimeAsync(2499);
    expect(seen.opening?.response).toBe(fresh);
    expect(seen.opening?.fromNetwork).toBe(true);
    await vi.advanceTimersByTimeAsync(5000);

    expect(readCopy).not.toHaveBeenCalled();
  });

  test("TC-127 — an ok answer at 2501 ms is too late: it opens, and stays with, the copy", async () => {
    const copy = page("copy");
    const seen = watch(
      pickOpening(networkAfter(2501, page("fresh")), copyOf(copy), NETWORK_WAIT_MS),
    );

    await vi.advanceTimersByTimeAsync(2500);
    expect(seen.opening?.response, "at 2500 ms").toBe(copy);
    await vi.advanceTimersByTimeAsync(5000);

    expect(seen.opening?.response, "after the network answered").toBe(copy);
    expect(seen.opening?.fromNetwork).toBe(false);
  });

  // A rejection nobody listens to would also fail the run of Vitest.
  test("TC-127 — the network fails after the copy was chosen: it stays with the copy, with no error left loose", async () => {
    const copy = page("copy");
    const seen = watch(
      pickOpening(networkAfter(4000, new TypeError("late")), copyOf(copy), NETWORK_WAIT_MS),
    );

    await vi.advanceTimersByTimeAsync(2500);
    expect(seen.opening?.response, "at 2500 ms").toBe(copy);
    await vi.advanceTimersByTimeAsync(5000);

    expect(seen.opening?.response).toBe(copy);
    expect(seen.error).toBeUndefined();
  });

  test.each([
    ["fails", () => new TypeError("no network")],
    ["answers 500", () => page("bad", 500)],
  ])(
    "TC-127 — control: a network that %s at 100 ms opens the copy at once, without waiting for the limit",
    async (_what, outcome) => {
      const copy = page("copy");
      const seen = watch(
        pickOpening(networkAfter(100, outcome()), copyOf(copy), NETWORK_WAIT_MS),
      );

      await vi.advanceTimersByTimeAsync(100);

      expect(seen.opening?.response).toBe(copy);
      expect(seen.opening?.fromNetwork).toBe(false);
    },
  );

  test("TC-127 — the limit is the one it is given: with 100 ms, nothing at 99 and the copy at 100", async () => {
    const copy = page("copy");
    const seen = watch(pickOpening(networkAfter(), copyOf(copy), 100));

    await vi.advanceTimersByTimeAsync(99);
    expect(seen.settled, "settled at 99 ms").toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    expect(seen.opening?.response).toBe(copy);
  });

  test("TC-127 — without a copy: past 2500 ms it goes on waiting, and opens what the network gives in the end", async () => {
    const fresh = page("fresh");
    const readCopy = copyOf(undefined);
    const seen = watch(pickOpening(networkAfter(60_000, fresh), readCopy, NETWORK_WAIT_MS));

    await vi.advanceTimersByTimeAsync(59_999);
    expect(readCopy, "the copy looked for when the limit passed").toHaveBeenCalled();
    expect(seen.settled, "settled before the network answers").toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    expect(seen.opening?.response).toBe(fresh);
    expect(seen.opening?.fromNetwork).toBe(true);
  });

  test("TC-127 — without a copy, an answer 500 after the limit comes out as from the network", async () => {
    const bad = page("bad", 500);
    const readCopy = copyOf(undefined);
    const seen = watch(pickOpening(networkAfter(4000, bad), readCopy, NETWORK_WAIT_MS));

    await vi.advanceTimersByTimeAsync(3999);
    expect(readCopy, "the copy looked for when the limit passed").toHaveBeenCalled();
    expect(seen.settled, "settled before the network answers").toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    expect(seen.opening?.response).toBe(bad);
    expect(seen.opening?.fromNetwork).toBe(true);
  });

  test("TC-127 — without a copy, a network that fails after the limit is rejected with that same error", async () => {
    const failure = new TypeError("no network, late");
    const readCopy = copyOf(undefined);
    const seen = watch(pickOpening(networkAfter(4000, failure), readCopy, NETWORK_WAIT_MS));

    await vi.advanceTimersByTimeAsync(3999);
    expect(readCopy, "the copy looked for when the limit passed").toHaveBeenCalled();
    expect(seen.settled, "settled before the network fails").toBe(false);
    await vi.advanceTimersByTimeAsync(1);

    expect(seen.error).toBe(failure);
  });

  test("TC-127 — control: without a copy, a network that fails before the limit is rejected at once", async () => {
    const failure = new TypeError("no network");
    const seen = watch(
      pickOpening(networkAfter(100, failure), copyOf(undefined), NETWORK_WAIT_MS),
    );

    await vi.advanceTimersByTimeAsync(100);

    expect(seen.error).toBe(failure);
  });
});
