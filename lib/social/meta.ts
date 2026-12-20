import "server-only";

// Post to a Facebook Page (and its linked Instagram Business account) via the
// Meta Graph API. Supports single-image posts and multi-image carousels. Stays
// dormant until the env vars are set.
//   FB_PAGE_ID            — the Facebook Page's numeric id
//   FB_PAGE_ACCESS_TOKEN  — a never-expiring Page/system-user token with
//                           pages_manage_posts (+ instagram_content_publish for IG)
//   IG_USER_ID (optional) — the Instagram Business account id; auto-discovered
//                           from the Page when omitted

const GRAPH = "https://graph.facebook.com/v21.0";
const MAX_CAROUSEL = 10; // Meta's limit for both FB attachments and IG carousels

type PostResult = { ok: true; id: string } | { ok: false; error: string };

export function facebookConfigured() {
  return Boolean(process.env.FB_PAGE_ID && process.env.FB_PAGE_ACCESS_TOKEN);
}

// Read-only health check: asks Meta whether the token is valid, whether we can
// derive the Page token, and whether Instagram is still linked. Returns Meta's
// own error messages. Never returns any token value. Posts nothing.
export async function diagnoseMeta(): Promise<Record<string, unknown>> {
  const pageId = process.env.FB_PAGE_ID;
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  const out: Record<string, unknown> = { pageIdSet: Boolean(pageId), tokenSet: Boolean(token) };
  if (!pageId || !token) return out;

  // 1. Is the token itself valid, and who is it?
  try {
    const r = await fetch(`${GRAPH}/me?fields=id,name&access_token=${token}`);
    const j = (await r.json().catch(() => ({}))) as { id?: string; name?: string; error?: { message?: string } };
    out.token = j.error ? { valid: false, error: j.error.message } : { valid: true, id: j.id, name: j.name };
  } catch (e) {
    out.token = { valid: false, error: String(e) };
  }

  // 2. Can we read the Page and derive its Page token (needed to post photos)?
  try {
    const r = await fetch(`${GRAPH}/${pageId}?fields=name,access_token&access_token=${token}`);
    const j = (await r.json().catch(() => ({}))) as { name?: string; access_token?: string; error?: { message?: string } };
    out.page = j.error ? { error: j.error.message } : { name: j.name, canDerivePageToken: Boolean(j.access_token) };
  } catch (e) {
    out.page = { error: String(e) };
  }

  // 3. Is an Instagram Business account still linked to the Page?
  try {
    const r = await fetch(`${GRAPH}/${pageId}?fields=instagram_business_account{id,username}&access_token=${token}`);
    const j = (await r.json().catch(() => ({}))) as {
      instagram_business_account?: { id?: string; username?: string };
      error?: { message?: string };
    };
    out.instagram = j.error
      ? { error: j.error.message }
      : j.instagram_business_account
        ? { linked: true, ...j.instagram_business_account }
        : { linked: false };
  } catch (e) {
    out.instagram = { error: String(e) };
  }

  return out;
}

// Resolve the Instagram Business account id: the IG_USER_ID env if set, else the
// account linked to the Facebook Page (so the owner only has to set FB_PAGE_ID +
// token). Cached per warm instance; returns null when no IG account is linked.
let igCache: string | null | undefined;
async function resolveInstagramUserId(): Promise<string | null> {
  if (igCache !== undefined) return igCache;
  const envId = process.env.IG_USER_ID;
  if (envId) return (igCache = envId);
  const pageId = process.env.FB_PAGE_ID;
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  if (!pageId || !token) return (igCache = null);
  try {
    const res = await fetch(
      `${GRAPH}/${pageId}?fields=instagram_business_account&access_token=${token}`,
    );
    const json = (await res.json().catch(() => ({}))) as {
      instagram_business_account?: { id?: string };
    };
    return (igCache = json?.instagram_business_account?.id ?? null);
  } catch {
    return (igCache = null);
  }
}

// Publishing a photo to a Page needs a *Page* access token. A system-user token
// works for most calls but /photos rejects it with a deprecated-publish_actions
// error, so derive the Page token from the Page (cached per warm instance) and
// fall back to the configured token.
let pageTokenCache: string | undefined;
async function pageAccessToken(pageId: string, token: string): Promise<string> {
  if (pageTokenCache !== undefined) return pageTokenCache;
  try {
    const res = await fetch(`${GRAPH}/${pageId}?fields=access_token&access_token=${token}`);
    const json = (await res.json().catch(() => ({}))) as { access_token?: string };
    return (pageTokenCache = json?.access_token || token);
  } catch {
    return (pageTokenCache = token);
  }
}

// Trim to at most MAX_CAROUSEL non-empty, de-duplicated image URLs.
function normalizeImages(images: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const u of images) {
    if (u && /^https?:\/\//.test(u) && !seen.has(u)) {
      seen.add(u);
      out.push(u);
      if (out.length >= MAX_CAROUSEL) break;
    }
  }
  return out;
}

// ---- Facebook -------------------------------------------------------------

async function fbUploadUnpublished(pageId: string, token: string, url: string): Promise<{ id?: string; error?: string }> {
  const body = new URLSearchParams({ url, published: "false", access_token: token });
  const res = await fetch(`${GRAPH}/${pageId}/photos`, { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };
  return { id: json.id, error: json.error?.message };
}

export async function postToFacebookPage(input: {
  images: string[];
  caption: string;
}): Promise<PostResult> {
  const pageId = process.env.FB_PAGE_ID;
  const configured = process.env.FB_PAGE_ACCESS_TOKEN;
  if (!pageId || !configured) return { ok: false, error: "FB_PAGE_ID / FB_PAGE_ACCESS_TOKEN not set" };
  const images = normalizeImages(input.images);
  if (!images.length) return { ok: false, error: "no images to post" };
  const token = await pageAccessToken(pageId, configured);

  // Single image → a normal photo post with the caption.
  if (images.length === 1) {
    const body = new URLSearchParams({ url: images[0]!, caption: input.caption, access_token: token });
    const res = await fetch(`${GRAPH}/${pageId}/photos`, { method: "POST", body });
    const json = (await res.json().catch(() => ({}))) as { id?: string; post_id?: string; error?: { message?: string } };
    if (!res.ok) return { ok: false, error: json?.error?.message || `HTTP ${res.status}` };
    return { ok: true, id: json.post_id || json.id || "" };
  }

  // Multi-image → upload each unpublished, then a feed post attaching them all.
  const ids: string[] = [];
  let firstErr = "";
  for (const url of images) {
    const up = await fbUploadUnpublished(pageId, token, url);
    if (up.id) ids.push(up.id);
    else if (up.error && !firstErr) firstErr = up.error;
  }
  if (!ids.length) return { ok: false, error: `no photos uploaded${firstErr ? `: ${firstErr}` : ""}` };
  const body = new URLSearchParams({ message: input.caption, access_token: token });
  ids.forEach((id, k) => body.append(`attached_media[${k}]`, JSON.stringify({ media_fbid: id })));
  const res = await fetch(`${GRAPH}/${pageId}/feed`, { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };
  if (!res.ok) return { ok: false, error: json?.error?.message || `HTTP ${res.status}` };
  return { ok: true, id: json.id || "" };
}

// ---- Instagram ------------------------------------------------------------

async function igCreateChild(igId: string, token: string, url: string): Promise<string | null> {
  const body = new URLSearchParams({ image_url: url, is_carousel_item: "true", access_token: token });
  const res = await fetch(`${GRAPH}/${igId}/media`, { method: "POST", body });
  const json = (await res.json().catch(() => ({}))) as { id?: string };
  return json.id || null;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// IG media (and carousel containers) process asynchronously — publishing before
// Instagram has fetched/processed the image(s) fails. Poll the container's
// status_code until it's FINISHED before publishing. Bounded well under the
// function's maxDuration.
async function igWaitReady(token: string, containerId: string): Promise<"FINISHED" | "ERROR" | "TIMEOUT"> {
  for (let attempt = 0; attempt < 15; attempt++) {
    await sleep(attempt === 0 ? 1500 : 2000); // give IG a moment before the first check
    const r = await fetch(`${GRAPH}/${containerId}?fields=status_code&access_token=${token}`);
    const j = (await r.json().catch(() => ({}))) as { status_code?: string };
    if (j.status_code === "FINISHED") return "FINISHED";
    if (j.status_code === "ERROR" || j.status_code === "EXPIRED") return "ERROR";
  }
  return "TIMEOUT";
}

async function igPublish(igId: string, token: string, creationId: string): Promise<PostResult> {
  const ready = await igWaitReady(token, creationId);
  if (ready !== "FINISHED") return { ok: false, error: `media not ready (${ready})` };
  const p = new URLSearchParams({ creation_id: creationId, access_token: token });
  const pr = await fetch(`${GRAPH}/${igId}/media_publish`, { method: "POST", body: p });
  const pj = (await pr.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };
  if (!pr.ok || !pj.id) return { ok: false, error: pj?.error?.message || `publish HTTP ${pr.status}` };
  return { ok: true, id: pj.id };
}

// A single-image post: create container, wait until ready, publish.
async function igPublishSingle(igId: string, token: string, url: string, caption: string): Promise<PostResult> {
  const c = new URLSearchParams({ image_url: url, caption, access_token: token });
  const cr = await fetch(`${GRAPH}/${igId}/media`, { method: "POST", body: c });
  const cj = (await cr.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };
  if (!cr.ok || !cj.id) return { ok: false, error: cj?.error?.message || `container HTTP ${cr.status}` };
  return igPublish(igId, token, cj.id);
}

// Instagram is a two-step publish (create container, then publish) with an async
// processing step in between. The IG API prefers JPEG. Returns null when IG isn't
// configured so the caller can skip it. Carousels that fail to assemble fall back
// to posting just the cover card, so IG still gets the day's post.
export async function postToInstagram(input: {
  images: string[];
  caption: string;
}): Promise<PostResult | null> {
  const token = process.env.FB_PAGE_ACCESS_TOKEN;
  const igId = await resolveInstagramUserId();
  if (!igId || !token) return null;
  const images = normalizeImages(input.images);
  if (!images.length) return { ok: false, error: "no images to post" };

  // Single image → straight through.
  if (images.length === 1) return igPublishSingle(igId, token, images[0]!, input.caption);

  // Carousel: create each child, then a CAROUSEL container, wait, publish.
  const children: string[] = [];
  for (const url of images) {
    const id = await igCreateChild(igId, token, url);
    if (id) children.push(id);
  }
  if (children.length >= 2) {
    const c = new URLSearchParams({ media_type: "CAROUSEL", children: children.join(","), caption: input.caption, access_token: token });
    const cr = await fetch(`${GRAPH}/${igId}/media`, { method: "POST", body: c });
    const cj = (await cr.json().catch(() => ({}))) as { id?: string; error?: { message?: string } };
    if (cr.ok && cj.id) {
      const res = await igPublish(igId, token, cj.id);
      if (res.ok) return res;
      // fall through to single-image fallback on publish failure
    }
  }

  // Fallback: post just the cover card so the day isn't skipped on IG.
  return igPublishSingle(igId, token, images[0]!, input.caption);
}
