"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { SVC, dentistsFor } from "@/lib/data";

export type Fields = {
  name: string;
  phone: string;
  email: string;
  age: string;
  gname: string;
  gphone: string;
  gconsent: boolean;
  ptype: string;
  notes: string;
};

type State = {
  svc: number | null;
  dent: string | null;
  dateIdx: number;
  time: string | null;
  step: number;
  f: Fields;
  c1: boolean;
  c2: boolean;
  hp: string;
  errors: string[];
  done: boolean;
  ref: string;
};

const EMPTY_FIELDS: Fields = {
  name: "",
  phone: "",
  email: "",
  age: "",
  gname: "",
  gphone: "",
  gconsent: false,
  ptype: "New patient",
  notes: "",
};

const INITIAL: State = {
  svc: null,
  dent: null,
  dateIdx: 0,
  time: null,
  step: 0,
  f: EMPTY_FIELDS,
  c1: false,
  c2: false,
  hp: "",
  errors: ["", "", "", "", ""],
  done: false,
  ref: "",
};

const withError = (errors: string[], i: number, msg: string) => errors.map((e, k) => (k === i ? msg : e));

/** Clears everything chosen after step k, so a change in an early step can't leave stale later answers. */
function clearAfter(s: State, k: number): State {
  const n = { ...s };
  if (k <= 0) {
    n.dent = null;
    n.errors = withError(n.errors, 1, "");
  }
  if (k <= 1) {
    n.dateIdx = 0;
    n.time = null;
    n.errors = withError(n.errors, 2, "");
  }
  if (k <= 2) {
    n.f = { ...EMPTY_FIELDS };
    n.errors = withError(n.errors, 3, "");
  }
  if (k <= 3) {
    n.c1 = false;
    n.c2 = false;
    n.errors = withError(n.errors, 4, "");
  }
  return n;
}

function validate(s: State): string {
  const { f } = s;
  switch (s.step) {
    case 0:
      return s.svc === null ? "Choose a service to continue." : "";
    case 1:
      return !s.dent ? "Choose a dentist or “Any available dentist”." : "";
    case 2:
      return !s.time ? "Pick an available time." : "";
    case 3: {
      if (!f.name.trim()) return "Enter the patient’s full name.";
      if (f.phone.replace(/\D/g, "").length < 10) return "Enter a phone number with at least 10 digits.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return "Enter a valid email address.";
      if (f.age === "" || +f.age < 0) return "Enter the patient’s age.";
      if (+f.age < 18 && (!f.gname.trim() || !f.gphone.trim() || !f.gconsent))
        return "Add the parent or guardian’s name, phone and consent.";
      return "";
    }
    case 4:
      return !s.c1 || !s.c2 ? "Please accept both checkboxes to submit." : "";
    default:
      return "";
  }
}

/** Deterministic fake availability so the demo always shows some booked-out slots. */
export const isTaken = (dayIdx: number, minutes: number, dent: string) =>
  (dayIdx * 7 + minutes * 13 + dent.length * 5) % 10 < 3;

type Ctx = {
  s: State;
  days: Date[];
  guardVisible: boolean;
  chooseService: (id: number) => void;
  chooseDentist: (id: string) => void;
  chooseDate: (i: number) => void;
  chooseTime: (t: string) => void;
  setField: <K extends keyof Fields>(k: K, v: Fields[K]) => void;
  setC1: (v: boolean) => void;
  setC2: (v: boolean) => void;
  setHp: (v: string) => void;
  back: () => void;
  next: () => void;
  restart: () => void;
  /** Called by "Request this service" links. */
  requestService: (id: number) => void;
  /** Called by "Request with Dr. …" links. */
  requestDentist: (id: string) => void;
};

const BookingCtx = createContext<Ctx | null>(null);

export function useBooking() {
  const c = useContext(BookingCtx);
  if (!c) throw new Error("useBooking must be used inside <BookingProvider>");
  return c;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(INITIAL);
  const [days, setDays] = useState<Date[]>([]);

  // Next 14 bookable days (Mon to Sat, starting tomorrow). Client only, so the server never bakes in a date.
  useEffect(() => {
    const out: Date[] = [];
    const d = new Date();
    for (let i = 0; i < 30 && out.length < 14; i++) {
      const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (x.getDay() !== 0 && i > 0) out.push(x);
    }
    setDays(out);
  }, []);

  const chooseService = useCallback((id: number) => {
    setS((p) => clearAfter({ ...p, svc: id }, 0));
  }, []);

  const chooseDentist = useCallback((id: string) => {
    setS((p) => clearAfter({ ...p, dent: id }, 1));
  }, []);

  const chooseDate = useCallback((i: number) => {
    setS((p) => clearAfter({ ...p, dateIdx: i, time: null }, 2));
  }, []);

  const chooseTime = useCallback((t: string) => {
    setS((p) => clearAfter({ ...p, time: t }, 2));
  }, []);

  const setField = useCallback(<K extends keyof Fields>(k: K, v: Fields[K]) => {
    // Editing patient details invalidates the final confirmation checkboxes.
    setS((p) => clearAfter({ ...p, f: { ...p.f, [k]: v } }, 3));
  }, []);

  const setC1 = useCallback((v: boolean) => setS((p) => ({ ...p, c1: v })), []);
  const setC2 = useCallback((v: boolean) => setS((p) => ({ ...p, c2: v })), []);
  const setHp = useCallback((v: string) => setS((p) => ({ ...p, hp: v })), []);

  const back = useCallback(() => setS((p) => ({ ...p, step: Math.max(0, p.step - 1) })), []);

  const next = useCallback(() => {
    setS((p) => {
      const msg = validate(p);
      const errors = withError(p.errors, p.step, msg);
      if (msg) return { ...p, errors };
      if (p.step < 4) return { ...p, errors, step: p.step + 1 };
      if (p.hp) return { ...p, errors }; // honeypot filled: silently ignore
      const ref = "IVC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      return { ...p, errors, done: true, ref };
    });
  }, []);

  const restart = useCallback(() => setS(INITIAL), []);

  const requestService = useCallback((id: number) => {
    setS((p) => {
      const n = p.svc === id ? p : clearAfter({ ...p, svc: id }, 0);
      return { ...n, step: 0, done: false };
    });
  }, []);

  const requestDentist = useCallback((id: string) => {
    setS((p) => {
      const valid = p.svc !== null && dentistsFor(p.svc).some((d) => d.id === id);
      let n: State = { ...p };
      if (!valid) n.svc = SVC.find((x) => x.dent === id)!.id;
      if (n.svc !== p.svc) n = clearAfter(n, 0);
      const dentChanged = id !== p.dent;
      n.dent = id;
      if (dentChanged && n.svc === p.svc) n = clearAfter(n, 1);
      return { ...n, step: 1, done: false };
    });
  }, []);

  const guardVisible = s.f.age !== "" && +s.f.age < 18;

  const value = useMemo<Ctx>(
    () => ({
      s,
      days,
      guardVisible,
      chooseService,
      chooseDentist,
      chooseDate,
      chooseTime,
      setField,
      setC1,
      setC2,
      setHp,
      back,
      next,
      restart,
      requestService,
      requestDentist,
    }),
    [s, days, guardVisible, chooseService, chooseDentist, chooseDate, chooseTime, setField, setC1, setC2, setHp, back, next, restart, requestService, requestDentist],
  );

  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

