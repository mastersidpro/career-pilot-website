import { Phone } from "./phone";
import { StoreBadges } from "./store-badges";

function FlightPath() {
  return (
    <svg className="flight" viewBox="0 0 180 108" aria-hidden>
      <path
        className="trail"
        d="M2 88C60 107 103 36 61 45C30 52 66 112 140 31"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="5 7"
      />
      <g className="plane">
        <path fill="#13b5ad" d="M119 20L177 3L149 47L142 30Z" />
        <path fill="#087e83" d="M142 30L177 3L136 27L136 42Z" />
        <path fill="#123b67" d="M136 42L142 30L145 36Z" />
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section id="overview">
      <div className="scene">
        <Phone
          screen="home"
          alt="CareerPilot dashboard showing career readiness and application insights"
        />
      </div>
      <div className="wrap intro">
        <div className="badge">
          <span aria-hidden>🇵🇭</span> Built for Filipino job seekers
        </div>
        <h1>
          Navigate your career.
          <br />
          <span>
            Shape your future.
            <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden>
              <path
                fill="#18b6aa"
                d="M2 16Q158 -10 390 9Q404 12 396 15Q179 6 5 20Z"
              />
            </svg>
            <FlightPath />
          </span>
        </h1>
        <p>
          Build your resume, track applications, and ace your interviews with
          one free, offline career companion.
        </p>
        <StoreBadges />
        <ul>
          {["Free to use", "Works offline", "No sign-up"].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
