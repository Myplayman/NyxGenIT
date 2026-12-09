/**
 * Target locations for the footer's "Locations we serve" list (from nyxgenit_target_locations_95_seo_keywords.xlsx).
 * Every location gets the same five search phrases; each phrase has its own page at /locations/<slug>,
 * which links on to the service page that answers it.
 */
export const TARGET_LOCATIONS = [
  "Panchkula", "Chandigarh", "Ludhiana", "Mohali", "Zirakpur", "Delhi", "Noida", "Gurgaon", "Jalandhar", "Shimla",
  "Tricity", "New Delhi", "Lucknow", "Mumbai", "Pune", "Hyderabad", "Bangalore", "Kerala", "Patiala",
];

export const LOCATION_SERVICES = [
  { label: "SEO agency", href: "/services/seo-services" },
  { label: "SEO company", href: "/services/seo-services" },
  { label: "Local SEO services", href: "/services/local-seo" },
  { label: "Digital marketing agency", href: "/digital-marketing" },
  { label: "Google Ads agency", href: "/services/google-ads" },
];

const kebab = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/** One page per phrase, e.g. { slug: "seo-agency-in-panchkula", name: "SEO agency in Panchkula" }. */
export const LOCATION_PAGES = TARGET_LOCATIONS.flatMap((loc) =>
  LOCATION_SERVICES.map((service) => ({ slug: `${kebab(service.label)}-in-${kebab(loc)}`, name: `${service.label} in ${loc}`, loc, service })),
);
