// The service worker, published as /sw.js: the helper that lives in the phone and keeps the
// copy of the app (F-009). It imports only offlineCopy.ts, and nothing else imports that file:
// a shared module would put an `import` in /sw.js and it would not run.
import { saveCopy } from "./offlineCopy";

// The few things used here, typed by hand: the "WebWorker" library clashes with "DOM".
type WorkerEvent = Event & { waitUntil(promise: Promise<unknown>): void };
type WorkerScope = {
  skipWaiting(): Promise<void>;
  addEventListener(type: "install", listener: (event: WorkerEvent) => void): void;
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
