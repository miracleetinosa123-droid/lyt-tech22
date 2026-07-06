import '../styles.css';
import { ClientScript } from './client-script';

export default function Home() {
  return (
    <>
      <ClientScript />
      <div className="page-shell">
      <header className="topbar">
        <div className="brand">MIRACLE ETINOSA</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
          <span>🌙</span>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Full Stack Engineering Leader</p>
            <h1>Building high-performance web experiences with elegant systems and scalable design.</h1>
            <p className="hero-text">
              I craft end-to-end solutions for ambitious brands, from polished user interfaces to resilient
              backend infrastructure. Let&apos;s launch your next product with clarity, speed, and a measurable business
              impact.
            </p>
            <div className="hero-actions">
              <a className="button primary"
                href="https://github.com/miracleetinosa123-droid/miracleetinosa#">Projects</a>
              <a className="button secondary" href="#contact">Let&apos;s Talk</a>
            </div>
          </div>
          <div className="hero-panel">
            <div className="hero-card">
              <div className="card-header">
                <span>Featured</span>
                <strong>AI-powered fintech dashboard</strong>
              </div>
              <p>
                Designed a real-time analytics platform with microservices, React, and cloud automation for
                secure global growth.
              </p>
              <div className="stat-grid">
                <div><strong>3x</strong><span>Faster insights</span></div>
                <div><strong>99.9%</strong><span>Uptime</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <p className="section-eyebrow">About Me</p>
            <h2>Engineering products that scale from prototypes to enterprise deployment.</h2>
          </div>
          <div className="about-grid">
            <div>
              <p>
                I am a results-driven Full Stack Engineer with experience in modern web architecture,
                cloud-native systems, and user-centered product execution. I partner with founders, teams, and clients to
                deliver applications that feel fast, reliable, and delightful.
              </p>
              <ul className="about-list">
                <li>Modern JavaScript, TypeScript, and React ecosystems</li>
                <li>Microservices, serverless functions, and REST/GraphQL APIs</li>
                <li>Automation, CI/CD pipelines, and observability best practices</li>
              </ul>
            </div>
            <div className="metrics-card">
              <div>
                <span>7+</span>
                <p>Years building full stack products</p>
              </div>
              <div>
                <span>15+</span>
                <p>Distributed systems launched</p>
              </div>
              <div>
                <span>4.9/5</span>
                <p>Client satisfaction and delivery</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-header">
            <p className="section-eyebrow">Skills</p>
            <h2>End-to-end engineering capabilities across product, platform, and performance.</h2>
          </div>
          <div className="skill-grid">
            <article className="skill-card">
              <h3>Frontend Mastery</h3>
              <p>React, Next.js, Vue, TypeScript, Tailwind CSS, accessible UI, animation systems</p>
            </article>
            <article className="skill-card">
              <h3>Backend & APIs</h3>
              <p>Node.js, Express, Flask, Django, GraphQL, REST, PostgreSQL, MongoDB, Redis</p>
            </article>
            <article className="skill-card">
              <h3>Cloud & Infrastructure</h3>
              <p>AWS, Azure, Docker, Kubernetes, Terraform, serverless architecture, CI/CD automation</p>
            </article>
            <article className="skill-card">
              <h3>Product + UX</h3>
              <p>Design systems, prototyping, performance optimization, cross-functional delivery, analytics
              </p>
            </article>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-header">
            <p className="section-eyebrow">Experience</p>
            <h2>Trusted by startups and enterprise teams to ship high-quality systems.</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-year">2024</span>
              <div>
                <h3>Senior Full Stack Engineer</h3>
                <p>Led product development for fintech and B2B SaaS teams, delivering secure APIs and
                  polished user interfaces.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-year">2022</span>
              <div>
                <h3>Cloud Solutions Architect</h3>
                <p>Built automated deployments and observability pipelines for mission-critical web
                  applications across AWS.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-year">2020</span>
              <div>
                <h3>Lead Software Engineer</h3>
                <p>Delivered responsive digital products, onboarding flows, and performance-driven
                  dashboards for multiple teams.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <p className="section-eyebrow">Projects</p>
            <h2>Selected work that demonstrates engineering excellence and business impact.</h2>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-label">Fintech</div>
              <h3>Live analytics platform</h3>
              <p>Real-time dashboards with instant alerts, GraphQL APIs, and secure cloud deployment for
                enterprise finance teams.</p>
            </article>
            <article className="project-card">
              <div className="project-label">SaaS</div>
              <h3>Workflow automation suite</h3>
              <p>Designed a full stack product with a React admin app, serverless functions, and multi-tenant
                data orchestration.</p>
            </article>
            <article className="project-card">
              <div className="project-label">Developer Tools</div>
              <h3>Developer onboarding portal</h3>
              <p>Created an interactive onboarding experience focused on fast developer productivity and clear
                API documentation.</p>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-header">
            <p className="section-eyebrow">Contact</p>
            <h2>Let&apos;s build something exceptional together.</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-copy">
              <p>
                Whether you&apos;re launching a new product, scaling an existing platform, or building a technical
                proof-of-concept, I&apos;m here to help you succeed. Reach out to discuss your next challenge and
                timeline.
              </p>
              <ul className="contact-list">
                <li>🌐 Available for full-time roles and consulting projects</li>
                <li>📍 Remote-first with flexible time zone support</li>
                <li>💬 Fluent in agile workflows and collaborative development</li>
              </ul>
            </div>
            <div className="contact-form">
              <form>
                <input type="text" placeholder="Your name" required />
                <input type="email" placeholder="Your email" required />
                <textarea placeholder="Tell me about your project" rows={5} required></textarea>
                <button type="submit" className="button primary">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2024 AGBONLAHOR MIRACLE ETINOSA. Full Stack Engineer.</p>
        <div className="footer-links">
          <a href="https://github.com/miracleetinosa123-droid" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/miracle-agbonlahor-34a8a5263/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </footer>
      </div>
    </>
  );
}
