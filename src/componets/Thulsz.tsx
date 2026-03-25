import portraitImg from '../assets/IMG_6750 (2).jpeg'

const contactItems = [
  { label: 'Email', value: 'thulig.mphungulo@gmail.com' },
  { label: 'Phone', value: '0729683402' },
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/thuli-mphungulo-1a17b7356/' },
  { label: 'GitHub', value: 'https://github.com/Magnizo10' },
]

const techGroups = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'Angular'],
  },
  {
    title: 'Backend',
    items: ['Java', 'Spring Boot', 'SQL'],
  },
  {
    title: 'Tools',
    items: ['Git & GitHub', 'REST APIs', 'Postman'],
  },
]

const capabilities = [
  'Build full-stack applications with Angular and Spring Boot',
  'Design RESTful APIs for structured application workflows',
  'Implement authentication and authorization features',
  'Create responsive UI designs across desktop and mobile',
  'Handle form validation and error feedback cleanly',
  'Integrate third-party services such as email APIs',
]

const keyFeatures = [
  'Role-Based Access Control (RBAC)',
  'Authentication & Authorization',
  'Email Notification System',
  'Dashboard UI',
  'Data Filtering & Search',
  'Secure Document Access',
]

const projects = [
  'FundEase: Funding platform with RBAC, document access, and sponsor filters',
  'FocusMate: Todo app with task creation, tracking, and clear UI flows',
  'VibeWear: E-commerce app with product browsing, responsive layout, and API integration',
  'Data-Pulse: Dashboard for visualizing metrics and presenting data clearly',
]

function Thulsz() {
  return (
    <main className="portfolio-shell">
      <div className="wire wire-one" aria-hidden="true" />
      <div className="wire wire-two" aria-hidden="true" />

      <section className="about-stage">
        <div className="about-copy">
          <div className="about-badge">About me</div>
          <p className="intro-line">Hi!</p>
          <h1>
            Thuli is a <span>Full-Stack Developer</span>
          </h1>
          <p className="hero-text">
            I am a passionate full-stack developer specializing in Angular and
            Spring Boot. I enjoy building real-world applications that solve
            problems and improve user experience. I am continuously learning
            and improving my skills in both frontend and backend development.
          </p>

          <div className="contact-block">
            <h2>Contact</h2>
            <div className="contact-grid">
              {contactItems.map((item) => (
                <div className="contact-item" key={item.label}>
                  <span className="contact-label">{item.label}</span>
                  <a href={item.value} className="contact-value" target='_blanke'>{item.value}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="portrait-wrap">
          <div className="portrait-arch">
            <img src={portraitImg} alt="Portrait of Thuli" />
          </div>
          <div className="portrait-outline" aria-hidden="true" />
        </div>
      </section>

      <section className="glow-board">
        <div className="glow-board-inner">
          <article className="board-card">
            <div className="board-heading">
              <h2>Technical skill</h2>
              <span className="mini-pill">Angular + Spring Boot</span>
            </div>

            <div className="group-list">
              {techGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="chip-row">
                    {group.items.map((item) => (
                      <span className="tech-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="board-card">
            <h2>What I can do</h2>
            <ul className="feature-list two-column-list">
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="board-card">
            <h2>Projects</h2>
            <ul className="feature-list">
              {projects.map((project) => (
                <li key={project}>{project}</li>
              ))}
            </ul>
          </article>

          <article className="board-card">
            <h2>Key features</h2>
            <ul className="feature-list two-column-list">
              {keyFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Thulsz
