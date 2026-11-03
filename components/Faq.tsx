import { FAQ } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <h2>Frequently asked questions</h2>
        <div id="faqList">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
