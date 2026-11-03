"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { REVIEWS } from "@/lib/data";

/** Auto-rotating testimonial (6s). Pauses on hover/focus and when the tab is hidden. */
export default function Reviews() {
  const [qi, setQi] = useState(0);
  const [out, setOut] = useState(false);
  const qiRef = useRef(0);
  const paused = useRef(false);
  const reduce = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const swap = useCallback((n: number) => {
    const i = (n + REVIEWS.length) % REVIEWS.length;
    qiRef.current = i;
    if (reduce.current) {
      setQi(i);
      return;
    }
    setOut(true);
    setTimeout(() => {
      setQi(i);
      setOut(false);
    }, 350);
  }, []);

  const start = useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      if (!paused.current && !document.hidden) swap(qiRef.current + 1);
    }, 6000);
  }, [swap]);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    start();
    return () => clearInterval(timer.current);
  }, [start]);

  const [text, by, rating] = REVIEWS[qi];

  return (
    <section
      className="alt"
      id="reviews"
      onMouseEnter={() => (paused.current = true)}
      onFocus={() => (paused.current = true)}
      onMouseLeave={() => {
        paused.current = false;
        start();
      }}
      onBlur={() => {
        paused.current = false;
        start();
      }}
    >
      <div className="wrap">
        <h2>What patients say</h2>
        <p className="ph">Sample reviews, fictional. Average of samples: 4.5 out of 5.</p>
        <div className={"quote" + (out ? " out" : "")}>
          <blockquote id="qText">{text}</blockquote>
          <p className="ph" id="qBy">
            {by}, rated {rating} (sample review)
          </p>
        </div>
        <div className="row" style={{ marginTop: 0 }}>
          <button
            className="btn ghost"
            type="button"
            onClick={() => {
              swap(qiRef.current - 1);
              start();
            }}
          >
            Previous
          </button>
          <button
            className="btn ghost"
            type="button"
            onClick={() => {
              swap(qiRef.current + 1);
              start();
            }}
          >
            Next
          </button>
          <span className="ph" id="qCount" style={{ alignSelf: "center" }}>
            {qi + 1} of {REVIEWS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
