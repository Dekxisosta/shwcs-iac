"use client";

import { useState } from "react";
import { PHONE_DISPLAY } from "@/lib/data";

export default function Contact() {
  const [f, setF] = useState({ name: "", contact: "", topic: "Services and prices", msg: "" });
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.contact.trim() || !f.msg.trim()) {
      setError("Please fill in your name, contact details and message.");
      setOk("");
      return;
    }
    setError("");
    setOk(`Thank you. Your inquiry is received (demo only, nothing is sent). For urgent concerns, call ${PHONE_DISPLAY}.`);
    setF({ name: "", contact: "", topic: "Services and prices", msg: "" });
  }

  return (
    <section id="contact">
      <div className="wrap">
        <h2>Contact and inquiries</h2>
        <p>For urgent concerns, please call the clinic. We can’t give medical advice through this form.</p>
        <div className="grid g3" style={{ alignItems: "start" }}>
          <div className="card">
            <h3>Visit or call</h3>
            <p>
              Santa Rosa, Laguna, Philippines
              <br />
              <span className="ph">Street address: placeholder</span>
            </p>
            <p>
              {PHONE_DISPLAY}
              <br />
              hello@ivoryandco.example
            </p>
            <p>
              Monday to Saturday, 9:00 AM to 6:00 PM
              <br />
              Closed Sunday
            </p>
            <div className="map-embed">
              <iframe
                title="Map of Santa Rosa, Laguna (placeholder location)"
                src="https://www.google.com/maps?q=Santa+Rosa,+Laguna,+Philippines&z=13&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form className="card" id="inq" noValidate style={{ gridColumn: "span 2" }} onSubmit={submit}>
            <label htmlFor="iname">Name</label>
            <input id="iname" autoComplete="name" value={f.name} onChange={set("name")} />
            <label htmlFor="icontact">Phone or email</label>
            <input id="icontact" value={f.contact} onChange={set("contact")} />
            <label htmlFor="itopic">Topic</label>
            <select id="itopic" value={f.topic} onChange={set("topic")}>
              <option>Services and prices</option>
              <option>Payments</option>
              <option>Appointments</option>
              <option>Something else</option>
            </select>
            <label htmlFor="imsg">Message</label>
            <textarea id="imsg" rows={4} value={f.msg} onChange={set("msg")} />
            <div className="err" id="ie">{error}</div>
            <div className="row">
              <button className="btn" type="submit">
                Send inquiry
              </button>
            </div>
            <p id="iok" role="status" style={{ marginTop: 12 }}>
              {ok}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
