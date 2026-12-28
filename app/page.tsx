import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { FeatureExplorer } from "./components/feature-explorer";
import { Faq } from "./components/faq";
import { SiteSchema } from "./components/site-schema";
import { pageMetadata } from "./seo";

export const metadata = pageMetadata("/");

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <SiteSchema />
        <Hero />
        <FeatureExplorer />
        <Faq />
      </main>
    </>
  );
}
