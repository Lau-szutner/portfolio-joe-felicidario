export default function ToggleDemo({ visibleBalls, setVisibleBalls }) {
  return (
    <div id="toggle-container">
      <p>quiet mode</p>
      <label className="toggle">
        <input
          type="checkbox"
          checked={!visibleBalls}
          onChange={() => setVisibleBalls(!visibleBalls)}
          aria-label="Toggle Ballpit"
        />
        <span className="slider" />
      </label>
    </div>
  );
}
