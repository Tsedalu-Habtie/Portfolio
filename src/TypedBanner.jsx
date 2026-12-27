import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const TEXT = "I build AI-powered full-stack applications.";
const DURATION = 3000;

function noise(ctx, at, length, freq, volume) {
  const buffer = ctx.createBuffer(
    1,
    Math.ceil(ctx.sampleRate * length),
    ctx.sampleRate,
  );
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++)
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = freq;
  gain.gain.value = volume;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(at);
}

function tone(ctx, at, freq, length, volume) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
}

// Typewriter key: a sharp clack, then a low thud. The space bar is deeper.
function strike(ctx, char) {
  const t = ctx.currentTime;
  const space = char === " ";
  noise(ctx, t, 0.03, space ? 700 : 2200 + Math.random() * 1400, 0.15);
  tone(ctx, t + 0.008, space ? 90 : 160 + Math.random() * 40, 0.05, 0.08);
}

// The classic end-of-line bell.
function bell(ctx) {
  const t = ctx.currentTime + 0.08;
  tone(ctx, t, 2093, 0.9, 0.08);
  tone(ctx, t, 4186, 0.5, 0.02);
}

export default function TypedBanner({ onStart }) {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("checking"); // checking, gate, typing
  const audio = useRef(null);

  const begin = () => {
    setStatus("typing");
    onStart();
  };

  useEffect(() => {
    const ctx = (audio.current = new (
      window.AudioContext || window.webkitAudioContext
    )());
    ctx.resume();
    // If the browser allows sound, start at once. Otherwise ask for one tap.
    const wait = setTimeout(
      () => (ctx.state === "running" ? begin() : setStatus("gate")),
      250,
    );
    return () => {
      clearTimeout(wait);
      ctx.close();
    };
  }, []);

  useEffect(() => {
    if (status !== "typing") return;
    let frame,
      start,
      shown = 0;
    const tick = (now) => {
      start ??= now;
      const next = Math.min(
        TEXT.length,
        Math.floor(((now - start) / DURATION) * TEXT.length),
      );
      if (next !== shown) {
        shown = next;
        setCount(next);
        strike(audio.current, TEXT[next - 1]);
        if (next === TEXT.length) bell(audio.current);
      }
      if (next < TEXT.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status]);

  const enter = async () => {
    await audio.current.resume();
    begin();
  };

  return (
    <section className="typed-banner">
      <h1 aria-label={TEXT}>
        <span aria-hidden="true">
          {TEXT.slice(0, count)}
          <span className="banner-caret" />
          <span className="banner-rest">{TEXT.slice(count)}</span>
        </span>
      </h1>
      {status === "gate" &&
        createPortal(
          <div
            className="sound-gate"
            role="dialog"
            aria-modal="true"
            aria-label="Welcome"
          >
            <button type="button" onClick={enter} autoFocus>
              Enter my portfolio
            </button>
          </div>,
          document.body,
        )}
    </section>
  );
}
