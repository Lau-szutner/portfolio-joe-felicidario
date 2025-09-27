export default function About() {
  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>ABOUT</h1>
      </div>
      <div className="main-content-container">
        <h2 className="semibold-subheader">Hi, I'm Joe</h2>
        <p>
          I’m a creative and versatile Software Engineer with 3+ years of
          experience building scalable web and mobile applications. I solve
          complex problems and lead cross-functional teams. I’m passionate about
          creating high-performance, user-focused experiences and driving
          continuous improvement.
        </p>

        <div className="links-container">
          <a href="https://github.com/JFlec" target="_blank">
            github
          </a>
          <a
            href="https://www.linkedin.com/in/joe-felicidario/"
            target="_blank"
          >
            linkedin
          </a>
          <a
            href="https://drive.google.com/file/d/1gdfSwWmc1EdLoKKzOtrYczAawf8DWhso2fWNDbUUer4/view"
            target="_blank"
            rel="noopener"
          >
            résumé
          </a>
        </div>
      </div>
    </div>
  );
}
