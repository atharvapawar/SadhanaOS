export function registerServiceWorker() {
  if (!import.meta.env.PROD) return;
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

  const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`${baseUrl}sw.js`, { scope: baseUrl })
      .catch((error) => {
        console.warn("Sadhana OS service worker registration failed:", error);
      });
  });
}
