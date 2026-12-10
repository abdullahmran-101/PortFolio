import { ReactNode, useRef, MouseEvent } from "react";
import "./styles/ServiceCard.css";

export interface Service {
  title: string;
  description: string;
  tags?: string[];
  icon: ReactNode;
}

interface ServiceCardProps extends Service {
  index: number;
  total: number;
}

const ServiceCard = ({
  title,
  description,
  tags,
  icon,
  index,
  total,
}: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 → 1
    const py = (e.clientY - rect.top) / rect.height; // 0 → 1

    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    // gentle 3D tilt (max ±6°)
    card.style.setProperty("--ry", `${(px - 0.5) * 12}deg`);
    card.style.setProperty("--rx", `${(0.5 - py) * 12}deg`);
  };

  const handleLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="service-item">
      <div
        className="service-card"
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="service-card-inner">
          <div className="service-card-head">
            <div className="service-card-icon">{icon}</div>

            <span className="service-card-index">
              <span className="service-card-dot" aria-hidden="true" />
              {String(index).padStart(2, "0")}
              <span className="service-card-index-total">
                /{String(total).padStart(2, "0")}
              </span>
            </span>
          </div>

          <h3 className="service-card-title">{title}</h3>
          <p className="service-card-desc">{description}</p>

          {tags && tags.length > 0 && (
            <div className="service-card-tags">
              {tags.map((tag) => (
                <span className="service-card-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          <span className="service-card-line" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
