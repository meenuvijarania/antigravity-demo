import { useState, useEffect, useRef } from 'react';
import { FiMenu, FiX, FiMail, FiMapPin, FiBookOpen, FiAward, FiFileText, FiCpu, FiLayers } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import {
  personalInfo, stats, skills, journalPublications,
  conferencePublications, patents, books, awards, workshops, experience
} from './data/resumeData';

/* ===== Intersection Observer Hook ===== */
function useFadeIn() {
  const ref = useRef();
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ===== Particles Background ===== */
function Particles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: Math.random() * 20 + 15,
  }));
  return (
    <div className="particles">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          width: p.size, height: p.size, left: `${p.left}%`,
          animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
        }} />
      ))}
    </div>
  );
}

/* ===== Navbar ===== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Publications', 'Patents', 'Books', 'Awards', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#" className="nav-logo">MV</a>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(link => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{link}</a>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <FiX size={24} color="#e2e8f0" /> : <FiMenu size={24} color="#e2e8f0" />}
        </button>
      </div>
    </nav>
  );
}

/* ===== Hero ===== */
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">Welcome to my portfolio</p>
          <h1 className="hero-name">{personalInfo.name}</h1>
          <p className="hero-title">{personalInfo.title}</p>
          <p className="hero-institution">{personalInfo.institution}</p>
          <p className="hero-bio">{personalInfo.bio}</p>
          <div className="hero-buttons">
            <a href="#publications" className="btn btn-primary"><FiFileText /> Publications</a>
            <a href="#contact" className="btn btn-outline"><FiMail /> Contact Me</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-avatar">
            <img src={personalInfo.profileImage} alt={personalInfo.name} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== Stats Bar ===== */
function StatsBar() {
  const ref = useFadeIn();
  return (
    <div className="container">
      <div className="stats-bar fade-in" ref={ref}>
        {stats.map((s, i) => (
          <div className="stat-item" key={i}>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ===== Skills ===== */
function Skills() {
  const ref = useFadeIn();
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">A diverse toolkit spanning networking, programming, and emerging technologies</p>
        </div>
        <div className="skills-grid fade-in" ref={ref}>
          <div className="glass-card skill-category">
            <h3>🔬 Research Interests</h3>
            <div className="skill-tag-list">
              {skills.areasOfInterest.map((s, i) => <span className="skill-tag" key={i}>{s}</span>)}
            </div>
          </div>
          <div className="glass-card skill-category">
            <h3>💻 Programming & Tools</h3>
            {skills.programming.map((s, i) => (
              <div className="skill-bar-wrap" key={i}>
                <div className="skill-bar-header">
                  <span className="skill-bar-name">{s.name}</span>
                  <span className="skill-bar-pct">{s.level}%</span>
                </div>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="glass-card skill-category">
            <h3>🗄️ Databases</h3>
            <div className="skill-tag-list">
              {skills.databases.map((s, i) => <span className="skill-tag" key={i}>{s}</span>)}
            </div>
          </div>
          <div className="glass-card skill-category">
            <h3>🖥️ Operating Systems</h3>
            <div className="skill-tag-list">
              {skills.operatingSystems.map((s, i) => <span className="skill-tag" key={i}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== Publications ===== */
function Publications() {
  const [activeTab, setActiveTab] = useState('journal');
  const ref = useFadeIn();
  const data = activeTab === 'journal' ? journalPublications : conferencePublications;

  const getTagClass = (tag) => {
    const t = tag?.toLowerCase();
    if (t === 'ieee') return 'tag-ieee';
    if (t === 'springer') return 'tag-springer';
    if (t === 'sci') return 'tag-sci';
    if (t === 'scie') return 'tag-scie';
    if (t === 'scopus') return 'tag-scopus';
    if (t === 'ugc') return 'tag-ugc';
    return 'tag-ieee';
  };

  return (
    <section className="section" id="publications">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Research Output</span>
          <h2 className="section-title">Publications</h2>
          <p className="section-subtitle">Published in top-tier IEEE, Springer, and SCIE journals and conferences</p>
        </div>
        <div className="pub-tabs">
          <button className={`pub-tab ${activeTab === 'journal' ? 'active' : ''}`} onClick={() => setActiveTab('journal')}>
            Journal Papers ({journalPublications.length})
          </button>
          <button className={`pub-tab ${activeTab === 'conference' ? 'active' : ''}`} onClick={() => setActiveTab('conference')}>
            Conference Papers ({conferencePublications.length})
          </button>
        </div>
        <div className="pub-list fade-in" ref={ref}>
          {data.map((pub) => (
            <div className="glass-card pub-card" key={pub.id}>
              <div className="pub-year">{pub.year}</div>
              <div className="pub-info">
                <div className="pub-title">{pub.title}</div>
                <div className="pub-meta">{pub.authors}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span className="pub-venue">{pub.venue}</span>
                  <span className={`tag ${getTagClass(pub.tag)}`}>{pub.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Patents ===== */
function Patents() {
  const ref = useFadeIn();
  return (
    <section className="section" id="patents">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Innovation</span>
          <h2 className="section-title">Patents Published</h2>
          <p className="section-subtitle">Novel inventions advancing technology across multiple domains</p>
        </div>
        <div className="patents-grid fade-in" ref={ref}>
          {patents.map((p) => (
            <div className="glass-card patent-card" key={p.id}>
              <div className="patent-number">0{p.id}</div>
              <div className="patent-title">{p.title}</div>
              <div className="patent-detail">
                <span className="patent-detail-label">Application No:</span>
                <span className="patent-detail-value">{p.applicationNo}</span>
              </div>
              <div className="patent-detail">
                <span className="patent-detail-label">Filed:</span>
                <span className="patent-detail-value">{p.filingDate}</span>
              </div>
              <div className="patent-detail">
                <span className="patent-detail-label">Published:</span>
                <span className="patent-detail-value">{p.publicationDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Books ===== */
function Books() {
  const ref = useFadeIn();
  return (
    <section className="section" id="books">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Editorial Work</span>
          <h2 className="section-title">Books Edited</h2>
        </div>
        <div className="books-grid fade-in" ref={ref}>
          {books.map((b) => (
            <div className="glass-card book-card" key={b.id}>
              <div className="book-icon">📘</div>
              <div className="book-title">{b.title}</div>
              <div className="book-publisher">{b.publisher}</div>
              <div className="book-year">{b.year}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Awards ===== */
function Awards() {
  const ref = useFadeIn();
  return (
    <section className="section" id="awards">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Recognition</span>
          <h2 className="section-title">Awards & Achievements</h2>
        </div>
        <div className="awards-list fade-in" ref={ref}>
          {awards.map((a, i) => (
            <div className="glass-card award-item" key={i}>
              <div className="award-icon"><FiAward /></div>
              <div className="award-text">{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Experience & Workshops ===== */
function Experience() {
  const ref1 = useFadeIn();
  const ref2 = useFadeIn();
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Background</span>
          <h2 className="section-title">Experience & Training</h2>
        </div>
        <div className="experiences-list fade-in" ref={ref1}>
          {experience.map((exp, index) => (
            <div className="glass-card exp-card" key={index} style={{ marginBottom: index !== experience.length - 1 ? '20px' : 0 }}>
              <div className="exp-role">{exp.role}</div>
              <div className="exp-title">{exp.title}</div>
              <div className="exp-org">{exp.organisation}</div>
              <div className="exp-env">
                {exp.environment.split(', ').map((e, i) => (
                  <span className="skill-tag" key={i}>{e}</span>
                ))}
              </div>
              <p className="exp-desc">{exp.description}</p>
            </div>
          ))}
        </div>
        <div className="section-header" style={{ marginTop: 60 }}>
          <span className="section-label">Professional Development</span>
          <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Workshops & FDPs</h2>
        </div>
        <div className="workshops-grid fade-in" ref={ref2} style={{ marginTop: 0 }}>
          {workshops.map((w, i) => (
            <div className="glass-card workshop-card" key={i}>
              <span className="workshop-type">{w.type}</span>
              <div className="workshop-title">{w.title}</div>
              <div className="workshop-meta">{w.organizer} • {w.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Contact ===== */
function Contact() {
  const ref = useFadeIn();
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">Feel free to reach out for collaborations or academic inquiries</p>
        </div>
        <div className="contact-grid fade-in" ref={ref}>
          <div className="glass-card contact-card">
            <div className="contact-icon"><FiMail /></div>
            <div className="contact-label">Email</div>
            <div className="contact-value">{personalInfo.email}</div>
          </div>
          <div className="glass-card contact-card">
            <div className="contact-icon"><FiMapPin /></div>
            <div className="contact-label">Location</div>
            <div className="contact-value">{personalInfo.location}</div>
          </div>
          <div className="glass-card contact-card">
            <div className="contact-icon"><FaGraduationCap /></div>
            <div className="contact-label">Institution</div>
            <div className="contact-value">{personalInfo.institution}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== Footer ===== */
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} <a href="#">{personalInfo.name}</a> — All rights reserved.</p>
      </div>
    </footer>
  );
}

/* ===== Main App ===== */
export default function App() {
  return (
    <>
      <Particles />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <StatsBar />
        <section className="section" id="about" style={{ paddingTop: 60, paddingBottom: 40 }}>
          <div className="container">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <span className="section-label">About Me</span>
              <h2 className="section-title">Researcher & Educator</h2>
              <p className="section-subtitle">{personalInfo.tagline}</p>
            </div>
          </div>
        </section>
        <Skills />
        <Publications />
        <Patents />
        <Books />
        <Awards />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
