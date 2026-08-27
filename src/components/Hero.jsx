function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">

        {/* LEFT — HERO COPY */}
        <div className="hero-copy">

          <div className="hero-eyebrow">
            <span className="hero-live-dot" />
            MAHARASHTRA · WORKFORCE INTELLIGENCE
          </div>

          <h1>
            The job market
            <span>moves.</span>
            <span>Your skills</span>
            <span>should too.</span>
          </h1>

          <p>
            SkillBridge connects your career direction with
            real-world market demand — showing you the skills,
            gaps and opportunities that matter next.
          </p>

          <div className="hero-actions">
            <a href="#market" className="hero-primary">
              Explore Maharashtra
              <span>→</span>
            </a>

            <a href="#careers" className="hero-secondary">
              Find my direction
              <span>→</span>
            </a>
          </div>

        </div>

        {/* RIGHT — LIVE MARKET VISUAL */}
        <div className="hero-visual">

          <div className="hero-orbit orbit-large" />
          <div className="hero-orbit orbit-medium" />
          <div className="hero-orbit orbit-small" />

          <div className="hero-glow" />

          {/* floating cards */}

          <div className="hero-signal signal-demand">
            <small>DEMAND</small>
            <strong>AI / ML</strong>
            <i />
          </div>

          <div className="hero-signal signal-emerging">
            <small>EMERGING</small>
            <strong>EV SYSTEMS</strong>
            <i />
          </div>

          <div className="hero-signal signal-region">
            <small>REGION</small>
            <strong>PUNE</strong>
            <i />
          </div>

          {/* center */}
          <div className="hero-market-core">

            <span>LIVE</span>

            <strong>MARKET</strong>

            <div className="core-pulse" />

          </div>

          {/* market signal card */}
          <div className="market-signal-card">

            <small>MARKET SIGNAL</small>

            <div className="signal-value">
              <strong>+22%</strong>
              <span>AUTOMATION</span>
            </div>

            <div className="signal-bars">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;