"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: a small green dot with a soft ring that follows it.
 * The ring grows over links and buttons. Desktop mouse only; touch screens,
 * reduced-motion users and text fields keep the normal cursor.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !dot.current || !ring.current) return;

    const root = document.documentElement;
    root.classList.add("mk-cursor");
    const d = dot.current, r = ring.current;
    let mx = -100, my = -100, rx = -100, ry = -100, raf = 0, shown = false;

    const interactive = "a, button, [role='button'], [role='tab'], label, summary, select, input[type='range'], input[type='checkbox'], input[type='radio']";
    const textual = "input:not([type='range']):not([type='checkbox']):not([type='radio']), textarea, [contenteditable='true']";

    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { rx = mx; ry = my; shown = true; d.style.opacity = "1"; r.style.opacity = "1"; }
      const t = e.target as Element | null;
      const onText = !!t?.closest?.(textual);
      const onLink = !onText && !!t?.closest?.(interactive);
      r.dataset.state = onText ? "text" : onLink ? "link" : "";
      d.dataset.state = r.dataset.state;
    };
    const down = () => r.classList.add("down");
    const up = () => r.classList.remove("down");
    const leave = () => { d.style.opacity = "0"; r.style.opacity = "0"; shown = false; };

    const tick = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      d.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("mk-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <style>{`
        html.mk-cursor, html.mk-cursor * { cursor: none !important; }
        html.mk-cursor input:not([type=range]):not([type=checkbox]):not([type=radio]),
        html.mk-cursor textarea, html.mk-cursor [contenteditable=true] { cursor: text !important; }
        .mk-dot, .mk-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 2147483000; opacity: 0; border-radius: 50%; will-change: transform; }
        .mk-dot { width: 7px; height: 7px; background: #2F9E6E; transition: opacity .2s, width .2s, height .2s; }
        .mk-ring { width: 34px; height: 34px; border: 1.5px solid rgba(47,158,110,0.55); transition: opacity .2s, width .25s cubic-bezier(.2,.8,.2,1), height .25s cubic-bezier(.2,.8,.2,1), background .25s, border-color .25s; }
        .mk-ring[data-state=link] { width: 54px; height: 54px; background: rgba(62,190,134,0.14); border-color: rgba(47,158,110,0.35); }
        .mk-dot[data-state=link] { width: 5px; height: 5px; }
        .mk-ring[data-state=text], .mk-dot[data-state=text] { opacity: 0 !important; }
        .mk-ring.down { width: 26px; height: 26px; }
        .mk-ring[data-state=link].down { width: 44px; height: 44px; }
      `}</style>
      <div ref={dot} className="mk-dot" aria-hidden />
      <div ref={ring} className="mk-ring" aria-hidden />
    </>
  );
}
