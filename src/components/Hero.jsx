function Hero({ text }) {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><span></span> {text.available}</p>
        <h1>{text.heroTitle}<br /><em>{text.heroAccent}</em> {text.heroEnd}</h1>
        <p className="hero-lead">{text.heroLead}</p>
        <p className="hero-location">{text.location}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">{text.projectsButton} <span>↗</span></a>
          <a className="button button-secondary" href="#contacts">{text.contactButton}</a>
        </div>
      </div>

      <div className="hero-visual" aria-label={text.visualLabel}>
        <div className="window-frame">
          <div className="window-bar"><i></i><i></i><i></i></div>
          <div className="window-body">
            <div className="mini-sidebar"><b></b><i></i><i></i><i></i></div>
            <div className="mini-content">
              <div className="mini-heading"></div>
              <div className="mini-grid">
                <article><span>48</span><small>{text.projectsCount}</small></article>
                <article><span>24</span><small>{text.componentsCount}</small></article>
              </div>
              <div className="mini-chart">
                <i></i><i></i><i></i><i></i><i></i><i></i>
              </div>
            </div>
          </div>
        </div>
        <div className="code-tag tag-react">React</div>
        <div className="code-tag tag-ts">TypeScript</div>
        <div className="code-tag tag-ui">UI / UX</div>
      </div>
    </section>
  )
}

export default Hero
