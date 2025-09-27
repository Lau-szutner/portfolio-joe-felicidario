import Portfolio from "./components/Portfolio";
import { useState, lazy, Suspense } from "react";

import "./style/general.css";

export default function App() {
  const [visibleBalls, setVisibleBalls] = useState(true);

  const Ballpit = lazy(() => import("./components/Ballpit"));
  return (
    <div className="app-container">
      <Portfolio
        visibleBalls={visibleBalls}
        setVisibleBalls={setVisibleBalls}
      />

      {visibleBalls && (
        <div id="canvas-container">
          <Suspense fallback={null}>
            <Ballpit
              count={60}
              gravity={0}
              friction={0.9975}
              wallBounce={0.95}
              followCursor={false}
              spawnPerSecond={20}
              spawnOrigin={"random"}
              colors={[0xdc143c, 0xf75270, 0xf7cac9]}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
