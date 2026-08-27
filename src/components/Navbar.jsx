function Navbar() {
  return (
    <header className="navbar">
      <a href="#top" className="brand">
        <span className="brand-mark">
          <span />
          <span />
        </span>

        <span className="brand-name">SkillBridge</span>
      </a>

      <nav className="nav-links">
        <a href="#explore">Explore</a>
        <a href="#careers">Careers</a>
        <a href="#skills">Skills</a>
        <a href="#market">Market</a>
      </nav>

      <a href="#profile" className="profile-button">
        <span>My SkillBridge</span>
        <b>↗</b>
      </a>
    </header>
  );
}

export default Navbar;