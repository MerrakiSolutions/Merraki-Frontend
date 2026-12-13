"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";

const SANS = `"DM Sans","Mona Sans",system-ui,sans-serif`;
const NAVY = "#1b2b42";
const GREEN = "#2f7a5b";
const INK = "#3a4652";
const LINE = "#e3e8ef";

const fadeUp = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const rise = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const draw = keyframes`from { stroke-dashoffset: 900; } to { stroke-dashoffset: 0; }`;
const floatY = keyframes`0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); }`;
const pulse = keyframes`0% { box-shadow: 0 0 0 0 rgba(47,122,91,0.45); } 70% { box-shadow: 0 0 0 8px rgba(47,122,91,0); } 100% { box-shadow: 0 0 0 0 rgba(47,122,91,0); }`;

type View = "ecommerce" | "saas";

// Example figures for the illustration only
const VIEWS: Record<
  View,
  {
    tab: string;
    title: string;
    kpis: { label: string; value: number; prefix?: string; suffix?: string; decimals?: number }[];
    note: string;
  }
> = {
  ecommerce: {
    tab: "Ecommerce",
    title: "Daily P&L",
    kpis: [
      { label: "Revenue today", value: 4820, prefix: "$" },
      { label: "Profit per order", value: 11.8, prefix: "$", decimals: 2 },
      { label: "Break-even ROAS", value: 2.0, suffix: "x", decimals: 1 },
    ],
    note: "Profit per order, last 7 days",
  },
  saas: {
    tab: "SaaS",
    title: "Cash runway",
    kpis: [
      { label: "MRR", value: 42300, prefix: "$" },
      { label: "Monthly churn", value: 2.1, suffix: "%", decimals: 1 },
      { label: "Runway", value: 18, suffix: " mo" },
    ],
    note: "MRR growth, last 9 months",
  },
};

const BARS = [38, 52, 44, 61, 57, 72, 88];

function useCountUp(target: number, decimals: number, runKey: string) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, runKey]);
  return val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function Kpi({ k, runKey }: { k: (typeof VIEWS)["ecommerce"]["kpis"][number]; runKey: string }) {
  const v = useCountUp(k.value, k.decimals ?? 0, runKey);
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#6b7684", mb: 0.5, whiteSpace: "nowrap" }}>
        {k.label}
      </Typography>
      <Typography
        sx={{ fontFamily: SANS, fontSize: { xs: 20, sm: 24 }, fontWeight: 700, color: NAVY, letterSpacing: "-0.02em" }}
      >
        {k.prefix}
        {v}
        {k.suffix}
      </Typography>
    </Box>
  );
}

function Dashboard() {
  const [view, setView] = useState<View>("ecommerce");
  const [paused, setPaused] = useState(false);
  const [runKey, setRunKey] = useState("ecommerce-0");
  const n = useRef(0);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setView((v) => (v === "ecommerce" ? "saas" : "ecommerce"));
    }, 5500);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    n.current += 1;
    setRunKey(`${view}-${n.current}`);
  }, [view]);

  const d = VIEWS[view];

  return (
    <Box
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{ position: "relative", animation: `${fadeUp} 0.9s ease-out 0.25s both` }}
    >
      {/* main card */}
      <Box
        sx={{
          background: "#fff",
          border: `1px solid ${LINE}`,
          borderRadius: "18px",
          boxShadow: "0 30px 70px rgba(27,43,66,0.10)",
          p: { xs: 2.5, sm: 3.5 },
        }}
      >
        {/* header */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3, gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: GREEN, animation: `${pulse} 2s infinite` }} />
            <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: NAVY }}>{d.title}</Typography>
          </Box>
          <Box
            role="tablist"
            sx={{ display: "flex", background: "#f1f4f8", borderRadius: "999px", p: "3px" }}
          >
            {(Object.keys(VIEWS) as View[]).map((k) => (
              <Box
                key={k}
                role="tab"
                aria-selected={view === k}
                component="button"
                onClick={() => {
                  setView(k);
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
                {VIEWS[k].tab}
              </Box>
            ))}
          </Box>
        </Box>

        {/* KPIs */}
        <Box
          key={`k-${runKey}`}
          sx={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 2, mb: 3.5 }}
        >
          {d.kpis.map((k) => (
            <Kpi key={k.label} k={k} runKey={runKey} />
          ))}
        </Box>

        {/* chart */}
        <Box key={`c-${runKey}`} sx={{ borderTop: `1px solid ${LINE}`, pt: 2.5 }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#6b7684", mb: 1.5 }}>{d.note}</Typography>
          {view === "ecommerce" ? (
            <Box sx={{ display: "flex", alignItems: "flex-end", gap: { xs: 1, sm: 1.5 }, height: 150 }}>
              {BARS.map((h, i) => (
                <Box
                  key={i}
                  sx={{
                    flex: 1,
                    height: `${h}%`,
                    borderRadius: "6px",
                    background: i === BARS.length - 1 ? GREEN : "#e6ebf2",
                    transformOrigin: "bottom",
                    animation: `${rise} .8s cubic-bezier(.2,.8,.2,1) ${i * 0.08}s both`,
                  }}
                />
              ))}
            </Box>
          ) : (
            <Box component="svg" viewBox="0 0 400 150" sx={{ width: "100%", height: 150, display: "block" }}>
              <defs>
                <linearGradient id="hero-mrr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GREEN} stopOpacity="0.18" />
                  <stop offset="100%" stopColor={GREEN} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 130 C40 124 70 118 100 110 S160 98 200 86 S260 66 300 52 S360 26 400 14 L400 150 L0 150 Z"
                fill="url(#hero-mrr)"
              />
              <Box
                component="path"
                d="M0 130 C40 124 70 118 100 110 S160 98 200 86 S260 66 300 52 S360 26 400 14"
                fill="none"
                stroke={GREEN}
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="900"
                sx={{ animation: `${draw} 1.6s cubic-bezier(.4,0,.2,1) both` }}
              />
              <circle cx="400" cy="14" r="5" fill={GREEN} />
            </Box>
          )}
        </Box>
        <Typography sx={{ fontFamily: SANS, fontSize: 11, color: "#97a1ad", mt: 2, textAlign: "right" }}>
          Example dashboard, illustrative figures
        </Typography>
      </Box>

      {/* floating chip */}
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
          Updated every morning
        </Typography>
      </Box>
    </Box>
  );
}

export function HeroSection() {
  return (
    <Box sx={{ background: "#f5f7fb" }}>
      <Box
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
