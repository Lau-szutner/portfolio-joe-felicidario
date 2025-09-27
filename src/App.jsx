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
          colors={[0x6a0dad, 0xff61a6, 0xff8c42]}
        />
      </div>
    </div>
  );
}
