"use client";

import { useEffect, useRef } from "react";
import { DENT, SVC, dentistsFor } from "@/lib/data";
import { fmtDate, peso } from "@/lib/format";
import { isTaken, useBooking } from "./BookingContext";

const TIMES = (() => {
  const out: { label: string; minutes: number }[] = [];
  for (let h = 9; h <= 16; h++) {
    for (const m of ["00", "30"]) {
      out.push({
        label: `${h > 12 ? h - 12 : h}:${m} ${h >= 12 ? "PM" : "AM"}`,
        minutes: h * 60 + +m,
      });
    }
  }
  return out;
})();

export default function Booking() {
  const b = useBooking();
  const { s, days, guardVisible } = b;
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (s.done) doneRef.current?.focus();
  }, [s.done]);

  const svc = s.svc === null ? null : SVC[s.svc];
  const dentist = DENT.find((d) => d.id === s.dent);
  const when = s.time && days[s.dateIdx] ? `${fmtDate(days[s.dateIdx])}, ${s.time}` : null;
  const dentOptions = dentistsFor(s.svc);

  return (
    <section id="appointment" className="book">
      <div className="wrap">
        <div className="book-grid">
          <aside className="book-side">
            <h2>Request an appointment</h2>
            <p>
              Choose a service, dentist and time. The receptionist reviews your request and confirms it. A pending
              request holds your slot until then.
            </p>
            <div className="live">
              <b>Your request</b>
              <dl id="live">
                <dt>Service</dt>
                <dd>{svc ? `${svc.name} · ${peso(svc.price)}` : "Not chosen yet"}</dd>
                <dt>Dentist</dt>
                <dd>{s.dent === "any" ? "Any available dentist" : dentist ? dentist.name : "Not chosen yet"}</dd>
                <dt>When</dt>
                <dd>{when ?? "Not chosen yet"}</dd>
              </dl>
            </div>
            <ul className="pol">
              <li>Arrive 10 to 15 minutes early</li>
              <li>Reschedule at least 24 hours ahead</li>
              <li>Cash, GCash or bank transfer</li>
              <li>Monday to Saturday, 9 AM to 6 PM</li>
            </ul>
          </aside>

          <div>
            <form className="form" id="form" noValidate hidden={s.done} onSubmit={(e) => e.preventDefault()}>
              <div className="steps" id="steps">
                {[0, 1, 2, 3, 4].map((k) => (
                  <i key={k} className={k <= s.step ? "on" : undefined} />
                ))}
              </div>
              <div className="hp" aria-hidden="true">
                <label>
                  Leave blank
                  <input id="hp" tabIndex={-1} autoComplete="off" value={s.hp} onChange={(e) => b.setHp(e.target.value)} />
                </label>
              </div>

              {/* Step 1: service */}
              <div data-step={0} hidden={s.step !== 0}>
                <h3>1. Choose a service</h3>
                <div className="opts" id="svcOpts">
                  {SVC.map((x) => (
                    <label className="opt" key={x.id}>
                      <input type="radio" name="svc" value={x.id} checked={s.svc === x.id} onChange={() => b.chooseService(x.id)} />
                      {x.name}
                      <small>{peso(x.price)}</small>
                    </label>
                  ))}
                </div>
                <div className="err" id="e0">{s.errors[0]}</div>
              </div>

              {/* Step 2: dentist */}
              <div data-step={1} hidden={s.step !== 1}>
                <h3>2. Choose a dentist</h3>
                <div id="consultNote">
                  {svc?.consult && (
                    <div className="note">
                      {svc.name} may require a prior General Consultation. If you have not had one, book a General
                      Consultation first.
                    </div>
                  )}
                </div>
                <div className="opts" id="dentOpts">
                  {dentOptions.map((d) => (
                    <label className="opt" key={d.id}>
                      <input type="radio" name="dent" value={d.id} checked={s.dent === d.id} onChange={() => b.chooseDentist(d.id)} />
                      {d.name}
                      <small>{d.spec}</small>
                    </label>
                  ))}
                  {svc && (
                    <label className="opt">
                      <input type="radio" name="dent" value="any" checked={s.dent === "any"} onChange={() => b.chooseDentist("any")} />
                      Any available dentist
                      <small>Fastest option</small>
                    </label>
                  )}
                </div>
                <div className="err" id="e1">{s.errors[1]}</div>
              </div>

              {/* Step 3: date and time */}
              <div data-step={2} hidden={s.step !== 2}>
                <h3>3. Pick a date and time</h3>
                <label htmlFor="date">Date (Monday to Saturday)</label>
                <select id="date" value={s.dateIdx} onChange={(e) => b.chooseDate(+e.target.value)}>
                  {days.map((d, i) => (
                    <option key={i} value={i}>
                      {fmtDate(d)}
                    </option>
                  ))}
                </select>
                <label id="slotLbl">Available times</label>
                <div className="slots" id="slots" role="radiogroup" aria-labelledby="slotLbl">
                  {TIMES.map((t) => {
                    const taken = isTaken(s.dateIdx, t.minutes, s.dent || "x");
                    return (
                      <label key={t.label}>
                        <input
                          type="radio"
                          name="slot"
                          value={t.label}
                          disabled={taken}
                          checked={s.time === t.label && !taken}
                          onChange={() => b.chooseTime(t.label)}
                        />
                        <span>{t.label}</span>
                      </label>
                    );
                  })}
                </div>
                <div className="err" id="e2">{s.errors[2]}</div>
              </div>

              {/* Step 4: patient details */}
              <div data-step={3} hidden={s.step !== 3}>
                <h3>4. Patient details</h3>
                <label htmlFor="name">Patient full name</label>
                <input id="name" autoComplete="name" value={s.f.name} onChange={(e) => b.setField("name", e.target.value)} />
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="tel" autoComplete="tel" placeholder="+63 9XX XXX XXXX" value={s.f.phone} onChange={(e) => b.setField("phone", e.target.value)} />
                <label htmlFor="email">Email</label>
                <input id="email" type="email" autoComplete="email" value={s.f.email} onChange={(e) => b.setField("email", e.target.value)} />
                <label htmlFor="age">Patient age</label>
                <input id="age" type="number" min={0} max={120} inputMode="numeric" value={s.f.age} onChange={(e) => b.setField("age", e.target.value)} />
                <div id="guard" hidden={!guardVisible}>
                  <div className="note">Patients under 18 need a parent or guardian’s details and consent.</div>
                  <label htmlFor="gname">Parent or guardian name</label>
                  <input id="gname" value={s.f.gname} onChange={(e) => b.setField("gname", e.target.value)} />
                  <label htmlFor="gphone">Parent or guardian phone</label>
                  <input id="gphone" type="tel" value={s.f.gphone} onChange={(e) => b.setField("gphone", e.target.value)} />
                  <label className="opt">
                    <input type="checkbox" id="gconsent" checked={s.f.gconsent} onChange={(e) => b.setField("gconsent", e.target.checked)} />
                    I am the parent or guardian and I consent to this appointment.
                  </label>
                </div>
                <label htmlFor="ptype">New or returning patient</label>
                <select id="ptype" value={s.f.ptype} onChange={(e) => b.setField("ptype", e.target.value)}>
                  <option>New patient</option>
                  <option>Returning patient</option>
                </select>
                <label htmlFor="notes">Notes (optional)</label>
                <textarea id="notes" rows={3} value={s.f.notes} onChange={(e) => b.setField("notes", e.target.value)} />
                <div className="err" id="e3">{s.errors[3]}</div>
              </div>

              {/* Step 5: review */}
              <div data-step={4} hidden={s.step !== 4}>
                <h3>5. Review and submit</h3>
                <div className="wrapx">
                  <table id="sum">
                    <tbody>
                      <tr>
                        <th scope="row">Service</th>
                        <td>{svc ? `${svc.name} (${peso(svc.price)})` : ""}</td>
                      </tr>
                      <tr>
                        <th scope="row">Dentist</th>
                        <td>{dentist ? dentist.name : "Any available dentist"}</td>
                      </tr>
                      <tr>
                        <th scope="row">When</th>
                        <td>{when ?? ""}</td>
                      </tr>
                      <tr>
                        <th scope="row">Patient</th>
                        <td>{s.f.name}</td>
                      </tr>
                      <tr>
                        <th scope="row">Contact</th>
                        <td>{`${s.f.phone} · ${s.f.email}`}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="note">
                  <b>Before you submit:</b> arrive 10 to 15 minutes early. Reschedule requests need at least 24 hours’
                  notice. Arrivals more than 15 minutes late may be rescheduled. We accept cash, GCash and bank
                  transfer. <span id="depNote">{svc?.dep ? "A ₱500 reservation deposit applies to this service and is credited to your final bill." : ""}</span>
                </div>
                <label className="opt">
                  <input type="checkbox" id="c1" checked={s.c1} onChange={(e) => b.setC1(e.target.checked)} />
                  I agree to the <a href="#privacy">privacy policy</a>.
                </label>
                <label className="opt">
                  <input type="checkbox" id="c2" checked={s.c2} onChange={(e) => b.setC2(e.target.checked)} />
                  The clinic may contact me about this request.
                </label>
                <div className="err" id="e4">{s.errors[4]}</div>
              </div>

              <div className="row" id="nav">
                <button type="button" className="btn ghost" id="back" hidden={s.step === 0} onClick={b.back}>
                  Back
                </button>
                <button type="button" className="btn" id="next" onClick={b.next}>
                  {s.step === 4 ? "Submit request" : "Continue"}
                </button>
              </div>
            </form>

            <div ref={doneRef} className="form ok" id="done" hidden={!s.done} role="status" tabIndex={-1}>
              <p>Request received</p>
              <b id="ref">{s.ref}</b>
              <p style={{ margin: "12px auto" }}>
                The clinic will review your request and confirm it. This is a demo, so no email or message is
                actually sent.
              </p>
              <a className="btn" href="#top" id="again" onClick={b.restart}>
                Start another request
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
