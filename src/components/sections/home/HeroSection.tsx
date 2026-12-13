"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const SERIF = `var(--font-cormorant), "Cormorant Garamond", Georgia, serif`;

// Dark theme colours
const BG = "#0f1a2e";
const MINT = "#8fcfb0";
const WHITE = "#ffffff";
const SOFT = "rgba(255,255,255,0.72)";
const FAINT = "rgba(255,255,255,0.45)";

const fadeUp = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const drawBg = keyframes`from { stroke-dashoffset: 3000; } to { stroke-dashoffset: 0; }`;
const glow = keyframes`0%, 100% { opacity: .6; transform: translate(-50%, 0) scale(1); } 50% { opacity: 1; transform: translate(-50%, 0) scale(1.08); }`;
const wordIn = keyframes`from { opacity: 0; transform: translateY(0.35em); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); }`;
const lineOut = keyframes`from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-0.25em); }`;

type View = "ecommerce" | "saas";

const money = (v: number) =>
  "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Smoothly moves a number toward its target
function useTween(target: number, ms = 900) {
  const [val, setVal] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const a = from.current;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const v = a + (target - a) * e;
      setVal(v);
      from.current = v;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return val;
}

// Example figures for illustration only (same as the blog examples)
const SCENES: Record<
  View,
  {
    question: string;
    a: [string, string];
    op: string;
    b: [string, string];
    result: string;
    resultTarget: number;
    fmt: (v: number) => string;
  }
> = {
  ecommerce: {
    question: "What's actually left from one order?",
    a: ["One order", "$80"],
    op: "−",
    b: ["Costs and ads", "$68.20"],
    result: "What's left",
    resultTarget: 11.8,
    fmt: (v) => money(v),
  },
  saas: {
    question: "How long will the cash last?",
    a: ["Cash in the bank", "$540,000"],
    op: "÷",
    b: ["Monthly burn", "$30,000"],
    result: "Runway",
    resultTarget: 18,
    fmt: (v) => `${Math.round(v)} months`,
  },
};

function Part({ label, value, shown }: { label: string; value: string; shown: boolean }) {
  return (
    <Box
      sx={{
        textAlign: "center",
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(10px)",
        transition: "all .6s cubic-bezier(.2,.8,.2,1)",
      }}
    >
      <Typography
        sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: FAINT, mb: 1 }}
      >
        {label}
      </Typography>
      <Typography
        sx={{ fontFamily: SERIF, fontSize: { xs: 34, md: 42 }, fontWeight: 500, color: WHITE, lineHeight: 1, fontVariantNumeric: "lining-nums" }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function Op({ ch, shown }: { ch: string; shown: boolean }) {
  return (
    <Typography
      sx={{
        fontFamily: SERIF,
        fontSize: { xs: 30, md: 40 },
        color: FAINT,
        lineHeight: 1,
        mt: { md: 3 },
        opacity: shown ? 1 : 0,
        transition: "opacity .5s",
      }}
    >
      {ch}
    </Typography>
  );
}

function Equation() {
  const [view, setView] = useState<View>("ecommerce");
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    const id = setInterval(() => setStep((s) => (s < 3 ? s + 1 : s)), 650);
    return () => clearInterval(id);
  }, [view, run]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setView((v) => (v === "ecommerce" ? "saas" : "ecommerce"));
      setRun((r) => r + 1);
    }, 7000);
    return () => clearInterval(id);
  }, [paused]);

  const sc = SCENES[view];
  const val = useTween(step >= 3 ? sc.resultTarget : 0, 1000);

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        position: "relative",
        mx: "auto",
        maxWidth: 980,
        borderRadius: "18px",
        border: "1px solid rgba(255,255,255,0.10)",
        background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
        backdropFilter: "blur(6px)",
        px: { xs: 3, md: 6 },
        pt: { xs: 3, md: 2.5 },
        pb: { xs: 3.5, md: 3.5 },
        animation: `${fadeUp} 1s ease-out .35s both`,
      }}
    >
      <Box
        sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: { xs: 3, md: 2.5 }, gap: 2, flexWrap: "wrap" }}
      >
        <Typography
          key={`q-${view}-${run}`}
          sx={{ fontFamily: SERIF, fontStyle: "italic", fontSize: { xs: 22, md: 26 }, color: SOFT, animation: `${fadeUp} .5s ease-out both` }}
        >
          {sc.question}
        </Typography>
        <Box sx={{ display: "flex", gap: 2.5 }}>
          {(["ecommerce", "saas"] as View[]).map((k) => (
            <Box
              key={k}
              component="button"
              onClick={() => {
                setView(k);
                setRun((r) => r + 1);
                setPaused(true);
              }}
              sx={{
                border: 0,
                background: "none",
                p: 0,
                pb: 0.5,
                cursor: "pointer",
                fontFamily: SANS,
                fontSize: 13,
                fontWeight: 600,
                color: view === k ? WHITE : FAINT,
                borderBottom: `1.5px solid ${view === k ? MINT : "transparent"}`,
                transition: "all .25s",
              }}
            >
              {k === "ecommerce" ? "Ecommerce" : "SaaS"}
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        key={`${view}-${run}`}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr auto 1fr auto 1.2fr" },
          alignItems: "center",
          justifyItems: "center",
          rowGap: 2,
          columnGap: 3,
        }}
      >
        <Part label={sc.a[0]} value={sc.a[1]} shown={step >= 1} />
        <Op ch={sc.op} shown={step >= 2} />
        <Part label={sc.b[0]} value={sc.b[1]} shown={step >= 2} />
        <Op ch="=" shown={step >= 3} />
        <Box sx={{ textAlign: "center", opacity: step >= 3 ? 1 : 0, transition: "opacity .5s" }}>
          <Typography
            sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: MINT, mb: 1 }}
          >
            {sc.result}
          </Typography>
          <Typography
            sx={{
              fontFamily: SERIF,
              fontSize: { xs: 46, md: 58 },
              fontWeight: 600,
              color: MINT,
              lineHeight: 1,
              fontVariantNumeric: "lining-nums tabular-nums",
              textShadow: "0 0 28px rgba(143,207,176,0.45)",
              whiteSpace: "nowrap",
            }}
          >
            {sc.fmt(val)}
          </Typography>
        </Box>
      </Box>

      <Typography
        sx={{ position: "absolute", right: 20, bottom: 12, fontFamily: SANS, fontSize: 10, color: "rgba(255,255,255,0.3)" }}
      >
        Example figures
      </Typography>
    </Box>
  );
}

// Opening sequence: short lines appear word by word, then the hero comes in.
// Shown once per browser session; skipped for people who prefer less motion.
const INTRO_LINES: { text: string; accent?: string }[] = [
  { text: "Revenue is up." },
  { text: "Ads are running." },
  { text: "But what's actually", accent: "left?" },
  { text: "And how long will the", accent: "cash last?" },
];
const LINE_MS = 1350;

function Intro({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (i < INTRO_LINES.length - 1) {
      const t = setTimeout(() => setI((x) => x + 1), LINE_MS);
      return () => clearTimeout(t);
    }
    const t1 = setTimeout(() => setLeaving(true), LINE_MS + 250);
    const t2 = setTimeout(onDone, LINE_MS + 1050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [i, onDone]);

  const line = INTRO_LINES[i];
  const words = line.text.split(" ");

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 3000,
        background: BG,
        display: "grid",
        placeItems: "center",
        px: 3,
        transition: "opacity .9s ease",
        opacity: leaving ? 0 : 1,
      }}
    >
      <Box
        key={i}
        sx={{
          textAlign: "center",
          fontFamily: SERIF,
          fontWeight: 500,
          fontSize: { xs: "2.8rem", sm: "4.2rem", md: "6rem" },
          lineHeight: 1.02,
          letterSpacing: "-0.02em",
          color: WHITE,
          maxWidth: 1100,
          animation: i < INTRO_LINES.length - 1 ? `${lineOut} .35s ease-in ${LINE_MS - 380}ms forwards` : "none",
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
              color: MINT,
              fontStyle: "italic",
              animation: `${wordIn} .6s cubic-bezier(.2,.8,.2,1) ${words.length * 0.12 + 0.05}s both`,
            }}
          >
            {line.accent}
          </Box>
        )}
      </Box>

      <Box sx={{ position: "absolute", bottom: { xs: 28, md: 40 }, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 1 }}>
        {INTRO_LINES.map((_, k) => (
          <Box
            key={k}
            sx={{ width: k === i ? 22 : 8, height: 8, borderRadius: 8, background: k <= i ? MINT : "rgba(255,255,255,0.18)", transition: "all .4s" }}
          />
        ))}
      </Box>

      <Box
        component="button"
        onClick={onDone}
        sx={{
          position: "absolute",
          top: { xs: 20, md: 28 },
          right: { xs: 20, md: 32 },
          border: "1px solid rgba(255,255,255,0.25)",
          background: "transparent",
          borderRadius: "999px",
          px: 2,
          py: 0.75,
          fontFamily: SANS,
          fontSize: 13,
          fontWeight: 600,
          color: SOFT,
          cursor: "pointer",
        }}
      >
        Skip
      </Box>
    </Box>
  );
}

export function HeroSection() {
  // "intro" while the opening plays, "ready" once the hero should animate in
  const [stage, setStage] = useState<"intro" | "ready">("intro");
  const finish = useCallback(() => {
    try {
      sessionStorage.setItem("merraki-intro-seen", "1");
    } catch {}
    document.body.style.overflow = "";
    setStage("ready");
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("merraki-intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setStage("ready");
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <Box sx={{ px: { xs: 1, md: 2 }, pb: { xs: 2, md: 4 }, background: "#f5f7fb" }}>
      {stage === "intro" && <Intro onDone={finish} />}

      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          maxWidth: 1400,
          mx: "auto",
          borderRadius: { xs: "14px", md: "22px" },
          background: `radial-gradient(1100px 520px at 50% -10%, #243a5a 0%, #15233b 50%, ${BG} 100%)`,
        }}
      >
        {/* Background: soft glow and faint growth lines */}
        <Box key={`bg-${stage}`} aria-hidden="true" sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <Box
            sx={{
              position: "absolute",
              left: "50%",
              bottom: { xs: "-20%", md: "-35%" },
              width: { xs: 600, md: 1000 },
              height: { xs: 600, md: 700 },
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(143,207,176,0.16) 0%, rgba(143,207,176,0) 60%)",
              animation: `${glow} 9s ease-in-out infinite`,
            }}
          />
          <Box
            component="svg"
            viewBox="0 0 1600 700"
            preserveAspectRatio="none"
            sx={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: "70%" }}
          >
            <Box
              component="path"
              d="M0 610 C180 600 300 585 460 560 S760 520 900 470 S1180 360 1320 300 S1500 210 1600 160"
              fill="none"
              stroke="rgba(143,207,176,0.22)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeDasharray="3000"
              sx={{ animation: `${drawBg} 4.5s cubic-bezier(.4,0,.2,1) .2s both` }}
            />
            <Box
              component="path"
              d="M0 660 C200 655 360 640 520 625 S820 590 980 555 S1260 470 1400 430 S1540 380 1600 350"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeDasharray="3000"
              sx={{ animation: `${drawBg} 5.5s cubic-bezier(.4,0,.2,1) .6s both` }}
            />
          </Box>
        </Box>

        <Box
          key={stage}
          sx={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            px: { xs: 2.5, sm: 4, md: 6 },
            pt: { xs: 7, md: 6 },
            pb: { xs: 5, md: 5 },
          }}
        >
          <Box sx={{ animation: `${fadeUp} 0.9s ease-out both` }}>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
              <Box sx={{ width: 28, height: "1px", background: MINT }} />
              <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", color: MINT }}>
                FRACTIONAL CFO · ECOMMERCE &amp; SAAS
              </Typography>
              <Box sx={{ width: 28, height: "1px", background: MINT }} />
            </Box>

            <Typography
              component="h1"
              sx={{
                fontFamily: SERIF,
                fontWeight: 500,
                fontSize: { xs: "3rem", sm: "3.8rem", md: "4.4rem", lg: "4.8rem" },
                lineHeight: 0.98,
                letterSpacing: "-0.02em",
                color: WHITE,
                mb: 2.5,
              }}
            >
              Numbers that tell you{" "}
              <Box component="span" sx={{ display: { sm: "block" }, color: MINT, fontStyle: "italic" }}>
                what to do next.
              </Box>
            </Typography>

            <Typography
              sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 19 }, lineHeight: 1.6, color: SOFT, maxWidth: 560, mx: "auto", mb: 3.5 }}
            >
              Daily P&amp;Ls, financial models and CFO support for ecommerce brands and SaaS companies.
            </Typography>

            <Box
              sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3.5, flexWrap: "wrap", mb: { xs: 5, md: 5 } }}
            >
              <Button
                component={Link}
                href="/book-consultation"
                sx={{
                  fontFamily: SANS,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  color: BG,
                  background: WHITE,
                  borderRadius: "2px",
                  px: 3.5,
                  py: 1.6,
                  "& .arr": { transition: "transform .25s" },
                  "&:hover": { background: "#e8eef5" },
                  "&:hover .arr": { transform: "translateX(4px)" },
                }}
              >
                Book a free call
                <Box component="span" className="arr" sx={{ ml: 1.25 }}>
                  →
                </Box>
              </Button>
              <Box
                component={Link}
                href="/solutions"
                sx={{
                  fontFamily: SANS,
                  fontWeight: 600,
                  fontSize: 15,
                  color: WHITE,
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.6)",
                  pb: "2px",
                  "&:hover": { color: MINT, borderColor: MINT },
                }}
              >
                See what we do
              </Box>
            </Box>
          </Box>

          <Equation />
        </Box>
      </Box>
    </Box>
  );
}

export default HeroSection;
