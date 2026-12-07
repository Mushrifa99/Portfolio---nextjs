import { EMAIL, FIVERR_URL, GITHUB_URL, LINKEDIN_URL } from "@/lib/data";
import ContactForm from "../ContactForm";

export default function Contact({ active }: { active: boolean }) {
  return (
    <section
      id="contact"
      className={`page-section contact-section${active ? " active-section" : ""}`}
    >
      <div className="contact-bg-grid"></div>

      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">CONTACT ME</span>
          <h2>
            Let&apos;s Work <span>Together</span>
          </h2>
          <p>Have a project in mind? Send me a message.</p>
        </div>

        <div className="contact-layout">
          {/* Contact Information */}
          <div className="contact-info-card reveal">
            <h3>Let&apos;s talk about your project</h3>

            <p>
              Whether you need a website, full stack application, app development, UI/UX design, or
              software engineering support, feel free to contact me.
            </p>

            {/* Email */}
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <span>Email</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            {/* GitHub */}
            <div className="contact-item">
              <div className="contact-icon">
                <i className="fab fa-github"></i>
              </div>
              <div>
                <span>GitHub</span>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                  GitHub Profile
                </a>
              </div>
            </div>

            {/* Freelance */}
            <div className="contact-item">
              <div className="contact-icon">
                <span className="fiverr-icon">fi</span>
              </div>
              <div>
                <span>Fiverr</span>
                <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer">
                  Fiverr Profile
                </a>
              </div>
            </div>

            {/* Socials */}
            <div className="contact-socials">
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <i className="fas fa-envelope"></i>
              </a>

              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <i className="fab fa-github"></i>
              </a>

              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>

              <a href={FIVERR_URL} target="_blank" rel="noopener noreferrer" aria-label="Fiverr">
                <span className="fiverr-icon">fi</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
