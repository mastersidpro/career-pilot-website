import { pages, siteUrl } from "../seo";
import { tools } from "../tools";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "CareerPilot",
      url: siteUrl.href,
      inLanguage: "en-PH",
    },
    {
      "@type": "MobileApplication",
      name: "CareerPilot",
      url: siteUrl.href,
      description: pages["/"].description,
      applicationCategory: "BusinessApplication",
      operatingSystem: ["Android", "iOS"],
      image: new URL("/website-assets/brand/app-icon.png", siteUrl).href,
      screenshot: new URL("/website-assets/screenshots/home.png", siteUrl).href,
      featureList: tools.map((tool) => tool.title),
      offers: { "@type": "Offer", price: 0, priceCurrency: "PHP" },
    },
  ],
};

export function SiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
