import Landing from "./Landing";
import About from "./About";
import Experience from "./Experience";
import Education from "./Education";
import Skills from "./Skills";

import Contact from "./Contact";
import Ventures from "./Ventures";

export default function Portfolio() {
  return (
    <div id="portfolio-container">
      <Landing />
      <div id="portfolio-section-container">
        <About />
        <Experience />
        <Skills />
        <Ventures />
        <Education />
        <Contact />
      </div>
    </div>
  );
}
