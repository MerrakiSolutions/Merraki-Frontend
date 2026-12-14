"use client";

import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";

const pulse = keyframes`
  0% { transform: translate(-50%, -50%) scale(1); opacity: .55; }
  100% { transform: translate(-50%, -50%) scale(4.5); opacity: 0; }
`;
const cardIn = keyframes`from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; }`;

// Robinson projection, fitted to the 2000x857 map artwork
const RX = [1, 0.9986, 0.9954, 0.99, 0.9822, 0.973, 0.96, 0.9427, 0.9216, 0.8962, 0.8679, 0.835, 0.7986, 0.7597, 0.7186, 0.6732, 0.6213, 0.5722, 0.5322];
const RY = [0, 0.062, 0.124, 0.186, 0.248, 0.31, 0.372, 0.434, 0.4958, 0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1];
function toPct(lat: number, lng: number) {
  const a = Math.abs(lat) / 5;
  const i = Math.min(Math.floor(a), 17);
  const f = a - i;
  const xr = RX[i] + (RX[i + 1] - RX[i]) * f;
  const yr = Math.sign(lat) * (RY[i] + (RY[i + 1] - RY[i]) * f);
  return { x: ((981.69 + 5.7943 * xr * lng) / 2000) * 100, y: ((505.95 - 507.18 * yr) / 857) * 100 };
}

const COUNTRIES: [string, number, number][] = [
  ["India", 20.59, 78.96], ["UAE", 23.42, 53.85], ["Australia", -25.27, 133.78],
  ["New Zealand", -40.9, 174.89], ["Oman", 21.47, 55.98], ["Romania", 45.94, 24.97],
  ["United States", 37.09, -95.71], ["Madagascar", -18.77, 46.87], ["Nigeria", 9.08, 8.68],
  ["Canada", 56.13, -106.35], ["Mexico", 23.63, -102.55], ["Germany", 51.17, 10.45],
  ["France", 46.23, 2.21], ["Ireland", 53.41, -8.24], ["Indonesia", -0.79, 113.92],
  ["Denmark", 56.26, 9.5], ["Ukraine", 48.38, 31.17], ["United Kingdom", 55.38, -3.44],
];

// Short excerpts, in the clients' own words, from their reviews
const QUOTES = [
  {
    quote: "If you're someone who is stuck with their finances, I would strongly recommend Merraki.",
    name: "Mahender Punhani",
    country: "India",
    lat: 20.59,
    lng: 78.96,
    image: "https://res.cloudinary.com/dalsvy7qk/image/upload/v1775508920/mahender_tfco5f.jpg",
  },
  {
    quote: "The team is structured, responsive, and deeply understands financial nuances. They make complex things feel simple and actionable.",
    name: "Roxana Gherghelescu",
    country: "Romania",
    lat: 45.94,
    lng: 24.97,
    image: "https://res.cloudinary.com/dalsvy7qk/image/upload/v1778273575/Roxana_xovslo.jpg",
  },
  {
    quote: "The team consistently delivers high-quality work ahead of timelines.",
    name: "Anita",
    country: "Nigeria",
    lat: 9.08,
    lng: 8.68,
    image: "https://res.cloudinary.com/dalsvy7qk/image/upload/v1775508920/anita_u5ivcf.jpg",
  },
];

const STATS = [
  { n: 150, label: "financial models built" },
  { n: 50, label: "founders worked with" },
  { n: 10, label: "countries" },
];

function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v}+</>;
}

function QuoteCard({ q }: { q: (typeof QUOTES)[number] }) {
  return (
    <Box
      key={q.name}
      sx={{
        background: "#fff",
        border: "1px solid #e3e8ef",
        borderRadius: "16px",
        boxShadow: "0 20px 50px rgba(27,43,66,0.12)",
        p: 2.5,
        animation: `${cardIn} .5s ease-out both`,
      }}
    >
      <Typography sx={{ fontFamily: SANS, fontSize: 28, lineHeight: 0.6, color: MINT, fontWeight: 700, mb: 1 }}>“</Typography>
      <Typography sx={{ fontFamily: SANS, fontSize: 15, lineHeight: 1.55, color: NAVY, fontWeight: 500, mb: 2 }}>{q.quote}</Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
        <Box component="img" src={q.image} alt={q.name} sx={{ width: 34, height: 34, borderRadius: "50%", objectFit: "cover", background: "#e8ecf1" }} />
        <Box>
          <Typography sx={{ fontFamily: SANS, fontSize: 13.5, fontWeight: 700, color: NAVY, lineHeight: 1.2 }}>{q.name}</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: 12, color: INK }}>{q.country}</Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default function ProofSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % QUOTES.length), 5500);
    return () => clearInterval(id);
  }, [inView, paused]);

  const q = QUOTES[active];
  const pos = toPct(q.lat, q.lng);

  return (
    <Box component="section" sx={{ background: "#fff", py: { xs: 8, md: 11 }, px: { xs: 2.5, md: 4 } }}>
      <Box ref={ref} sx={{ maxWidth: 1040, mx: "auto" }}>
        {/* Heading */}
        <Box sx={{ textAlign: "center" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: GREEN, mb: 1.5 }}>
            WHO WE WORK WITH
          </Typography>
          <Typography
            component="h2"
            sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.75rem", md: "2.4rem" }, lineHeight: 1.15, color: NAVY, letterSpacing: "-0.02em" }}
          >
            Trusted by founders in 10+ countries
          </Typography>
        </Box>

        {/* Stats */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            maxWidth: 640,
            mx: "auto",
            mt: { xs: 4, md: 5 },
          }}
        >
          {STATS.map((s, i) => (
            <Box key={s.label} sx={{ textAlign: "center", borderLeft: i ? "1px solid #e3e8ef" : "none", px: 1 }}>
              <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: 26, md: 34 }, color: NAVY, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                <CountUp to={s.n} run={inView} />
              </Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 12, md: 13.5 }, color: INK, mt: 0.5 }}>{s.label}</Typography>
            </Box>
          ))}
        </Box>

        {/* Map */}
        <Box
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          sx={{ position: "relative", mt: { xs: 4, md: 6 }, pt: { md: "90px" } }}
        >
          <Box sx={{ position: "relative" }}>
            <Box component="img" src="/world-dots.svg" alt="" aria-hidden="true" sx={{ width: "100%", height: "auto", display: "block", userSelect: "none" }} />

            {/* Client countries */}
            {COUNTRIES.map(([name, lat, lng]) => {
              const p = toPct(lat, lng);
              return (
                <Box
                  key={name}
                  title={name}
                  sx={{
                    position: "absolute",
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: { xs: 5, md: 8 },
                    height: { xs: 5, md: 8 },
                    borderRadius: "50%",
                    background: GREEN,
                    transform: "translate(-50%, -50%)",
                    opacity: inView ? 0.85 : 0,
                    transition: "opacity .6s ease",
                  }}
                />
              );
            })}

            {/* Quote countries: pulsing, clickable */}
            {QUOTES.map((qq, i) => {
              const p = toPct(qq.lat, qq.lng);
              const on = i === active;
              return (
                <Box
                  key={qq.name}
                  component="button"
                  type="button"
                  aria-label={`Show quote from ${qq.name}, ${qq.country}`}
                  onClick={() => setActive(i)}
                  sx={{
                    position: "absolute",
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: 28,
                    height: 28,
                    transform: "translate(-50%, -50%)",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    p: 0,
                  }}
                >
                  {on && (
                    <Box sx={{ position: "absolute", left: "50%", top: "50%", width: 12, height: 12, borderRadius: "50%", background: MINT, animation: `${pulse} 1.8s ease-out infinite` }} />
                  )}
                  <Box
                    sx={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                      width: on ? 14 : 10,
                      height: on ? 14 : 10,
                      borderRadius: "50%",
                      background: on ? NAVY : GREEN,
                      border: "2.5px solid #fff",
                      boxShadow: "0 2px 8px rgba(27,43,66,0.3)",
                      transition: "all .3s ease",
                    }}
                  />
                </Box>
              );
            })}

            {/* Floating quote (desktop) */}
            {inView && (
              <Box
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "absolute",
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  width: 330,
                  transform: pos.x > 60 ? "translate(calc(-100% + 40px), calc(-100% - 22px))" : "translate(-40px, calc(-100% - 22px))",
                  zIndex: 5,
                  transition: "left .5s ease, top .5s ease",
                }}
              >
                <QuoteCard key={active} q={q} />
              </Box>
            )}
          </Box>

          {/* Quote below map (mobile) */}
          <Box sx={{ display: { xs: "block", md: "none" }, mt: 3 }}>
            <QuoteCard key={active} q={q} />
          </Box>

          {/* Dots to switch quote */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: { xs: 2.5, md: 3 } }}>
            {QUOTES.map((qq, i) => (
              <Box
                key={qq.name}
                component="button"
                type="button"
                aria-label={`Quote ${i + 1}`}
                onClick={() => setActive(i)}
                sx={{
                  width: i === active ? 22 : 8,
                  height: 8,
                  borderRadius: "999px",
                  border: "none",
                  p: 0,
                  cursor: "pointer",
                  background: i === active ? NAVY : "#d3dae4",
                  transition: "all .3s ease",
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
