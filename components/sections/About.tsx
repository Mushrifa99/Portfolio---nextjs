import Image from "next/image";
import { ABOUT_INFO } from "@/lib/data";

export default function About({ active }: { active: boolean }) {
  return (
    <section id="about" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">ABOUT ME</span>
          <h2>
            Building With <span>Technology</span>
          </h2>
          <p>
            A software engineering graduate focused on developing modern and practical digital
            solutions.
          </p>
        </div>

        <div className="about-grid">
          {/* About Image */}
          <div className="about-image-card reveal">
            <div className="image-frame">
              <Image src="/images/about.jpg" alt="Mushrifa profile" width={1122} height={1402} />
              <div className="image-shine"></div>
            </div>
          </div>

          {/* About Content */}
          <div className="about-content reveal">
            <h3>
              Full Stack Web Developer
              <span>&amp; App Developer</span>
            </h3>

            <p>
              I have completed a Diploma in Software Engineering and I am currently pursuing a
              Higher National Diploma (HND) in Computer Science. I am developing my skills in web
              development, application development, databases, APIs, and modern UI/UX design.
            </p>

            <p>
              My goal is to create responsive, accessible, visually appealing, and functional
              software solutions while continuously improving my technical knowledge.
            </p>

            <div className="about-info-grid">
              {ABOUT_INFO.map((item) => (
                <div className="info-box" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
