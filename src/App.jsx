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
    years: "2023 – 2024",
    company: "Myanmar National Airlines",
    role: "IT Support",
    details: [
      "Diagnosed and troubleshot desktop hardware issues by identifying faulty components, performing system disassembly, and coordinating repairs or replacements.",
      "Installed, configured, and maintained office network infrastructure, including Ethernet cable crimping using T568A and T568B standards.",
      "Provided technical support for end users and assisted in maintaining reliable workplace IT operations.",
    ],
  },
  {
    years: "2023 – 2024",
    company: "Ace Plus Solutions",
    role: "Junior Spring Developer (Internship)",
    details: [
      "Contributed to enterprise application development using Spring Boot, Spring Security, JPA, and relational database technologies.",
      "Assisted in transitioning legacy applications toward RESTful API architecture by integrating Spring Boot services with existing JSF systems.",
      "Replaced Jasper Reports implementations with React-based PDF viewing solutions to improve application responsiveness and user experience.",
      "Worked across backend and frontend layers while gaining practical exposure to insurance-domain business processes and enterprise software development practices.",
      "Participated in API development, security implementation, database integration, and application maintenance activities.",
    ],
  },
  {
    years: "2020 – 2022",
    company: "Yoon Han Thar",
    role: "Mobile Developer",
    details: [
      "Developed cross-platform mobile applications using React Native for Android and iOS.",
      "Implemented interactive mobile features and user interfaces for public-facing applications.",
      "Collaborated with stakeholders to deliver functional and user-friendly mobile solutions.",
    ],
  },
];

const skillGroups = [
  {
    title: "Backend Development",
    value:
      "Java, C#, .NET Core, Spring Framework, Spring Boot, Spring Data JPA, Spring Security, Spring Authorization Server, RESTful API Development, OAuth2, OIDC, JWT Authentication, Event-Driven Architecture, Microservices Architecture, Resilience4j",
  },
  {
    title: "Frontend & Mobile Development",
    value:
      "TypeScript, Next.js, React.js, React Native, JavaScript, HTML, CSS",
  },
  {
    title: "Database Technologies",
    value: "PostgreSQL, MySQL",
  },
  {
    title: "Messaging & Event Streaming",
    value: "Apache Kafka, RabbitMQ, Spring Cloud Stream",
  },
  {
    title: "Cloud & DevOps",
    value:
      "Docker, Kubernetes, Helm, AWS S3, Git, GitHub",
  },
  {
    title: "Observability & Monitoring",
    value: "Grafana, Prometheus, Loki, Tempo, OpenTelemetry",
  },
];

const capabilities = [
  "Design and build scalable backend systems",
  "Develop secure authentication and authorization services",
  "Implement OAuth2, OIDC, and JWT-based security solutions",
  "Design and develop REST APIs",
  "Build event-driven systems using Kafka and RabbitMQ",
  "Develop microservice-based applications using Spring Cloud",
  "Design relational database schemas and data models",
  "Implement fault tolerance and resiliency using Resilience4j",
  "Containerize applications with Docker",
  "Deploy and manage applications using Kubernetes and Helm",
  "Build web applications using React.js",
  "Build mobile applications using React Native",
  "Integrate cloud storage services such as AWS S3",
  "Implement observability, monitoring, logging, and tracing solutions",
  "Design API Gateway architectures and service communication patterns",
];

const learningJourney = [
  "Spring AI",
  "AI Application Development",
  "Large Language Model (LLM) Integration",
  "Retrieval-Augmented Generation (RAG) Concepts",
  "AI Agent Architectures",
  "Statistics and Mathematics for Artificial Intelligence",
  "Advanced Kubernetes Operations",
  "Production-Grade Helm Deployments",
  "Cloud-Native Design Patterns",
  "Distributed System Design",
  "Platform Engineering",
  "Advanced Observability Practices",
  "DevOps and Site Reliability Engineering Concepts",
];

const education = [
  {
    years: "September 2026 – Present",
    course: "Bachelor in Computing",
    school: "Strategy First University",
  },
];

const certifications = [
  {
    title: "Talent Professional Program",
    issuer: "Ace Plus Solutions Company Limited",
    note: "Program duration: October 1, 2023 – March 29, 2024",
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
            <p className="eyebrow">Backend-Focused Software Developer</p>
            <h1>Tayza Thiha</h1>
            <p className="hero-role">Specializing in Java, Spring, Microservices, Cloud-Native Architecture, and Distributed Systems</p>
            <p className="hero-summary">
              I design and build scalable backend services, secure authentication systems, event-driven architectures, and production-ready applications. While I also build React and React Native interfaces, my strongest expertise is in backend engineering, software architecture, and system design.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Get in touch
              </a>
              <a
                className="button button-secondary"
                href="/upload/TayzaCertificates.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View PDF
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
                <strong>Backend systems, cloud-native services, distributed systems</strong>
              </div>
              <div className="stat-card">
                <span className="stat-label">Core stack</span>
                <strong>Java, Spring Boot, Kafka, Kubernetes, React</strong>
              </div>
              <div className="stat-card">
                <span className="stat-label">Location</span>
                <strong>Yangon, Myanmar</strong>
              </div>
            </div>
          </aside>
        </section>

        <section id="profile" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Profile</p>
            <h2>Building reliable software systems with strong backend foundations.</h2>
          </div>
          <div className="card prose-card">
            <p>
              Tayza Thiha is a Backend-Focused Software Developer specializing in Java, Spring, Microservices, Cloud-Native Architecture, and Distributed Systems.
            </p>
            <p>
              My primary focus is designing and building scalable backend services, authentication systems, event-driven architectures, and production-ready applications. While I am capable of developing frontend applications with React.js and mobile applications with React Native, my strongest expertise lies in backend engineering, software architecture, and system design.
            </p>
            <p>
              I enjoy solving complex engineering challenges and continuously expanding my knowledge in modern software architecture, cloud infrastructure, DevOps, distributed systems, and artificial intelligence.
            </p>
            <div className="detail-list">
              <div>
                <h3>What I can do</h3>
                <ul className="bullet-list">
                  {capabilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Current learning journey</h3>
                <ul className="bullet-list">
                  {learningJourney.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Work Experience</p>
            <h2>Practical experience in support, backend engineering, and mobile application development.</h2>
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
            <h2>Technical capabilities across backend, cloud, observability, and modern delivery.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((skill) => (
              <article key={skill.title} className="card skill-card">
                <h3>{skill.title}</h3>
                <p>{skill.value}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Certifications & Professional Development</p>
            <h2>Professional training and industry development experience.</h2>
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

        <section id="education" className="content-section">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Academic focus on computing and continued professional growth.</h2>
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
            <a className="card contact-card" href="tel:+959254219252">
              <span>Phone</span>
              <strong>+95 925 421 9252</strong>
            </a>
            <a className="card contact-card" href="mailto:tayzathiha12@gmail.com">
              <span>Email</span>
              <strong>tayzathiha12@gmail.com</strong>
            </a>
            <a className="card contact-card" href="https://www.facebook.com/share/1b8tPLetQm/" target="_blank" rel="noreferrer">
              <span>Facebook</span>
              <strong>Connect on Facebook</strong>
            </a>
            <a
              className="card contact-card"
              href="/upload/TayzaCertificates.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span>PDF</span>
              <strong>View certificates</strong>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
