import { PERFORMANCE, WHY_CARDS } from "@/lib/data";

export default function WhyMe({ active }: { active: boolean }) {
  return (
    <section id="why" className={`page-section${active ? " active-section" : ""}`}>
      <div className="container">
        <div className="section-heading reveal">
          <span className="section-tag">WHY WORK WITH ME</span>
          <h2>
            My <span>Development Approach.</span>
          </h2>
          <p>
            A combination of technical learning, structured development and attention to user
            experience.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CARDS.map((card, index) => (
            <article className="why-card reveal" key={card.title}>
              <div className="why-icon">
                <i className={card.icon}></i>
              </div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>

        {/* Performance Strip */}
        <div className="performance-strip reveal">
          {PERFORMANCE.map((item) => (
            <div key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
