// Backend endpoint — read from web/.env.local (APPS_SCRIPT_ENDPOINT). Single source of truth.
// Server-only (these routes run on the server), so the URL never reaches the browser.
export const FORM_ENDPOINT = process.env.APPS_SCRIPT_ENDPOINT || "";
