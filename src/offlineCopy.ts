// The copy of the app's own files that lets it open without internet (F-009). Never what is
// written (D-055). Only the service worker uses this file.

// Every copy of the app is a cache with this prefix, followed by a code of its page.
export const COPY_PREFIX = "contapp-";

// The paths of this address that a page names in `src` and `href`: they start with one "/",
// and "/" itself is left out.
export function appFilesIn(html: string): string[] {
  const named = html.matchAll(/\s(?:src|href)="(\/[^/"][^"]*)"/g);
  return [...new Set(Array.from(named, (match) => match[1]))];
}

async function copyNameOf(html: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(html));
  const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0"));
  return COPY_PREFIX + hex.join("").slice(0, 16);
}

// How long a network that does not answer is waited for when opening: A-003 (3 s) less 0.5 s
// to read the copy and draw the screen.
export const NETWORK_WAIT_MS = 2500;

// What the network gives, or nothing if it fails or has not answered after `waitMs`.
function answerInTime(network: Promise<Response>, waitMs?: number) {
  const answer = network.catch(() => undefined);
  if (waitMs === undefined) return answer;
  const limit = new Promise<undefined>((giveUp) => setTimeout(giveUp, waitMs));
  return Promise.race([answer, limit]);
}

// With what the app opens: the network if it answers well and in time; if not, the copy;
// without a copy, whatever the network gives, even its failure.
export async function pickOpening(
  network: Promise<Response>,
  readCopy: () => Promise<Response | undefined>,
  waitMs?: number,
): Promise<{ response: Response; fromNetwork: boolean }> {
  const answer = await answerInTime(network, waitMs);
  if (answer?.ok) return { response: answer, fromNetwork: true };
  const copy = await readCopy();
  if (copy) return { response: copy, fromNetwork: false };
  return { response: await network, fromNetwork: true };
}

// Keeps the copy of one version, whole or nothing: "/" goes in last, so a copy that has it is
// complete. Only then do the other copies go away.
export async function saveCopy(html: string, storage: CacheStorage): Promise<void> {
  const name = await copyNameOf(html);
  const copy = await storage.open(name);
  if (await copy.match("/")) return;
  try {
    await copy.addAll(appFilesIn(html));
    const headers = { "Content-Type": "text/html; charset=utf-8" };
    await copy.put("/", new Response(html, { headers }));
  } catch (error) {
    await storage.delete(name);
    throw error;
  }
  const others = (await storage.keys()).filter(
    (key) => key.startsWith(COPY_PREFIX) && key !== name,
  );
  await Promise.all(others.map((other) => storage.delete(other)));
}
