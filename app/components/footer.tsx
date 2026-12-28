import Link from "next/link";
import { Brand, links } from "./navigation";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.columns}>
          <div className={styles.brand}>
            <Brand dark />
            <p>
              Free tools for Filipino job seekers to write resumes, track
              applications and prepare for interviews.
            </p>
          </div>
          <div className={styles.group}>
            <h2>Explore</h2>
            {links.map(({ id, label }) => (
              <Link key={id} href={`/#${id}`}>
                {label}
              </Link>
            ))}
          </div>
          <div className={styles.group}>
            <h2>Legal</h2>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 CareerPilot</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
