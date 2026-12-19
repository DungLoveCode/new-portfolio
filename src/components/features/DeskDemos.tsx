"use client";

import { Pause, Play, RotateCcw, Undo2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const sample =
  "## Hello, Django\n\nStart the server with `python manage.py runserver`.";

// Render a small Markdown subset as text. Never inject user HTML.
function markdownLine(line: string) {
  const parts = line.replace(/^#{1,3} /, "").split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  const body = parts.map((part, i) => {
    const key = `${i}-${part}`;
    if (i % 2 === 0) return part;
    return part.startsWith("`") ? (
      <code key={key}>{part.slice(1, -1)}</code>
    ) : (
      <strong key={key}>{part.slice(2, -2)}</strong>
    );
  });
  return /^#{1,3} /.test(line) ? (
    <strong className="block text-xl">{body}</strong>
  ) : (
    body
  );
}

export function MarkdownDemo() {
  const [text, setText] = useState(sample);
  return (
    <div className="editor">
      <div className="source-pane">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="lesson" className="font-bold">
            <span className="font-mono text-[var(--mint)]" aria-hidden>
              ##{" "}
            </span>
            Try Markdown
          </label>
          <button
            className="restore-example inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold"
            type="button"
            onClick={() => setText(sample)}
          >
            <Undo2 size={16} aria-hidden />
            Restore example
          </button>
        </div>
        <Textarea
          id="lesson"
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={500}
          spellCheck={false}
          aria-describedby="format-hint"
        />
        <p id="format-hint">
          Try <code>## Heading</code>, <code>**bold**</code> or{" "}
          <code>`code`</code>.
        </p>
      </div>
      <div className="rendered">
        <p className="mb-4 border-b border-ink/20 pb-3 text-base font-bold">
          Live preview
        </p>
        {text.split("\n").map((line, i) => (
          <div key={`${i}-${line}`}>{markdownLine(line)}</div>
        ))}
      </div>
    </div>
  );
}

const session = 25 * 60;
export function TimerDemo() {
  const [seconds, setSeconds] = useState(session);
  const [end, setEnd] = useState<number | null>(null);
  useEffect(() => {
    if (end === null) return;
    function tick() {
      if (end === null) return;
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(left);
      if (left === 0) setEnd(null);
    }
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [end]);
  function toggle() {
    if (end !== null) {
      setSeconds(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
      setEnd(null);
      return;
    }
    const duration = seconds || session;
    setSeconds(duration);
    setEnd(Date.now() + duration * 1000);
  }
  const label =
    end !== null
      ? "Pause"
      : seconds > 0 && seconds < session
        ? "Resume"
        : "Start";
  return (
    <div className="pond">
      <Image
        src="/images/projects/lily-pond.webp"
        width={1536}
        height={1024}
        sizes="(max-width:768px) 92vw, (max-width:1400px) 50vw, 710px"
        alt=""
      />
      <div className="timer">
        <p className="font-bold" aria-live="polite">
          {seconds === 0 ? "Session complete" : "Focus timer"}
        </p>
        <span className="clock" role="timer">
          {String(Math.floor(seconds / 60)).padStart(2, "0")}:
          {String(seconds % 60).padStart(2, "0")}
        </span>
        <div className="flex gap-2">
          <Button type="button" onClick={toggle}>
            {end !== null ? <Pause /> : <Play />}
            {label}
          </Button>
          <Button
            type="button"
            size="icon"
            aria-label="Reset focus timer"
            onClick={() => {
              setEnd(null);
              setSeconds(session);
            }}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
    </div>
  );
}
