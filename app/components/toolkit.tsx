import Image from "next/image";
import { useRef, useState } from "react";
import { tools, type ToolScreen } from "../tools";
import { Arrow } from "./arrow";

export function Toolkit({ onOpen }: { onOpen: (screen: ToolScreen) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  function scrollTools(direction: number) {
    const list = rail.current;
    if (!list || list.children.length < 2) return;
    list.scrollBy({
      left:
        direction *
        (list.children[1].getBoundingClientRect().left -
          list.children[0].getBoundingClientRect().left),
    });
  }

  return (
    <section className="wrap section" id="features">
      <div className="eyebrow">Explore the app</div>
      <div className="row">
        <h2>Your career toolkit</h2>
        <button
          className="tour-link"
          aria-haspopup="dialog"
          onClick={() => onOpen(tools[0].screen)}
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
        {tools.map((tool) => (
          <button
            key={tool.icon}
            className="card"
            onClick={() => onOpen(tool.screen)}
          >
            <Image
              src={`/website-assets/icons/features/${tool.icon}.svg`}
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
  );
}
