"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const NAVY = "#1b2b42";
const GREEN = "#2f7a5b";
const INK = "#3a4652";
const LINE = "#e3e8ef";
const SERIF = `var(--font-cormorant), "Cormorant Garamond", Georgia, serif`;
const PAPER = "#fffdf9";
const RULE = "#e6e1d6";

const fadeUp = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const drawBg = keyframes`from { stroke-dashoffset: 3000; } to { stroke-dashoffset: 0; }`;
const glow = keyframes`0%, 100% { opacity: .55; transform: scale(1); } 50% { opacity: .85; transform: scale(1.06); }`;
const bob = keyframes`0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); }`;
const wordIn = keyframes`from { opacity: 0; transform: translateY(0.35em); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); }`;
const lineOut = keyframes`from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-0.25em); }`;

type View = "ecommerce" | "saas";

// Example figures for the illustration only (same as the blog examples)
const ORDER = 80;
const COSTS: [string, number][] = [
  ["Discount", 6],
  ["Product cost", 24],
  ["Shipping", 9],
  ["Fees", 2.2],
  ["Returns", 5],
  ["Ads", 22],
];
const STEP_MS = 520;
const MONTHS = 18;

const money = (v: number) =>
  "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Smoothly moves a number toward its target
function useTween(target: number, ms = 380) {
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

// One statement row with a dotted leader between label and amount
function Row({
  label,
  value,
  shown,
  tone = "neg",
}: {
  label: string;
  value: string;
  shown: boolean;
  tone?: "neg" | "plain";
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "baseline",
        gap: 1,
        py: 0.9,
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(6px)",
        transition: "all .45s cubic-bezier(.2,.8,.2,1)",
      }}
    >
      <Typography sx={{ fontFamily: SANS, fontSize: 15, color: INK, whiteSpace: "nowrap" }}>{label}</Typography>
      <Box sx={{ flex: 1, borderBottom: `1px dotted #c9c2b3`, transform: "translateY(-4px)" }} />
      <Typography
        sx={{
          fontFamily: SERIF,
          fontSize: 19,
          fontWeight: 600,
          color: tone === "neg" ? "#9a3e3e" : NAVY,
          fontVariantNumeric: "lining-nums tabular-nums",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function Total({ label, value, done }: { label: string; value: string; done: boolean }) {
  return (
    <Box sx={{ mt: 1.5, pt: 1.75, borderTop: `3px double ${NAVY}`, display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
      <Typography
        sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: NAVY }}
      >
        {label}
      </Typography>
      <Typography
        sx={{
          fontFamily: SERIF,
          fontSize: { xs: 36, sm: 42 },
          fontWeight: 600,
          lineHeight: 1,
          color: done ? GREEN : NAVY,
          transition: "color .5s",
          fontVariantNumeric: "lining-nums tabular-nums",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

function OrderScene() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s < 3 ? s + 1 : s)), 700);
    return () => clearInterval(id);
  }, []);
  const costs = COSTS.reduce((t, [, v]) => t + v, 0);
  const left = useTween(step >= 3 ? ORDER - costs : ORDER, 900);
  return (
    <Box>
      <Row label="One order" value="$80" shown={step >= 1} tone="plain" />
      <Row label="Product, shipping, fees, returns and ads" value={"−" + money(costs)} shown={step >= 2} />
      <Total label="What's left" value={money(left)} done={step >= 3} />
    </Box>
  );
}

function RunwayScene() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s < 3 ? s + 1 : s)), 700);
    return () => clearInterval(id);
  }, []);
  const months = useTween(step >= 3 ? MONTHS : 0, 1100);
  return (
    <Box>
      <Row label="Cash in the bank" value="$540,000" shown={step >= 1} tone="plain" />
      <Row label="Monthly burn" value="−$30,000" shown={step >= 2} />
      <Total label="Cash runway" value={`${Math.round(months)} months`} done={step >= 3} />
    </Box>
  );
}

function Dashboard() {
  const [view, setView] = useState<View>("ecommerce");
  const [paused, setPaused] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setView((v) => (v === "ecommerce" ? "saas" : "ecommerce"));
      setRun((r) => r + 1);
    }, 6500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        animation: `${fadeUp} 1s ease-out 0.3s both`,
        perspective: "1800px",
        mr: { md: "-3%", lg: "-5%" },
        ml: { md: "2%" },
      }}
    >
     <Box sx={{ animation: `${bob} 7s ease-in-out infinite` }}>
     <Box
      sx={{
        transformStyle: "preserve-3d",
        transform: { xs: "none", md: "rotateY(-20deg) rotateX(9deg) rotateZ(1.5deg)" },
        transition: "transform .9s cubic-bezier(.2,.8,.2,1)",
        "&:hover": { transform: { md: "rotateY(-10deg) rotateX(5deg) rotateZ(0.5deg)" } },
      }}
     >
      {/* Laptop lid */}
      <Box
        sx={{
          position: "relative",
          background: "linear-gradient(180deg, #2a2d33 0%, #16181c 100%)",
          borderRadius: { xs: "14px 14px 4px 4px", md: "20px 20px 6px 6px" },
          p: { xs: "10px", md: "14px" },
          pt: { xs: "18px", md: "22px" },
          boxShadow: "0 40px 80px rgba(27,43,66,0.22), inset 0 0 0 1px rgba(255,255,255,0.06)",
        }}
      >
        {/* camera */}
        <Box sx={{ position: "absolute", top: { xs: 7, md: 9 }, left: "50%", width: 6, height: 6, ml: "-3px", borderRadius: "50%", background: "#3b4048" }} />

        {/* Screen */}
        <Box sx={{ position: "relative", background: PAPER, borderRadius: "4px", overflow: "hidden" }}>
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              zIndex: 2,
              background: "linear-gradient(115deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 60%)",
            }}
          />
          {/* app bar */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              px: 2,
              py: 1.1,
              borderBottom: `1px solid ${RULE}`,
              background: "#f6f3ec",
            }}
          >
            {["#e8e3d8", "#e8e3d8", "#e8e3d8"].map((c, i) => (
              <Box key={i} sx={{ width: 9, height: 9, borderRadius: "50%", background: c, border: "1px solid #d9d3c5" }} />
            ))}
            <Typography sx={{ flex: 1, textAlign: "center", fontFamily: SANS, fontSize: 11, fontWeight: 600, color: "#8a8376", mr: 4 }}>
              Merraki · Your numbers
            </Typography>
          </Box>

          <Box sx={{ px: { xs: 2.5, sm: 4 }, pt: { xs: 2.5, sm: 3 }, pb: { xs: 2.5, sm: 3 } }}>
      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2.5, mb: 1.5 }}>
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
              color: view === k ? NAVY : "#a3a9b2",
              borderBottom: `1.5px solid ${view === k ? GREEN : "transparent"}`,
              transition: "all .25s",
            }}
          >
            {k === "ecommerce" ? "Ecommerce" : "SaaS"}
          </Box>
        ))}
      </Box>

      <Typography
        key={`t-${view}-${run}`}
        sx={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: { xs: 24, sm: 29 },
          lineHeight: 1.15,
          color: NAVY,
          mb: 2,
          animation: `${fadeUp} .5s ease-out both`,
        }}
      >
        {view === "ecommerce" ? "What's actually left from one order?" : "How long will the cash last?"}
      </Typography>

      <Box key={`${view}-${run}`} sx={{ minHeight: { sm: 170 } }}>
        {view === "ecommerce" ? <OrderScene /> : <RunwayScene />}
      </Box>

      <Typography sx={{ fontFamily: SANS, fontSize: 11, color: "#aaa395", mt: 2 }}>
        Example figures
      </Typography>
          </Box>
        </Box>
      </Box>

      {/* Keyboard deck, seen at an angle */}
      <Box
        sx={{
          position: "relative",
          mx: { xs: "-5%", md: "-7%" },
          height: { xs: 14, md: 120 },
          background: "linear-gradient(180deg, #e4e7ec 0%, #d3d7de 60%, #b9bec7 100%)",
          borderRadius: { xs: "2px 2px 12px 12px", md: "3px 3px 18px 18px" },
          transformOrigin: "top center",
          transform: { md: "perspective(700px) rotateX(64deg)" },
          mt: { md: "-1px" },
          boxShadow: "0 30px 40px rgba(27,43,66,0.22)",
        }}
      >
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: "10%",
            left: "9%",
            right: "9%",
            height: "46%",
            borderRadius: "6px",
            background:
              "repeating-linear-gradient(90deg, #c2c7cf 0 18px, #d3d7de 18px 22px), #c2c7cf",
            opacity: 0.55,
          }}
        />
        <Box
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            top: "62%",
            left: "37%",
            right: "37%",
            height: "30%",
            borderRadius: "6px",
            background: "#cdd1d8",
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "18%",
            height: { xs: 5, md: 8 },
            background: "linear-gradient(180deg, #aeb3bc, #cfd3da)",
            borderRadius: "0 0 10px 10px",
          }}
        />
      </Box>
     </Box>
     </Box>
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
        background: "#f5f7fb",
        display: "grid",
        placeItems: "center",
        px: 3,
        transition: "transform .8s cubic-bezier(.7,0,.2,1), opacity .8s ease",
        transform: leaving ? "translateY(-100%)" : "none",
        opacity: leaving ? 0.98 : 1,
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
          color: NAVY,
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
            sx={{ display: "inline-block", color: GREEN, fontStyle: "italic", animation: `${wordIn} .6s cubic-bezier(.2,.8,.2,1) ${words.length * 0.12 + 0.05}s both` }}
          >
            {line.accent}
          </Box>
        )}
      </Box>

      <Box
        sx={{
          position: "absolute",
          bottom: { xs: 28, md: 40 },
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 1,
        }}
      >
        {INTRO_LINES.map((_, k) => (
          <Box
            key={k}
            sx={{
              width: k === i ? 22 : 8,
              height: 8,
              borderRadius: 8,
              background: k <= i ? GREEN : "#d5dce6",
              transition: "all .4s",
            }}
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
    <Box sx={{ background: "#f5f7fb", position: "relative", overflow: "hidden" }}>
      {stage === "intro" && <Intro onDone={finish} />}

      {/* Background: faint growth lines that draw themselves, and a soft glow behind the card */}
      <Box key={`bg-${stage}`} aria-hidden="true" sx={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <Box
          sx={{
            position: "absolute",
            right: { xs: "-30%", md: "2%" },
            top: { xs: "45%", md: "12%" },
            width: { xs: 520, md: 640 },
            height: { xs: 520, md: 640 },
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(47,122,91,0.16) 0%, rgba(47,122,91,0) 65%)",
            animation: `${glow} 9s ease-in-out infinite`,
          }}
        />
        <Box
          component="svg"
          viewBox="0 0 1600 700"
          preserveAspectRatio="none"
          sx={{ position: "absolute", left: 0, right: 0, bottom: 0, width: "100%", height: { xs: "45%", md: "62%" } }}
        >
          <Box
            component="path"
            d="M0 610 C180 600 300 585 460 560 S760 520 900 470 S1180 360 1320 300 S1500 210 1600 160"
            fill="none"
            stroke="rgba(47,122,91,0.28)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="3000"
            sx={{ animation: `${drawBg} 4.5s cubic-bezier(.4,0,.2,1) .2s both` }}
          />
          <Box
            component="path"
            d="M0 660 C200 655 360 640 520 625 S820 590 980 555 S1260 470 1400 430 S1540 380 1600 350"
            fill="none"
            stroke="rgba(27,43,66,0.10)"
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
          maxWidth: 1240,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          pt: { xs: 6, md: 6 },
          pb: { xs: 8, md: 8 },
          minHeight: { md: "calc(100svh - 72px)" },
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" },
          gap: { xs: 7, md: 8 },
          alignItems: "center",
        }}
      >
        {/* LEFT */}
        <Box sx={{ animation: `${fadeUp} 0.9s ease-out both` }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3.5 }}>
            <Box sx={{ width: 32, height: "1px", background: GREEN }} />
            <Typography
              sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, letterSpacing: "0.2em", color: GREEN }}
            >
              FRACTIONAL CFO · ECOMMERCE &amp; SAAS
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontFamily: SERIF,
              fontWeight: 500,
              fontSize: { xs: "3rem", sm: "3.8rem", md: "4rem", lg: "4.6rem" },
              lineHeight: 0.98,
              letterSpacing: "-0.02em",
              color: NAVY,
              mb: 3,
            }}
          >
            <Box component="span" sx={{ whiteSpace: { sm: "nowrap" } }}>Numbers that tell you</Box>{" "}
            <Box component="span" sx={{ color: GREEN, fontStyle: "italic", display: { sm: "block" } }}>
              what to do next.
            </Box>
          </Typography>

          <Typography
            sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 18 }, lineHeight: 1.65, color: INK, maxWidth: 440, mb: 5 }}
          >
            Daily P&amp;Ls, financial models and CFO support for ecommerce brands and SaaS companies.
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3.5, flexWrap: "wrap" }}>
            <Button
              component={Link}
              href="/book-consultation"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 15,
                letterSpacing: "0.01em",
                color: "#fff",
                background: NAVY,
                borderRadius: "2px",
                px: 3.5,
                py: 1.6,
                "& .arr": { transition: "transform .25s" },
                "&:hover": { background: "#14213a" },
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
                color: NAVY,
                textDecoration: "none",
                borderBottom: `1px solid ${NAVY}`,
                pb: "2px",
                "&:hover": { color: GREEN, borderColor: GREEN },
              }}
            >
              See what we do
            </Box>
          </Box>

        </Box>

        {/* RIGHT */}
        <Dashboard />
      </Box>
    </Box>
  );
}

export default HeroSection;
