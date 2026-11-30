/* Consenso cookie + Google Analytics 4 (caricato solo dopo "Accetta"). */
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const KEY = 'laviamola-consent-v1';
const gaId = document.body.dataset.ga;

function loadGA(id: string) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function track(event: string, params: Record<string, unknown>) {
  window.gtag?.('event', event, params);
}

export function initConsent() {
  if (!gaId) return;
  const banner = document.querySelector<HTMLElement>('[data-cookie]');
  const saved = localStorage.getItem(KEY);
  if (saved === 'granted') loadGA(gaId);
  else if (!saved && banner) banner.hidden = false;

  const decide = (value: 'granted' | 'denied') => {
    localStorage.setItem(KEY, value);
    if (banner) banner.hidden = true;
    if (value === 'granted') loadGA(gaId);
    else if (window.gtag) {
      // revoca: disattiva la raccolta e ricarica per rimuovere lo script
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      // rimuove i cookie _ga già installati
      document.cookie.split(';').forEach((c) => {
        const name = c.split('=')[0].trim();
        if (name.startsWith('_ga')) {
          const host = location.hostname.replace(/^www\./, '');
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
          document.cookie = `${name}=; Max-Age=0; path=/`;
        }
      });
      location.reload();
    }
  };
  document.querySelectorAll('[data-cookie-accept]').forEach((b) => b.addEventListener('click', () => decide('granted')));
  document.querySelectorAll('[data-cookie-reject]').forEach((b) => b.addEventListener('click', () => decide('denied')));
  document.querySelectorAll('[data-cookie-open]').forEach((b) =>
    b.addEventListener('click', () => {
      if (banner) {
        banner.hidden = false;
        banner.querySelector<HTMLButtonElement>('[data-cookie-accept]')?.focus();
      }
    }),
  );
}
