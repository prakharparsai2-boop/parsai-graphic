import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Matter from "matter-js";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import "./Contact.css";

const TAGS = [
  { text: "From meh to wow!", theme: "dark" as const },
  { text: "No Editor? No Problem", theme: "orange" as const },
  { text: "Watch Time Wins", theme: "dark" as const },
  { text: "Low Views? Fixed", theme: "dark" as const },
  { text: "Conversion Boost", theme: "orange" as const },
  { text: "Viral Edits", theme: "light" as const },
  { text: "Retention Hacking", theme: "dark" as const },
  { text: "Sound Design", theme: "dark" as const },
  { text: "Color Grading", theme: "dark" as const },
  { text: "Storytelling", theme: "orange" as const },
  { text: "4K Delivery", theme: "light" as const },
  { text: "Thumbnail Design", theme: "dark" as const },
  { text: "Fast Turnaround", theme: "dark" as const },
];

const Contact: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );

  const isInView = useIntersectionObserver(containerRef, {
    threshold: 0.1,
    rootMargin: "100px",
  });

  // Filter tags based on screen size
  const getFilteredTags = () => {
    if (windowWidth > 1024) {
      return TAGS; // Full set for desktop
    } else if (windowWidth > 768) {
      return TAGS.slice(0, 7); // 7 tags for tablet
    } else {
      // 5 "small words" tags for mobile
      return [
        { text: "Viral", theme: "orange" as const },
        { text: "Fast", theme: "dark" as const },
        { text: "Shorts", theme: "light" as const },
        { text: "Reels", theme: "orange" as const },
        { text: "Edits", theme: "dark" as const },
      ];
    }
  };

  const filteredTags = getFilteredTags();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!containerRef.current || filteredTags.length === 0) return;

    let runner: Matter.Runner;
    let engine: Matter.Engine;
    let raf: number;
    let resizeHandler: () => void;

    // Reset readiness when tags change/reload
    setIsReady(false);

    const initTimeout = setTimeout(() => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      const { clientWidth: width, clientHeight: height } = container;

      if (width === 0 || height === 0) return;

      // 1. Initialize Matter.js
      engine = Matter.Engine.create({
        gravity: { x: 0, y: 1, scale: 0.001 },
      });
      const world = engine.world;

      // 2. Create Boundaries
      const wallOptions = { isStatic: true, restitution: 0.2, friction: 0.1 };
      const thickness = 100;

      const ground = Matter.Bodies.rectangle(
        width / 2,
        height + thickness / 2,
        width * 10,
        thickness,
        wallOptions,
      );
      const leftWall = Matter.Bodies.rectangle(
        -thickness / 2,
        height / 2,
        thickness,
        height * 10,
        wallOptions,
      );
      const rightWall = Matter.Bodies.rectangle(
        width + thickness / 2,
        height / 2,
        thickness,
        height * 10,
        wallOptions,
      );

      Matter.Composite.add(world, [ground, leftWall, rightWall]);

      // 3. Create Tags
      const bodies: Matter.Body[] = [];
      filteredTags.forEach((tag, i) => {
        const el = tagsRef.current[i];
        if (!el) return;

        const rect = el.getBoundingClientRect();
        let bW = rect.width || el.offsetWidth || 100;
        let bH = rect.height || el.offsetHeight || 40;

        const x = Math.random() * (width - bW) + bW / 2;
        const y = -100 - i * 50;

        const body = Matter.Bodies.rectangle(x, y, bW, bH, {
          restitution: 0.3,
          friction: 0.05,
          frictionAir: 0.02,
          chamfer: { radius: 8 },
        });

        (body as any).renderWidth = bW;
        (body as any).renderHeight = bH;
        (body as any).element = el;
        bodies.push(body);
      });

      Matter.Composite.add(world, bodies);

      // 4. Mouse Interaction
      const mouse = Matter.Mouse.create(container);

      // Fix for desktop and mobile scroll blocking
      const m = mouse as any;
      mouse.element.removeEventListener("mousewheel", m.mousewheel);
      mouse.element.removeEventListener("DOMMouseScroll", m.mousewheel);

      mouse.element.removeEventListener("touchstart", m.mousedown);
      mouse.element.removeEventListener("touchmove", m.mousemove);
      mouse.element.removeEventListener("touchend", m.mouseup);

      mouse.element.addEventListener("touchstart", m.mousedown, {
        passive: true,
      });
      mouse.element.addEventListener("touchmove", m.mousemove, {
        passive: true,
      });
      mouse.element.addEventListener("touchend", m.mouseup, { passive: true });

      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      });
      Matter.Composite.add(world, mouseConstraint);

      // 5. Update Loop
      runner = Matter.Runner.create();

      const update = () => {
        // Only update styles if in view (though useEffect cleanup handles this largely)
        bodies.forEach((body) => {
          const el = (body as any).element;
          if (el) {
            const { x, y } = body.position;
            const angle = body.angle;
            const rw = (body as any).renderWidth;
            const rh = (body as any).renderHeight;
            el.style.transform = `translate3d(${x - rw / 2}px, ${y - rh / 2}px, 0) rotate(${angle}rad)`;
          }
        });
        raf = requestAnimationFrame(update);
      };

      // Start simulation and loop ONLY if in view
      if (isInView) {
        Matter.Runner.run(runner, engine);
        raf = requestAnimationFrame(update);
      }

      // 6. Resize Handler
      resizeHandler = () => {
        if (!containerRef.current) return;
        const { clientWidth: nW, clientHeight: nH } = containerRef.current;
        Matter.Body.setPosition(ground, { x: nW / 2, y: nH + thickness / 2 });
        Matter.Body.setPosition(rightWall, {
          x: nW + thickness / 2,
          y: nH / 2,
        });
        Matter.Body.setPosition(leftWall, { x: -thickness / 2, y: nH / 2 });
      };
      window.addEventListener("resize", resizeHandler);

      setIsReady(true);
    }, 100);

    return () => {
      clearTimeout(initTimeout);
      if (runner) Matter.Runner.stop(runner);
      if (engine) Matter.Engine.clear(engine);
      if (raf) cancelAnimationFrame(raf);
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
    };
  }, [windowWidth, isInView]); // Re-init on width change or view visibility

  return (
    <section id="contact" className="hp-contact">
      <div className="hp-wrap">
        <div className="hp-contact__card" ref={containerRef}>
          <div className="hp-contact__layer">
            <h2 className="hp-contact__title">Ready to Level Up?</h2>
            <p className="hp-contact__text">
              Whether it’s a one-off edit or a full channel transformation,
              we’re ready when you are. Let’s talk ideas.
            </p>
            <a href="#contact" className="hp-contact__cta">
              <span>Book a Call</span>
              <div className="hp-contact__cta-icon">
                <ArrowRight size={20} />
              </div>
            </a>
          </div>

          {filteredTags.map((tag, i) => (
            <div
              key={`${windowWidth}-${i}`}
              ref={(el) => (tagsRef.current[i] = el)}
              className={`hp-tag hp-tag--${tag.theme} ${isReady ? "is-visible" : "is-measuring"}`}
            >
              {tag.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
