import { useState } from "react";

const pressureData = {
  pressure: {
    number: "01",
    label: "MARKET PRESSURE",
    title: "The market is",
    accent: "under pressure.",
    description:
      "Competition is rising, technology is changing roles, and employers are asking for skills faster than traditional pathways can respond.",
    tags: [
      "Competition ↑",
      "Role disruption ↑",
      "Skill requirements changing",
    ],
    core: "HIGH",
    coreLabel: "MARKET PRESSURE",
  },

  gap: {
    number: "02",
    label: "SKILL GAP",
    title: "The skills",
    accent: "are falling behind.",
    description:
      "Demand is moving faster than the current supply of relevant capabilities. The biggest gaps reveal where targeted learning can create the most value.",
    tags: [
      "Technical skills ↓",
      "Readiness gaps ↑",
      "Training mismatch",
    ],
    core: "68%",
    coreLabel: "SKILL READINESS",
  },

  opportunity: {
    number: "03",
    label: "OPPORTUNITY",
    title: "The gap creates",
    accent: "an opening.",
    description:
      "Where market demand is strong and skilled talent is limited, new opportunities emerge for people who build the right capabilities early.",
    tags: [
      "AI / ML",
      "Industrial automation",
      "EV systems",
    ],
    core: "+34%",
    coreLabel: "DEMAND GROWTH",
  },
};

function PressurePossibility() {
  const [activeTab, setActiveTab] = useState("pressure");

  const current = pressureData[activeTab];

  return (
    <section className="pressure-section" id="pressure">

      {/* =========================
          TABS
      ========================== */}

      <div className="pressure-tabs">

        <button
          type="button"
          className={activeTab === "pressure" ? "active" : ""}
          onClick={() => setActiveTab("pressure")}
        >
          <span>01</span>
          PRESSURE
        </button>

        <button
          type="button"
          className={activeTab === "gap" ? "active" : ""}
          onClick={() => setActiveTab("gap")}
        >
          <span>02</span>
          SKILL GAP
        </button>

        <button
          type="button"
          className={
            activeTab === "opportunity" ? "active" : ""
          }
          onClick={() => setActiveTab("opportunity")}
        >
          <span>03</span>
          OPPORTUNITY
        </button>

      </div>

      {/* =========================
          CONTENT
      ========================== */}

      <div className="pressure-content">

        {/* LEFT */}

        <div
          className="pressure-copy"
          key={activeTab}
        >

          <span className="pressure-label">
            {current.number} / {current.label}
          </span>

          <h2>
            {current.title}
            <br />
            <span>{current.accent}</span>
          </h2>

          <p>
            {current.description}
          </p>

          <div className="pressure-tags">

            {current.tags.map((tag) => (
              <span key={tag}>
                {tag}
              </span>
            ))}

          </div>

        </div>

        {/* RIGHT */}

        <div className="pressure-visual">

          <div className="pressure-orbit orbit-one" />
          <div className="pressure-orbit orbit-two" />
          <div className="pressure-orbit orbit-three" />

          <div className="pressure-dot dot-top" />
          <div className="pressure-dot dot-left" />
          <div className="pressure-dot dot-right" />
          <div className="pressure-dot dot-bottom" />

          <div
            className="pressure-core"
            key={activeTab}
          >
            <strong>{current.core}</strong>

            <span>
              {current.coreLabel}
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default PressurePossibility;