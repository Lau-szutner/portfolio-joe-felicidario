export default function Experience() {
  const experience = [
    {
      name: "QA Wolf",
      title: "QA Engineer",
      bulletpoints: [
        "Diagnosed, reproduced, and documented software defects, accelerating resolution and improving product quality.",
        "Engineered and maintained end-to-end Playwright test suites in JavaScript, ensuring reliable coverage across workflows.",
        "Optimized QA Wolf’s testing infrastructure and tooling, streamlining pipelines and boosting efficiency.",
        "Addressed client technical needs by translating requirements into effective automated testing strategies.",
      ],
    },
    {
      name: "BigChadGuys",
      title: "Software Engineer",
      bulletpoints: [
        "Scaled the BigChadGuys venture to ~$100K in monthly revenue by leveraging community engagement.",
        "Developed and maintained BigChadGuys projects in Java, releasing regular updates and new features.",
        "Produced promotional and educational content, garnering 40M+ views and 25M+ downloads across platforms.",
        "Collaborated with artists, developers, and writers to ensure high product quality and drive creative innovation.",
      ],
    },
    {
      name: "Sock Club",
      title: "Software Engineer",
      bulletpoints: [
        "Led development of a DIY design tool, resulting in a 3x increase in revenue and a 5x surge in user retention.",
        "Implemented an internal API to generate 3D-rendered images of user designs, streamlining workflows and automation.",
        "Redesigned the company website for seamless mobile compatibility, improving cross-device user experience.",
        "Partnered with design teams to develop internal tools and enhance the intake pipeline.",
      ],
    },
  ];

  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>EXPERIENCE</h1>
      </div>
      <div className="main-content-container">
        <div className="experience-container">
          {experience.map((experience, idx) => {
            return (
              <div key={idx}>
                <h1 className="bold-header">{experience.name}</h1>
                <h2 className="semibold-subheader">{experience.title}</h2>
                <div className="bulletpoint-container">
                  {experience.bulletpoints.map((bulletpoint, idx) => {
                    return (
                      <p className="bulletpoint" key={idx}>
                        {bulletpoint}
                      </p>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
