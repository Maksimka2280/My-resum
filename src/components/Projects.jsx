function Projects({ text }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="projects-heading">
        <div className="section-label"><span>03</span> {text.projectsLabel}</div>
        <h2>{text.selectedProjects}</h2>
      </div>
      <div className="project-list">
        {text.projects.map((project) => (
          <article className="project-row" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div>
              <p className="project-stack">{project.stack}</p>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </div>
            {project.link ? (
              <a className="project-arrow" href={project.link} target="_blank" rel="noreferrer" aria-label={project.title}>↗</a>
            ) : (
              <span className="project-arrow" aria-hidden="true">↗</span>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
