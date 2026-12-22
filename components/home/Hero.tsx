import React, { useState, useEffect, useRef } from "react";
import { Box, Layers, Aperture, Film, Scissors } from "lucide-react";
import MarqueeButton from "../MarqueeButton";
import WorkButton from "../WorkButton";
import PausableAnimation from "../PausableAnimation";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import "./Hero.css";

const LOGOS = [
  { name: "CapCut", icon: Scissors },
  { name: "Davinci Resolve", icon: Aperture },
  { name: "Blender", icon: Box },
  { name: "After Effects", icon: Layers },
  { name: "Premiere Pro", icon: Film },
];

/* Running timecode shown in the viewfinder (HH:MM:SS:FF @ 25fps) */
const FPS = 25;
const pad = (n: number) => String(n).padStart(2, "0");
const toTimecode = (frames: number) => {
  const ff = frames % FPS;
  const totalSeconds = Math.floor(frames / FPS);
  const ss = totalSeconds % 60;
  const mm = Math.floor(totalSeconds / 60) % 60;
  const hh = Math.floor(totalSeconds / 3600);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
};

const Hero: React.FC = () => {
  const [currentLogoIndex, setCurrentLogoIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);

  const isIntersecting = useIntersectionObserver(logosRef);
  const heroInView = useIntersectionObserver(
    heroRef as React.RefObject<Element>,
  );

  // Mobile logo carousel — only runs while the strip is on screen
  useEffect(() => {
    if (!isIntersecting) return;

    const interval = setInterval(() => {
      setCurrentLogoIndex((prev) => (prev + 1) % LOGOS.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [isIntersecting]);

  // Viewfinder timecode — written straight to the DOM (no React re-renders),
  // paused while the hero is off screen, left static for reduced-motion users.
  useEffect(() => {
    if (!heroInView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const origin = performance.now() - elapsedRef.current;
    let raf = 0;
    let lastFrame = -1;

    const tick = () => {
      // performance.now() (not the rAF timestamp) so elapsed can never go negative
      elapsedRef.current = Math.max(0, performance.now() - origin);
      const frame = Math.floor((elapsedRef.current / 1000) * FPS);
      if (frame !== lastFrame && tcRef.current) {
        tcRef.current.textContent = toTimecode(frame);
        lastFrame = frame;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [heroInView]);

  return (
    <section className="hp-hero" ref={heroRef}>
      {/* Viewfinder: corner marks + timecode (decorative) */}
      <div className="hp-hero__frame" aria-hidden="true">
        <span className="hp-hero__tc" ref={tcRef}>
          00:00:00:00
        </span>
      </div>

      {/* Layer 1: Typography (behind the subject) */}
      <header className="hp-hero__type">
        <h1 className="hp-hero__name hp-anim-name">PRAKHAR</h1>
        <div className="hp-hero__role">
          <p className="hp-hero__role-word hp-anim-role">VIDEO</p>
          <p className="hp-hero__role-word hp-anim-role">EDITOR</p>
        </div>
      </header>

      {/* Layer 2: The subject */}
      <div className="hp-hero__figure">
        <img
          src="/hero.png"
          alt="Prakhar"
          className="hp-hero__image hp-anim-image"
        />
      </div>

      {/* Layer 3: Foreground content */}
      <div className="hp-hero__layer">
        <div className="hp-hero__container">
          <div className="hp-hero__grid">
            {/* Left column: intro & calls to action */}
            <div className="hp-hero__intro">
              <PausableAnimation className="hp-hero__badge hp-anim-intro">
                <span className="hp-hero__dot-wrap">
                  <span className="hp-hero__ping"></span>
                  <span className="hp-hero__dot"></span>
                </span>
                <span className="hp-hero__badge-text">
                  Open for freelance works
                </span>
              </PausableAnimation>

              <p className="hp-hero__description hp-anim-intro">
                Hey there! I'm a Video Editor working in the global marketplace.
                I create visual stories that engage and inspire.
              </p>

              <div className="hp-hero__cta hp-anim-intro">
                <div className="hp-hero__cta-row">
                  <MarqueeButton />
                  <WorkButton text="My Work" to="/work" />
                </div>
                <WorkButton
                  text="Self-Initiated Films"
                  to="/self-initiated-films"
                  className="work-btn-wide"
                  fullWidth
                />
              </div>
            </div>

            {/* Centre spacer keeps the subject clear on wide screens */}
            <div className="hp-hero__spacer"></div>

            {/* Right column: experience */}
            <div className="hp-hero__stat hp-anim-stat">
              <div className="hp-hero__stat-label">Years of Experience</div>
              <div className="hp-hero__stat-value">03+</div>
            </div>
          </div>

          {/* Tools strip */}
          <div className="hp-hero__tools hp-anim-tools" ref={logosRef}>
            {/* Desktop: show all */}
            <div className="hp-hero__tools-desktop">
              {LOGOS.map((logo) => (
                <div key={logo.name} className="hp-tool">
                  <logo.icon className="hp-tool__icon" />
                  <span className="hp-tool__name">{logo.name}</span>
                </div>
              ))}
            </div>

            {/* Mobile: cycle a single tool */}
            <div className="hp-hero__tools-mobile">
              {LOGOS.map((logo, i) => (
                <div
                  key={logo.name}
                  className={`hp-tool hp-tool--mobile ${currentLogoIndex === i ? "is-active" : ""}`}
                >
                  <logo.icon className="hp-tool__icon" />
                  <span className="hp-tool__name">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
