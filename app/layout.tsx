import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "./components/footer";
import { siteUrl } from "./seo";
import "./globals.css";

const geist = localFont({
  src: "../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "CareerPilot",
  icons: { apple: "/website-assets/icons/apple-touch-icon.png" },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { "max-image-preview": "large" },
        },
};

function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!id) return null;

  if (/^GTM-[A-Z0-9]+$/.test(id)) {
    return <GoogleTagManager gtmId={id} />;
  }

  return /^G-[A-Z0-9]+$/.test(id) ? <GoogleAnalytics gaId={id} /> : null;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PH" className={geist.className}>
      <body id="top">
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
