import { Contact } from "../sections/Contact";
import { Deal } from "../sections/Deal";
import { Example } from "../sections/Example";
import { Facts } from "../sections/Facts";
import { Faq } from "../sections/Faq";
import { Footer } from "../sections/Footer";
import { Header } from "../sections/Header";
import { Hero } from "../sections/Hero";
import { Offer } from "../sections/Offer";
// Partners section hidden for now. To restore, uncomment this import, <Partners /> below, and the nav link in Header.tsx.
// import { Partners } from "../sections/Partners";
import { Process } from "../sections/Process";
import { Ticker } from "../sections/Ticker";
import { WhoWeWorkWith } from "../sections/WhoWeWorkWith";

export function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Facts />
      <Ticker />
      <WhoWeWorkWith />
      <Offer />
      <Deal />
      <Process />
      <Example />
      {/* <Partners /> */}
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
