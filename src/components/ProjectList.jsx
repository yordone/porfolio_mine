import './ProjectList.css';

export default function ProjectList({ projects }) {
  const years = projects.map((p) => p.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const yearRange = minYear === maxYear ? `${minYear}` : `${minYear}–${maxYear}`;

  const padIndex = (n) => String(n).padStart(2, '0');

  return (
    <section className="works-section" id="work">
      <div className="works-header">
        <span className="works-label">Selected Work</span>
        <span className="works-count">
          {padIndex(projects.length)} Project{projects.length !== 1 ? 's' : ''}
        </span>
        <span className="works-year-range">{yearRange}</span>
      </div>

      {projects.map((project, index) => (
        <a
          key={project.id}
          href={project.link || `/projects/${project.slug}`}
          target={project.link ? "_blank" : undefined}
          rel={project.link ? "noopener noreferrer" : undefined}
          className="project-row"
          onClick={(e) => { if (!project.link) e.preventDefault(); }}
        >
          <div className="proj-main">
            <span className="proj-num">{padIndex(index + 1)}</span>
            <span className="proj-name">{project.title}</span>
            <span className="proj-tag">{project.category}</span>
            <span className="proj-year">{project.year}</span>
            <span className="proj-arrow">→</span>
          </div>
          <div className="proj-details">
            <div className="proj-spacer"></div>
            <div className="proj-details-content">
              <p className="proj-desc">{project.description}</p>
              {project.tools && (
                <div className="proj-tools">
                  {project.tools.split(',').map((t, i) => (
                    <span key={i} className="proj-tool">{t.trim()}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </a>
      ))}
    </section>
  );
}
