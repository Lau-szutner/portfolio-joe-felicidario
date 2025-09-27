import Portfolio from "./components/Portfolio";
import Ballpit from "./components/Ballpit";

import "./style/general.css";

export default function App() {
  return (
    <div className="app-container">
      <Portfolio />
      <div id="canvas-container">
        <Ballpit
          count={60}
          gravity={0.01}
          friction={0.9975}
          wallBounce={0.95}
          followCursor={false}
          spawnPerSecond={20}
          spawnOrigin={"random"}
          colors={[0x3a2f6b, 0x36669c, 0x41a0ae, 0x3ec995, 0x77f07f]}
        />
      </div>
    </div>
  );
}
