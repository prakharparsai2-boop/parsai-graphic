import React from "react";
import "./WebsiteBackgroundWrapper.css";

interface WebsiteBackgroundWrapperProps {
  children: React.ReactNode;
}

/**
 * Backdrop for the rest of the homepage (Services, HowItWorks, Contact).
 * Continues the hero's blue seamlessly and fades into the Footer's #0c0c0c.
 */
const WebsiteBackgroundWrapper: React.FC<WebsiteBackgroundWrapperProps> = ({
  children,
}) => {
  return (
    <div className="hp-page">
      <div className="hp-page__fade" aria-hidden="true" />
      <div className="hp-page__content">{children}</div>
    </div>
  );
};

export default WebsiteBackgroundWrapper;
