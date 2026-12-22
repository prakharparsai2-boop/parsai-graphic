import React from "react";
import { Clapperboard, Wand2, Palette, Box } from "lucide-react";
import "./Services.css";

type ServiceIcon = React.ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const services: {
  title: string;
  description: string;
  icon: ServiceIcon;
  tone: string;
}[] = [
  {
    title: "Video Editing",
    description:
      "Expert storytelling through pacing, cuts, and narrative structure for commercials, documentaries, and social content.",
    icon: Clapperboard,
    tone: "#e5322d",
  },
  {
    title: "Motion Graphics",
    description:
      "Dynamic 2D/3D animations, kinetic typography, and visual effects that add polish and engagement to your videos.",
    icon: Wand2,
    tone: "#6d42f5",
  },
  {
    title: "Color Grading",
    description:
      "Cinematic color correction and grading to establish mood, style, and visual consistency across all footage.",
    icon: Palette,
    tone: "#2a52f0",
  },
  {
    title: "3D Animation",
    description:
      "3D modeling, texturing, animation, and rendering for product showcases, immersive environments, and visualizations.",
    icon: Box,
    tone: "#0f9b68",
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="hp-services">
      <div className="hp-wrap">
        <div className="hp-ruler">
          <span className="hp-flag">What We Do</span>
        </div>

        <div className="hp-services__head">
          <h2 className="hp-heading hp-services__title">
            Crafting visual narratives that captivate audiences.
          </h2>
          <p className="hp-services__intro">
            We combine technical precision with creative storytelling to deliver
            high-impact video content that drives engagement and results.
          </p>
        </div>

        <ul className="hp-services__list">
          {services.map((service) => (
            <li
              key={service.title}
              className="hp-svc"
              style={{ "--svc": service.tone } as React.CSSProperties}
            >
              <span className="hp-svc__chip">
                <service.icon className="hp-svc__icon" aria-hidden="true" />
              </span>
              <h3 className="hp-svc__title">{service.title}</h3>
              <p className="hp-svc__text">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
