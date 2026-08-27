import { useState } from "react";

const years = [
  {
    year: "2026",
    label: "NOW",
    title: "The market is accelerating.",
    description:
      "AI, analytics and automation are moving from specialist skills into everyday business roles.",
    signals: [
      ["AI / ML", 34],
      ["Data Analytics", 28],
      ["Automation", 24],
    ],
    emerging: [
      "AI-assisted Analytics",
      "Cloud Operations",
      "Industrial Automation",
    ],
  },
  {
    year: "2027",
    label: "SHIFTING",
    title: "Skills start converging.",
    description:
      "The strongest professionals begin combining technical capability with domain knowledge.",
    signals: [
      ["AI-Augmented Work", 39],
      ["Cybersecurity", 31],
      ["Product Analytics", 27],
    ],
    emerging: [
      "AI Operations",
      "Decision Intelligence",
      "Digital Product Strategy",
    ],
  },
  {
    year: "2028",
    label: "EMERGING",
    title: "New roles begin taking shape.",
    description:
      "Entirely new combinations of technology and human expertise begin creating new career paths.",
    signals: [
      ["Industrial AI", 42],
      ["Robotics", 35],
      ["AI Systems", 33],
    ],
    emerging: [
      "AI Systems Strategist",
      "Automation Architect",
      "Human-AI Product Designer",
    ],
  },
  {
    year: "2029",
    label: "TRANSFORMING",
    title: "Work itself is being redesigned.",
    description:
      "Automation handles more execution while people move toward judgement, orchestration and innovation.",
    signals: [
      ["Autonomous Systems", 46],
      ["AI Strategy", 41],
      ["Human-AI Design", 37],
    ],
    emerging: [
      "AI Transformation Lead",
      "Autonomous Operations",
      "AI Product Architect",
    ],
  },
  {
    year: "2030",
    label: "HORIZON",
    title: "The career landscape looks different.",
    description:
      "The most valuable careers increasingly sit at the intersection of technology, people and complex decision-making.",
    signals: [
      ["AI Systems", 52],
      ["Automation", 48],
      ["Human-AI Collaboration", 44],
    ],
    emerging: [
      "AI Systems Strategist",
      "Human-AI Product Designer",
      "Automation Architect",
    ],
  },
];

function MarketHorizon() {
  const [activeYear, setActiveYear] = useState(0);

  const current = years[activeYear];

  return (
    <section className="horizon-section" id="horizon">

      {/* HEADER */}
      <div className="horizon-heading">
        <div>
          <span className="section-number">
            03 / THE MARKET AHEAD
          </span>

          <h2>
            The jobs of today
            <br />
            <span>won't look the same tomorrow.</span>
          </h2>
        </div>

        <p>
          Move through the timeline to see how skills,
          roles and opportunities could evolve over the
          coming years.
        </p>
      </div>

      {/* MAIN CARD */}
      <div className="horizon-interface">

        {/* TOP BAR */}
        <div className="horizon-top">
          <div>
            <span>WORKFORCE HORIZON</span>
            <strong>2026 — 2030</strong>
          </div>

          <div className="horizon-status">
            <i />
            PROJECTED MARKET SHIFT
          </div>
        </div>

        {/* TIMELINE */}
        <div className="horizon-timeline">

          <div className="timeline-line" />

          {years.map((item, index) => (
            <button
              key={item.year}
              type="button"
              className={`timeline-year ${
                activeYear === index ? "active" : ""
              }`}
              onClick={() => setActiveYear(index)}
            >
              <span className="timeline-dot" />

              <small>{item.label}</small>

              <strong>{item.year}</strong>
            </button>
          ))}
        </div>

        {/* CONTENT */}
        <div
          className="horizon-content"
          key={current.year}
        >

          {/* LEFT */}
          <div className="horizon-main">

            <span className="horizon-current">
              {current.year} / {current.label}
            </span>

            <h3>{current.title}</h3>

            <p>{current.description}</p>

            {/* MARKET SIGNALS */}
            <div className="horizon-signals">

              <div className="horizon-subheading">
                <span>MARKET SIGNALS</span>
                <small>PROJECTED GROWTH</small>
              </div>

              {current.signals.map(
                ([name, value], index) => (
                  <div
                    className="horizon-signal"
                    key={name}
                  >
                    <span>{name}</span>

                    <div className="horizon-bar">
                      <i
                        style={{
                          width: `${Math.min(
                            value * 1.8,
                            100
                          )}%`,
                          animationDelay: `${
                            index * 0.1
                          }s`,
                        }}
                      />
                    </div>

                    <strong>+{value}%</strong>
                  </div>
                )
              )}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="horizon-future">

            <div className="future-orbit orbit-a" />
            <div className="future-orbit orbit-b" />
            <div className="future-orbit orbit-c" />

            <div className="future-core">
              <span>{current.year}</span>
              <strong>SHIFT</strong>
              <small>MARKET VELOCITY</small>
            </div>

            <div className="future-card future-card-one">
              <span>01</span>
              <strong>
                {current.emerging[0]}
              </strong>
            </div>

            <div className="future-card future-card-two">
              <span>02</span>
              <strong>
                {current.emerging[1]}
              </strong>
            </div>

            <div className="future-card future-card-three">
              <span>03</span>
              <strong>
                {current.emerging[2]}
              </strong>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="horizon-bottom">

          <span>
            ← DRAG / SWIPE THROUGH THE FUTURE
          </span>

          <span>
            {String(activeYear + 1).padStart(2, "0")} / 05
          </span>

        </div>
      </div>
    </section>
  );
}

export default MarketHorizon;