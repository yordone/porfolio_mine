import './Footer.css';

export default function Footer({ name, location, email }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-bar" id="contact">
      <span>© {year} {name}</span>
      <span>{location}</span>
      <a href={`mailto:${email}`}>{email}</a>
    </footer>
  );
}
