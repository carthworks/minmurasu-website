/**
 * MIN MURASU Central Analytics & Conversion Tracking Utility
 * Strict Privacy: Never send PII (names, emails, phone numbers) to analytics platforms.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export type AnalyticsEvent =
  | "contact_form_submit"
  | "generate_lead"
  | "book_consultation_click"
  | "whatsapp_click"
  | "click_to_call"
  | "email_click"
  | "deck_preview_open"
  | "deck_download"
  | "service_view"
  | "audit_request";

export function trackEvent(
  eventName: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  // Google Analytics 4 (gtag)
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  // Google Tag Manager dataLayer (for GTM triggers such as an Ads conversion tag).
  // GA4 already gets the event from gtag above, so the GTM container must NOT also
  // have a GA4 event tag on these events, or GA4 will count them twice.
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  if (process.env.NODE_ENV === "development") {
    console.log(`[Analytics Event Tracked]: ${eventName}`, params);
  }
}

// Track confirmed successful lead generation. Only call this after the server has
// accepted a form submission; clicks on email/phone/WhatsApp have their own events.
    export function trackLeadSubmission(service: string, formSource ?: string) {
    const source =
      formSource ||
      (typeof window !== "undefined"
        ? window.location.pathname.replace(/^\//, "") || "home"
        : "site");
    const params = {
      service_category: service,
      form_source: source,
      value: 1,
};
trackEvent("contact_form_submit", params);
trackEvent("generate_lead", params);
}

// Track WhatsApp interaction click
export function trackWhatsAppClick(sourceLocation: string) {
  trackEvent("whatsapp_click", {
    source_placement: sourceLocation,
  });
}

  // Track Phone call (tel:) click
  export function trackPhoneClick(sourceLocation: string) {
    trackEvent("click_to_call", {
      source_placement: sourceLocation,
    });
  }

    // Track Email (mailto:) click
    export function trackEmailClick(sourceLocation: string) {
      trackEvent("email_click", {
        source_placement: sourceLocation,
      });
    }

    // Track Booking-link CTA click
    export function trackConsultationClick(sourceLocation: string) {
      trackEvent("book_consultation_click", {
        source_placement: sourceLocation,
      });
    }

    // Track Service detail view
    export function trackServiceView(serviceSlug: string) {
      trackEvent("service_view", {
        service_slug: serviceSlug,
      });
    }

    /**
     * Marketing attribution (UTM tags, ad click IDs, landing page, external referrer).
     * Captured once per browser session on first page view and attached to every lead.
     * Stored in sessionStorage only and never contains PII.
     */
    const ATTRIBUTION_KEY = "mm_attribution";
    const ATTRIBUTION_PARAMS = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "gclid",
      "gbraid",
      "wbraid",
      "fbclid",
    ] as const;

    function readStoredAttribution(): Record<string, string> {
      try {
        return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) || "{}");
      } catch {
        return {};
      }
    }

    /** Call on every client navigation; only the first touch of the session is kept,
     *  except that a later visit carrying new campaign params replaces it. */
    export function captureAttribution(): Record<string, string> {
      if (typeof window === "undefined") return {};

      const stored = readStoredAttribution();
      const params = new URLSearchParams(window.location.search);
      const fresh: Record<string, string> = {};
      for (const key of ATTRIBUTION_PARAMS) {
        const val = params.get(key);
        if (val) fresh[key] = val.slice(0, 300);
      }

      if (Object.keys(stored).length > 0 && Object.keys(fresh).length === 0) return stored;

      const next: Record<string, string> = {
        ...fresh,
        landing_page: (window.location.pathname + window.location.search).slice(0, 300),
        first_seen_at: new Date().toISOString(),
      };
      try {
        const ref = document.referrer ? new URL(document.referrer) : null;
        if (ref && ref.host !== window.location.host) next.referrer = ref.origin + ref.pathname;
      } catch {
        // Ignore malformed referrers
      }
      try {
        sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
      } catch {
        // Ignore session storage errors
      }
      return next;
    }

    /** Attribution to send with a lead: stored first touch plus the page the form was on. */
    export function getLeadAttribution(): Record<string, string> {
      if (typeof window === "undefined") return {};
      const stored = readStoredAttribution();
      const base = Object.keys(stored).length ? stored : captureAttribution();
      return { ...base, submitted_from: window.location.pathname.slice(0, 300) };
    }

    export interface UtmParams {
      source: string;
      medium: string;
      campaign: string;
      content?: string;
      term?: string;
    }

    export const UTM_CHANNEL_PRESETS = [
      { id: "linkedin", label: "LinkedIn Post", source: "linkedin", medium: "social", campaign: "nov_post" },
      { id: "whatsapp", label: "WhatsApp Share", source: "whatsapp", medium: "messaging", campaign: "direct_share" },
      { id: "facebook", label: "Facebook Post", source: "facebook", medium: "social", campaign: "nov_post" },
      { id: "email_signature", label: "Email Signature", source: "email", medium: "signature", campaign: "team_signature" },
    ] as const;

    function cleanUtmValue(value: string): string {
      return value
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "_")
        .replace(/[^a-z0-9._-]/g, "");
    }

    /** Build a canonical URL with clean lowercase UTM parameters for shared links. */
    export function buildUtmUrl(
      pathOrUrl: string,
      utm: UtmParams,
      baseUrl = "https://www.minmurasu.digital"
    ): string {
      const url = pathOrUrl.startsWith("http")
        ? new URL(pathOrUrl)
        : new URL(pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`, baseUrl);

      const source = cleanUtmValue(utm.source);
      const medium = cleanUtmValue(utm.medium);
      const campaign = cleanUtmValue(utm.campaign);
      const content = utm.content ? cleanUtmValue(utm.content) : "";
      const term = utm.term ? cleanUtmValue(utm.term) : "";

      if (source) url.searchParams.set("utm_source", source);
      if (medium) url.searchParams.set("utm_medium", medium);
      if (campaign) url.searchParams.set("utm_campaign", campaign);
      if (content) url.searchParams.set("utm_content", content);
      if (term) url.searchParams.set("utm_term", term);

      return url.toString();
    }
