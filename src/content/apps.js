import { siClickup, siGoogleads, siHubspot, siMeta, siN8n, siQuickbooks, siSalesforce, siSlack, siTrello, siTwilio, siZapier, siZoho } from "simple-icons";

const LIGHT = { Zoho: "#FF6B61", Slack: "#fff", Trello: "#4C9AFF", "Meta Ads": "#3B9BFF", n8n: "#FF6D8D", Salesforce: "#2BB3EE" };
const logo = (name, i) => ({ name, d: i.path, c: LIGHT[name] || `#${i.hex}` });
export const LOGOS = Object.fromEntries([
  logo("HubSpot", siHubspot), logo("Salesforce", siSalesforce), logo("Zoho", siZoho), logo("Google Ads", siGoogleads), logo("Meta Ads", siMeta), logo("Twilio", siTwilio),
  logo("Zapier", siZapier), logo("n8n", siN8n), logo("Slack", siSlack), logo("Trello", siTrello), logo("ClickUp", siClickup), logo("QuickBooks", siQuickbooks),
].map((l) => [l.name, l]));
// Real estate tools have no public logo set, so their names orbit instead.
export const NAMES = ["REsimpli", "Podio", "PropStream", "BatchLeads", "Mojo Dialer", "smrtPhone", "GoHighLevel", "REISift", "InvestorLift", "ReadyMode"];
