import FallbackImg from "./FallbackImg";

type Photo = { src: string; cap: string; label: string; hint: string; span?: boolean };

const PHOTOS: Photo[] = [
  { src: "https://vitaarchitecture.com/api/wp-content/uploads/2023/04/Render-01.jpg", cap: "Reception", label: "reception and waiting area", hint: "Reception and waiting area, 4:5" },
  { src: "https://asidental.com/wp-content/uploads/2021/10/endooffice-1.jpg", cap: "Treatment room", label: "treatment room", hint: "Treatment room, 3:2" },
  { src: "https://affinitydentalclinics.com/wp-content/uploads/General-Dentistry-Services.webp", cap: "Dentist with a patient", label: "dentist with a patient", hint: "Dentist with a patient, 3:2" },
  { src: "https://novodental.com.ph/img/ServicesPage/PEDIATRIC_DENTISTRY.jpg", cap: "Children’s care corner", label: "children’s corner", hint: "Children’s care corner, 3:1", span: true },
];

export default function Studio() {
  return (
    <section id="studio">
      <div className="wrap">
        <h2>A calm, bright studio</h2>
        <p>
          Reception, treatment room, chairside care and a corner just for children, all built around a calm,
          unhurried visit.
        </p>
        <div className="studio">
          {PHOTOS.map((p) => (
            <div
              key={p.cap}
              className="imgph"
              role="img"
              aria-label={`Photo placeholder: ${p.label}`}
              data-cap={p.cap}
              style={p.span ? { gridColumn: "span 2" } : undefined}
            >
              <FallbackImg src={p.src} />
              <div>
                <span>Photo placeholder</span>
                <small>{p.hint}</small>
              </div>
            </div>
          ))}
        </div>
        <p className="ph" style={{ marginTop: 16 }}>
          Use licensed stock or clinic-owned photos. No real patient photos.
        </p>
      </div>
    </section>
  );
}
