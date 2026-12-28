import { useState } from "react";
import type { ToolScreen } from "../tools";
import { Arrow } from "./arrow";
import { Phone } from "./phone";

const steps = [
  [
    "Build your profile",
    "Add your experience, education and skills once. Use them to create your resume and cover letters.",
    "profile",
  ],
  [
    "Track your applications",
    "Log each role, update its status and schedule your next interview.",
    "applications",
  ],
  [
    "Prepare for interviews",
    "Rehearse answers with guided questions and save examples to review before the call.",
    "interview",
  ],
] as const;

export function HowItWorks({
  onOpen,
}: {
  onOpen: (screen: ToolScreen) => void;
}) {
  const [preview, setPreview] = useState<ToolScreen>("applications");
  return (
    <section id="how-it-works">
      <div className="wrap section split">
        <div className="showcase" aria-hidden="true">
          <div className="orbit" />
          <Phone screen="home-dark" alt="" />
          <Phone screen={preview} alt="" key={preview} />
        </div>
        <div className="instructions">
          <div className="eyebrow">From profile to interview</div>
          <h2>How it works</h2>
          {steps.map(([title, body, screen], i) => (
            <button
              className="step"
              key={title}
              data-preview={preview === screen}
              onPointerEnter={() => setPreview(screen)}
              onFocus={() => setPreview(screen)}
              onClick={() => onOpen(screen)}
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
  );
}
