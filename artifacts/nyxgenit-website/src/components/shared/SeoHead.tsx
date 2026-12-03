import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  SITE_NAME,
  SITE_URL,
  DEFAULT_OG_IMAGE,
  canonicalUrl,
  formatPageTitle,
  breadcrumbJsonLd,
} from "@/lib/seo";

const DEDUPE_SELECTORS = [
  'meta[name="description"]',
  'meta[name="robots"]',
  'link[rel="canonical"]',
  'meta[property="og:site_name"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:type"]',
  'meta[property="og:url"]',
  'meta[property="og:image"]',
  'meta[property="og:image:width"]',
  'meta[property="og:image:height"]',
  'meta[name="twitter:card"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
  'meta[name="twitter:image"]',
];

type SeoHeadProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  jsonLd?: object | object[];
  /** Name for the last breadcrumb (defaults to the route's standard name). */
  breadcrumbName?: string;
};

export function SeoHead({
  title,
  description,
  path,
  image,
  type = "website",
  noIndex = false,
  jsonLd,
  breadcrumbName,
}: SeoHeadProps) {
  const url = canonicalUrl(path);
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : DEFAULT_OG_IMAGE;
  const fullTitle = formatPageTitle(title);
  const robotsContent = noIndex ? "noindex, nofollow" : "index, follow";

  useEffect(() => {
    for (const selector of DEDUPE_SELECTORS) {
      const nodes = document.head.querySelectorAll(selector);
      if (nodes.length > 1) {
        nodes.forEach((node) => {
          if (node.hasAttribute("data-seo-static")) {
            node.remove();
          }
        });
      }
    }
  }, [fullTitle, description, url, ogImage, type, robotsContent]);

  const jsonLdArray = [
    ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []),
    ...(path !== "/" && !noIndex ? [breadcrumbJsonLd(path, breadcrumbName)] : []),
  ];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {jsonLdArray.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}
    </Helmet>
  );
}
