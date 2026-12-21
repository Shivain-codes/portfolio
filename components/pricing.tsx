import { Check } from "lucide-react";
import { plans } from "@/lib/data";
import { SectionHeading } from "./section-heading";
export function Pricing() {
  return (
    <section id="pricing" className="section shell pricing-section">
      <SectionHeading
        title="Ways to work together."
        subtitle="Open to research collaborations, engineering opportunities, and meaningful technical conversations."
        align="center"
      />
      <div className="pricing-grid">
        {plans.map((p, i) => (
          <article
            key={p.name}
            className={`price-card ${i === 1 ? "featured" : ""}`}
          >
            <p className="plan-name">{p.name.toUpperCase()}</p>
            <div className="price">
              {p.price}
              <span>{p.suffix}</span>
            </div>
            <p className="plan-description">{p.description}</p>
            <a
              href="/#contact"
              className={`button ${i === 1 ? "button-dark" : "button-white"}`}
            >
              {p.cta}
            </a>
            <div className="features">
              <p>What's Included</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={15} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
