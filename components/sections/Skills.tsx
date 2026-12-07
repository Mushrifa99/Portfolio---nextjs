import type { CSSProperties } from "react";
import { SKILLS, TECH_CLOUD } from "@/lib/data";

export default function Skills({ active }: { active: boolean }) {
  return (
    <section id="skills" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">TECHNICAL SKILLS</span>
          <h2>
            My <span>Technology Stack.</span>
          </h2>
          <p>
            Programming languages, frontend technologies, frameworks and databases used in my
            learning journey.
          </p>
        </div>

        <div className="skills-layout">
          <div className="skills-main">
            {SKILLS.map((skill) => (
              <div className="skill-card reveal" key={skill.name}>
                <div className="skill-top">
                  <div>
                    <i className={skill.icon}></i>
                    <b>{skill.name}</b>
                  </div>
                  <strong>{skill.level}%</strong>
                </div>
                <div className="progress">
                  <span style={{ "--w": `${skill.level}%` } as CSSProperties}></span>
                </div>
                <small>{skill.note}</small>
              </div>
            ))}
          </div>

          {/* Technology Panel */}
          <aside className="stack-panel reveal">
            <div className="stack-panel-head">
              <span>FULL STACK</span>
              <i className="fa-solid fa-layer-group"></i>
            </div>

            <div className="tech-cloud">
              {TECH_CLOUD.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
