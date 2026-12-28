import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "./navigation";
import styles from "./legal-page.module.css";

type LegalPageProps = {
  title: string;
  introduction: string;
  sections: { id: string; heading: string; content: ReactNode }[];
};

export function LegalPage({ title, introduction, sections }: LegalPageProps) {
  return (
    <>
      <header>
        <div className="wrap bar">
          <Brand />
          <Link className={styles.home} href="/">
            Home
          </Link>
        </div>
      </header>
      <main className={styles.page}>
        <div className={styles.intro}>
          <h1>{title}</h1>
          <p>{introduction}</p>
          <time dateTime="2026-12-28">Last updated December 28, 2026</time>
        </div>
        <div className={styles.layout}>
          <aside aria-label="On this page">
            <strong>On this page</strong>
            {sections.map(({ id, heading }) => (
              <a key={id} href={`#${id}`}>
                {heading}
              </a>
            ))}
          </aside>
          <article>
            {sections.map(({ id, heading, content }) => (
              <section id={id} key={id}>
                <h2>{heading}</h2>
                {content}
              </section>
            ))}
          </article>
        </div>
      </main>
    </>
  );
}
