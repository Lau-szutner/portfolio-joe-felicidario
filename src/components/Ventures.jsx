export default function Ventures() {
  const experience = [
    {
      name: "greenlit",
      title: "Software Engineer",
      bulletpoints: [
        "Built Greenlit, a local ride-sharing platform for The Woodlands, enabling seamless booking and driver-rider matching.",
        "Developed the web platform in React and the mobile app in React Native, ensuring consistent cross-platform experiences.",
        "Implemented real-time ride tracking, payment integration, and secure authentication.",
        "Directed product development, deployment, and strategy, establishing a scalable foundation for growth and community adoption.",
      ],
    },
    {
      name: "BisectHosting",
      title: "Brand Partner",
      bulletpoints: [
        "Partnered with Bisect to drive brand growth through referral and promotional campaigns.",
        "Maintained an active base of referred clients with strong ongoing engagement.",
        "Delivered user savings and widespread promo code adoption through targeted campaigns.",
        "Generated six-figure link impressions across platforms, expanding reach and brand visibility.",
      ],
    },
  ];

  return (
    <div className="component-container">
      <div className="secondary-content-container">
        <h1>VENTURES</h1>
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
