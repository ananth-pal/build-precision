export const GOOGLE_TAG_URL = "https://www.googletagmanager.com/gtm.js?id=GTM-KLKKJZN6";

// Deny storage before the container runs; the existing banner grants analytics.
export const GOOGLE_TAG_BOOTSTRAP = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
window.gtag('js', new Date());
`;

export function updateGoogleAnalyticsConsent(accepted: boolean) {
  window.gtag?.("consent", "update", {
    analytics_storage: accepted ? "granted" : "denied",
  });
}