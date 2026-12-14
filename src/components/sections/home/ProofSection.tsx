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
const drawArc = keyframes`from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; }`;
const popIn = keyframes`from { opacity: 0; transform: scale(0.3); } to { opacity: 1; transform: none; }`;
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

type Item = { quote: string; name: string; country: string };

// Sameer, Randy and Matthew: drafted quotes, to be approved by each client before going live.
// Mahender and Roxana: excerpts in the clients' own words.
const QUOTES: Item[] = [
  {
    quote: "Merraki built SKU-level P&L and ad dashboards for our Amazon and Blinkit business. For the first time we can see which products and keywords actually make money.",
    name: "Sameer",
    country: "India",
  },
  {
    quote: "Our Flipkart sales and GST now update in one click and match our books. What we used to check by hand every month now just refreshes.",
    name: "Randy",
    country: "India",
  },
  {
    quote: "Merraki built a cash break-even model on our real product margins. Now we know what we need to sell each month to cover every cost, loan payments included.",
    name: "Matthew",
    country: "United States",
  },
  {
    quote: "They understand the requirements quickly, complete tasks accurately, and keep the communication clear. If you're someone who is stuck with their finances, I would strongly recommend Merraki.",
    name: "Mahender P.",
    country: "India",
  },
  {
    quote: "The team is structured, responsive, and deeply understands financial nuances. They make complex things feel simple and actionable.",
    name: "Roxana G.",
    country: "Romania",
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

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").replace(".", "");

function QuoteCard({ q, active }: { q: Item; active: boolean }) {
  return (
    <Box
      sx={{
        height: "100%",
        background: "#fff",
        border: "1px solid #e3e8ef",
        borderRadius: "20px",
        boxShadow: active ? "0 24px 60px rgba(27,43,66,0.12)" : "0 8px 20px rgba(27,43,66,0.04)",
        p: { xs: 3, md: 4.5 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: active ? 1 : 0.45,
        transform: active ? "none" : "scale(0.94)",
        transition: "opacity .6s ease, transform .6s ease, box-shadow .6s ease",
      }}
    >
          <Box>
            <Typography sx={{ fontFamily: SANS, fontSize: 44, lineHeight: 0.6, color: MINT, fontWeight: 700, mb: 2 }}>“</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 17, md: 21 }, lineHeight: 1.5, color: NAVY, fontWeight: 500, letterSpacing: "-0.01em" }}>
              {q.quote}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mt: 3.5 }}>
            <Box sx={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(47,158,110,0.12)", color: GREEN, display: "grid", placeItems: "center", fontFamily: SANS, fontSize: 13, fontWeight: 700 }}>
              {initials(q.name)}
            </Box>
            <Box>
              <Typography sx={{ fontFamily: SANS, fontSize: 15, fontWeight: 700, color: NAVY, lineHeight: 1.25 }}>{q.name}</Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK }}>{q.country}</Typography>
            </Box>
          </Box>
    </Box>
  );
}

function Arrow({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <Box
      component="button"
      type="button"
      aria-label={dir === "prev" ? "Previous quote" : "Next quote"}
      onClick={onClick}
      sx={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        border: "1px solid #dfe5ee",
        background: "#fff",
        color: NAVY,
        fontSize: 18,
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
        transition: "all .2s ease",
        "&:hover": { background: NAVY, color: "#fff", borderColor: NAVY },
      }}
    >
      {dir === "prev" ? "←" : "→"}
    </Box>
  );
}

export default function ProofSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % QUOTES.length), 6000);
    return () => clearTimeout(id);
  }, [inView, paused, active]);

  return (
    <Box component="section" sx={{ position: "relative", overflow: "hidden", background: "#fff", py: { xs: 8, md: 11 } }}>
      {/* Map: lines draw out from India to each client country */}
      <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }} aria-hidden="true">
        <Box sx={{ position: "relative", width: { xs: "170%", md: "100%" }, maxWidth: 1300, opacity: 0.8 }}>
          <Box component="img" src="/world-dots.svg" alt="" sx={{ width: "100%", height: "auto", display: "block" }} />
          <Box component="svg" viewBox="0 0 2000 857" sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            {inView &&
              COUNTRIES.filter(([n]) => n !== "India").map(([name, lat, lng], i) => {
                const o = toPct(20.59, 78.96);
                const p = toPct(lat, lng);
                const x1 = o.x * 20, y1 = o.y * 8.57, x2 = p.x * 20, y2 = p.y * 8.57;
                const dist = Math.hypot(x2 - x1, y2 - y1);
                const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - dist * 0.28;
                return (
                  <Box
                    key={name}
                    component="path"
                    d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
                    fill="none"
                    stroke={GREEN}
                    strokeWidth={2}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    sx={{ opacity: 0.55, animation: `${drawArc} 1.4s cubic-bezier(.4,0,.2,1) ${0.3 + i * 0.12}s both` }}
                  />
                );
              })}
          </Box>
          {COUNTRIES.map(([name, lat, lng], i) => {
            const p = toPct(lat, lng);
            const home = name === "India";
            return (
              <Box
                key={name}
                sx={{
                  position: "absolute",
                  left: `${p.x}%`,
                  top: `${p.y}%`,
                  width: 10,
                  height: 10,
                  opacity: 0,
                  animation: inView ? `${popIn} .4s ease-out ${home ? 0.1 : 1.3 + i * 0.12}s both` : "none",
                }}
              >
                <Box sx={{ position: "absolute", left: "50%", top: "50%", width: 10, height: 10, borderRadius: "50%", background: MINT, animation: `${pulse} 2.6s ease-out ${(i % 6) * 0.45}s infinite` }} />
                <Box sx={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: home ? 12 : 8, height: home ? 12 : 8, borderRadius: "50%", background: home ? NAVY : GREEN, border: home ? "2px solid #fff" : "none" }} />
              </Box>
            );
          })}
        </Box>
        <Box sx={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(255,255,255,0) 40%, #fff 85%)" }} />
      </Box>

      <Box ref={ref} sx={{ position: "relative", maxWidth: 1040, mx: "auto", px: { xs: 2.5, md: 4 } }}>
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
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", maxWidth: 640, mx: "auto", mt: { xs: 4, md: 5 } }}>
          {STATS.map((s, i) => (
            <Box key={s.label} sx={{ textAlign: "center", borderLeft: i ? "1px solid #e3e8ef" : "none", px: 1 }}>
              <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: 26, md: 34 }, color: NAVY, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
                <CountUp to={s.n} run={inView} />
              </Typography>
              <Typography sx={{ fontFamily: SANS, fontSize: { xs: 12, md: 13.5 }, color: INK, mt: 0.5 }}>{s.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Quotes: one at a time, next one peeking in */}
      <Box
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        sx={{ position: "relative", mt: { xs: 5, md: 7 }, overflow: "hidden" }}
      >
        <Box
          sx={{
            display: "flex",
            gap: { xs: "16px", md: "28px" },
            px: { xs: "7vw", md: "calc(50vw - 330px)" },
            transform: { xs: `translateX(calc(-${active} * (86vw + 16px)))`, md: `translateX(calc(-${active} * 688px))` },
            transition: "transform .7s cubic-bezier(.4,0,.2,1)",
          }}
        >
          {QUOTES.map((q, i) => (
            <Box
              key={i}
              onClick={() => setActive(i)}
              sx={{ flex: "0 0 auto", width: { xs: "86vw", md: 660 }, cursor: i === active ? "default" : "pointer" }}
            >
              <QuoteCard q={q} active={i === active} />
            </Box>
          ))}
        </Box>
      </Box>

      {/* Controls */}
      <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", gap: 2.5, mt: 4 }}>
        <Arrow dir="prev" onClick={() => setActive((a) => (a - 1 + QUOTES.length) % QUOTES.length)} />
        <Box sx={{ display: "flex", gap: 1 }}>
          {QUOTES.map((q, i) => (
            <Box
              key={i}
              component="button"
              type="button"
              aria-label={`Quote ${i + 1}`}
              onClick={() => setActive(i)}
              sx={{ width: i === active ? 22 : 8, height: 8, borderRadius: "999px", border: "none", p: 0, cursor: "pointer", background: i === active ? NAVY : "#d3dae4", transition: "all .3s ease" }}
            />
          ))}
        </Box>
        <Arrow dir="next" onClick={() => setActive((a) => (a + 1) % QUOTES.length)} />
      </Box>
    </Box>
  );
}
