import "server-only";

import { BlobPreconditionFailedError, del, list, put } from "@vercel/blob";

// What has been posted, kept as small files in the site's private Blob store:
//   social/days/<YYYY-MM-DD>.json   claimed before posting, so a day posts once
//   social/reviews/<id>             reviews already used

export const logToken = () =>
  process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOBS_READ_WRITE_TOKEN || process.env.STORAGE_BLOB_READ_WRITE_TOKEN || process.env.VERCEL_BLOB_READ_WRITE_TOKEN;

const dayPath = (day: string) => `social/days/${day}.json`;
const write = (path: string, body: unknown, allowOverwrite: boolean) =>
  put(path, JSON.stringify(body), { access: "private", addRandomSuffix: false, allowOverwrite, contentType: "application/json", token: logToken() });

/** False if today is already claimed. Any other storage problem throws, so we don't post unlogged. */
export async function claimDay(day: string): Promise<boolean> {
  const { blobs } = await list({ prefix: dayPath(day), limit: 1, token: logToken() });
  if (blobs.length) return false;
  try {
    await write(dayPath(day), { claimed: new Date().toISOString() }, false);
    return true;
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError || /already exists/i.test(String(e))) return false;
    throw e;
  }
}
export const saveDay = (day: string, result: unknown) => write(dayPath(day), result, true);
export const releaseDay = (day: string) => del(dayPath(day), { token: logToken() });

export const markReview = (id: string) => write(`social/reviews/${id}`, {}, true);
export async function usedReviews(): Promise<Set<string>> {
  if (!logToken()) return new Set();
  const { blobs } = await list({ prefix: "social/reviews/", token: logToken() });
  return new Set(blobs.map((b) => b.pathname.split("/").pop()!));
}
