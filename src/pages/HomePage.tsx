import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Teaching } from "@/components/home/Teaching";
import { About } from "@/components/home/About";
import { PeerFeedback } from "@/components/home/PeerFeedback";
import { OutsideDesign } from "@/components/home/OutsideDesign";
import { Experience } from "@/components/home/Experience";
import { Footer } from "@/components/layout/Footer";
import { usePageMeta } from "@/hooks/usePageMeta";
import { siteConfig } from "../../site.config";

export default function HomePage() {
  usePageMeta({ title: siteConfig.title, description: siteConfig.description, path: "/" });
  return (
    <>
      <main>
        <Hero />
        <SelectedWork />
        <Teaching />
        <About />
        <PeerFeedback />
        <OutsideDesign />
        <Experience />
      </main>
      <Footer />
    </>
  );
}
