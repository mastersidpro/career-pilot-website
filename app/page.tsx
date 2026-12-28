"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { tools } from "./tools";

const assets = "/website-assets";
const links = ["Overview", "Features", "How it works", "FAQ"];
const idFor = (link: string) => link.toLowerCase().replaceAll(" ", "-");
const questions = [
  [
    "Is CareerPilot free?",
    "Yes. You can use the mobile app’s career tools for free, with no account required.",
  ],
  [
    "Can I use it offline?",
    "Yes. You can edit your resume, log applications and practice interviews offline. Links to external job boards and resources need an internet connection.",
  ],
  [
    "Where is my information stored?",
    "The mobile app saves your profile, drafts, practice answers and applications locally on your device. There’s no cloud backup.",
  ],
  [
    "Who is CareerPilot for?",
    "CareerPilot is designed for Filipino job seekers, from fresh graduates to experienced professionals changing roles. It includes Philippine job resources and local salary estimates.",
  ],
];
const steps = [
  [
    "Build your profile",
    "Add your experience, education and skills once. Use them to create your resume and cover letters.",
    7,
  ],
  [
    "Track your applications",
    "Log each role, update its status and schedule your next interview.",
    1,
  ],
  [
    "Prepare for interviews",
    "Rehearse answers with guided questions and save examples to review before the call.",
    2,
  ],
] as const;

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

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

function Phone({ screen, alt }: { screen: string; alt: string }) {
  return (
    <div className="phone">
      <Image
        unoptimized
        loading="eager"
        src={`${assets}/screenshots/${screen}.png`}
        width={780}
        height={1688}
        alt={alt}
      />
    </div>
  );
}

function StoreBadges() {
  return (
    <div className="stores">
      <button className="store" disabled>
        <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">
          <path fill="#48cbff" d="M1 1v32l16-16Z" />
          <path fill="#5ddb90" d="M1 1q1-1 3 0l18 10-6 6Z" />
          <path fill="#ff5063" d="M1 33q1 1 3 0l18-10-6-6Z" />
          <path fill="#ffd044" d="M16 17l6-6 7 4q2 2 0 4l-7 4Z" />
        </svg>
        <span>
          <small>Coming soon on</small>Google Play
        </span>
      </button>
      <button className="store" disabled>
        <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">
          <path
            fill="currentColor"
            d="M21 1c.3 3.7-2.9 7.7-6.7 7.5C14 5 17.3 1.4 21 1ZM26 12c-5.7 3.4-4.7 11 1.2 13.1-1.5 3.7-4.1 8-7 8-2 0-3.1-1.4-5.7-1.4S10.6 33 8.8 33C5.3 33 1 25.3 1 18.6 1 12.7 4.8 9 9.3 9c2.1 0 4 1.5 5.4 1.5S18.4 9 20.6 9c2.2 0 4.1.9 5.4 3Z"
          />
        </svg>
        <span>
          <small>Coming soon on</small>App Store
        </span>
      </button>
    </div>
  );
}

function ApkDownload() {
  const url = process.env.NEXT_PUBLIC_APK_URL?.trim();
  const content = (
    <>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      Download APK
    </>
  );

  return url ? (
    <a className="apk" href={url} download>
      {content}
    </a>
  ) : (
    <button className="apk" disabled>
      {content}
    </button>
  );
}

function Brand() {
  return (
    <a href="#overview">
      <Image
        unoptimized
        src={assets + "/brand/logo-on-light.png"}
        width={192}
        height={40}
        alt="CareerPilot"
      />
    </a>
  );
}

export default function Home() {
  const dialog = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState(1);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("Overview");
  const [slide, setSlide] = useState<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const current = slide === null ? null : tools[slide];

  useEffect(() => {
    function update() {
      const visible = links.filter(
        (link) =>
          (document.getElementById(idFor(link))?.getBoundingClientRect().top ??
            Infinity) <=
          window.innerHeight * 0.36,
      );
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActive(bottom ? "FAQ" : (visible.at(-1) ?? "Overview"));
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  function show(index: number) {
    setMenu(false);
    setSlide(index);
    dialog.current?.showModal();
  }
  function scrollTools(direction: number) {
    const list = rail.current!;
    list.scrollBy({
      left:
        direction *
        (list.children[1].getBoundingClientRect().left -
          list.children[0].getBoundingClientRect().left),
    });
  }
  return (
    <>
      <header
        onKeyDown={(event) => {
          if (event.key === "Escape") setMenu(false);
        }}
      >
        <div
          className="wrap bar"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setMenu(false);
          }}
        >
          <Brand />
          <nav className={menu ? "expanded" : ""}>
            {links.map((link) => (
              <a
                key={link}
                href={"#" + idFor(link)}
                aria-current={active === link ? "location" : undefined}
              >
                {link}
              </a>
            ))}
          </nav>
          <ApkDownload />
          <button
            className="menu"
            aria-label="Toggle navigation"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "×" : "☰"}
          </button>
        </div>
      </header>
      <main onClick={() => setMenu(false)}>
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
              Your career,
              <br />
              <span>
                on course.
                <svg
                  viewBox="0 0 400 20"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    fill="#18b6aa"
                    d="M2 16Q158 -10 390 9Q404 12 396 15Q179 6 5 20Z"
                  />
                </svg>
                <FlightPath />
              </span>
            </h1>
            <p>
              Build your resume, track applications, and ace your interviews
              with one free, offline career companion.
            </p>
            <StoreBadges />
            <ul>
              {["Free to use", "Works offline", "No sign-up"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="wrap section" id="features">
          <div className="eyebrow">Explore the app</div>
          <div className="row">
            <h2>Your career toolkit</h2>
            <button
              className="tour-link"
              aria-haspopup="dialog"
              onClick={() => show(0)}
            >
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden>
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="none"
                />
                <path d="M10 7.5v9l7-4.5Z" fill="currentColor" />
              </svg>
              Take a tour
            </button>
            <div className="controls">
              <button
                aria-label="Previous tools"
                disabled={edges.start}
                onClick={() => scrollTools(-1)}
              >
                <Arrow className="back" />
              </button>
              <button
                aria-label="Next tools"
                disabled={edges.end}
                onClick={() => scrollTools(1)}
              >
                <Arrow />
              </button>
            </div>
          </div>
          <div
            className="rail"
            ref={rail}
            onScroll={({ currentTarget: el }) =>
              setEdges({
                start: el.scrollLeft < 2,
                end: el.scrollWidth - el.clientWidth - el.scrollLeft < 2,
              })
            }
          >
            {tools.map((tool, i) => (
              <button key={tool.icon} className="card" onClick={() => show(i)}>
                <Image
                  src={`${assets}/icons/features/${tool.icon}.svg`}
                  alt=""
                  width={48}
                  height={48}
                />
                <Arrow className="diagonal" />
                <strong>{tool.title}</strong>
                <span>{tool.summary}</span>
              </button>
            ))}
          </div>
        </section>
        <section id="how-it-works">
          <div className="wrap section split">
            <div className="showcase" aria-hidden="true">
              <div className="orbit" />
              <Phone screen="home-dark" alt="" />
              <Phone screen={tools[preview].screen} alt="" key={preview} />
            </div>
            <div className="instructions">
              <div className="eyebrow">From profile to interview</div>
              <h2>How it works</h2>
              {steps.map(([title, body, index], i) => (
                <button
                  className="step"
                  key={title}
                  data-preview={preview === index}
                  onPointerEnter={() => setPreview(index)}
                  onFocus={() => setPreview(index)}
                  onClick={() => show(index)}
                >
                  <b>{i + 1}</b>
                  <span>
                    <strong>{title}</strong>
                    {body}
                  </span>
                  <Arrow className="diagonal" />
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="wrap section">
          <div>
            <div className="eyebrow">FAQ</div>
            <h2>Frequently asked questions</h2>
          </div>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap row">
          <Brand />
          <div className="footer-links">
            {links.slice(1).map((link) => (
              <a key={link} href={"#" + idFor(link)}>
                {link}
              </a>
            ))}
          </div>
          <a className="top-link" href="#overview">
            Back to top <Arrow />
          </a>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        onClose={() => setSlide(null)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {current && slide !== null && (
          <div className="tour">
            <Phone
              key={current.screen}
              screen={current.screen}
              alt={current.title + " screen"}
            />
            <div aria-live="polite">
              <span className="label">
                App tour · {slide + 1} / {tools.length}
              </span>
              <h2 id="dialog-title">{current.title}</h2>
              <p>{current.tip}</p>
              <div className="tour-progress" aria-hidden>
                {tools.map((tool, index) => (
                  <span key={tool.screen} data-active={index === slide} />
                ))}
              </div>
              <div className="controls">
                <button
                  aria-label="Previous screen"
                  onClick={() =>
                    setSlide((slide + tools.length - 1) % tools.length)
                  }
                >
                  <Arrow className="back" />
                </button>
                <button
                  aria-label="Next screen"
                  onClick={() => setSlide((slide + 1) % tools.length)}
                >
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
