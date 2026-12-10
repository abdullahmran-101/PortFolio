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

    const cards = grid.querySelectorAll<HTMLElement>(".service-item");
    const headingParts = section.querySelectorAll<HTMLElement>(
      ".services-eyebrow, .services-title, .services-subtitle"
    );
    const glows = section.querySelectorAll<HTMLElement>(".services-glow");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set([...headingParts, ...cards], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      // heading: eyebrow → title → subtitle
      gsap.from(headingParts, {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      });

      // cards: ripple in from the first card across the grid
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: { each: 0.09, grid: "auto", from: "start" },
          clearProps: "transform",
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
        }
      );

      // soft parallax on the background glows
      glows.forEach((glow, i) => {
        gsap.to(glow, {
          yPercent: i === 0 ? 25 : -25,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services-section" id="services" ref={sectionRef}>
      <div className="services-glow services-glow-1" aria-hidden="true" />
      <div className="services-glow services-glow-2" aria-hidden="true" />
      <div className="services-dotgrid" aria-hidden="true" />

      <div className="services-container">
        <header className="services-heading">
          <span className="services-eyebrow">
            <span className="services-eyebrow-line" />
            WHAT I OFFER
            <span className="services-eyebrow-line" />
          </span>

          <h2 className="services-title">Services</h2>

          <p className="services-subtitle">
            End-to-end AI and data engineering — from intelligent models to
            production-ready products.
          </p>
        </header>

        <div className="services-grid" ref={gridRef}>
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
