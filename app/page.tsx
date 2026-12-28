import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { FeatureExplorer } from "./components/feature-explorer";
import { Faq } from "./components/faq";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeatureExplorer />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
