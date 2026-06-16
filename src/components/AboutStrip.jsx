import './AboutStrip.css';

export default function AboutStrip({ bio, skills, email, cvLink, socials }) {
  const ensureAbsoluteUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `https://${url}`;
  };

  return (
    <section className="about-strip" id="about">
      <div className="about-left">
        <div className="about-section">
          <p className="strip-label">About</p>
          <hr className="strip-divider" />
          <p className="about-text">{bio}</p>
        </div>

        <div className="about-section contact-section">
          <p className="strip-label">Let's Work Together</p>
          <p className="contact-desc">Have a project in mind or just want to say hello?</p>
          <a href={`mailto:${email}`} className="email-link">
            {email} <span className="arrow-up">↗</span>
          </a>
        </div>

        <div className="about-actions">
          {cvLink && (
            <a href={cvLink} className="cv-btn" target="_blank" rel="noopener noreferrer">
              Download CV ↓
            </a>
          )}
          
          {(cvLink && (socials?.linkedin || socials?.instagram)) && (
            <span className="actions-divider">|</span>
          )}

          <div className="social-links">
            {socials?.linkedin && (
              <a href={ensureAbsoluteUrl(socials.linkedin)} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            )}
            {socials?.instagram && (
              <a href={ensureAbsoluteUrl(socials.instagram)} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            )}
            {socials?.github && (
              <a href={ensureAbsoluteUrl(socials.github)} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="about-right">
        <p className="strip-label">Tools &amp; Skills</p>
        <div className="tools-categories">
          {['FRONTEND', 'BACKEND', 'DATABASE', 'DESIGN TOOLS', 'UI/UX', 'TOOLS & PLATFORM'].map(cat => {
            const catSkills = skills.filter(s => {
              if (s.name.includes('::')) return s.name.startsWith(cat + '::');
              return cat === 'TOOLS & PLATFORM' && !s.name.includes('::');
            });
            
            if (catSkills.length === 0) return null;
            
            return (
              <div key={cat} className="tools-category-group">
                <h4 className="tools-category-title">{cat}</h4>
                <div className="tools-category-list">
                  {catSkills.map(skill => {
                    const displayName = skill.name.includes('::') ? skill.name.split('::')[1] : skill.name;
                    return (
                      <div key={skill.id} className="tool-list-item">
                        {displayName}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
