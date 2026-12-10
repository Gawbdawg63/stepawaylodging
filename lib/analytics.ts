// Minimal GA4 event helper. GA4 (gtag) is loaded in app/layout.tsx.
// Safe no-op on the server or before gtag has initialized.
type GtagFn = (command: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
