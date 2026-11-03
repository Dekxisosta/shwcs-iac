export type Service = {
  id: number;
  name: string;
  desc: string;
  price: number;
  cat: string;
  consult: boolean;
  dep: boolean;
  dent: string;
};

export type Dentist = {
  id: string;
  name: string;
  pos: string;
  spec: string;
  ini: string;
  img: string;
  bio: string;
};

export const SVC: Service[] = [
  { id: 0, name: "General Consultation", desc: "Initial dental examination and assessment", price: 500, cat: "General & Preventive", consult: false, dep: false, dent: "reyes" },
  { id: 1, name: "Oral Prophylaxis", desc: "Professional teeth cleaning", price: 1200, cat: "General & Preventive", consult: false, dep: false, dent: "reyes" },
  { id: 2, name: "Tooth Extraction", desc: "Basic tooth removal", price: 1500, cat: "Oral Surgery", consult: false, dep: false, dent: "reyes" },
  { id: 3, name: "Dental Filling", desc: "Composite tooth restoration", price: 1800, cat: "Restorative", consult: false, dep: false, dent: "reyes" },
  { id: 4, name: "Root Canal Treatment", desc: "Treatment for infected tooth pulp", price: 8000, cat: "Restorative", consult: true, dep: true, dent: "reyes" },
  { id: 5, name: "Dental Crowns", desc: "Tooth restoration, per tooth", price: 9000, cat: "Restorative", consult: true, dep: true, dent: "reyes" },
  { id: 6, name: "Teeth Whitening", desc: "In-clinic teeth whitening procedure", price: 6500, cat: "Cosmetic", consult: false, dep: false, dent: "reyes" },
  { id: 7, name: "Dental Veneers", desc: "Cosmetic tooth covering, per tooth", price: 12000, cat: "Cosmetic", consult: true, dep: true, dent: "reyes" },
  { id: 8, name: "Dental Braces", desc: "Initial orthodontic installation", price: 25000, cat: "Orthodontics", consult: true, dep: true, dent: "mendoza" },
  { id: 9, name: "Pediatric Dentistry", desc: "Dental assessment for children", price: 700, cat: "Pediatric", consult: false, dep: false, dent: "cruz" },
];

export const DENT: Dentist[] = [
  {
    id: "reyes",
    name: "Dr. Marco Reyes",
    pos: "Lead Dentist",
    spec: "General Dentistry",
    ini: "MR",
    img: "https://ekdentalgroup.com/wp-content/uploads/2025/10/Smiling-Dentist-with-Blue-Ring.webp",
    bio: "Leads general dentistry at the studio, from consultations and cleanings to fillings, extractions and restorative care.",
  },
  {
    id: "mendoza",
    name: "Dr. Gabriel Mendoza",
    pos: "Associate Dentist",
    spec: "Orthodontics",
    ini: "GM",
    img: "https://betheafamilydentistry.com/wp-content/uploads/2018/04/dr-bethea-home.png.webp",
    bio: "Orthodontic consultations and braces installation for teens and adults.",
  },
  {
    id: "cruz",
    name: "Dr. Isaac Cruz",
    pos: "Associate Dentist",
    spec: "Pediatric Dentistry",
    ini: "IC",
    img: "https://www.parexservice.it/wp-content/uploads/2026/04/smiling-dentist-holding-dental-modeland-tools-yu5x7i27wo9hzrqx.png",
    bio: "Dental assessments and gentle care for children.",
  },
];

/** Dentists who can take a given service (general services can be taken by anyone). */
export const dentistsFor = (svcId: number | null): Dentist[] => {
  if (svcId === null) return [];
  const s = SVC[svcId];
  return s.dent === "reyes" ? DENT : DENT.filter((d) => d.id === s.dent);
};

export const FAQ: [string, string][] = [
  ["Do you accept walk-in patients?", "Yes, depending on dentist availability and the current queue."],
  ["Do you offer dental braces?", "Yes. The clinic offers orthodontic consultations and braces installation."],
  ["Can I reschedule my appointment?", "Yes. Please request changes at least 24 hours before your appointment."],
  ["Do you treat children?", "Yes. Pediatric dental services are available."],
  ["Do you accept GCash?", "Yes. The clinic accepts cash, GCash, and bank transfers."],
  ["Are consultations free?", "No. General consultations are ₱500."],
  ["Do you offer installment payments?", "Yes. Selected orthodontic treatments have installment arrangements."],
];

export const JOURNEY: [string, string][] = [
  ["Choose a service", "Browse treatments and prices, then pick what you need."],
  ["Pick your dentist", "Choose a dentist or let us assign the first available."],
  ["Select a time", "See open slots, Monday to Saturday."],
  ["Share your details", "Name, contact and, for children, a guardian’s consent."],
  ["We confirm", "The receptionist reviews your request and confirms it."],
  ["Visit the clinic", "Arrive 10 to 15 minutes early."],
  ["Consultation or treatment", "Your dentist cares for you. Some procedures need a first consultation."],
  ["Payment", "Cash, GCash or bank transfer, recorded by our staff."],
  ["Visit complete", "Your appointment history stays on your patient record."],
];

export const REVIEWS: [string, string, string][] = [
  ["The staff were accommodating, and the consultation was smooth.", "Andrea M.", "5/5"],
  ["Clean clinic and friendly dentist. The waiting time could be improved.", "Joshua R.", "4/5"],
  ["Very comfortable experience. They explained the procedure clearly.", "Patricia L.", "5/5"],
  ["Good service and reasonable pricing.", "Miguel D.", "4/5"],
];

export const PHONE_DISPLAY = "+63 917 825 4910";
export const PHONE_HREF = "tel:+639178254910";
