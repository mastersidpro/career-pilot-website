import { useEffect, useRef } from "react";
import { tools, type ToolScreen } from "../tools";
import { Arrow } from "./arrow";
import { Phone } from "./phone";

type TourDialogProps = {
  screen: ToolScreen;
  onChange: (screen: ToolScreen) => void;
  onClose: () => void;
};

export function TourDialog({ screen, onChange, onClose }: TourDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const slide = tools.findIndex((tool) => tool.screen === screen);
  const current = tools[slide];

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  function move(direction: number) {
    const next = (slide + direction + tools.length) % tools.length;
    onChange(tools[next].screen);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      onClose={onClose}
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
            <button aria-label="Previous screen" onClick={() => move(-1)}>
              <Arrow className="back" />
            </button>
            <button aria-label="Next screen" onClick={() => move(1)}>
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
