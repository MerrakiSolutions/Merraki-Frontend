import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { Providers } from "./providers";
import { PageWrapper } from "@/components/layout/PageWrapper/PageWrapper";
import { generateOrganizationSchema } from "@/lib/utils/metadata";
import { StructuredData } from "@/components/ui/StructuredData/StructuredData";
import WhatsAppWidget from "@/components/ui/WhatsAppWidget";
import { ClientShell } from "@/components/layout/ClientShell/ClientShell";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Fonts are stored in src/fonts so builds don't depend on downloading from Google
const inter = localFont({
  src: "../fonts/inter.woff2",
  variable: "--font-sans",
  weight: "100 900",
});

const dmSans = localFont({
  src: "../fonts/dm-sans.woff2",
  variable: "--font-display",
  weight: "100 1000",
  display: "swap",
});

const ibmPlexSans = localFont({
  src: "../fonts/ibm-plex-sans.woff2",
  variable: "--font-body",
  weight: "100 700",
  display: "swap",
});

const caveat = localFont({
  src: "../fonts/caveat.woff2",
  weight: "400 700",
  display: "swap",
});

const cormorant = localFont({
  src: "../fonts/cormorant-garamond.woff2",
  variable: "--font-cormorant",
  weight: "300 700",
});

export const metadata: Metadata = {
  title: {
    default: "Merraki Solutions | Fractional CFO and Financial Models for Ecommerce and SaaS",
    template: "%s | Merraki Solutions",
  },
  description:
    "Fractional CFO support, financial models, daily P&Ls and fundraising help for ecommerce and D2C brands and SaaS companies.",
  keywords: [
    "financial modelling",
    "excel templates",
    "startup finance",
    "financial consulting",
    "bookkeeping",
    "merraki solutions",
  ],
  authors: [{ name: "Merraki Solutions" }],
  creator: "Merraki Solutions",
  metadataBase: new URL("https://www.merrakisolutions.com"),
  // Each page points Google to its own www address
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.merrakisolutions.com",
    siteName: "Merraki Solutions",
    title: "Merraki Solutions | Fractional CFO and Financial Models for Ecommerce and SaaS",
    description: "Fractional CFO support, financial models and daily P&Ls for ecommerce brands and SaaS companies.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Merraki Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Merraki Solutions",
    description: "Finance partner for ecommerce and SaaS brands: daily P&Ls, financial models and fractional CFO support.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") ?? "";
  const isPdf = pathname.startsWith("/pdf-preview");

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${ibmPlexSans.variable} ${cormorant.variable} font-sans ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <StructuredData data={generateOrganizationSchema()} />
      </head>
      <body>
        <Providers>
          <PageWrapper noHeader={isPdf} noFooter={isPdf}>
            {children}
          </PageWrapper>
          <Analytics />
          <SpeedInsights />

          {!isPdf && (
            <>
              <ClientShell />
              <WhatsAppWidget />
            </>
          )}
        </Providers>
      </body>
    </html>
  );
}
