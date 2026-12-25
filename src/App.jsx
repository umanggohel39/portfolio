import { useEffect, useState } from 'react'
import { portfolio } from './data/portfolioData'
import './App.css'

const icon = (name) => <i className={`bi bi-${name}`} aria-hidden="true" />
const currentYear = new Date().getFullYear()

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.get('name')}`)
    const body = encodeURIComponent(
      `${form.get('message')}\n\nFrom: ${form.get('name')} (${form.get('email')})`,
    )
    window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
    setFormMessage('Your email app is opening with your message ready to send.')
    event.currentTarget.reset()
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navbar navbar-expand-lg container page-container" aria-label="Main navigation">
          <a className="brand-lockup" href="#home" onClick={closeMenu} aria-label={`${portfolio.name}, home`}>
            <span className="brand-mark">{portfolio.initials}</span>
            <span className="brand-name">Umang<span>.</span></span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {icon(menuOpen ? 'x-lg' : 'list')}
          </button>

          <div id="primary-navigation" className={`nav-content${menuOpen ? ' is-open' : ''}`}>
            <div className="nav-links">
              {portfolio.navigation.map((item) => (
                <a href={item.href} key={item.label} onClick={closeMenu}>{item.label}</a>
              ))}
            </div>
            <a className="button button-dark nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk {icon('arrow-up-right')}
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="container page-container hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow"><span className="status-dot" /> MERN stack · frontend development</p>
              <p className="hero-intro">Hello, I&apos;m {portfolio.name}</p>
              <div className="hero-title-row">
                <h1>Building thoughtful<br /><span>digital experiences.</span></h1>
                <div className="hero-art" data-reveal>
                  <div className="art-grid" aria-hidden="true" />
                  <div className="portrait-frame">
                    {portfolio.profileImage ? (
                      <img className="profile-image" src={portfolio.profileImage} alt={`Portrait of ${portfolio.name}`} />
                    ) : (
                      <div className="portrait-placeholder" role="img" aria-label={`Profile photo placeholder for ${portfolio.name}`}>
                        <span className="portrait-initials">{portfolio.initials}</span>
                      </div>
                    )}
                    <div className="portrait-label"><span className="status-dot" /> Ahmedabad, India</div>
                  </div>
                  <div className="floating-note note-code"><span>&lt;/&gt;</span> React.js</div>
                  <div className="floating-note note-focus"><span className="note-icon">{icon('lightning-charge-fill')}</span><span>Curious by nature<br /><strong>Focused on the details</strong></span></div>
                  <span className="art-index">01 / 04</span>
                </div>
              </div>
              <p className="hero-role">{portfolio.role}</p>
              <p className="hero-description">{portfolio.summary}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Hire me {icon('arrow-up-right')}</a>
                <a className="button button-outline" href="#projects">Explore projects {icon('arrow-down')}</a>
              </div>
            </div>

          </div>
          <div className="container page-container hero-footer">
            <span>Based in {portfolio.location}</span>
            <span className="hero-footer-line" />
            <span>Currently pursuing MCA</span>
            <a href="#about" aria-label="Scroll to about section">SCROLL TO EXPLORE {icon('arrow-down')}</a>
          </div>
        </section>

        <section className="about-section section-space" id="about">
          <div className="container page-container about-layout">
            <div className="section-heading" data-reveal>
              <p className="section-kicker">A little about me <span>01</span></p>
              <h2>Good work starts<br />with <em>curiosity.</em></h2>
            </div>
            <div className="about-copy" data-reveal>
              <p className="about-lead">{portfolio.summary}</p>
              <div className="personal-details">
                <div><span>Location</span><strong>{portfolio.location}</strong></div>
                <div><span>Email</span><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></div>
                <div><span>Phone</span><a href={`tel:${portfolio.phone}`}>{portfolio.phoneDisplay}</a></div>
                <div><span>Languages</span><strong>{portfolio.languages.join(', ')}</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-space" id="skills">
          <div className="container page-container">
            <div className="section-heading section-heading-row" data-reveal>
              <div>
                <p className="section-kicker">My toolkit <span>02</span></p>
                <h2>Skills that bring<br /><em>ideas to life.</em></h2>
              </div>
              <p className="section-aside">Frontend, backend, database, and development tools listed in my résumé.</p>
            </div>
            <div className="skills-grid">
              {portfolio.skillGroups.map((group, groupIndex) => (
                <div className="skill-group" key={group.title} data-reveal style={{ '--reveal-delay': `${groupIndex * 90}ms` }}>
                  <div className="skill-group-heading"><span>{group.number}</span><h3>{group.title}</h3></div>
                  <div className="skill-list">
                    {group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section section-space" id="projects">
          <div className="container page-container">
            <div className="section-heading section-heading-row" data-reveal>
              <div>
                <p className="section-kicker">Selected work <span>03</span></p>
                <h2>Projects with<br /><em>a point of view.</em></h2>
              </div>
              <p className="section-aside">Student Management System, Weather Forecast App, and Personal Portfolio Website.</p>
            </div>
            <div className="project-grid">
              {portfolio.projects.map((project, index) => (
                <article className="project-card" key={project.name} data-reveal style={{ '--reveal-delay': `${index * 100}ms` }}>
                  <div className={`project-preview ${project.previewClass}`} aria-hidden="true">
                    <div className="preview-window">
                      <div className="preview-bar"><span /><span /><span /><i>{project.previewLabel}</i></div>
                      <div className="preview-content">
                        <div className="preview-sidebar"><b /><b /><b /><b /></div>
                        <div className="preview-main">
                          <span className="preview-title" />
                          <span className="preview-subtitle" />
                          <div className="preview-panels"><i /><i /><i /></div>
                          <span className="preview-table" /><span className="preview-table short" />
                        </div>
                      </div>
                    </div>
                    <span className="project-number">0{index + 1}</span>
                  </div>
                  <div className="project-info">
                    <div className="project-title-line"><div><p className="project-category">{project.category}</p><h3>{project.name}</h3></div>{icon('arrow-up-right')}</div>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    {(project.demoUrl || project.githubUrl) && (
                      <div className="project-links">
                        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo {icon('arrow-up-right')}</a>}
                        {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub {icon('github')}</a>}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-section section-space" id="education">
          <div className="container page-container education-layout">
            <div className="section-heading" data-reveal>
              <p className="section-kicker">Learning in progress <span>04</span></p>
              <h2>Built on a<br /><em>strong foundation.</em></h2>
            </div>
            <div className="education-list" data-reveal>
              {portfolio.education.map((item, index) => (
                <article className="education-item" key={item.degree}>
                  <span className="education-index">0{index + 1}</span>
                  <div><p>{item.institution}</p><h3>{item.degree}</h3><span>{item.detail}</span></div>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="resume-section" id="resume">
          <div className="container page-container resume-content" data-reveal>
            <div>
              <p className="section-kicker">A little more detail <span>05</span></p>
              <h2>See my résumé.</h2>
              <p>Education, technical toolkit, and project details in one place.</p>
            </div>
            <a className="button button-dark" href="/Gohel_Umang_Resume.pdf" download>
              Download résumé {icon('download')}
            </a>
          </div>
        </section>

        <section className="contact-section section-space" id="contact">
          <div className="container page-container">
            <div className="contact-top" data-reveal>
              <p className="section-kicker">Have a role in mind? <span>06</span></p>
              <h2>Let&apos;s make<br /><em>something useful.</em></h2>
              <p>Contact me using the email address or phone number listed on my résumé.</p>
            </div>
            <div className="contact-layout">
              <div className="contact-details" data-reveal>
                <a className="contact-row" href={`mailto:${portfolio.email}`}><span className="contact-icon">{icon('envelope')}</span><span><small>EMAIL ME</small><strong>{portfolio.email}</strong></span>{icon('arrow-up-right')}</a>
                <a className="contact-row" href={`tel:${portfolio.phone}`}><span className="contact-icon">{icon('telephone')}</span><span><small>CALL ME</small><strong>{portfolio.phoneDisplay}</strong></span>{icon('arrow-up-right')}</a>
                <a className="download-inline" href="/Gohel_Umang_Resume.pdf" download>{icon('file-earmark-arrow-down')} Download résumé</a>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit} data-reveal>
                <div className="form-intro"><h3>Send a note</h3><span>{icon('arrow-down-left')}</span></div>
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" autoComplete="name" placeholder="Jane Smith" required />
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required />
                <label htmlFor="contact-message">How can I help?</label>
                <textarea id="contact-message" name="message" rows="3" placeholder="Tell me a little about the opportunity..." required />
                <div className="form-footer"><p aria-live="polite">{formMessage || 'This form opens your email app to send.'}</p><button className="button button-primary" type="submit">Send message {icon('arrow-up-right')}</button></div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container page-container footer-content">
          <a className="brand-lockup" href="#home"><span className="brand-mark">{portfolio.initials}</span><span className="brand-name">Umang<span>.</span></span></a>
          <p>© {currentYear} {portfolio.name} <span>·</span> {portfolio.location}</p>
          <a href="#home" className="back-to-top">Back to top {icon('arrow-up')}</a>
        </div>
      </footer>
    </div>
  )
}

export default App