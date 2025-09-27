import { useEffect, useState } from "react";

export default function Landing() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="logo-container" className={hidden ? "hidden" : ""}>
      <div id="logo">
        <div id="logo-name">
          <h1>JOE FELICIDARIO</h1>
        </div>
        <div id="logo-title">
          <h2>SOFTWARE ENGINEER</h2>
        </div>
        <p>{`and puppy wrangler*`}</p>
      </div>
    </div>
  );
}
