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
        py: 0.5,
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
          fontSize: { xs: 40, sm: 48 },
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
    const id = setInterval(() => setStep((s) => (s < COSTS.length + 1 ? s + 1 : s)), STEP_MS);
    return () => clearInterval(id);
  }, []);
  const costsShown = Math.max(0, step - 1);
  const left = ORDER - COSTS.slice(0, costsShown).reduce((t, [, v]) => t + v, 0);
  const shown = useTween(left);
  const done = costsShown >= COSTS.length;

  return (
    <Box>
      <Row label="Order value" value={money(ORDER).replace(".00", "")} shown={step >= 1} tone="plain" />
      {COSTS.map(([label, v], i) => (
        <Row key={label} label={label} value={"−" + money(v).replace(".00", "")} shown={i < costsShown} />
      ))}
      <Total label="What's left" value={money(shown)} done={done} />
    </Box>
  );
}

function RunwayScene() {
  const [lit, setLit] = useState(0);
  const [rows, setRows] = useState(0);
  useEffect(() => {
    const r = setInterval(() => setRows((n) => (n < 2 ? n + 1 : n)), 450);
    const t = setTimeout(() => {
      const id = setInterval(() => setLit((n) => (n < MONTHS ? n + 1 : n)), 130);
      cleanup.push(() => clearInterval(id));
    }, 1000);
    const cleanup: (() => void)[] = [];
    return () => {
      clearInterval(r);
      clearTimeout(t);
      cleanup.forEach((f) => f());
    };
  }, []);
  const done = lit >= MONTHS;

  return (
    <Box>
      <Row label="Cash in the bank" value="$540,000" shown={rows >= 1} tone="plain" />
      <Row label="Monthly burn" value="−$30,000" shown={rows >= 2} />
      <Box sx={{ py: 1.75 }}>
        <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#7d8691", mb: 1.25 }}>
          Each mark is one month of cash
        </Typography>
        <Box sx={{ display: "flex", gap: "5px", alignItems: "flex-end", height: 44 }}>
          {Array.from({ length: MONTHS }).map((_, i) => (
            <Box
              key={i}
              sx={{
                flex: 1,
                height: i < lit ? `${100 - i * 3.2}%` : "18%",
                borderRadius: "2px",
                background: i < lit ? (i === MONTHS - 1 ? GREEN : NAVY) : "#e9e4da",
                opacity: i < lit ? 1 - i * 0.03 : 1,
                transition: "all .35s ease",
              }}
            />
          ))}
        </Box>
      </Box>
      <Total label="Cash runway" value={`${lit} months`} done={done} />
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
    }, 7500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{ position: "relative", animation: `${fadeUp} 1s ease-out 0.3s both` }}
    >
      {/* sheet underneath for depth */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          transform: "translate(14px, 14px)",
          background: "#f1ede4",
          border: `1px solid ${RULE}`,
          borderRadius: "4px",
        }}
      />
      <Box
        sx={{
          position: "relative",
          background: PAPER,
          border: `1px solid ${RULE}`,
          borderRadius: "4px",
          boxShadow: "0 30px 60px rgba(27,43,66,0.08)",
          px: { xs: 3, sm: 5 },
          pt: { xs: 3, sm: 3.5 },
          pb: { xs: 2.5, sm: 3 },
        }}
      >
        {/* letterhead */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
          <Typography
            sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", color: "#8a8376" }}
          >
            MERRAKI · STATEMENT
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
                  color: view === k ? NAVY : "#9aa1ab",
                  borderBottom: `1.5px solid ${view === k ? GREEN : "transparent"}`,
                  transition: "all .25s",
                }}
              >
                {k === "ecommerce" ? "Ecommerce" : "SaaS"}
              </Box>
            ))}
          </Box>
        </Box>

        <Typography
          key={`t-${view}-${run}`}
          sx={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: { xs: 26, sm: 30 },
            lineHeight: 1.1,
            color: NAVY,
            mb: 1,
            pb: 1.5,
            borderBottom: `1px solid ${RULE}`,
            animation: `${fadeUp} .5s ease-out both`,
          }}
        >
          {view === "ecommerce" ? "What's actually left from one order?" : "How long will the cash last?"}
        </Typography>

        <Box key={`${view}-${run}`} sx={{ minHeight: { sm: 320 } }}>
          {view === "ecommerce" ? <OrderScene /> : <RunwayScene />}
        </Box>

        <Typography sx={{ fontFamily: SANS, fontSize: 11, color: "#a39c8e", mt: 2.5 }}>
          Example figures for illustration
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
    <Box sx={{ background: "#f5f7fb" }}>
      {stage === "intro" && <Intro onDone={finish} />}
      <Box
        key={stage}
        sx={{
          maxWidth: 1240,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          pt: { xs: 6, md: 6 },
          pb: { xs: 8, md: 8 },
          minHeight: { md: "calc(100svh - 72px)" },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1.1fr) minmax(0, 0.9fr)" },
          gap: { xs: 6, md: 8 },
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
            sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 18 }, lineHeight: 1.65, color: INK, maxWidth: 480, mb: 4 }}
          >
            Daily P&amp;Ls, financial models and fractional CFO support for ecommerce brands and SaaS
            companies. Know your profit, your cash and your next move.
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3.5, flexWrap: "wrap", mb: 5 }}>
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

          <Box sx={{ display: "flex", borderTop: `1px solid ${RULE}`, pt: 3, maxWidth: 520 }}>
            {[
              ["150+", "financial models"],
              ["50+", "founders & companies"],
              ["10+", "countries"],
            ].map(([n, l], i) => (
              <Box
                key={l}
                sx={{
                  flex: 1,
                  pl: i === 0 ? 0 : { xs: 2, sm: 3 },
                  borderLeft: i === 0 ? "none" : `1px solid ${RULE}`,
                }}
              >
                <Typography sx={{ fontFamily: SERIF, fontSize: { xs: 32, sm: 40 }, fontWeight: 500, color: NAVY, lineHeight: 1, fontVariantNumeric: "lining-nums" }}>
                  {n}
                </Typography>
                <Typography sx={{ fontFamily: SANS, fontSize: 13, color: "#6b7684", mt: 0.75 }}>{l}</Typography>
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
