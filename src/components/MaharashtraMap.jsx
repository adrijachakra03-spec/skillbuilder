import { useState } from "react";

const districts = {
  Pune: {
    region: "Western Maharashtra",
    industries: ["Technology", "Manufacturing", "Automotive"],
    demand: [
      ["AI / ML", "+34%"],
      ["Industrial Automation", "+27%"],
      ["EV Systems", "+24%"],
    ],
    supply: "MODERATE",
    gap: "HIGH",
    opportunity: "Industrial AI & Automation",
    skills: [
      "Python",
      "Machine Learning",
      "Industrial IoT",
      "PLC",
    ],
    x: "48%",
    y: "57%",
  },

  Mumbai: {
    region: "Konkan",
    industries: ["Finance", "Technology", "Media"],
    demand: [
      ["FinTech", "+31%"],
      ["Data Analytics", "+26%"],
      ["Cybersecurity", "+22%"],
    ],
    supply: "HIGH",
    gap: "MODERATE",
    opportunity: "AI-powered Financial Services",
    skills: [
      "Python",
      "SQL",
      "AI",
      "Risk Analytics",
    ],
    x: "25%",
    y: "52%",
  },

  Nashik: {
    region: "Northern Maharashtra",
    industries: [
      "Manufacturing",
      "Agriculture",
      "Automotive",
    ],
    demand: [
      ["EV Manufacturing", "+29%"],
      ["Automation", "+25%"],
      ["AgriTech", "+19%"],
    ],
    supply: "LOW",
    gap: "HIGH",
    opportunity: "EV Manufacturing",
    skills: [
      "EV Systems",
      "PLC",
      "Robotics",
      "Battery Technology",
    ],
    x: "37%",
    y: "32%",
  },

  Nagpur: {
    region: "Vidarbha",
    industries: [
      "Logistics",
      "Manufacturing",
      "Energy",
    ],
    demand: [
      ["Logistics Tech", "+23%"],
      ["Renewable Energy", "+21%"],
      ["Automation", "+18%"],
    ],
    supply: "MODERATE",
    gap: "MODERATE",
    opportunity: "Smart Logistics",
    skills: [
      "Data Analytics",
      "IoT",
      "Supply Chain",
      "Automation",
    ],
    x: "76%",
    y: "39%",
  },

  Aurangabad: {
    region: "Marathwada",
    industries: [
      "Automotive",
      "Manufacturing",
      "Engineering",
    ],
    demand: [
      ["EV Systems", "+28%"],
      ["Robotics", "+23%"],
      ["Industrial AI", "+20%"],
    ],
    supply: "LOW",
    gap: "HIGH",
    opportunity: "Smart Manufacturing",
    skills: [
      "Robotics",
      "PLC",
      "AI",
      "Industrial IoT",
    ],
    x: "58%",
    y: "43%",
  },
};

function MaharashtraMap() {
  const [activeDistrict, setActiveDistrict] =
    useState("Pune");

  const district = districts[activeDistrict];

  return (
    <section
      className="maharashtra-section"
      id="market"
    >
      <div className="market-heading">
        <div>
          <span className="section-number">
            02 / REGIONAL INTELLIGENCE
          </span>

          <h2>
            Maharashtra
            <br />
            <span>is moving.</span>
          </h2>
        </div>

        <p>
          Select a district to see where demand is
          growing, where supply is falling behind,
          and what opportunity is emerging.
        </p>
      </div>

      <div className="district-interface">

        {/* ================================
            MAHARASHTRA MAP
        ================================= */}

        <div className="map-panel">

          <div className="map-top">
            <div>
              <span>SKILL INTELLIGENCE</span>
              <strong>MAHARASHTRA</strong>
            </div>

            <div className="live-pill">
              <i />
              LIVE
            </div>
          </div>

          <div className="maharashtra-map">

            <div className="map-glow" />

            <div className="state-shape">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            {Object.entries(districts).map(
              ([name, data]) => (
                <button
                  key={name}
                  className={`district-point ${
                    activeDistrict === name
                      ? "selected"
                      : ""
                  }`}
                  style={{
                    left: data.x,
                    top: data.y,
                  }}
                  onClick={() =>
                    setActiveDistrict(name)
                  }
                  aria-label={`Explore ${name}`}
                  type="button"
                >
                  <i />
                  <span>{name}</span>
                </button>
              )
            )}
          </div>

          <div className="map-legend">

            <span>
              <i className="legend-warm" />
              pressure
            </span>

            <span>
              <i className="legend-cool" />
              opportunity
            </span>

          </div>
        </div>

        {/* ================================
            DISTRICT INTELLIGENCE
        ================================= */}

        <div
          className="district-panel"
          key={activeDistrict}
        >

          {/* DISTRICT HEADER */}

          <div className="district-header">

            <div>
              <span>
                {district.region}
              </span>

              <h3>
                {activeDistrict}
              </h3>
            </div>

            <div className="district-gap">
              <small>SKILL GAP</small>
              <strong>{district.gap}</strong>
            </div>

          </div>

          {/* INDUSTRIES */}

          <div className="industry-tags">
            {district.industries.map(
              (industry) => (
                <span key={industry}>
                  {industry}
                </span>
              )
            )}
          </div>

          {/* MARKET DEMAND */}

          <div className="demand-section">

            <div className="mini-heading">
              <span>MARKET DEMAND</span>
              <small>12 MONTH CHANGE</small>
            </div>

            {district.demand.map(
              ([skill, value]) => {

                const percentage =
                  parseInt(
                    value.replace("+", ""),
                    10
                  );

                return (
                  <div
                    className="demand-row"
                    key={skill}
                  >

                    <span>{skill}</span>

                    <div className="demand-line">
                      <i
                        style={{
                          width: `${Math.min(
                            100,
                            percentage * 2.3
                          )}%`,
                        }}
                      />
                    </div>

                    <strong>{value}</strong>

                  </div>
                );
              }
            )}

          </div>

          {/* DISTRICT DETAILS */}

          <div className="district-details">

            <div>
              <span>TRAINING SUPPLY</span>
              <strong>
                {district.supply}
              </strong>
            </div>

            <div>
              <span>
                PRIORITY OPPORTUNITY
              </span>

              <strong>
                {district.opportunity}
              </strong>
            </div>

          </div>

          {/* REQUIRED SKILLS */}

          <div className="required-skills">

            <span>SKILLS REQUIRED</span>

            <div>
              {district.skills.map(
                (skill) => (
                  <button
                    key={skill}
                    type="button"
                  >
                    {skill}
                  </button>
                )
              )}
            </div>

          </div>

          {/* ACTION */}

          <button
            className="district-action"
            type="button"
          >
            Explore {activeDistrict} intelligence
            <span>→</span>
          </button>

        </div>
      </div>
    </section>
  );
}

export default MaharashtraMap;