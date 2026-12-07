import { Fragment } from "react";
import { PROCESS, SERVICES } from "@/lib/data";

export default function Services({ active }: { active: boolean }) {
  return (
    <section id="services" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">SERVICES</span>
          <h2>
            What I Can <span>Build</span>
          </h2>
          <p>
            Development services focused on modern, responsive, and user-friendly solutions.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article className="service-card reveal" key={service.title}>
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>

        {/* Process */}
        <div className="process-strip reveal">
          {PROCESS.map((step, index) => (
            <Fragment key={step}>
              {index > 0 && <i className="fas fa-arrow-right"></i>}
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
