import { skills } from '../data'

function About({ text }) {
  return (
    <section className="section about-section" id="about">
      <div className="section-label"><span>01</span> {text.aboutLabel}</div>
      <div className="about-copy">
        <h2>{text.aboutTitle}</h2>
        <p>{text.aboutText}</p>
      </div>
      <div className="skill-cloud">
        {skills.map((skill) => <span key={skill}>{skill}</span>)}
        <span>{text.languages}</span>
      </div>
    </section>
  )
}

export default About
