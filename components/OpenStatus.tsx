"use client";

import { useEffect, useState } from "react";

/** "Open now" indicator, calculated in Asia/Manila time on the client. */
function compute(): { on: boolean; text: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const d = parts.find((x) => x.type === "weekday")!.value;
  const h = +parts.find((x) => x.type === "hour")!.value % 24;
  const on = d !== "Sun" && h >= 9 && h < 18;
  if (on) return { on, text: "Open now until 6:00 PM" };
  const next =
    (d === "Sat" && h >= 18) || d === "Sun" ? "Monday" : h < 9 && d !== "Sun" ? "today" : "tomorrow";
  return { on, text: "Closed now. Next opening: " + next + " 9:00 AM" };
}

export default function OpenStatus() {
  const [s, setS] = useState<{ on: boolean; text: string } | null>(null);
  useEffect(() => setS(compute()), []);

  return (
    <div className="status">
      <span className={"dot" + (s?.on ? " on" : "")} />
      <span>{s ? s.text : "Checking hours…"}</span>
    </div>
  );
}
