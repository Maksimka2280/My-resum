function Experience({ text }) {
  return (
    <section className="section experience-section" id="experience">
      <div className="section-label"><span>02</span> {text.experienceLabel}</div>
      <div className="timeline">
        {text.experience.map((item) => (
          <article className="timeline-item" key={item.period}>
            <time>{item.period}</time>
            <div>
              <h3>{item.role}</h3>
              <p className="company">{item.company}</p>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
