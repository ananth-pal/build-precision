import { afterEach, describe, expect, it, vi } from "vitest";
import { GOOGLE_TAG_BOOTSTRAP, GOOGLE_TAG_URL, updateGoogleAnalyticsConsent } from "@/lib/google-tag";

afterEach(() => {
  delete window.dataLayer;
  delete window.gtag;
});

describe("site-wide Google container", () => {
  it("loads the requested GTM-P4JD7NGX container", () => {
    expect(GOOGLE_TAG_URL).toBe("https://www.googletagmanager.com/gtm.js?id=GTM-P4JD7NGX");
  });

  it("queues one container startup and denies tracking before consent", () => {
    new Function("window", GOOGLE_TAG_BOOTSTRAP)(window);
    const queue = window.dataLayer ?? [];
    expect(queue.filter((item) => (item as { event?: string }).event === "gtm.js")).toHaveLength(1);
    const first = Array.from(queue[0] as ArrayLike<unknown>);
    expect(first).toEqual(["consent", "default", {
      analytics_storage: "denied", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    }]);
  });

  it("honours acceptance and rejection of analytics", () => {
    window.gtag = vi.fn();
    updateGoogleAnalyticsConsent(true);
    expect(window.gtag).toHaveBeenLastCalledWith("consent", "update", { analytics_storage: "granted" });
    updateGoogleAnalyticsConsent(false);
    expect(window.gtag).toHaveBeenLastCalledWith("consent", "update", { analytics_storage: "denied" });
  });
});