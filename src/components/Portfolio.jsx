import Landing from "./Landing";
import { Suspense, lazy } from "react";

const About = lazy(() => import("./About"));
const Experience = lazy(() => import("./Experience"));
const Education = lazy(() => import("./Education"));
const Skills = lazy(() => import("./Skills"));
const Ventures = lazy(() => import("./Ventures"));
const Contact = lazy(() => import("./Contact"));
const Footer = lazy(() => import("./Footer"));
const ToggleDemo = lazy(() => import("./ToggleDemo"));

export default function Portfolio({ visibleBalls, setVisibleBalls }) {
  return (
    <Suspense fallback={null}>
      <div id="portfolio-container">
        <Landing />
        <div
          id="portfolio-section-container"
          className={visibleBalls ? "shadow" : ""}
        >
          <ToggleDemo
            visibleBalls={visibleBalls}
            setVisibleBalls={setVisibleBalls}
          />
          <About />
          <Experience />
          <Skills />
          <Ventures />
          <Education />
          <Contact />
          <Footer />
        </div>
      </div>
    </Suspense>
  );
}
