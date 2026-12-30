// Google Analytics 4, Meta Pixel and Microsoft Clarity. Each stays off until its
// ID is set as a Vercel environment variable: VITE_GA4_ID (G-XXXXXXX),
// VITE_META_PIXEL_ID and VITE_CLARITY_ID.
const GA4_ID = import.meta.env.VITE_GA4_ID;
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID;
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID;

let started = false;

function loadScript(src) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function initAnalytics() {
  if (started || typeof window === "undefined") return;
  started = true;

  if (GA4_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID); // page views on route changes come from GA4 enhanced measurement
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
  }

  if (PIXEL_ID) {
    const fbq = function fbq() {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = window._fbq = fbq;
    loadScript("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }

  if (CLARITY_ID) {
    window.clarity = window.clarity || function clarity() { (window.clarity.q = window.clarity.q || []).push(arguments); };
    loadScript(`https://www.clarity.ms/tag/${CLARITY_ID}`);
  }

  // Which buttons people use: audit links, phone, email and the calendar.
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("a[href]"), href = a?.getAttribute("href");
    if (!href) return;
    const place = a.closest("section, header, footer")?.id || a.closest("header, footer")?.tagName.toLowerCase() || "page";
    if (href === "#audit") trackEvent("cta_click", { place });
    else if (href.startsWith("tel:")) trackEvent("phone_click", { place });
    else if (href.startsWith("mailto:")) trackEvent("email_click", { place });
    else if (href.includes("calendly.com")) trackEvent("calendar_click", { place });
  });

  // Calendly reports a booking to the embedding page with postMessage.
  window.addEventListener("message", (e) => {
    if (e.origin !== "https://calendly.com") return;
    if (e.data && e.data.event === "calendly.event_scheduled") trackConversion("discovery_call_booked");
  });
}

export function trackPageView() {
  if (typeof window !== "undefined" && window.fbq) window.fbq("track", "PageView");
}

// name: "discovery_call_booked" (Calendly) or "contact_form_submitted" (contact form) or "audit_requested"
export function trackConversion(name) {
  if (typeof window === "undefined") return;
  if (window.gtag) window.gtag("event", name === "discovery_call_booked" ? "book_appointment" : "generate_lead", { method: name });
  if (window.clarity) window.clarity("event", name);
  if (window.fbq) window.fbq("track", name === "discovery_call_booked" ? "Schedule" : "Lead");
}

// Generic event (e.g. scroll depth, tier picker clicks).
export function trackEvent(name, params = {}) {
  if (typeof window === "undefined") return;
  if (window.gtag) window.gtag("event", name, params);
  if (window.clarity) window.clarity("event", name);
}
