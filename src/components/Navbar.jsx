import './Navbar.css';

export default function Navbar({ logo, available }) {
  const displayLogo = logo || 'YRDN';
  return (
    <nav className="navbar" id="navbar">
      <a href="#" className="nav-logo">
        <span className="logo-text">
          {displayLogo.split('').map((char, i) => (
            <span key={i} className="logo-char">{char}</span>
          ))}
        </span>
        <span className="logo-dot" />
      </a>

      <div className="nav-links">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <span className="nav-status">
        {available && <span className="status-dot" />}
        {available ? 'Available for freelance' : 'Currently unavailable'}
      </span>
    </nav>
  );
}
