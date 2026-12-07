import { useEffect, useRef, useState } from 'react';

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Counts from 0 up to `target` once (only for numbers; anything else is returned as is).
export function useCountUp(target, duration = 900) {
  const isNum = typeof target === 'number' && Number.isFinite(target);
  const [value, setValue] = useState(isNum && !reduced() ? 0 : target);

  useEffect(() => {
    if (!isNum || reduced()) { setValue(target); return undefined; }
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, isNum]);

  return value;
}

// A clock that ticks every second.
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  const timer = useRef();
  useEffect(() => {
    timer.current = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(timer.current);
  }, [intervalMs]);
  return now;
}
