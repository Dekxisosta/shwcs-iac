import OpenStatus from "./OpenStatus";

const Sparkle = ({ d, fill, scale, opacity }: { d: string; fill: string; scale: number; opacity?: number }) => (
  <path d={d} fill={fill} opacity={opacity} transform={`scale(${scale})`} />
);
const SPARK = "M0-12C1-4 4-1 12 0 4 1 1 4 0 12-1 4-4 1-12 0-4-1-1-4 0-12Z";

export default function Hero() {
  return (
    <div className="wrap hero">
      <div>
        <OpenStatus />
        <h1>
          A <em>healthier smile,</em> thoughtfully cared for.
        </h1>
        <p className="lead">
          Preventive, restorative, cosmetic and orthodontic care for individuals and families in Santa Rosa,
          Laguna. Pick a service, a dentist and a time. We confirm your request.
        </p>
        <div className="row" style={{ marginTop: 8 }}>
          <a className="btn" href="#appointment">
            Request appointment
          </a>
          <a className="btn ghost" href="#services">
            See services and prices
          </a>
        </div>
      </div>

      <div className="hero-art">
        <div className="blob" />
        <svg className="deco back" viewBox="0 0 600 640" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="dd" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="2" fill="#1E4B48" opacity=".28" />
            </pattern>
          </defs>
          <rect x="36" y="44" width="108" height="90" fill="url(#dd)" />
          <circle cx="372" cy="250" r="190" fill="none" stroke="#fff" strokeWidth="2" opacity=".75" />
          <circle cx="372" cy="250" r="140" fill="none" stroke="#1E4B48" strokeWidth="1.5" strokeDasharray="3 9" strokeLinecap="round" opacity=".45" />
          <path d="M30 330c22-20 44 20 66 0s44 20 66 0 44 20 66 0" fill="none" stroke="#1E4B48" strokeWidth="3" strokeLinecap="round" opacity=".3" />
          <circle cx="70" cy="470" r="46" fill="#fff" opacity=".45" />
          <circle cx="470" cy="560" r="22" fill="#1E4B48" opacity=".14" />
        </svg>

        <div className="cut">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.webp" width={820} height={864} alt="A patient laughing with a bright, healthy smile" fetchPriority="high" />
        </div>

        <svg className="deco front" viewBox="0 0 600 640" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
          <g className="fl b" transform="translate(48 232)">
            <circle r="28" fill="#1E4B48" />
            <path d="M-9 1l6 6 12-13" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g className="fl c" transform="translate(300 52)">
            <Sparkle d={SPARK} fill="#fff" scale={1.5} />
          </g>
          <g className="fl a" transform="translate(556 200)">
            <Sparkle d={SPARK} fill="#1E4B48" scale={1.1} />
          </g>
          <g className="fl b" transform="translate(212 150)">
            <Sparkle d={SPARK} fill="#1E4B48" scale={0.7} opacity={0.55} />
          </g>
          <g stroke="#1E4B48" strokeWidth="3" strokeLinecap="round" opacity=".55">
            <path d="M120 400h14M127 393v14" />
            <path d="M560 330h12M566 324v12" />
            <path d="M420 28h12M426 22v12" stroke="#fff" opacity="1" />
          </g>
        </svg>

        <div className="float">
          <p>
            <b>Monday to Saturday</b>
            <br />
            9:00 AM to 6:00 PM
          </p>
          <a href="#appointment">Request appointment</a>
        </div>
      </div>
    </div>
  );
}
