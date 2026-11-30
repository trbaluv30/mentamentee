// Checks that run before a form is read: same-site only, small bodies only, and a per-IP rate limit.
// Each check fails closed except the rate limit, which is skipped if the binding is missing
// (local `next dev`), so the forms never break because of it.

import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const MAX_BODY_BYTES = 32 * 1024; // Our forms are well under 10 KB.

type RateLimiter = { limit(opts: { key: string }): Promise<{ success: boolean }> };

/** Returns a Response to send back if the request should be refused, or null if it may go on. */
export async function guardFormPost(req: Request, formName: string): Promise<Response | null> {
  // 1. Same site only. Browsers send these headers, so a form on another site can't post to us (CSRF).
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return refuse(403);
  const origin = req.headers.get("origin");
  if (origin && origin !== "null") {
    try {
      if (new URL(origin).host !== new URL(req.url).host) return refuse(403);
    } catch {
      return refuse(403);
    }
  }

  // 2. Small bodies only.
  const length = Number(req.headers.get("content-length") || "0");
  if (length > MAX_BODY_BYTES) return refuse(413);
  const type = req.headers.get("content-type") || "";
  if (!/^(application\/x-www-form-urlencoded|multipart\/form-data)/i.test(type)) return refuse(415);

  // 3. Rate limit per IP (Cloudflare Workers rate limiting binding, see wrangler.jsonc).
  // The limit is generous because many mobile users in South Asia share one carrier IP.
  const ip = req.headers.get("cf-connecting-ip");
  if (ip) {
    let limiter: RateLimiter | undefined;
    try {
      limiter = (getCloudflareContext().env as Record<string, unknown>).FORM_LIMITER as RateLimiter | undefined;
    } catch {
      limiter = undefined; // Not running on Cloudflare (local dev).
    }
    if (limiter) {
      try {
        const { success } = await limiter.limit({ key: `${formName}:${ip}` });
        if (!success) return refuse(429);
      } catch (err) {
        console.error(`[${formName}] rate limiter error:`, err instanceof Error ? err.message : "unknown");
      }
    }
  }
  return null;
}

function refuse(status: number) {
  const text =
    status === 429
      ? "Too many tries from your network. Please wait one minute and try again."
      : "We could not accept this form. Please open mentamentee.com and try again.";
  return new Response(text, {
    status,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "60" } : {}) },
  });
}
