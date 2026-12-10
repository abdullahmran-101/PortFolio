
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ServiceCard from "./ServiceCard";
import { services } from "./data/services";
import "./styles/Services.css";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;

    if (!section || !grid) return;

    const cards =
      grid.querySelectorAll<HTMLElement>(".service-item");

    if (!cards.length) return;

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(cards, {
          opacity: 1,
          y: 0,
          scale: 1,
        });
        return;
      }

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 35,
          scale: 0.97,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "transform",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="services-section"
      id="services"
      ref={sectionRef}
    >
      <div
        className="services-glow services-glow-1"
        aria-hidden="true"
      />

      <div
        className="services-glow services-glow-2"
        aria-hidden="true"
      />

      <div
        className="services-dotgrid"
        aria-hidden="true"
      />

      <div className="services-container">
        <div className="services-heading">
          <span className="services-eyebrow">
            <span className="services-eyebrow-line" />
            WHAT I OFFER
          </span>

          <h2 className="services-title">
            Services
          </h2>

          <p className="services-subtitle">
            End-to-end AI and data engineering — from intelligent
            models to production-ready products.
          </p>
        </div>

        <div
          className="services-grid"
          ref={gridRef}
        >
          {services.map((service, i) => (
            <ServiceCard
              key={service.title}
              index={i + 1}
              total={services.length}
              {...service}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
