import { DetailsDrawer } from "./DetailsDrawer";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { RevealObserver } from "./RevealObserver";
import { WhatsAppFab } from "./WhatsAppFab";
import { Contact } from "./sections/Contact";
import { Course } from "./sections/Course";
import { Detox } from "./sections/Detox";
import { Founder } from "./sections/Founder";
import { Healers } from "./sections/Healers";
import { Hero } from "./sections/Hero";
import { Offering } from "./sections/Offering";
import { Online } from "./sections/Online";
import { Packages } from "./sections/Packages";
import { Reviews } from "./sections/Reviews";
import { Services } from "./sections/Services";

/** The one-page site. On /<slug> pages the matching panel is rendered open. */
export function HomePage({ initialSlug }: { initialSlug?: string }) {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Founder />
        <Services />
        <Online />
        <Healers />
        <Offering />
        <Packages />
        <Detox />
        <Course />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
      <DetailsDrawer initialSlug={initialSlug} />
      <RevealObserver />
    </>
  );
}
