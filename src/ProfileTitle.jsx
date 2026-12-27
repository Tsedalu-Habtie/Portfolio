import { useEffect, useState } from "react";

const DURATION = 6000;

export default function ProfileTitle({ name, start }) {
  const lead = name + ":";
  const text = lead + " AI-Powered Full-Stack Application Developer";
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame, begun;
    const tick = (now) => {
      begun ??= now;
      const next = Math.min(text.length, Math.floor(((now - begun) / DURATION) * text.length));
      setCount(next);
      if (next < text.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, text]);

  return (
    <p className="profile-title" aria-label={text}>
      <span aria-hidden="true">
        <strong>{lead.slice(0, count)}</strong>{text.slice(lead.length, count)}
        <span className="banner-rest">{text.slice(count)}</span>
      </span>
    </p>
  );
}
