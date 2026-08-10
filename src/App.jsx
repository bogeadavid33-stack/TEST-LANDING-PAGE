import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Problem from "./components/Problem.jsx";
import WhatWeBuild from "./components/WhatWeBuild.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import UseCases from "./components/UseCases.jsx";
import Results from "./components/Results.jsx";
import WhoWeWorkWith from "./components/WhoWeWorkWith.jsx";
import FinalCta from "./components/FinalCta.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <WhatWeBuild />
        <HowItWorks />
        <UseCases />
        <Results />
        <WhoWeWorkWith />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
