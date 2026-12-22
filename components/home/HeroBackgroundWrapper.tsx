import React from "react";
import "./HeroBackgroundWrapper.css";

interface HeroBackgroundWrapperProps {
  children: React.ReactNode;
}

/**
 * Backdrop for the top of the homepage (Hero + Showreel).
 * A single soft "monitor glow" sits behind the subject; no remote textures.
 */
const HeroBackgroundWrapper: React.FC<HeroBackgroundWrapperProps> = ({
  children,
}) => {
  return (
    <div className="hp-stage">
      <div className="hp-stage__bg" aria-hidden="true" />
      <div className="hp-stage__content">{children}</div>
    </div>
  );
};

export default HeroBackgroundWrapper;
