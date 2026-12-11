import { useLayoutEffect, useRef } from "react";
import type { CharState } from "../lib/engine";
import { charStates, splitLines } from "../lib/engine";

type Props = {
  code: string;
  typed: string;
  caret: boolean;
  status: "idle" | "running" | "done";
  errorFlash?: boolean;
};

export function CodeArea({
  code,
  typed,
  caret,
  status,
  errorFlash = false,
}: Props) {
  const innerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef(new Map<number, HTMLSpanElement>());

  const states: CharState[] = charStates(code, typed);
  const lines = splitLines(code);
  const cursor = Math.min(typed.length, code.length);

  useLayoutEffect(() => {
    const inner = innerRef.current;
    const caretEl = caretRef.current;
    const scroller = scrollerRef.current;
    if (!inner || !caretEl) return;

    const place = () => {
      const index = Math.min(typed.length, code.length);
      const atChar = charRefs.current.get(index);
      const anchor = atChar ?? charRefs.current.get(index - 1);
      if (!anchor) return;

      const innerRect = inner.getBoundingClientRect();
      const rect = anchor.getBoundingClientRect();
      const height = rect.height || 24;
      const x = (atChar ? rect.left : rect.right) - innerRect.left;
      const y = rect.top - innerRect.top;

      caretEl.style.height = `${height}px`;
      caretEl.style.transform = `translate(${x}px, ${y}px)`;

      if (scroller && status === "running") {
        const panelHeight = scroller.clientHeight;
        const offset = rect.top - scroller.getBoundingClientRect().top;
        if (offset < 16) {
          scroller.scrollTop += offset - 24;
        } else if (offset + height > panelHeight - 16) {
          scroller.scrollTop += offset + height - panelHeight / 2;
        }
      }
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(inner);
    window.addEventListener("resize", place);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", place);
    };
  }, [typed, code, status]);

  const activeLine =
    lines.find((line, index) => {
      const next = lines[index + 1];
      return cursor >= line.start && (!next || cursor < next.start);
    })?.start ?? 0;

  const lineNumber = new Map<number, number>(
    lines.map((line, index) => [line.start, index + 1]),
  );

  return (
    <div className={`code-panel${errorFlash ? " is-error" : ""}`}>
      <div className="code-scroller" ref={scrollerRef}>
        <div className="code-inner" ref={innerRef}>
          <span
            className={`caret${caret && status !== "done" ? "" : " is-hidden"}${
              status === "idle" ? " is-idle" : ""
            }`}
            ref={caretRef}
            aria-hidden="true"
          />
          <div className="code-lines">
            {lines.map((line) => (
              <div
                key={line.start}
                className={`code-line${line.start === activeLine ? " is-active" : ""}`}
              >
                <span className="line-no" aria-hidden="true">
                  {lineNumber.get(line.start)}
                </span>
                <span className="line-code">
                  {Array.from(line.text).map((char, offset) => {
                    const index = line.start + offset;
                    return (
                      <span
                        key={index}
                        ref={(element) => {
                          if (element) charRefs.current.set(index, element);
                        }}
                        className={`ch ${states[index] ?? "pending"}`}
                      >
                        {char}
                      </span>
                    );
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
