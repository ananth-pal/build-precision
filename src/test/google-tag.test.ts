import { afterEach, describe, expect, it, vi } from "vitest";
import { GOOGLE_TAG_BOOTSTRAP, updateGoogleAnalyticsConsent } from "@/lib/google-tag";

afterEach(() => {
  delete window.dataLayer;
  delete window.gtag;
});

describe("Google container consent", () => {
  it("denies all tracking storage before container startup", () => {
    new Function("window", GOOGLE_TAG_BOOTSTRAP)(window);
    const queue = window.dataLayer ?? [];
    expect(Array.from(queue[0] as ArrayLike<unknown>)).toEqual([
      "consent", "default", {
        analytics_storage: "denied", ad_storage: "denied",
        ad_user_data: "denied", ad_personalization: "denied",
      },
    ]);
    expect(queue.filter(item => (item as { event?: string }).event === "gtm.js")).toHaveLength(1);
  });

  it("grants analytics on acceptance and denies it on rejection", () => {
    window.gtag = vi.fn();
    updateGoogleAnalyticsConsent(true);
    expect(window.gtag).toHaveBeenLastCalledWith("consent", "update", { analytics_storage: "granted" });
    updateGoogleAnalyticsConsent(false);
    expect(window.gtag).toHaveBeenLastCalledWith("consent", "update", { analytics_storage: "denied" });
  });
});