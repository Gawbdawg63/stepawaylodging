import "server-only";

// Load a Google Font as a TTF ArrayBuffer for next/og (Satori needs ttf/otf/woff,
// not woff2). A plain, non-browser User-Agent makes Google return a static .ttf
// src (a real browser UA gets woff2, which Satori can't read). Cached per warm
// instance.
const cache = new Map<string, ArrayBuffer>();

const UA = "fontfetch/1.0";

export async function loadGoogleFont(
  family: string,
  weight: number,
): Promise<ArrayBuffer> {
  const key = `${family}:${weight}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const fam = family.replace(/ /g, "+");
  const cssUrl = `https://fonts.googleapis.com/css2?family=${fam}:wght@${weight}`;
  const css = await (await fetch(cssUrl, { headers: { "User-Agent": UA } })).text();
  const match = css.match(/src:\s*url\(([^)]+\.ttf)\)/i);
  if (!match) throw new Error(`No TTF found for ${family} ${weight}`);
  const buf = await (await fetch(match[1]!)).arrayBuffer();
  cache.set(key, buf);
  return buf;
}
