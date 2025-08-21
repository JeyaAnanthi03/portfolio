import { profile } from "../data";
import JavaIcon from "../icons/java.jpg";
import MysqlIcon from "../icons/mysql.jpg";
import HtmlIcon from "../icons/html.jpg";
import CssIcon from "../icons/css.jpg";
import JsIcon from "../icons/js.jpg";
import ReactIcon from "../icons/react.jpg";
import profileImg from "../icons/profile.jpg";
const iconMap = {
  java: JavaIcon,
  mysql: MysqlIcon,
  html: HtmlIcon,
  css: CssIcon,
  js: JsIcon,
  react: ReactIcon,
};

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Header() {
  return (
    <header className="header">
      <a className="brand" href="#top">
        JA
      </a>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <div className="hero" id="top">
      <div className="hero-img-wrapper">
        <img src={profileImg} alt="Jeya Ananthi" className="hero-img" />
      </div>
      <div className="hero-card">
        <p className="eyebrow">Hello, I'm</p>
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <div className="cta">
          <a className="btn primary" href="#projects">
            View Projects
          </a>
          <a className="btn" href="#contact">
            Contact Me
          </a>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <Section id="about" title="About Me">
      <div className="about">
        {profile.about.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="skills-grid">
        {profile.skills.map((s) => {
          const Icon = iconMap[s.key];
          return (
            <div key={s.key} className="skill-card">
              <div className="skill-icon">
                {/* <Icon width="40" height="40" /> */}
                <img src={Icon} />
              </div>
              <div className="skill-name">{s.name}</div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education">
      <ul className="timeline">
        {profile.education.map((e, idx) => (
          <li key={idx} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-content">
              <h3>{e.school}</h3>
              <span className="muted">{e.period}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="projects">
        {profile.projects.map((p) => (
          <article className="project-card" key={p.title}>
            <div className="project-header">
              <h3>{p.title}</h3>
              <div className="tags">
                {p.stack.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <p>{p.description}</p>
            <div className="card-actions">
              <a
                className="btn small"
                href={p.source}
                target="_blank"
                rel="noreferrer"
              >
                Source Code
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const c = profile.contact;
  return (
    <Section id="contact" title={"Contact"}>
      <div className="contact">
        <div className="tags">
          <a href={c.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={c.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <a href={`tel:${c.phone}`}>{c.phone}</a>
        </div>
        <div className="contact-form">
          <label for="name">Name:</label>
          <input type="text" id="name" />
          <label for="email">Email:</label>
          <input type="email" id="email" />
          <label for="des">Description:</label>
          <input type="text" id="des" />
          <button>Connect</button>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
