/**
 * Target locations for the footer's "Locations we serve" list (from nyxgenit_target_locations_95_seo_keywords.xlsx).
 * Every location gets the same five search phrases; each phrase has its own page at /<slug>,
 * which links on to the service page that answers it.
 */
export const TARGET_LOCATIONS = [
  "Panchkula", "Chandigarh", "Ludhiana", "Mohali", "Zirakpur", "Delhi", "Noida", "Gurgaon", "Jalandhar", "Shimla",
  "Tricity", "New Delhi", "Lucknow", "Mumbai", "Pune", "Hyderabad", "Bangalore", "Kerala", "Patiala",
];

/** `slugs`: the six catalogue services shown in the page's "What we do" grid, each linking to /services/<slug>. */
const SEO_SLUGS = ["local-seo", "seo-services", "technical-seo", "content-marketing", "link-building", "ecommerce-seo"];
export const LOCATION_SERVICES = [
  { label: "SEO agency", href: "/services/seo-services", slugs: SEO_SLUGS },
  { label: "SEO company", href: "/services/seo-services", slugs: SEO_SLUGS },
  { label: "Local SEO services", href: "/services/local-seo", slugs: ["local-seo", "google-business-profile", "online-review-management", "seo-for-small-business", "core-web-vitals", "link-building"] },
  { label: "Digital marketing agency", href: "/digital-marketing", slugs: ["seo-services", "google-ads", "social-media-marketing", "content-marketing", "landing-page-design", "online-reputation-management"] },
  { label: "Google Ads agency", href: "/services/google-ads", slugs: ["google-ads", "performance-max", "shopping-ads", "google-local-service-ads", "remarketing-ads", "youtube-ads"] },
];

const kebab = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/** One page per phrase, e.g. { slug: "seo-agency-in-panchkula", name: "SEO agency in Panchkula" }. */
export const LOCATION_PAGES = TARGET_LOCATIONS.flatMap((loc) =>
  LOCATION_SERVICES.map((service) => ({ slug: `${kebab(service.label)}-in-${kebab(loc)}`, name: `${service.label} in ${loc}`, loc, service })),
);
