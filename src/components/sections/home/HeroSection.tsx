"use client";

import { Box, Button, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";
const RED = "#d64545";

const rise = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const growUp = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const rowIn = keyframes`from { opacity: 0; transform: translateX(-14px); } to { opacity: 1; transform: none; }`;
const glow = keyframes`0%, 100% { box-shadow: 0 0 0 0 rgba(62,190,134,0.45); } 50% { box-shadow: 0 0 0 10px rgba(62,190,134,0); }`;
const draw = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const pop = keyframes`from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: scale(1); }`;

// The $80 order from our "Profit per order" article. Example figures.
const ORDER = 80;
const COSTS: [string, number][] = [
  ["Discount", 6],
  ["Product cost", 24],
  ["Shipping", 9],
  ["Fees", 2.2],
  ["Returns", 5],
  ["Ad spend", 22],
];
const LEFT = ORDER - COSTS.reduce((a, [, v]) => a + v, 0); // 11.80

const BAR_H = { xs: 230, md: 300 };
const STEP_MS = 620;

function useStart() {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    let introDone = Boolean((window as unknown as { __merrakiIntroDone?: boolean }).__merrakiIntroDone);
    let inView = false;
    const tryGo = () => introDone && inView && setGo(true);
    const onIntro = () => {
      introDone = true;
      tryGo();
    };
    window.addEventListener("merraki-intro-done", onIntro);
    // Safety net: never leave the hero blank if the intro event is missed.
    const fallback = setTimeout(onIntro, 9000);
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      tryGo();
    }, { threshold: 0.35 });
    if (el) io.observe(el);
    return () => {
      window.removeEventListener("merraki-intro-done", onIntro);
      clearTimeout(fallback);
      io.disconnect();
    };
  }, []);
  return { ref, go };
}

function useCount(target: number, ms = 450) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const a = from.current;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const val = a + (target - a) * (1 - Math.pow(1 - p, 3));
      from.current = val;
      setV(val);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function LeakVisual() {
  const { ref, go } = useStart();
  const [step, setStep] = useState(0); // 0 = full order, 1..6 = costs removed, 7 = done

  useEffect(() => {
    if (!go) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(COSTS.length + 1);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let k = 1; k <= COSTS.length + 1; k++) timers.push(setTimeout(() => setStep(k), 900 + k * STEP_MS));
    return () => timers.forEach(clearTimeout);
  }, [go]);

  const removed = COSTS.slice(0, Math.min(step, COSTS.length));
  const remaining = ORDER - removed.reduce((a, [, v]) => a + v, 0);
  const shown = useCount(go ? remaining : ORDER);
  const done = step > COSTS.length;

  return (
    <Box ref={ref} sx={{ position: "relative", width: "100%", maxWidth: 520, mx: "auto" }}>
      {/* Counter */}
      <Box sx={{ opacity: 0, animation: go ? `${rise} .6s ease both` : "none" }}>
        <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: INK }}>
          WHAT&apos;S LEFT FROM AN $80 ORDER
        </Typography>
        <Typography
          sx={{
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: { xs: 44, md: 60 },
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            mt: 0.5,
            color: done ? GREEN : NAVY,
            transition: "color .5s ease",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ${shown.toFixed(2)}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: { xs: 2.5, md: 4 }, mt: { xs: 2.5, md: 3 }, alignItems: "flex-end" }}>
        {/* The order bar, peeling from the top */}
        <Box
          sx={{
            position: "relative",
            width: { xs: 76, md: 96 },
            height: BAR_H,
            flexShrink: 0,
            transformOrigin: "bottom",
            transform: "scaleY(0)",
            animation: go ? `${growUp} .8s cubic-bezier(.2,.8,.2,1) .15s both` : "none",
          }}
        >
          <Box sx={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", borderRadius: "10px", overflow: "hidden", background: "#e9edf3" }}>
            {COSTS.map(([name, v], k) => {
              const gone = k < step;
              return (
                <Box
                  key={name}
                  sx={{
                    order: k,
                    flex: gone ? `0 0 0%` : `0 0 ${(v / ORDER) * 100}%`,
                    background: gone ? RED : NAVY,
                    opacity: gone ? 0 : 1 - k * 0.07,
                    borderBottom: "1px solid rgba(255,255,255,0.18)",
                    transition: "flex-basis .5s cubic-bezier(.4,0,.2,1), opacity .5s ease, background .2s",
                  }}
                />
              );
            })}
            <Box
              sx={{
                order: 99,
                flex: `0 0 ${(LEFT / ORDER) * 100}%`,
                background: done ? MINT : "#2c4466",
                transition: "background .5s ease",
                animation: done ? `${glow} 2.2s ease-in-out infinite` : "none",
              }}
            />
          </Box>
          {/* Ghost outline of the full order */}
          <Box sx={{ position: "absolute", inset: 0, border: "1.5px dashed #c9d2de", borderRadius: "10px", pointerEvents: "none" }} />
        </Box>

        {/* Ledger of what got taken */}
        <Box sx={{ flex: 1, minWidth: 0, pb: 0.5 }}>
          {removed.map(([name, v]) => (
            <Box
              key={name}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                py: { xs: 0.6, md: 0.8 },
                borderBottom: "1px solid #e3e8ef",
                animation: `${rowIn} .45s cubic-bezier(.2,.8,.2,1) both`,
              }}
            >
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 13.5, md: 15 }, color: INK }}>{name}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 13.5, md: 15 }, fontWeight: 600, color: RED, fontVariantNumeric: "tabular-nums" }}>
                −${v.toFixed(2).replace(/\.00$/, "")}
              </Typography>
            </Box>
          ))}
          {done && (
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pt: 1.25, animation: `${rowIn} .5s ease both` }}>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 14, md: 16 }, fontWeight: 700, color: NAVY }}>Actually yours</Typography>
              <Box sx={{ px: 1.25, py: 0.4, borderRadius: "999px", background: "rgba(47,158,110,0.12)", animation: `${pop} .4s ease .1s both` }}>
                <Typography sx={{ fontFamily: SANS, fontSize: { xs: 14, md: 16 }, fontWeight: 700, color: GREEN }}>${LEFT.toFixed(2)}</Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      {/* Second question: how long will the cash last? */}
      <Box
        sx={{
          mt: { xs: 3, md: 3.5 },
          display: "flex",
          alignItems: "center",
          gap: 2,
          p: { xs: 1.75, md: 2 },
          borderRadius: "14px",
          background: "#fff",
          border: "1px solid #e3e8ef",
          opacity: 0,
          animation: done ? `${rise} .6s ease .5s both` : "none",
        }}
      >
        <Box component="svg" viewBox="0 0 160 48" sx={{ width: { xs: 110, md: 140 }, height: 44, flexShrink: 0 }} aria-hidden="true">
          <line x1="0" y1="44" x2="160" y2="44" stroke="#e3e8ef" />
          {done && (
            <>
              <Box
                component="path"
                d="M2 8 C 30 10, 50 14, 72 20 S 118 34, 150 42"
                fill="none"
                stroke={NAVY}
                strokeWidth={2.5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="1"
                sx={{ animation: `${draw} 1.4s cubic-bezier(.4,0,.2,1) .8s both` }}
              />
              <Box component="circle" cx="150" cy="42" r="4" fill={RED} sx={{ opacity: 0, transformOrigin: "150px 42px", animation: `${pop} .35s ease 2.1s both` }} />
            </>
          )}
        </Box>
        <Box>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 13.5, md: 14.5 }, fontWeight: 700, color: NAVY }}>And the cash?</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 12.5, md: 13.5 }, color: INK, lineHeight: 1.45 }}>
            We show you how many months it lasts, before it becomes a surprise.
          </Typography>
        </Box>
      </Box>

      <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: "#8a94a6", mt: 1.5 }}>Example figures for an ecommerce order.</Typography>
    </Box>
  );
}

export function HeroSection() {
  return (
    <Box component="section" sx={{ background: "#f5f7fb", px: { xs: 2.5, md: 4 }, pt: { xs: 11, md: 13 }, pb: { xs: 7, md: 9 } }}>
      <Box
        sx={{
          maxWidth: 1180,
          mx: "auto",
          minHeight: { md: "calc(100vh - 170px)" },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
          gap: { xs: 6, md: 8 },
          alignItems: "center",
        }}
      >
        {/* Words */}
        <Box>
          <Typography
            component="h1"
            sx={{
              fontFamily: SANS,
              fontWeight: 400,
              fontSize: { xs: "2.1rem", sm: "2.6rem", md: "2.75rem", lg: "3.05rem" },
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: NAVY,
              m: 0,
            }}
          >
            <Box component="span" sx={{ display: "block", animation: `${rise} .7s cubic-bezier(.2,.8,.2,1) .05s both` }}>
              Your <b>Finance Partner</b> For
            </Box>
            <Box component="span" sx={{ display: "block", animation: `${rise} .7s cubic-bezier(.2,.8,.2,1) .15s both` }}>
              <b>Ecommerce</b> &amp; <b>SaaS</b> Brands
            </Box>
          </Typography>

          <Typography
            sx={{
              fontFamily: SANS,
              fontSize: { xs: 16, md: 18 },
              color: INK,
              mt: 3,
              lineHeight: 1.6,
              maxWidth: 500,
              animation: `${rise} .7s cubic-bezier(.2,.8,.2,1) .25s both`,
            }}
          >
            Daily P&amp;Ls, financial models and fractional CFO support. Know your profit, your cash and your next move.
          </Typography>

          <Box sx={{ display: "flex", gap: 1.5, mt: 4.5, flexWrap: "wrap", animation: `${rise} .7s cubic-bezier(.2,.8,.2,1) .35s both` }}>
            <Button
              component={Link}
              href="/book-consultation"
              sx={{ fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3.5, py: 1.3, background: NAVY, color: "#fff", "&:hover": { background: "#14213a" } }}
            >
              Book a Free Call
            </Button>
            <Button
              component={Link}
              href="/solutions"
              sx={{ fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 15, borderRadius: "10px", px: 3.5, py: 1.3, color: NAVY, border: "1px solid #cfd7e3", "&:hover": { borderColor: NAVY, background: "#fff" } }}
            >
              See What We Do
            </Button>
          </Box>

          <Typography sx={{ fontFamily: SANS, fontSize: 13.5, color: INK, mt: 3, animation: `${rise} .7s cubic-bezier(.2,.8,.2,1) .45s both` }}>
            150+ financial models · 50+ founders · 10+ countries
          </Typography>
        </Box>

        {/* The answer to the intro's questions */}
        <LeakVisual />
      </Box>
    </Box>
  );
}
