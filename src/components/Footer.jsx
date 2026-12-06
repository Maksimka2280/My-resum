function Footer({ text }) {
  return (
    <>
      <section className="section education-section">
        <div className="section-label"><span>04</span> {text.educationLabel}</div>
        <div>
          <h2>{text.educationTitle}</h2>
          <p><strong>Frontend Development</strong><br />{text.education}</p>
        </div>
      </section>

      <section className="contact-section" id="contacts">
        <p className="eyebrow"><span></span> {text.contactEyebrow}</p>
        <h2>{text.contactTitle}</h2>
        <a href="mailto:maksymblystiv@gmail.com">maksymblystiv@gmail.com <span>↗</span></a>
        <a className="phone-link" href="tel:+380989869054">{text.phone}</a>
      </section>

      <footer>
        <p>© 2026 {text.name}. {text.copyright}</p>
        <div>
          <a href="https://www.linkedin.com/in/maksim-blystiv-674a47293/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/Maksimka2280" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://t.me/bmo1402" target="_blank" rel="noreferrer">Telegram</a>
        </div>
      </footer>
    </>
  )
}

export default Footer
