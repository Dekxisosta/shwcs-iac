"use client";

import { useEffect, useRef } from "react";

const CLIPS = [
  { src: "/videos/reel-1.mp4", label: "Dentist and assistant treating a patient", cap: "Gentle, two-person care", tall: false },
  { src: "/videos/reel-2.mp4", label: "Dentist treating a patient under a curing light", cap: "Modern treatment", tall: true },
  { src: "/videos/reel-3.mp4", label: "Dentist explaining with a dental model", cap: "Clear explanations", tall: false },
];

/** Videos play only while on screen; with reduced motion they show controls instead of autoplaying. */
export default function Reel() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const vs = Array.from(root.current?.querySelectorAll("video") ?? []);
    if (window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      vs.forEach((v) => {
        v.controls = true;
        v.loop = false;
      });
      return;
    }
    if (!("IntersectionObserver" in window)) {
      vs.forEach((v) => v.play().catch(() => {}));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }),
      { threshold: 0.25 },
    );
    vs.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  return (
    <section className="reel" aria-label="Inside the studio">
      <div className="wrap">
        <div className="reel-grid" ref={root}>
          {CLIPS.map((c) => (
            <figure className={"rv" + (c.tall ? " tall" : "")} key={c.src}>
              <video muted loop playsInline preload="metadata" aria-label={c.label} src={c.src} />
              <figcaption>{c.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
