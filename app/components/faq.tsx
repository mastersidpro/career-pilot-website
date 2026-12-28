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
export function Faq() {
  return (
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
  );
}
