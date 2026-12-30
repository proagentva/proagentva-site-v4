import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import Trust from "./sections/Trust";
import Problem from "./sections/Problem";
import Calculator from "./sections/Calculator";
import Flow from "./sections/Flow";
import Widgets from "./sections/Widgets";
import Services from "./sections/Services";
import Results from "./sections/Results";
import HumanAI from "./sections/HumanAI";
import OwnApps from "./sections/OwnApps";
import HowItWorks from "./sections/HowItWorks";
import Reviews from "./sections/Reviews";
import People from "./sections/People";
import Faq from "./sections/Faq";
import Audit from "./sections/Audit";
import Footer from "./sections/Footer";
import { LeadProvider } from "./lib/lead";

export default function App() {
  return (
    <LeadProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Trust />
        <Problem />
        <Calculator />
        <Flow />
        <Widgets />
        <Services />
        <Results />
        <HumanAI />
        <OwnApps />
        <HowItWorks />
        <Reviews />
        <People />
        <Faq />
        <Audit />
      </main>
      <Footer />
    </LeadProvider>
  );
}
