export function StoreBadges() {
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
