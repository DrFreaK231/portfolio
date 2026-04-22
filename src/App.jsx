const navItems = [
  { id: "profile", label: "Profile" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const experience = [
  {
    years: "2023-2024",
    company: "Myanmar National Airlines",
    role: "IT Support",
    details: [
      "Diagnosed and troubleshot desktop hardware issues by isolating faulty components, disassembling systems, and coordinating repairs or part replacements.",
      "Installed and configured office network cabling, including Ethernet cable crimping with standard T568A/B wiring for stable connectivity.",
    ],
  },
  {
    years: "2023-2024",
    company: "Ace Plus Solution",
    role: "Junior Spring Developer",
    details: [
      "Integrated Spring Boot with JSF to move the application toward a RESTful API architecture and replaced Jasper reports with a React PDF viewer to improve load speed.",
      "Handled backend work across Spring Boot, JPA, entities, and security while contributing to frontend tasks and learning insurance-domain product flows.",
    ],
  },
  {
    years: "2020-2022",
    company: "Yoon Han Thar",
    role: "Mobile Developer",
    details: [
      "Built cross-platform mobile applications with React Native for Android and iOS, including interactive features for public-facing government facilities.",
    ],
  },
];

const skills = [
  {
    title: "Frontend",
    value: "HTML, CSS, JavaScript, React.js, TypeScript, React Native",
  },
  {
    title: "Backend",
    value: "C#, ASP.NET Core, Java, Spring Boot, Spring Security, Spring Data JPA",
  },
  {
    title: "Database",
    value: "MySQL, Microsoft SQL Server",
  },
  {
    title: "Tools",
    value: "Docker, GitHub, Figma, Postman",
  },
];

const languages = [
  ["Burmese", "Native"],
  ["English", "Fluent"],
  ["Chinese", "Intermediate / HSK 3"],
  ["Japanese", "Basic"],
];

const education = [
  {
    years: "2024-2025",
    course: "Chinese Language Program",
    school: "Pu'er College, Pu'er, Yunnan Province",
  },
  {
    years: "2025-Present",
    course: "Diploma in Business (Information Technology)",
    school: "Ace Tek College, Singapore",
  },
];

const certifications = [
  {
    title: "Spring Security Zero to Master along with JWT, OAUTH2",
    issuer: "Udemy",
    note: "Completed April 4, 2026 with 24.5 total hours.",
  },
  {
    title: "Statistics & Mathematics for Data Science & Data Analytics",
    issuer: "Udemy",
    note: "Completed March 2, 2026 with 11.5 total hours.",
  },
  {
    title: "Talent Professional Program",
    issuer: "AcePlus Solutions Company Limited",
    note: "Program duration: October 1, 2023 to March 29, 2024.",
  },
];

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top">
          TT
        </a>
        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Singapore Based</p>
            <h1>Tayza Thiha</h1>
            <p className="hero-role">Full Stack Developer</p>
            <p className="hero-summary">
              Detail-oriented Full Stack Developer with hands-on experience in
              modern web applications using React, Next.js, TypeScript, Spring
              Boot, and SQL-based systems.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get in touch
              </a>
              <a
                className="button button-secondary"
                href="/upload/TayzaResume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View resume
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="portrait-card">
              <img
                src="/upload/profile.jpeg"
                alt="Portrait of Tayza Thiha"
                className="portrait-image"
              />
            </div>
            <div className="stat-grid">
              <div className="stat-card">
                <span className="stat-label">Focus</span>
                <strong>Frontend, backend, mobile</strong>
              </div>
              <div className="stat-card">
                <span className="stat-label">Core stack</span>
                <strong>React, TypeScript, Spring Boot</strong>
              </div>
              <div className="stat-card">
                <span className="stat-label">Location</span>
                <strong>Singapore</strong>
              </div>
            </div>
          </aside>
        </section>

        <section id="profile" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Profile</p>
            <h2>Building reliable applications across the stack.</h2>
          </div>
          <div className="card prose-card">
            <p>
              Detail-oriented Full Stack Developer with hands-on experience in
              developing modern web applications using React, Next.js,
              TypeScript, Spring Boot, and relational databases such as MySQL
              and SQL Server. Proficient in building secure backend services,
              implementing authentication systems, and designing scalable
              RESTful APIs.
            </p>
            <p>
              Familiar with Docker-based workflows, application security
              practices, and performance-minded development. Focused on
              delivering clean, maintainable code while continuously expanding
              practical engineering skills.
            </p>
          </div>
        </section>

        <section id="experience" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Work Experience</p>
            <h2>Practical experience in support, backend, and mobile delivery.</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article key={`${item.company}-${item.role}`} className="card timeline-item">
                <div className="timeline-meta">
                  <p>{item.years}</p>
                  <span>{item.company}</span>
                </div>
                <div className="timeline-body">
                  <h3>{item.role}</h3>
                  {item.details.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Technical Skills</p>
            <h2>Tools and technologies used across delivery.</h2>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <article key={skill.title} className="card skill-card">
                <h3>{skill.title}</h3>
                <p>{skill.value}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Certifications</p>
            <h2>Certificates and language credentials included from the resume.</h2>
          </div>
          <div className="cert-grid">
            {certifications.map((item, index) => (
              <article key={`${item.title}-${index}`} className="card cert-card">
                <span className="cert-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.issuer}</p>
                <small>{item.note}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="languages" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Languages</p>
            <h2>Communication across technical and multicultural contexts.</h2>
          </div>
          <div className="language-list">
            {languages.map(([name, level]) => (
              <article key={name} className="card language-card">
                <h3>{name}</h3>
                <p>{level}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Academic and language study across Singapore and Yunnan.</h2>
          </div>
          <div className="education-grid">
            {education.map((item) => (
              <article key={item.course} className="card education-card">
                <p className="education-year">{item.years}</p>
                <h3>{item.course}</h3>
                <p>{item.school}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Open to software opportunities and technical collaboration.</h2>
          </div>
          <div className="contact-grid">
            <a className="card contact-card" href="tel:+6580610895">
              <span>Phone</span>
              <strong>+65 8061 0895</strong>
            </a>
            <a className="card contact-card" href="mailto:tayzathiha12@gmail.com">
              <span>Email</span>
              <strong>tayzathiha12@gmail.com</strong>
            </a>
            <a
              className="card contact-card"
              href="/upload/TayzaResume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span>Resume</span>
              <strong>Open PDF</strong>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
