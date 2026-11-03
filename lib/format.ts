/** ₱ price with thousands separators (locale-independent so server and client always match). */
export const peso = (n: number) =>
  "₱" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** "Monday, November 9" style label (client only: depends on the user's date). */
export const fmtDate = (d: Date) =>
  d.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" });
