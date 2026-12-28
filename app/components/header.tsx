"use client";

import { useState, useEffect, useRef } from "react";
import { Brand, links } from "./navigation";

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

export function Header() {
  const header = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(links[0].id);

  useEffect(() => {
    if (!menu) return;
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setMenu(false);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [menu]);

  useEffect(() => {
    function update() {
      const visible = links.filter(
        ({ id }) =>
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <=
          window.innerHeight * 0.36,
      );
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActive(bottom ? "faq" : (visible.at(-1)?.id ?? "overview"));
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape") setMenu(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) {
            setMenu(false);
          }
        }}
      >
        <Brand />
        <nav className={menu ? "expanded" : ""}>
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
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
  );
}
