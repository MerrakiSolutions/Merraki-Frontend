"use client";

import { useCallback, useEffect, useState } from "react";

/** Lets the hero know the intro is out of the way, so its animation starts in view. */
function announceIntroDone() {
  (window as unknown as { __merrakiIntroDone?: boolean }).__merrakiIntroDone = true;
  window.dispatchEvent(new Event("merraki-intro-done"));
}
import { Box } from "@mui/material";
import { keyframes } from "@mui/system";

// Opening lines shown once per browser session before the homepage.
// Skipped for people who prefer less motion.
const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const NAVY = "#1b2b42";
const GREEN = "#2F9E6E";
const INK = "#3a4652";

const wordIn = keyframes`from { opacity: 0; transform: translateY(0.35em); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); }`;
const lineOut = keyframes`from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-0.25em); }`;

const LINES: { text: string; accent?: string }[] = [
  { text: "Revenue is up." },
  { text: "Ads are running." },
  { text: "But what's actually", accent: "left?" },
  { text: "And how long will the", accent: "cash last?" },
];
const LINE_MS = 1350;

export function HomeIntro() {
  const [show, setShow] = useState(true);
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("merraki-intro-seen", "1");
    } catch {}
    document.body.style.overflow = "";
    setShow(false);
    announceIntroDone();
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("merraki-intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      announceIntroDone();
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) return;
    if (i < LINES.length - 1) {
      const t = setTimeout(() => setI((x) => x + 1), LINE_MS);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setLeaving(true), LINE_MS + 250);
    const t2 = setTimeout(finish, LINE_MS + 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [i, show, finish]);

  if (!show) return null;

  const line = LINES[i];
  const words = line.text.split(" ");

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 3000,
        background: "#f5f7fb",
        display: "grid",
        placeItems: "center",
        px: 3,
        transition: "transform .8s cubic-bezier(.7,0,.2,1)",
        transform: leaving ? "translateY(-100%)" : "none",
      }}
    >
      <Box
        key={i}
        sx={{
          textAlign: "center",
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: { xs: "2.4rem", sm: "3.6rem", md: "5rem" },
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
          color: NAVY,
          maxWidth: 1100,
          animation: i < LINES.length - 1 ? `${lineOut} .35s ease-in ${LINE_MS - 380}ms forwards` : "none",
        }}
      >
        {words.map((w, k) => (
          <Box
            component="span"
            key={k}
            sx={{ display: "inline-block", mr: "0.25em", animation: `${wordIn} .55s cubic-bezier(.2,.8,.2,1) ${k * 0.12}s both` }}
          >
            {w}
          </Box>
        ))}
        {line.accent && (
          <Box
            component="span"
            sx={{
              display: "inline-block",
              color: GREEN,
              animation: `${wordIn} .6s cubic-bezier(.2,.8,.2,1) ${words.length * 0.12 + 0.05}s both`,
            }}
          >
            {line.accent}
          </Box>
        )}
      </Box>

      <Box sx={{ position: "absolute", bottom: { xs: 28, md: 40 }, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 1 }}>
        {LINES.map((_, k) => (
          <Box
            key={k}
            sx={{ width: k === i ? 22 : 8, height: 8, borderRadius: 8, background: k <= i ? GREEN : "#d5dce6", transition: "all .4s" }}
          />
        ))}
      </Box>

      <Box
        component="button"
        onClick={finish}
        sx={{
          position: "absolute",
          top: { xs: 20, md: 28 },
          right: { xs: 20, md: 32 },
          border: "1px solid #d5dce6",
          background: "#fff",
          borderRadius: "999px",
          px: 2,
          py: 0.75,
          fontFamily: SANS,
          fontSize: 13,
          fontWeight: 600,
          color: INK,
          cursor: "pointer",
        }}
      >
        Skip
      </Box>
    </Box>
  );
}

export default HomeIntro;
