"use client";

import { Box, Button, Slider, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const RED = "#d64545";

const rise = keyframes`from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; }`;
const blink = keyframes`0%, 100% { opacity: 1; } 50% { opacity: .35; }`;

// Slider runs on a log scale from $10k to $1M a month
const MIN = Math.log10(10_000);
const MAX = Math.log10(1_000_000);
const LEAK = 0.03;

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const short = (n: number) => (n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(n % 1_000_000 ? 1 : 0)}M` : `$${Math.round(n / 1000)}k`);

function useAnimatedNumber(target: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 600);
      const val = a + (target - a) * (1 - Math.pow(1 - p, 3));
      setV(val);
      from.current = val;
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return v;
}

export default function ClosingCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [pos, setPos] = useState(Math.log10(100_000));
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inView]);

  const revenue = Math.round(Math.pow(10, pos) / 1000) * 1000;
  const yearly = revenue * LEAK * 12;
  const shown = useAnimatedNumber(inView ? yearly : 0);
  const sinceHere = (revenue * LEAK * 12 / (365 * 24 * 3600)) * seconds;

  const anim = (delay: number) => ({
    opacity: 0,
    animation: inView ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${delay}s both` : "none",
  });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2.5, md: 4 }, py: { xs: 8, md: 11 } }}>
      <Box ref={ref} sx={{ maxWidth: 1040, mx: "auto" }}>
        {/* Heading */}
        <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: RED, mb: 1.5, ...anim(0) }}>
            THE COST OF NOT KNOWING
          </Typography>
          <Typography
            component="h2"
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.85rem", md: "2.6rem" }, lineHeight: 1.12, color: NAVY, letterSpacing: "-0.025em", ...anim(0.1) }}
          >
            Revenue going up doesn&apos;t mean money is.
          </Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 17 }, color: INK, lineHeight: 1.6, mt: 2, ...anim(0.2) }}>
            Marketplace fees, discounts, returns and ads that never pay back quietly eat into every order. Most founders only find out when cash runs short.
          </Typography>
        </Box>

        {/* Calculator card */}
        <Box
          sx={{
            mt: { xs: 5, md: 6 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            border: "1px solid #e3e8ef",
            borderRadius: "22px",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(27,43,66,0.08)",
            ...anim(0.3),
          }}
        >
          {/* Input */}
          <Box sx={{ p: { xs: 3, md: 5 }, background: "#f7f9fc" }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: INK }}>Your monthly revenue</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 36, md: 44 }, fontWeight: 700, color: NAVY, letterSpacing: "-0.02em", mt: 0.5 }}>
              {money(revenue)}
            </Typography>
            <Slider
              value={pos}
              min={MIN}
              max={MAX}
              step={0.005}
              onChange={(_, v) => setPos(v as number)}
              aria-label="Monthly revenue"
              sx={{
                mt: 2,
                color: NAVY,
                height: 6,
                "& .MuiSlider-thumb": { width: 22, height: 22, background: "#fff", border: `3px solid ${NAVY}`, boxShadow: "0 4px 12px rgba(27,43,66,0.2)" },
                "& .MuiSlider-rail": { background: "#d3dae4", opacity: 1 },
              }}
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontSize: 12, color: INK }}>
              <span>{short(10_000)}</span>
              <span>{short(1_000_000)}+</span>
            </Box>
            <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, mt: 3, lineHeight: 1.6 }}>
              Example at a <b>3% leak</b>. Your real number could be lower or higher. A free call shows you which.
            </Typography>
          </Box>

          {/* Output */}
          <Box sx={{ p: { xs: 3, md: 5 }, background: NAVY, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography sx={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>Could be leaking every year</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 44, md: 58 }, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05, mt: 0.5, color: "#ff8a8a" }}>
              {money(shown)}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 2 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: "50%", background: "#ff8a8a", animation: `${blink} 1.2s ease-in-out infinite` }} />
              <Typography sx={{ fontFamily: SANS, fontSize: 14, color: "rgba(255,255,255,0.8)" }}>
                <b style={{ color: "#fff" }}>${sinceHere.toFixed(2)}</b> since you started reading this
              </Typography>
            </Box>

            <Box sx={{ height: "1px", background: "rgba(255,255,255,0.12)", my: 3 }} />

            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 16, md: 18 }, fontWeight: 600, lineHeight: 1.45 }}>
              Find your leak before your next ad budget, stock order or hire.
            </Typography>
            <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 2.5 }}>
              <Button
                component={Link}
                href="/book-consultation"
                sx={{
                  fontFamily: SANS,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  borderRadius: "10px",
                  px: 3,
                  py: 1.25,
                  background: "#fff",
                  color: NAVY,
                  "&:hover": { background: "#e8eef5" },
                }}
              >
                Book a Free Call →
              </Button>
              <Button
                component="a"
                href="mailto:info@merrakisolutions.com"
                sx={{
                  fontFamily: SANS,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 15,
                  borderRadius: "10px",
                  px: 3,
                  py: 1.25,
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.3)",
                  "&:hover": { borderColor: "#fff", background: "rgba(255,255,255,0.06)" },
                }}
              >
                Email us
              </Button>
            </Box>
            <Typography sx={{ fontFamily: SANS, fontSize: 12.5, color: "rgba(255,255,255,0.55)", mt: 2 }}>
              30 minutes · Free · We work with a small number of brands at a time
            </Typography>
          </Box>
        </Box>

        <Typography sx={{ textAlign: "center", fontFamily: SANS, fontSize: 13, color: GREEN, fontWeight: 600, mt: 3, ...anim(0.5) }}>
          The sooner you see it, the sooner it stops.
        </Typography>
      </Box>
    </Box>
  );
}
