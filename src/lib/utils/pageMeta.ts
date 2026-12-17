import type { Metadata } from "next";

const SITE_NAME = "Merraki Solutions";
const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

/**
 * Page metadata with its own share preview. Without this, inner pages
 * inherit the homepage's og:url and og:title from the root layout, so a
 * shared link to /daily-pnl shows the homepage title and points to "/".
 */
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
