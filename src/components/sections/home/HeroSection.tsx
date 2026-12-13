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

const fadeUp = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const floatY = keyframes`0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); }`;
const wordIn = keyframes`from { opacity: 0; transform: translateY(0.35em); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); }`;
const lineOut = keyframes`from { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(-0.25em); }`;
const pulse = keyframes`0% { box-shadow: 0 0 0 0 rgba(47,122,91,0.45); } 70% { box-shadow: 0 0 0 8px rgba(47,122,91,0); } 100% { box-shadow: 0 0 0 0 rgba(47,122,91,0); }`;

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

function OrderScene() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s < COSTS.length ? s + 1 : s)), STEP_MS);
    return () => clearInterval(id);
  }, []);
  const left = ORDER - COSTS.slice(0, step).reduce((t, [, v]) => t + v, 0);
  const shown = useTween(left);
  const done = step >= COSTS.length;

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", mb: 1.5 }}>
        <Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#6b7684" }}>
            {done ? "Left from one $80 order" : "One $80 order"}
          </Typography>
          <Typography
            sx={{
              fontFamily: SANS,
              fontSize: { xs: 40, sm: 52 },
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: done ? GREEN : NAVY,
              transition: "color .4s",
            }}
          >
            {money(shown)}
          </Typography>
        </Box>
        <Box
          sx={{
            opacity: done ? 1 : 0,
            transform: done ? "none" : "translateY(6px)",
            transition: "all .5s ease .15s",
            background: "rgba(47,122,91,0.1)",
            color: GREEN,
            fontFamily: SANS,
            fontSize: 13,
            fontWeight: 700,
            borderRadius: "999px",
            px: 1.5,
            py: 0.6,
            mb: 1,
            whiteSpace: "nowrap",
          }}
        >
          Profit per order
        </Box>
      </Box>

      {/* shrinking bar */}
      <Box sx={{ height: 10, borderRadius: 10, background: "#eef1f5", overflow: "hidden", mb: 2.5 }}>
        <Box
          sx={{
            height: "100%",
            width: `${(left / ORDER) * 100}%`,
            borderRadius: 10,
            background: done ? GREEN : NAVY,
            transition: "width .45s cubic-bezier(.2,.8,.2,1), background .4s",
          }}
        />
      </Box>

      {/* cost lines peeling off */}
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", columnGap: 3, rowGap: 1.25 }}>
        {COSTS.map(([label, v], i) => (
          <Box
            key={label}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: SANS,
              fontSize: 14,
              color: INK,
              borderBottom: `1px dashed ${LINE}`,
              pb: 0.75,
              opacity: i < step ? 1 : 0.25,
              transform: i < step ? "none" : "translateX(-6px)",
              transition: "all .35s ease",
            }}
          >
            <span>{label}</span>
            <Box component="span" sx={{ fontWeight: 600, color: i < step ? "#b04a4a" : INK }}>
              −{money(v).replace(".00", "")}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function RunwayScene() {
  const [lit, setLit] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setLit((n) => (n < MONTHS ? n + 1 : n)), 150);
    return () => clearInterval(id);
  }, []);
  const done = lit >= MONTHS;
  const cash = useTween(540000 - (540000 * lit) / MONTHS, 140);

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", mb: 2 }}>
        <Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#6b7684" }}>
            $540,000 in the bank, $30,000 burn a month
          </Typography>
          <Typography
            sx={{
              fontFamily: SANS,
              fontSize: { xs: 40, sm: 52 },
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: done ? GREEN : NAVY,
              transition: "color .4s",
            }}
          >
            {lit} <Box component="span" sx={{ fontSize: "0.5em", fontWeight: 600 }}>months</Box>
          </Typography>
        </Box>
        <Box
          sx={{
            opacity: done ? 1 : 0,
            transform: done ? "none" : "translateY(6px)",
            transition: "all .5s ease .15s",
            background: "rgba(47,122,91,0.1)",
            color: GREEN,
            fontFamily: SANS,
            fontSize: 13,
            fontWeight: 700,
            borderRadius: "999px",
            px: 1.5,
            py: 0.6,
            mb: 1,
            whiteSpace: "nowrap",
          }}
        >
          Cash runway
        </Box>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(9, minmax(0,1fr))", gap: 0.75, mb: 2.5 }}>
        {Array.from({ length: MONTHS }).map((_, i) => (
          <Box
            key={i}
            sx={{
              aspectRatio: "1 / 1",
              borderRadius: "6px",
              background: i < lit ? (i === MONTHS - 1 ? GREEN : "#cfe3d8") : "#eef1f5",
              transform: i < lit ? "scale(1)" : "scale(0.85)",
              transition: "all .3s ease",
            }}
          />
        ))}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontSize: 14, color: INK }}>
        <span>Cash left after the months shown</span>
        <Box component="span" sx={{ fontWeight: 600, color: NAVY }}>
          ${Math.round(cash).toLocaleString("en-US")}
        </Box>
      </Box>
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
    }, 7000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{ position: "relative", animation: `${fadeUp} 0.9s ease-out 0.25s both` }}
    >
      <Box
        sx={{
          background: "#fff",
          border: `1px solid ${LINE}`,
          borderRadius: "18px",
          boxShadow: "0 30px 70px rgba(27,43,66,0.10)",
          p: { xs: 2.5, sm: 3.5 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3, gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: GREEN, animation: `${pulse} 2s infinite` }} />
            <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: NAVY }}>
              {view === "ecommerce" ? "What's actually left?" : "How long will the cash last?"}
            </Typography>
          </Box>
          <Box role="tablist" sx={{ display: "flex", background: "#f1f4f8", borderRadius: "999px", p: "3px" }}>
            {(["ecommerce", "saas"] as View[]).map((k) => (
              <Box
                key={k}
                role="tab"
                aria-selected={view === k}
                component="button"
                onClick={() => {
                  setView(k);
                  setRun((r) => r + 1);
                  setPaused(true);
                }}
                sx={{
                  border: 0,
                  cursor: "pointer",
                  fontFamily: SANS,
                  fontSize: 13,
                  fontWeight: 600,
                  px: 1.75,
                  py: 0.75,
                  borderRadius: "999px",
                  transition: "all .25s",
                  color: view === k ? "#fff" : INK,
                  background: view === k ? NAVY : "transparent",
                }}
              >
                {k === "ecommerce" ? "Ecommerce" : "SaaS"}
              </Box>
            ))}
          </Box>
        </Box>

        <Box key={`${view}-${run}`} sx={{ animation: `${fadeUp} .45s ease-out both`, minHeight: { sm: 250 } }}>
          {view === "ecommerce" ? <OrderScene /> : <RunwayScene />}
        </Box>

        <Typography sx={{ fontFamily: SANS, fontSize: 11, color: "#97a1ad", mt: 2.5, textAlign: "right" }}>
          Example figures for illustration
        </Typography>
      </Box>

      <Box
        sx={{
          display: { xs: "none", sm: "flex" },
          position: "absolute",
          left: { sm: -24, md: -36 },
          bottom: { sm: -22 },
          alignItems: "center",
          gap: 1.25,
          background: "#fff",
          border: `1px solid ${LINE}`,
          borderRadius: "12px",
          boxShadow: "0 16px 40px rgba(27,43,66,0.10)",
          px: 2,
          py: 1.25,
          animation: `${floatY} 4s ease-in-out infinite`,
        }}
      >
        <Box
          sx={{
            width: 28,
            height: 28,
            borderRadius: "8px",
            background: "rgba(47,122,91,0.12)",
            color: GREEN,
            display: "grid",
            placeItems: "center",
            fontWeight: 700,
            fontSize: 15,
          }}
        >
          ✓
        </Box>
        <Typography sx={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY, whiteSpace: "nowrap" }}>
          Your numbers, every morning
        </Typography>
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
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: { xs: "2.4rem", sm: "3.6rem", md: "5rem" },
          lineHeight: 1.05,
          letterSpacing: "-0.04em",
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
            sx={{ display: "inline-block", color: GREEN, animation: `${wordIn} .6s cubic-bezier(.2,.8,.2,1) ${words.length * 0.12 + 0.05}s both` }}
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
    <Box sx={{ background: "#f5f7fb" }}>
      {stage === "intro" && <Intro onDone={finish} />}
      <Box
        key={stage}
        sx={{
          maxWidth: 1240,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          pt: { xs: 6, md: 9 },
          pb: { xs: 8, md: 11 },
          minHeight: { md: "calc(100svh - 72px)" },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.1fr) minmax(0, 0.9fr)" },
          gap: { xs: 6, md: 8 },
          alignItems: "center",
        }}
      >
        {/* LEFT */}
        <Box sx={{ animation: `${fadeUp} 0.8s ease-out both` }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              background: "#fff",
              border: `1px solid ${LINE}`,
              borderRadius: "999px",
              px: 1.75,
              py: 0.75,
              mb: 3,
            }}
          >
            <Box sx={{ width: 7, height: 7, borderRadius: "50%", background: GREEN }} />
            <Typography sx={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: INK }}>
              Fractional CFO for ecommerce and SaaS
            </Typography>
          </Box>

          <Typography
            component="h1"
            sx={{
              fontFamily: SANS,
              fontWeight: 700,
              fontSize: { xs: "2.5rem", sm: "3.1rem", md: "3.3rem", lg: "3.7rem" },
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: NAVY,
              mb: 3,
            }}
          >
            <Box component="span" sx={{ whiteSpace: { sm: "nowrap" } }}>Numbers that tell you</Box>{" "}
            <Box component="span" sx={{ color: GREEN, display: { sm: "block" } }}>
              what to do next.
            </Box>
          </Typography>

          <Typography
            sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 19 }, lineHeight: 1.6, color: INK, maxWidth: 520, mb: 4.5 }}
          >
            Daily P&amp;Ls, financial models and fractional CFO support for ecommerce brands and SaaS
            companies. Know your profit, your cash and your next move.
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 5 }}>
            <Button
              component={Link}
              href="/book-consultation"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 16,
                color: "#fff",
                background: NAVY,
                borderRadius: "8px",
                px: 3,
                py: 1.4,
                boxShadow: "0 10px 24px rgba(27,43,66,0.18)",
                "&:hover": { background: "#14213a" },
              }}
            >
              Book a free call
            </Button>
            <Button
              component={Link}
              href="/solutions"
              sx={{
                fontFamily: SANS,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 16,
                color: NAVY,
                border: `1px solid ${NAVY}`,
                borderRadius: "8px",
                px: 3,
                py: 1.3,
                "&:hover": { background: "rgba(27,43,66,0.05)" },
              }}
            >
              See what we do
            </Button>
          </Box>

          <Box sx={{ display: "flex", gap: { xs: 3, sm: 5 }, flexWrap: "wrap" }}>
            {[
              ["150+", "financial models built"],
              ["50+", "founders and companies"],
              ["10+", "countries"],
            ].map(([n, l]) => (
              <Box key={l}>
                <Typography sx={{ fontFamily: SANS, fontSize: 24, fontWeight: 700, color: NAVY, lineHeight: 1.1 }}>
                  {n}
                </Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 13, color: "#6b7684" }}>{l}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* RIGHT */}
        <Dashboard />
      </Box>
    </Box>
  );
}

export default HeroSection;
