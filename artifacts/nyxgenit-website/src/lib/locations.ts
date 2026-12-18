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
  { label: "SEO outsourcing company", href: "/services/seo-outsourcing", slugs: ["seo-outsourcing", ...SEO_SLUGS.slice(1)] },
];

/** US states and cities: one "Digital Marketing Agency <place>" page each, grouped by state. */
export const US_LOCATIONS: [string, string[]][] = [
  ["Alabama", ["Birmingham", "Huntsville"]],
  ["Alaska", ["Anchorage"]],
  ["Arizona", ["Scottsdale", "Phoenix"]],
  ["Arkansas", ["Bentonville", "Little Rock"]],
  ["California", ["Los Angeles", "San Francisco", "San Jose", "Beverly Hills", "San Diego", "Irvine", "Palo Alto", "Santa Monica", "Pleasanton"]],
  ["Colorado", ["Denver", "Boulder"]],
  ["Connecticut", ["Greenwich", "Stamford"]],
  ["Delaware", ["Wilmington"]],
  ["Florida", ["Miami", "Fort Lauderdale", "Naples", "West Palm Beach", "Tampa"]],
  ["Georgia", ["Atlanta"]],
  ["Hawaii", ["Honolulu"]],
  ["Idaho", ["Boise"]],
  ["Illinois", ["Chicago", "Naperville"]],
  ["Indiana", ["Carmel"]],
  ["Iowa", ["Des Moines"]],
  ["Kansas", ["Overland Park"]],
  ["Kentucky", ["Louisville"]],
  ["Louisiana", ["New Orleans"]],
  ["Maine", ["Portland"]],
  ["Maryland", ["Bethesda", "Baltimore"]],
  ["Massachusetts", ["Boston", "Cambridge"]],
  ["Michigan", ["Troy"]],
  ["Minnesota", ["Minneapolis"]],
  ["Mississippi", ["Jackson"]],
  ["Missouri", ["Kansas City"]],
  ["Montana", ["Bozeman"]],
  ["Nebraska", ["Omaha"]],
  ["Nevada", ["Las Vegas"]],
  ["New Hampshire", ["Manchester"]],
  ["New Jersey", ["Jersey City", "Princeton"]],
  ["New Mexico", ["Santa Fe"]],
  ["New York", ["New York"]],
  ["North Carolina", ["Charlotte", "Raleigh"]],
  ["North Dakota", ["Fargo"]],
  ["Ohio", ["Columbus"]],
  ["Oklahoma", ["Oklahoma City"]],
  ["Oregon", ["Portland"]],
  ["Pennsylvania", ["Philadelphia"]],
  ["Rhode Island", ["Providence"]],
  ["South Carolina", ["Charleston"]],
  ["South Dakota", ["Sioux Falls"]],
  ["Tennessee", ["Nashville"]],
  ["Texas", ["Austin", "Dallas", "Houston", "Plano"]],
  ["Utah", ["Salt Lake City"]],
  ["Vermont", ["Burlington"]],
  ["Virginia", ["Arlington"]],
  ["Washington", ["Seattle", "Bellevue"]],
  ["West Virginia", ["Charleston"]],
  ["Wisconsin", ["Milwaukee"]],
  ["Wyoming", ["Jackson"]],
  ["District of Columbia", ["Washington"]],
];

const kebab = (s: string) => s.toLowerCase().replace(/,/g, "").replace(/\s+/g, "-");
const US_SERVICE = { label: "Digital Marketing Agency", href: "/digital-marketing", slugs: LOCATION_SERVICES[3].slugs };
const US_SEO_OUTSOURCING = LOCATION_SERVICES[5];

/**
 * One page per phrase, e.g. { slug: "seo-agency-in-panchkula", name: "SEO agency in Panchkula" } (India)
 * or { slug: "digital-marketing-agency-boston-massachusetts", name: "Digital Marketing Agency Boston, Massachusetts" } and
 * { slug: "seo-outsourcing-company-in-massachusetts", name: "SEO outsourcing company in Massachusetts" } (US).
 * `group` is the city (India) or state (US) that the footer and "More in" list group by.
 */
export const LOCATION_PAGES = [
  ...TARGET_LOCATIONS.flatMap((loc) =>
    LOCATION_SERVICES.map((service) => ({ slug: `${kebab(service.label)}-in-${kebab(loc)}`, name: `${service.label} in ${loc}`, loc, group: loc, country: "India", service })),
  ),
  ...US_LOCATIONS.flatMap(([state, cities]) =>
    [state, ...cities.map((c) => `${c}, ${state}`)].map((loc) => ({
      slug: `digital-marketing-agency-${kebab(loc)}`,
      name: `Digital Marketing Agency ${loc}`,
      loc,
      group: state,
      country: "United States",
      service: US_SERVICE,
    })),
  ),
  // One "SEO outsourcing company in <state>" page per US state (states only, not cities), after the agency pages.
  ...US_LOCATIONS.map(([state]) => ({
    slug: `seo-outsourcing-company-in-${kebab(state)}`,
    name: `SEO outsourcing company in ${state}`,
    loc: state,
    group: state,
    country: "United States",
    service: US_SEO_OUTSOURCING,
  })),
];
