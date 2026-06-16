import './Hero.css';

export default function Hero({ name, headline, headlineAccent, tagline, portrait }) {
  const safeHeadline = headline || "Designing\nclarity\nfrom\ncomplexity.";
  const lines = safeHeadline.split('\n');

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h2 className="hero-name">{name}</h2>

        <h1 className="hero-title">
          {lines.map((line, i) => {
            if (!headlineAccent) {
              return (
                <span key={i}>
                  {line}
                  {i < lines.length - 1 && <br />}
                </span>
              );
            }

            const escapedAccent = headlineAccent.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const parts = line.split(new RegExp(`(${escapedAccent})`, 'gi'));

            return (
              <span key={i}>
                {parts.map((part, j) => 
                  part.toLowerCase() === headlineAccent.toLowerCase() ? (
                    <span key={j} className="accent">{part}</span>
                  ) : (
                    part
                  )
                )}
                {i < lines.length - 1 && <br />}
              </span>
            );
          })}
        </h1>

        <p className="hero-tagline">{tagline}</p>

        <a href="#work" className="hero-cta">
          View Selected Work <span className="arrow">→</span>
        </a>
      </div>

      <div className="hero-portrait">
        <div className="portrait-frame">
          <img src={portrait} alt={name} className="portrait-img" />
        </div>
        <div className="portrait-accent" />
      </div>
    </section>
  );
}
