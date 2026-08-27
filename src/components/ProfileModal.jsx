import { useState } from "react";

const skillGroups = {
  Programming: [
    "Python",
    "JavaScript",
    "Java",
    "C / C++",
  ],

  "Data & Analytics": [
    "SQL",
    "Excel",
    "Data Analysis",
    "Data Visualization",
  ],

  "AI & Machine Learning": [
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Statistics",
  ],

  Technology: [
    "Cloud",
    "Cybersecurity",
    "IoT",
    "Automation",
  ],

  Business: [
    "Product Management",
    "Business Analysis",
    "Communication",
    "Project Management",
  ],
};

function ProfileModal({ onClose }) {
  const [activeGroup, setActiveGroup] =
    useState("Programming");

  const [selectedSkills, setSelectedSkills] =
    useState([]);

  const toggleSkill = (skill) => {
    setSelectedSkills((current) =>
      current.includes(skill)
        ? current.filter((item) => item !== skill)
        : [...current, skill]
    );
  };

  return (
    <div
      className="profile-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="profile-modal">

        {/* HEADER */}

        <div className="profile-modal-header">

          <div>
            <span className="profile-modal-eyebrow">
              STUDENT PROFILE
            </span>

            <h2>
              Tell us what
              <br />
              <span>you already know.</span>
            </h2>
          </div>

          <button
            className="profile-close"
            type="button"
            onClick={onClose}
            aria-label="Close profile"
          >
            ×
          </button>

        </div>

        {/* DESCRIPTION */}

        <p className="profile-modal-description">
          Add the skills you already have. SkillBridge
          will use them to understand your starting point.
        </p>

        {/* GROUPS */}

        <div className="profile-groups">

          {Object.keys(skillGroups).map((group) => (
            <button
              key={group}
              type="button"
              className={
                activeGroup === group
                  ? "active"
                  : ""
              }
              onClick={() => setActiveGroup(group)}
            >
              {group}
            </button>
          ))}

        </div>

        {/* SKILLS */}

        <div className="profile-skill-grid">

          {skillGroups[activeGroup].map((skill) => {
            const selected =
              selectedSkills.includes(skill);

            return (
              <button
                key={skill}
                type="button"
                className={`profile-skill-option ${
                  selected ? "selected" : ""
                }`}
                onClick={() => toggleSkill(skill)}
              >
                <span>{skill}</span>

                <b>
                  {selected ? "✓" : "+"}
                </b>
              </button>
            );
          })}

        </div>

        {/* SELECTED SKILLS */}

        <div className="profile-selected">

          <div className="profile-selected-top">
            <span>SELECTED SKILLS</span>

            <strong>
              {String(selectedSkills.length).padStart(
                2,
                "0"
              )}
            </strong>
          </div>

          {selectedSkills.length === 0 ? (
            <p className="profile-empty">
              Select the skills you currently have.
            </p>
          ) : (
            <div className="profile-selected-list">

              {selectedSkills.map((skill) => (
                <span key={skill}>
                  {skill}

                  <button
                    type="button"
                    onClick={() =>
                      toggleSkill(skill)
                    }
                    aria-label={`Remove ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}

            </div>
          )}

        </div>

        {/* ACTION */}

        <button
          type="button"
          className="profile-analyze"
          disabled={selectedSkills.length === 0}
        >
          Analyze my profile
          <span>→</span>
        </button>

      </div>
    </div>
  );
}

export default ProfileModal;