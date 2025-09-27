export default function About() {
  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>ABOUT</h1>
      </div>
      <div className="main-content-container">
        <h2 className="semibold-subheader">Hi, I'm Joe</h2>
        <div id="about-text-container">
          <p>
            I’m a software engineer from The Woodlands, TX who loves building
            things that work fast, look great, and actually make an impact.
          </p>
          <p>
            Right now I’m at QA Wolf, where I break, test, and automate
            everything in sight to keep products running smoothly. I also run
            BigChadGuys, a project that grew to $100K a month with a mix of
            engineering, creative work, and content that surpassed 40M+ views.
          </p>
          <p>
            Before that, I built tools at Sock Club that boosted revenue and
            retention, and I launched Greenlit, a ride-sharing platform built
            for my hometown. I’m big on solving problems, pushing ideas from
            concept to reality, and making tech more useful for real people.
          </p>
          <p>
            Outside of work, I’m usually gaming, watching movies, coming up with
            a new project to procrastinate on old projects, or chasing after my
            two puppies, Toot and Puddle.
          </p>
        </div>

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
