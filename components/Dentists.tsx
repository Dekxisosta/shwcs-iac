"use client";

import { DENT, SVC } from "@/lib/data";
import FallbackImg from "./FallbackImg";
import { useBooking } from "./BookingContext";

export default function Dentists() {
  const { requestDentist } = useBooking();

  return (
    <section id="dentists">
      <div className="wrap">
        <h2>Meet your dentists</h2>
        <div id="dentGrid">
          {DENT.map((d) => {
            const [title, first] = d.name.split(" ");
            return (
              <article className="ed" key={d.id}>
                <div className="por" role="img" aria-label={`Portrait of ${d.name}`}>
                  <span>{d.ini}</span>
                  <FallbackImg src={d.img} />
                </div>
                <div>
                  <p className="ph">{d.spec}</p>
                  <h3>{d.name}</h3>
                  <p>
                    {d.pos}. {d.bio}
                  </p>
                  <div>
                    {SVC.filter((s) => s.dent === d.id).map((s) => (
                      <span className="tag" key={s.id}>
                        {s.name}
                      </span>
                    ))}
                  </div>
                  <p style={{ marginTop: 20 }}>
                    <a className="btn" href="#appointment" onClick={() => requestDentist(d.id)}>
                      Request with {title} {first}
                    </a>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="ph" style={{ marginTop: 32 }}>
          Dentist names, credentials and languages are placeholders until supplied by the clinic.
        </p>
      </div>
    </section>
  );
}
