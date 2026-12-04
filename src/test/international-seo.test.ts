import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { ORG_ID, organizationSchema, serviceSchema, services } from "@/lib/schema";

const expectedAreas = ["US", "GB", "DE", "FR", "IT", "NL", "SE", "JP", "EU", "Global"];

describe("international SEO structured data", () => {
  it("marks the organization and its RFQ contact point for global sourcing", () => {
    expect(organizationSchema.areaServed).toEqual(expectedAreas);
    expect(organizationSchema.contactPoint).toMatchObject({
      contactType: "International Sales & RFQ",
      areaServed: "Global",
      availableLanguage: ["English"],
    });
  });

  it("declares the ISO 9001:2015 quality credential", () => {
    expect(organizationSchema.hasCredential).toMatchObject({
      credentialCategory: "certification",
      name: "ISO 9001:2015 Quality Management System",
    });
  });

  it("links every service to the organization and international buyers", () => {
    for (const service of services) {
      const schema = serviceSchema(service);
      expect(schema.provider).toEqual({ "@id": ORG_ID });
      expect(schema.areaServed).toEqual(expectedAreas);
    }
  });
});

describe("international sitemap", () => {
  it("gives every listed route self-referencing English and x-default annotations", () => {
    const xml = readFileSync("public/sitemap.xml", "utf8");
    const entries = [...xml.matchAll(/<url>(.*?)<\/url>/g)].map((match) => match[1] ?? "");

    expect(entries).toHaveLength(14);
    for (const entry of entries) {
      const loc = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
      expect(loc).toBeTruthy();
      expect(entry).toContain(`<xhtml:link rel="alternate" hreflang="en" href="${loc}"/>`);
      expect(entry).toContain(`<xhtml:link rel="alternate" hreflang="x-default" href="${loc}"/>`);
      expect(entry).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    }
  });
});
