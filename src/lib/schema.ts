// Shared Schema.org structured data for search engines.
export const SITE_URL = "https://pentagonmachines.in";
export const ORG_ID = `${SITE_URL}/#organization`;

const address = {
  "@type": "PostalAddress",
  streetAddress: "Sidco Plot 12, Ambattur Industrial Estate",
  addressLocality: "Chennai",
  addressRegion: "Tamil Nadu",
  postalCode: "600098",
  addressCountry: "IN",
};

const internationalAreas = ["US", "GB", "DE", "FR", "IT", "NL", "SE", "JP", "EU", "Global"];

const contactPoint = {
  "@type": "ContactPoint",
  contactType: "International Sales & RFQ",
  telephone: "+91-86374-81952",
  email: "enquiries@sellvindsgroup.com",
  areaServed: "Global",
  availableLanguage: ["English"],
};

const provider = { "@id": ORG_ID };

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Pentagon Machines and Services Pvt. Ltd.",
  alternateName: ["Pentagon Machines", "Pentagon Machines & Services"],
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  description:
    "Precision contract manufacturer in Chennai, India: CNC machining, gear cutting and cleanroom hydraulic assembly for global OEMs.",
  foundingDate: "1979",
  address,
  email: "enquiries@sellvindsgroup.com",
  telephone: "+91-86374-81952",
  contactPoint,
  areaServed: internationalAreas,
  parentOrganization: { "@type": "Organization", name: "Sellvinds Group" },
  knowsAbout: [
    "Precision CNC Machining",
    "OEM Contract Manufacturing",
    "Gear Cutting and Hobbing",
    "Power Take-Off Gearboxes",
    "Hydraulic Assemblies",
    "PPAP and First Article Inspection",
    "Export Manufacturing",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "certification",
    name: "ISO 9001:2015 Quality Management System",
    description: "Quality management system certified by Intertek (UKAS-accredited).",
    recognizedBy: { "@type": "Organization", name: "Intertek" },
  },
  naics: "332710",
  isicV4: "2592",
  identifier: [
    {
      "@type": "PropertyValue",
      propertyID: "NIC-2008",
      name: "NIC-2008 (India)",
      value: "25920",
      description:
        "Treatment and coating of metals; machining — Indian classification equivalent to ISIC Rev.4 2592.",
    },
    {
      "@type": "PropertyValue",
      propertyID: "NIC-2008",
      name: "NIC-2008 (India)",
      value: "28140",
      description:
        "Gears and gearing, for machine or motor vehicle power transmission — Indian classification equivalent to ISIC Rev.4 2814.",
    },
  ],
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: "Pentagon Machines and Services Pvt. Ltd.",
  parentOrganization: provider,
  url: SITE_URL,
  image: `${SITE_URL}/favicon.png`,
  email: "enquiries@sellvindsgroup.com",
  telephone: "+91-86374-81952",
  priceRange: "$$$",
  address,
  areaServed: internationalAreas,
  contactPoint,
};

export const services = [
  {
    name: "Precision CNC Machining",
    serviceType: "Contract precision machining",
    path: "/capabilities/machining",
    description:
      "CNC machining of housings, shafts and valve bodies in steel, cast iron, ductile iron and non-ferrous alloys, with in-house fixtures, gauges and DFM support.",
  },
  {
    name: "Hydraulic & Electromechanical Assembly",
    serviceType: "Contract hydraulic assembly and testing",
    path: "/capabilities/assembly",
    description:
      "Cleanroom assembly of PTO gearboxes, hydraulic spool valves and gear pumps up to 30 kg, functionally tested and serialised for full traceability.",
  },
  {
    name: "Gear Cutting & Grinding",
    serviceType: "Precision gear manufacturing",
    path: "/capabilities/gear-cutting",
    description:
      "Spur and helical gears, splined shafts and transmission components produced by CNC hobbing, shaping, shaving, broaching and grinding, with in-house profile and lead testing.",
  },
];

export const serviceSchema = (s: (typeof services)[number]) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${s.path}#service`,
  name: s.name,
  serviceType: s.serviceType,
  description: s.description,
  url: `${SITE_URL}${s.path}`,
  provider,
  areaServed: internationalAreas,
  audience: { "@type": "BusinessAudience", audienceType: "OEM manufacturers" },
});

export const servicesCatalog = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Precision manufacturing services",
  itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: serviceSchema(s) })),
};
