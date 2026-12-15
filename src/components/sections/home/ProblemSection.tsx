"use client";

import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const RED = "#d64545";
const MINT = "#3EBE86";

const rise = keyframes`from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; }`;
const grow = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const draw = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const fill = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

/* 1. ROAS looks fine, order still loses money */
function AdsVisual({ go }: { go: boolean }) {
  const bars: [string, number, string][] = [
    ["Ad platform says", 78, MINT],
    ["After fees, returns, shipping", 46, RED],
  ];
  return (
    <Box sx={{ display: "flex", gap: 3, alignItems: "flex-end", height: 120 }}>
      {bars.map(([label, h, c], i) => (
        <Box key={label} sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "stretch", height: "100%", justifyContent: "flex-end" }}>
          <Box
            sx={{
              height: `${h}%`,
              borderRadius: "8px 8px 2px 2px",
              background: c,
              opacity: 0.9,
              transformOrigin: "bottom",
              transform: "scaleY(0)",
              animation: go ? `${grow} .8s cubic-bezier(.2,.8,.2,1) ${0.3 + i * 0.35}s both` : "none",
            }}
          />
          <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: INK, mt: 1, lineHeight: 1.3 }}>{label}</Typography>
        </Box>
      ))}
    </Box>
  );
}

/* 2. Revenue line up, cash line down */
function CashVisual({ go }: { go: boolean }) {
  return (
    <Box sx={{ height: 120, position: "relative" }}>
      <Box component="svg" viewBox="0 0 260 110" preserveAspectRatio="none" sx={{ width: "100%", height: 96, display: "block" }}>
        {go && (
          <>
            <Box component="path" d="M4 92 C 60 84, 110 62, 160 44 S 230 14, 256 8" fill="none" stroke={MINT} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray="1" sx={{ animation: `${draw} 1.3s ease .3s both` }} />
            <Box component="path" d="M4 22 C 60 26, 110 40, 160 60 S 230 88, 256 100" fill="none" stroke={RED} strokeWidth={3} strokeLinecap="round" pathLength={1} strokeDasharray="1" sx={{ animation: `${draw} 1.3s ease .7s both` }} />
          </>
        )}
      </Box>
      <Box sx={{ display: "flex", gap: 2, mt: 0.5 }}>
        <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: INK, display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 10, height: 3, borderRadius: 2, background: MINT }} /> Revenue
        </Typography>
        <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: INK, display: "flex", alignItems: "center", gap: 0.75 }}>
          <Box component="span" sx={{ width: 10, height: 3, borderRadius: 2, background: RED }} /> Cash in the bank
        </Typography>
      </Box>
    </Box>
  );
}

/* 3. Month passes before the numbers arrive */
function LateVisual({ go }: { go: boolean }) {
  return (
    <Box sx={{ height: 120, display: "flex", flexDirection: "column", justifyContent: "center", gap: 1.75 }}>
      {[
        ["Decisions you make", 100, NAVY, 0.3],
        ["Numbers you see", 28, RED, 0.9],
      ].map(([label, w, c, d]) => (
        <Box key={label as string}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: INK }}>{label as string}</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: 11.5, color: INK }}>{(w as number) === 100 ? "every day" : "once, a month later"}</Typography>
          </Box>
          <Box sx={{ height: 10, borderRadius: 6, background: "#eef1f5", overflow: "hidden" }}>
            <Box sx={{ width: `${w}%`, height: "100%", background: c as string, borderRadius: 6, transformOrigin: "left", transform: "scaleX(0)", animation: go ? `${fill} 1s cubic-bezier(.2,.8,.2,1) ${d}s both` : "none" }} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

const PROBLEMS = [
  {
    n: "01",
    title: "Your ads look profitable. They might not be.",
    text: "The ad dashboard counts revenue. It doesn't count product cost, fees, shipping and returns, so a 'good' ROAS can still lose money on every order.",
    Visual: AdsVisual,
  },
  {
    n: "02",
    title: "Sales go up. Cash goes down.",
    text: "Stock orders, payout delays and ad bills hit before the money comes in. Plenty of brands run out of cash while sales are still growing.",
    Visual: CashVisual,
  },
  {
    n: "03",
    title: "Your numbers arrive a month late.",
    text: "Your accountant closes the books weeks after the month ends. By then the ad budget, the stock order and the hire are already decided.",
    Visual: LateVisual,
  },
];

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGo(true);
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const a = (d: number) => ({ opacity: 0, animation: go ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${d}s both` : "none" });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 12 } }}>
      <Box ref={ref} sx={{ maxWidth: 1100, mx: "auto" }}>
        <Box sx={{ textAlign: "center", maxWidth: 900, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: RED, mb: 1.5, ...a(0) }}>THE PROBLEM</Typography>
          <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.85rem", md: "2.5rem" }, lineHeight: 1.12, color: NAVY, letterSpacing: "-0.025em", ...a(0.08) }}>
            Most brands don&apos;t lose money in one big mistake.
            <Box component="span" sx={{ display: "block", color: INK, fontWeight: 400 }}>
              They lose it quietly, every day.
            </Box>
          </Typography>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 7 }, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0,1fr))" }, gap: { xs: 2.5, md: 3 } }}>
          {PROBLEMS.map((p, i) => (
            <Box
              key={p.n}
              sx={{
                border: "1px solid #e3e8ef",
                borderRadius: "20px",
                p: { xs: 3, md: 3.5 },
                background: "#fff",
                display: "flex",
                flexDirection: "column",
                transition: "transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: "0 22px 46px rgba(27,43,66,0.1)" },
                ...a(0.2 + i * 0.15),
              }}
            >
              <Box sx={{ background: "#f7f9fc", borderRadius: "14px", p: 2.25, mb: 3 }}>
                <p.Visual go={go} />
              </Box>
              <Typography sx={{ fontFamily: SANS, fontSize: 12, fontWeight: 700, color: RED, letterSpacing: "0.1em" }}>{p.n}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 19, md: 20 }, fontWeight: 700, color: NAVY, lineHeight: 1.3, mt: 0.75, letterSpacing: "-0.01em" }}>{p.title}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 14.5, color: INK, lineHeight: 1.6, mt: 1.25 }}>{p.text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
