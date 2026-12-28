import { Arrow } from "./arrow";
import { Brand, links } from "./navigation";

export function Footer() {
  return (
    <footer>
      <div className="wrap row">
        <Brand />
        <div className="footer-links">
          {links.slice(1).map(({ id, label }) => (
            <a key={id} href={"#" + id}>
              {label}
            </a>
          ))}
        </div>
        <a className="top-link" href="#overview">
          Back to top <Arrow />
        </a>
      </div>
    </footer>
  );
}
