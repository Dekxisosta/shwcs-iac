"use client";

import { useEffect, useRef } from "react";
import { JOURNEY } from "@/lib/data";

/**
 * Scroll-pinned horizontal timeline. The section is made tall, the inner panel sticks,
 * and vertical scroll progress translates the track sideways. Falls back to a plain
 * horizontally scrollable row when the user prefers reduced motion.
 */
export default function Journey() {
  const secRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const progRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = secRef.current!;
    const pin = pinRef.current!;
    const wr = wrapRef.current!;
    const tr = trackRef.current!;
    const pr = progRef.current!;
    const rm = window.matchMedia("(prefers-reduced-motion:reduce)");
    let maxX = 0;

    function update() {
      if (sec.classList.contains("native")) return;
      const r = sec.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const total = sec.offsetHeight - pin.offsetHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, (top - r.top) / total)) : 0;
      tr.style.transform = `translateX(${-p * maxX}px)`;
      pr.style.width = `${p * 100}%`;
    }

    function size() {
      if (rm.matches) {
        sec.classList.add("native");
        sec.style.height = "";
        return;
      }
      sec.classList.remove("native");
      const pad = parseFloat(getComputedStyle(wr).paddingLeft) || 0;
      maxX = Math.max(0, tr.scrollWidth - (pin.clientWidth - pad * 2));
      sec.style.height = `${pin.offsetHeight + maxX * 1.1}px`;
      update();
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", size);
    window.addEventListener("load", size);
    rm.addEventListener("change", size);
    document.fonts?.ready.then(size);
    size();

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", size);
      window.removeEventListener("load", size);
      rm.removeEventListener("change", size);
    };
  }, []);

  return (
    <section className="alt" id="journey" ref={secRef}>
      <div className="pin" ref={pinRef}>
        <div className="wrap" ref={wrapRef}>
          <h2>Your visit, step by step</h2>
          <p>Keep scrolling and the journey moves forward, from request to checkout.</p>
          <ol className="track" id="track" aria-label="Patient journey steps" ref={trackRef}>
            {JOURNEY.map(([title, text], i) => (
              <li className="step" key={title}>
                <b>{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="prog" aria-hidden="true">
            <i id="prog" ref={progRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
