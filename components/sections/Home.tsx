import Image from "next/image";
import { EMAIL, FIVERR_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data";
import SectionLink from "../SectionLink";

export default function Home({ active }: { active: boolean }) {
  return (
    <section id="home" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container home-grid">
        {/* Hero Content */}
        <div className="hero-content reveal">
          <div className="hero-tag">
            <span className="status-dot"></span>
            DIPLOMA IN SOFTWARE ENGINEERING STUDENT
          </div>

          <h1>
            Hello, I&apos;m
            <span>Mushrifa</span>
          </h1>

          <h2>
            Software Engineering Student &amp;
            <br />
            <span> Full Stack Web Developer</span>
          </h2>

          <p>
            I have completed a Diploma in Software Engineering and am currently pursuing a Higher
            National Diploma in Computer Science. This project showcases my programming skills,
            software development knowledge, database design, and ability to build responsive,
            user-friendly web applications.
          </p>

          <div className="hero-buttons">
            <SectionLink to="projects" className="btn btn-primary">
              View My Projects
              <i className="fas fa-arrow-right"></i>
            </SectionLink>

            <SectionLink to="contact" className="btn btn-outline">
              Contact Me
            </SectionLink>
          </div>

          {/* Social Buttons */}
          <div className="social-buttons">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>

            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>

            <a href={`mailto:${EMAIL}`} rel="noopener noreferrer" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>

            <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" aria-label="Fiverr">
              <span className="fiverr-icon">fi</span>
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-image-card reveal">
          <div className="hero-image-frame">
            <Image
              src="/images/home.png"
              alt="Mushrifa - Full Stack Developer"
              width={1122}
              height={1402}
              priority
            />
            <div className="hero-image-overlay"></div>
            <div className="image-shine"></div>
          </div>

          <div className="hero-image-label">
            <span className="status-dot"></span>
            <div>
              <strong>Full Stack Developer</strong>
              <small>Web • App • UI/UX</small>
            </div>
          </div>

          <div className="hero-image-corner corner-one"></div>
          <div className="hero-image-corner corner-two"></div>
        </div>
      </div>
    </section>
  );
}
