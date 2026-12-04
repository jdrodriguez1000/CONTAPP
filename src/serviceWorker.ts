// The service worker, published as /sw.js: the helper that lives in the phone and keeps the
// copy of the app (F-009). It imports only offlineCopy.ts, and nothing else imports that file:
// a shared module would put an `import` in /sw.js and it would not run.
import { NETWORK_WAIT_MS, pickOpening, saveCopy } from "./offlineCopy";

// The few things used here, typed by hand: the "WebWorker" library clashes with "DOM".
type WorkerEvent = Event & { waitUntil(promise: Promise<unknown>): void };
type FetchWorkerEvent = WorkerEvent & {
  request: Request;
  respondWith(response: Promise<Response>): void;
};
type WorkerScope = {
  location: Location;
  skipWaiting(): Promise<void>;
  addEventListener(type: "install", listener: (event: WorkerEvent) => void): void;
  addEventListener(type: "fetch", listener: (event: FetchWorkerEvent) => void): void;
};

const worker = self as unknown as WorkerScope;

// A new version of this helper does not change a copy that is already there. If this fails, the
// helper is not installed, and the next opening tries again.
async function saveFirstCopy(): Promise<void> {
  if (await caches.match("/")) return;
  const page = await fetch("/");
  if (!page.ok) throw new Error(`the page answered ${page.status}`);
  await saveCopy(await page.text(), caches);
}

worker.addEventListener("install", (event) => {
  event.waitUntil(saveFirstCopy());
  void worker.skipWaiting();
});

// Opening the app: the network, and if it does not give it in time, the copy. With neither, the
// phone shows its own error.
function openApp(request: Request): Promise<Response> {
  return pickOpening(fetch(request), () => caches.match("/"), NETWORK_WAIT_MS)
    .then((opening) => opening.response)
    .catch(() => Response.error());
}

// The other files: the copy first. The name of each file of the code and the style carries a
// code of its content, so a new version never takes an old one for its own.
async function appFile(request: Request): Promise<Response> {
  return (await caches.match(request)) ?? fetch(request);
}

// Only what is asked of this address is answered here; the rest goes by untouched.
worker.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== worker.location.origin) return;
  event.respondWith(request.mode === "navigate" ? openApp(request) : appFile(request));
});
