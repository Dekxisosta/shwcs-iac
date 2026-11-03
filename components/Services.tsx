"use client";

import { useState } from "react";
import { SVC } from "@/lib/data";
import { peso } from "@/lib/format";
import { useBooking } from "./BookingContext";

const K = {
  stroke: "#1E4B48",
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const TOOTH =
  "M32 12c-5-3-16-3-18 8-1 7 3 12 4 20 1 8 4 14 7 14 4 0 3-12 7-12s3 12 7 12c3 0 6-6 7-14 1-8 5-13 4-20-2-11-13-11-18-8z";

const Star = () => <path d="M50 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#CFE0CA" {...K} />;

/** One small illustration per service, drawn on top of the shared tooth outline. */
function Icon({ id }: { id: number }) {
  let extra: React.ReactNode = null;
  switch (id) {
    case 0:
      extra = (
        <>
          <circle cx="46" cy="46" r="8" fill="#F4F8F2" {...K} />
          <path d="M52 52l6 6" fill="none" {...K} />
        </>
      );
      break;
    case 1:
      extra = (
        <>
          <Star />
          <circle cx="12" cy="14" r="3" fill="none" {...K} />
          <circle cx="52" cy="38" r="2" fill="none" {...K} />
        </>
      );
      break;
    case 2:
      extra = <path d="M32 26v14m-6-6l6 6 6-6" fill="none" {...K} />;
      break;
    case 3:
      extra = <circle cx="32" cy="30" r="6" fill="#CFE0CA" {...K} />;
      break;
    case 4:
      extra = <path d="M32 22v16M25 42v10M39 42v10" fill="none" {...K} />;
      break;
    case 5:
      extra = <path d="M16 22l5-9 6 6 5-8 5 8 6-6 5 9z" fill="#CFE0CA" {...K} />;
      break;
    case 6:
      extra = (
        <>
          <Star />
          <path d="M10 40l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#CFE0CA" {...K} />
        </>
      );
      break;
    case 7:
      extra = <path d="M22 20c4-2 9-2 12 0-1 8-1 16 0 24-4 2-8 1-11-1 1-8 1-16-1-23z" fill="#CFE0CA" {...K} />;
      break;
    case 8:
      extra = (
        <>
          <rect x="26" y="27" width="12" height="10" rx="2" fill="#CFE0CA" {...K} />
          <path d="M6 32h20M38 32h20" fill="none" {...K} />
        </>
      );
      break;
    case 9:
      extra = (
        <>
          <path d="M26 30q6 6 12 0" fill="none" {...K} />
          <circle cx="27" cy="24" r="1.5" fill="#1E4B48" />
          <circle cx="37" cy="24" r="1.5" fill="#1E4B48" />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 64 64" width="88" height="88" aria-hidden="true">
      <path d={TOOTH} fill="#fff" {...K} />
      {extra}
    </svg>
  );
}

const CATS = ["All", ...SVC.map((s) => s.cat).filter((c, i, a) => a.indexOf(c) === i)];

export default function Services() {
  const [cur, setCur] = useState("All");
  const { requestService } = useBooking();

  return (
    <section id="services">
      <div className="wrap">
        <h2>Services and prices</h2>
        <p>Treatment costs may vary depending on your dental condition. Prices are fictional demo values.</p>
        <div className="tabs" id="tabs" role="group" aria-label="Filter services">
          {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={c === cur} onClick={() => setCur(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid g3" id="svcGrid">
          {SVC.filter((s) => cur === "All" || s.cat === cur).map((s) => (
            <div className="card svc" key={s.id}>
              <div className="ill">
                <Icon id={s.id} />
              </div>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <p className="price">
                {peso(s.price)}
                {/per tooth/.test(s.desc) ? " per tooth" : ""}
              </p>
              <div className="tags">
                {s.consult && <span className="tag">Prior consultation may be required</span>}
                {s.dep && <span className="tag">₱500 deposit may apply</span>}
              </div>
              <p style={{ margin: "12px 0 0" }}>
                <a href="#appointment" onClick={() => requestService(s.id)}>
                  Request this service
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
