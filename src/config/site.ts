export const SITE_URL = "https://www.scopease.xyz";
export const APP_URL = "https://app.scopease.xyz";
export const NEWSLETTER_NAME = "The Change Order"; // working name, not confirmed
// Sumit pastes real values. While a value equals its placeholder, the feature renders nothing.
// Allowed placeholders: __CF_WEB_ANALYTICS_TOKEN__ __GSC_VERIFICATION_TOKEN__ __BEEHIIV_FORM_ID__
export const CF_BEACON_TOKEN = "__" + "CF_WEB_ANALYTICS_TOKEN" + "__";
export const GSC_VERIFICATION = "__" + "GSC_VERIFICATION_TOKEN" + "__";
export const BEEHIIV_FORM_ID = "__" + "BEEHIIV_FORM_ID" + "__";
export const isSet = (v: string) =>
  typeof v === "string" && v.length > 0 && !(v.startsWith("__") && v.endsWith("__"));

export const SITE_LASTMOD = "2026-10-19";