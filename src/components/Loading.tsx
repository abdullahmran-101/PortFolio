import { useEffect, useState, useRef } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

// Short, rotating status lines shown above the progress line while
// the experience initializes.
const MICRO_MESSAGES = [
  "Initializing experience",
  "Preparing the scene",
  "Loading creativity",
  "Building the world",
  "Almost there",
];

const GREETING_TEXT = "Hey, welcome.";

// Your photo — shown softly in the background on the left.
// File location in the repo: public/images/profile.webp
const PROFILE_IMAGE = "/images/profile.webp";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const bgRef = useRef<HTMLCanvasElement | null>(null);

  if (percent >= 100) {
    setTimeout(() => {
      setLoaded(true);
      setTimeout(() => {
        setIsLoaded(true);
      }, 1000);
    }, 600);
  }

  useEffect(() => {
    import("./utils/initialFX").then((module) => {
      if (isLoaded) {
        setClicked(true);
        setTimeout(() => {
          if (module.initialFX) {
            module.initialFX();
          }
          setIsLoading(false);
        }, 900);
      }
    });
  }, [isLoaded]);

  // Respect prefers-reduced-motion.
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mql.addEventListener?.("change", handler);
    return () => mql.removeEventListener?.("change", handler);
  }, []);

  // Background neural nodes / particle system
  useEffect(() => {
    const canvas = bgRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const NODE_COUNT = prefersReduced
      ? 0
      : Math.max(12, Math.floor((w * h) / 140000));

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1 + Math.random() * 2,
      });
    }

    let raf = 0;

    function paintBackdrop() {
      if (!ctx) return;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "rgba(4,6,12,0.9)");
      grad.addColorStop(1, "rgba(12,8,18,0.95)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      paintBackdrop();

      // draw particles and connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        // particle
        ctx.beginPath();
        ctx.fillStyle = "rgba(180,160,255,0.9)";
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();

        // connections
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = 0.12 * (1 - dist / 160);
            ctx.strokeStyle = `rgba(140,120,255,${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
      if (prefersReduced) paintBackdrop();
    }

    window.addEventListener("resize", resize);

    if (prefersReduced) {
      // Static, calm backdrop only — no particle animation loop.
      paintBackdrop();
    } else {
      draw();
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  const clampedPercent = Math.min(100, Math.max(0, percent));
  const microIndex = Math.min(
    MICRO_MESSAGES.length - 1,
    Math.floor(clampedPercent / (100 / MICRO_MESSAGES.length))
  );

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          &lt;Abdullah /&gt;
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div
        className={`loading-screen ${
          reducedMotion ? "loading-reduced-motion" : ""
        }`}
      >
        <canvas ref={bgRef} className="loading-bg-canvas" />

        {/* Ambient glow layers for depth — purely decorative */}
        <div className="loading-glow-orb orb-a" aria-hidden="true" />
        <div className="loading-glow-orb orb-b" aria-hidden="true" />

        {/* Profile photo — soft, low-contrast background on the left */}
        {!photoError && (
          <div
            className={`loading-photo ${loaded ? "loading-photo-done" : ""} ${
              clicked ? "loading-photo-exit" : ""
            }`}
            aria-hidden="true"
          >
            <div className="loading-photo-aura" />
            <img
              src={PROFILE_IMAGE}
              alt=""
              draggable={false}
              onError={() => setPhotoError(true)}
            />
          </div>
        )}

        {/* Slow role marquee along the bottom */}
        <div className="loading-marquee" aria-hidden="true">
          <Marquee speed={30}>
            <span className="marquee-text">ML Engineer</span>
            <span className="marquee-text">AI Engineer</span>
            <span className="marquee-text">ML Engineer</span>
            <span className="marquee-text">AI Engineer</span>
          </Marquee>
        </div>

        <div className={`loading-center ${clicked ? "loading-center-exit" : ""}`}>
          <div className="loading-panel">
            <p className="loading-eyebrow">
              <span className="loading-eyebrow-line" />
              Abdullah · ML &amp; AI Engineer
            </p>

            <h1 className="loading-greeting" aria-label={GREETING_TEXT}>
              {GREETING_TEXT.split("").map((ch, i) => (
                <span
                  key={i}
                  className="loading-greeting-char"
                  style={{ animationDelay: `${150 + i * 35}ms` }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </h1>
            <p className="loading-subgreeting">Welcome to my world.</p>

            {/* Thin progress line with rotating status */}
            <div
              className={`loading-track-wrap ${loaded ? "loading-track-done" : ""}`}
            >
              <div className="loading-track-meta">
                <span className="loading-micro" key={microIndex} aria-live="polite">
                  {MICRO_MESSAGES[microIndex]}
                </span>
                <span className="loading-track-count">
                  {String(clampedPercent).padStart(2, "0")}
                </span>
              </div>
              <div className="loading-track">
                <div
                  className="loading-track-fill"
                  style={{ transform: `scaleX(${clampedPercent / 100})` }}
                />
              </div>
            </div>

            {/* Existing pill/button mechanism (unchanged transition trick) */}
            <div className="loading-progress-wrap">
              <div
                className={`loading-wrap ${clicked && "loading-clicked"}`}
                onMouseMove={(e) => handleMouseMove(e)}
              >
                <div className="loading-hover"></div>
                <div className={`loading-button ${loaded && "loading-complete"}`}>
                  <div className="loading-container">
                    <div className="loading-content">
                      <div className="loading-content-in">
                        Loading <span>{percent}%</span>
                      </div>
                    </div>
                    <div className="loading-box"></div>
                  </div>
                  <div className="loading-content2">
                    <span>Welcome</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
