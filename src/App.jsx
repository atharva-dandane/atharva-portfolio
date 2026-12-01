import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <>
      <header className="navbar">
        <Link className="logo" to="/">Atharva Dandane</Link>
        <nav>
          <a className="active" href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="small-heading">HELLO, I'M</p>
            <h1>Atharva<br /><span>Full Stack Developer</span></h1>
            <p className="intro">
              I enjoy building useful applications and creating simple,
              practical solutions. I am continuously learning and improving
              my skills in frontend and backend development.
            </p>
          </div>
          <div className="profile-card">
            <div className="avatar">
  <img src="/coding-illustration.png" alt="Coding illustration" />
</div>
            <h2>Atharva Dandane</h2>
            <p>B.Sc. Information Technology</p>
            <div className="card-line"></div>
            <p className="location">Mumbai, India</p>
          </div>
        </section>

        <section className="section about" id="about">
          <p className="small-heading">A LITTLE ABOUT ME</p>
          <h2>About Me</h2>
          <p>
            I am a 2025 B.Sc. Information Technology graduate and currently pursuing MCA interested in
            full stack development. I enjoy creating websites and applications,
            working with frontend technologies and building backend features
            using Python and MySQL. I am always eager to learn new tools,
            solve problems and improve my development skills.
          </p>
        </section>

        <section className="section" id="skills">
          <p className="small-heading">WHAT I WORK WITH</p>
          <h2>My Skills</h2>
          <div className="skills-grid">
            <div className="skill">Python</div>
            <div className="skill">HTML & CSS</div>
            <div className="skill">MySQL</div>
            <div className="skill">Microsoft Excel</div>
          </div>
           
        </section>

        <section className="section projects" id="projects">
          <p className="small-heading">SOME THINGS I HAVE BUILT</p>
          <h2>My Projects</h2>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-number">01</div>
              <h3>Restaurant Management Chatbot</h3>
              <p>
                A chatbot that helps customers view food items, place orders,
                track orders and reserve tables. It was developed as my
                individual B.Sc. IT project.
              </p>
              <div className="tags">
                <span>Python</span><span>Dialogflow</span><span>FastAPI</span><span>MySQL</span>
              </div>
            </article>
            <article className="project-card">
              <div className="project-number">02</div>
              <h3>Retail Sales Performance Analysis</h3>
              <p>
                An analysis project using supermarket sales data. I cleaned
                the data in Excel, queried it with MySQL and created a
                Power BI dashboard to explore sales performance.
              </p>
              <div className="tags">
                <span>Excel</span><span>MySQL</span><span>Power BI</span>
              </div>
            </article>
          </div>
        </section>

        <section className="section contact" id="contact">
          <p className="small-heading">LET'S CONNECT</p>
          <h2>Contact Me</h2>
          <p>Have an opportunity or want to connect? Feel free to reach out.</p>
         <div className="contact-links">
  <a>Email</a>

  <a
    href="https://www.linkedin.com/in/atharva-dandane/"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn
  </a>

  <a
    href="https://github.com/atharva-dandane"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub
  </a>
</div>
        </section>
      </main>
            <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Back to top"
      >
        ↑
      </button>
    </>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <Link className="button primary" to="/">Go back home</Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;