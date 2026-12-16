"use client";

import Image from "next/image";
import {
  Component,
  lazy,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

import { FlightTrail } from "@/components/motion/FlightTrail";

const PlaneScene = lazy(() => import("./PlaneScene"));

class PlaneBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroPlane() {
  const frame = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = frame.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      !window.WebGL2RenderingContext
    )
      return;
    const media = matchMedia(
      "(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let inView = false;
    function update() {
      const active = inView && !document.hidden;
      setVisible(active);
      if (!media.matches) setInteractive(false);
      else if (active) setInteractive(true);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div className="hero-plane" ref={frame} aria-hidden="true">
      <svg
        viewBox="-96 0 796 580"
        className="absolute inset-0 w-full"
        fill="none"
        aria-hidden="true"
      >
        <FlightTrail
          path="M-90 538C80 384 183 624 227 485C249 405 95 415 131 490S318 560 316 372"
          dashes="9 10"
        />
      </svg>
      <div className="plane-sheet">
        <Image
          src="/branding/plane.webp"
          width={1600}
          height={1200}
          alt=""
          preload
          fetchPriority="high"
          sizes="(max-width: 767px) min(67vw, 277px), (max-width: 1700px) 45vw, 755px"
        />
        {interactive && (
          <PlaneBoundary>
            <Suspense fallback={null}>
              <PlaneScene visible={visible} />
            </Suspense>
          </PlaneBoundary>
        )}
      </div>
    </div>
  );
}
