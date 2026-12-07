"use client";

import Image from "next/image";
import { PROJECTS } from "@/lib/data";
import { useNav } from "../NavContext";
import SectionLink from "../SectionLink";

export default function Projects({ active }: { active: boolean }) {
  const { openImage } = useNav();

  return (
    <section id="projects" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">PORTFOLIO</span>
          <h2>
            Selected <span>UI &amp; Development Work.</span>
          </h2>
          <p>A collection of UI, web development and software engineering projects.</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <article className="project-card reveal" key={project.image}>
              <div className="project-image">
                <Image src={project.image} alt={project.alt} width={1536} height={1024} />
                <div className="image-shine"></div>
                <span className="project-badge">{project.badge}</span>
                <button
                  className="zoom-btn"
                  type="button"
                  aria-label="Preview image"
                  onClick={() => openImage(project.image)}
                >
                  <i className="fa-solid fa-expand"></i>
                </button>
              </div>

              <div className="project-content">
                <span>PROJECT {String(index + 1).padStart(2, "0")}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Call to action */}
        <div className="assignment-project reveal">
          <div>
            <span className="mini-label">WORK WITH ME</span>
            <h3>Have a project in mind?</h3>
            <p>Tell me what you need and I will get back to you with ideas and next steps.</p>
          </div>

          <SectionLink to="contact" className="btn btn-primary">
            Contact Me
            <i className="fa-solid fa-arrow-right"></i>
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
