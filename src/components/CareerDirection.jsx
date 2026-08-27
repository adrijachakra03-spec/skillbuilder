import { useState } from "react";

const careers = {
  "Data Analyst": {
    ready: 68,
    demand: "GROWING",
    skills: [
      { name: "SQL", value: 90 },
      { name: "Excel", value: 95 },
      { name: "Python", value: 80 },
      { name: "Data Visualization", value: 40, gap: true },
    ],
    biggestGap: "Data Visualization",
    description:
      "This is currently your highest-priority skill for this career.",
  },

  "AI / ML Engineer": {
    ready: 52,
    demand: "RISING",
    skills: [
      { name: "Python", value: 82 },
      { name: "Machine Learning", value: 58 },
      { name: "Statistics", value: 64 },
      { name: "Deep Learning", value: 32, gap: true },
    ],
    biggestGap: "Deep Learning",
    description:
      "Building this capability would move you significantly closer to the role.",
  },

  "Product Analyst": {
    ready: 74,
    demand: "GROWING",
    skills: [
      { name: "SQL", value: 88 },
      { name: "Analytics", value: 84 },
      { name: "Excel", value: 92 },
      { name: "Product Metrics", value: 46, gap: true },
    ],
    biggestGap: "Product Metrics",
    description:
      "This is the strongest opportunity to improve your readiness.",
  },
};

function CareerDirection() {
  const [selectedCareer, setSelectedCareer] =
    useState("Data Analyst");

  const career = careers[selectedCareer];

  return (
    <section className="career-section" id="careers">
      <div className="career-heading">
        <div>
          <span className="section-number">
            03 / YOUR DIRECTION
          </span>

          <h2>
            Start with
            <br />
            <span>where you want to go.</span>
          </h2>
        </div>

        <p>
          Don't begin with a random course. Begin with a
          destination. SkillBridge works backwards from your
          target career to reveal the skills that matter most.
        </p>
      </div>

      <div className="career-interface">
        {/* LEFT SIDE */}

        <div className="career-intro">
          <div className="career-intro-label">
            <span className="career-dot" />
            CAREER INTELLIGENCE
          </div>

          <h3>
            Your destination
            <br />
            <span>sets the path.</span>
          </h3>

          <p>
            Choose a career and see how your current
            capabilities compare with what the market
            expects.
          </p>

          <div className="career-selector">
            <span>SELECT TARGET CAREER</span>

            <div className="career-options">
              {Object.keys(careers).map((careerName) => (
                <button
                  key={careerName}
                  className={
                    selectedCareer === careerName
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setSelectedCareer(careerName)
                  }
                >
                  <span>{careerName}</span>
                  <b>
                    {selectedCareer === careerName
                      ? "✓"
                      : "→"}
                  </b>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="career-card">
          <div className="career-card-top">
            <div>
              <span>TARGET CAREER</span>
              <h3>{selectedCareer}</h3>
            </div>

            <div className="career-ready">
              <small>READY</small>
              <strong>{career.ready}%</strong>
            </div>
          </div>

          <div className="career-divider" />

          <div className="career-demand">
            <span>MARKET DEMAND</span>

            <strong>
              <i /> ↗ {career.demand}
            </strong>
          </div>

          <div className="career-divider" />

          <div className="career-skills-heading">
            <span>SKILL READINESS</span>
            <small>CURRENT → REQUIRED</small>
          </div>

          <div className="career-skills">
            {career.skills.map((skill) => (
              <div
                className={`career-skill ${
                  skill.gap ? "gap" : ""
                }`}
                key={skill.name}
              >
                <div className="skill-name">
                  <span>{skill.name}</span>

                  {skill.gap && (
                    <small>PRIORITY GAP</small>
                  )}
                </div>

                <div className="skill-bar">
                  <i
                    style={{
                      width: `${skill.value}%`,
                    }}
                  />
                </div>

                <strong>{skill.value}%</strong>
              </div>
            ))}
          </div>

          <div className="big-gap">
            <span>YOUR BIGGEST GAP</span>

            <div className="big-gap-content">
              <div className="gap-icon">+</div>

              <div>
                <strong>{career.biggestGap}</strong>

                <small>{career.description}</small>
              </div>
            </div>
          </div>

          <button className="career-action">
            Build this skill
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default CareerDirection;