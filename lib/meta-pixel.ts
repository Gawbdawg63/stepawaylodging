// Minimal Meta (Facebook) Pixel event helper. The base pixel is loaded in
// app/layout.tsx. Safe no-op on the server or before fbq has initialized.
type FbqFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: FbqFn;
  }
}

// Fire a standard Meta Pixel event (e.g. "Lead", "ViewContent", "Contact").
// See https://developers.facebook.com/docs/meta-pixel/reference for the list.
export function trackMeta(event: string, params: Record<string, unknown> = {}): void {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}
