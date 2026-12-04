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

// With what the app opens: the network if it answers well; if not, the copy; without a copy,
// whatever the network gives, even its failure.
export async function pickOpening(
  network: Promise<Response>,
  readCopy: () => Promise<Response | undefined>,
): Promise<{ response: Response; fromNetwork: boolean }> {
  const answer = await network.catch(() => undefined);
  if (answer?.ok) return { response: answer, fromNetwork: true };
  const copy = await readCopy();
  if (copy) return { response: copy, fromNetwork: false };
  return { response: await network, fromNetwork: true };
}

// Keeps the copy of one version, whole or nothing: "/" goes in last, so a copy that has it is
// complete.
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
}
