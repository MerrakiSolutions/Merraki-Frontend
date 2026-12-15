"use client";

import { Box, Typography } from "@mui/material";
import { keyframes } from "@mui/system";
import { useCallback, useEffect, useRef, useState } from "react";

const SANS = `"DM Sans", system-ui, sans-serif`;
const NAVY = "#1b2b42";
const INK = "#4a5568";
const GREEN = "#2F9E6E";
const MINT = "#3EBE86";
const RED = "#ff7a7a";

const rise = keyframes`from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; }`;
const pulse = keyframes`0%, 100% { box-shadow: 0 0 0 0 rgba(62,190,134,.5); } 50% { box-shadow: 0 0 0 12px rgba(62,190,134,0); }`;

type Row = [string, string];
type Side = { label: string; big: string; note: string; rows: Row[] };
type Scene = { tab: string; lie: Side; truth: Side };

// Example figures for an illustrative brand.
const SCENES: Scene[] = [
  {
    tab: "Ads dashboard",
    lie: { label: "ADS DASHBOARD · LAST 30 DAYS", big: "3.2x ROAS", note: "Your best month yet.", rows: [["Revenue from ads", "$64,000"], ["Ad spend", "$20,000"], ["Orders", "800"]] },
    truth: {
      label: "AFTER EVERY COST",
      big: "−$1,600",
      note: "Every order from ads lost money.",
      rows: [["Product cost", "−$24,000"], ["Shipping and fees", "−$11,200"], ["Returns and discounts", "−$10,400"]],
    },
  },
  {
    tab: "Store sales",
    lie: { label: "STORE ANALYTICS · THIS QUARTER", big: "↑ 42%", note: "Revenue is flying.", rows: [["Revenue", "$412,000"], ["Orders", "5,150"], ["New customers", "3,900"]] },
    truth: {
      label: "CASH IN THE BANK",
      big: "7 weeks left",
      note: "Growth is eating the cash.",
      rows: [["Stock order due", "−$140,000"], ["Marketplace payouts", "held 14 days"], ["Ad bills this month", "−$38,000"]],
    },
  },
  {
    tab: "Monthly report",
    lie: { label: "NOVEMBER P&L", big: "$18,400", note: "Net profit. Looks healthy.", rows: [["Revenue", "$186,000"], ["Gross margin", "48%"], ["Status", "Closed ✓"]] },
    truth: {
      label: "WHEN IT ARRIVED",
      big: "26 Dec",
      note: "Too late to change anything.",
      rows: [["December ad budget", "already spent"], ["January stock order", "already placed"], ["New hire", "already signed"]],
    },
  },
];

function Layer({ d, truth }: { d: Side; truth: boolean }) {
  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        p: { xs: 3, md: 5 },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        gap: { xs: 2.5, md: 5 },
        alignItems: "center",
        background: truth ? `radial-gradient(ellipse at 80% 10%, rgba(255,122,122,0.12), transparent 60%), ${NAVY}` : "#ffffff",
        color: truth ? "#fff" : NAVY,
      }}
    >
      <Box sx={{ order: { md: truth ? 2 : 1 }, textAlign: { md: truth ? "right" : "left" } }}>
        <Typography sx={{ fontFamily: SANS, fontSize: 11.5, fontWeight: 700, letterSpacing: "0.16em", color: truth ? "rgba(255,255,255,0.6)" : INK }}>{d.label}</Typography>
        <Typography
          sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: 46, md: 72 }, letterSpacing: "-0.035em", lineHeight: 1, mt: 1.25, color: truth ? RED : GREEN, whiteSpace: "nowrap" }}
        >
          {d.big}
        </Typography>
        <Typography sx={{ fontFamily: SANS, fontSize: { xs: 15, md: 18 }, fontWeight: 600, mt: 1.5, color: truth ? "#fff" : NAVY }}>{d.note}</Typography>
      </Box>
      <Box sx={{ order: { md: truth ? 1 : 2 } }}>
        {d.rows.map(([k, v], i) => (
          <Box key={k} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: { xs: 1, md: 1.4 }, borderTop: i ? `1px solid ${truth ? "rgba(255,255,255,0.12)" : "#e8ecf1"}` : "none" }}>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 14, md: 15.5 }, color: truth ? "rgba(255,255,255,0.75)" : INK }}>{k}</Typography>
            <Typography sx={{ fontFamily: SANS, fontSize: { xs: 14, md: 15.5 }, fontWeight: 700, color: truth ? RED : NAVY, whiteSpace: "nowrap" }}>{v}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [scene, setScene] = useState(0);
  const [pos, setPos] = useState(100); // % from the left where the truth begins
  const [touched, setTouched] = useState(false);
  const dragging = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sweep the x-ray across: 100% → 8% → settle at 50%
  const sweep = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const keys: [number, number][] = [[0, 100], [500, 100], [1900, 8], [2700, 50]];
    const start = performance.now();
    const tick = (t: number) => {
      const e = t - start;
      let v = 50;
      for (let k = 0; k < keys.length - 1; k++) {
        const [t0, v0] = keys[k];
        const [t1, v1] = keys[k + 1];
        if (e >= t0 && e <= t1) {
          const p = (e - t0) / (t1 - t0);
          v = v0 + (v1 - v0) * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
        }
      }
      setPos(v);
      if (e < keys[keys.length - 1][0]) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPos(50);
      return;
    }
    sweep();
    return () => cancelAnimationFrame(raf.current);
  }, [inView, scene, sweep]);

  // Move to the next lie on its own until the visitor takes over
  useEffect(() => {
    if (!inView || touched) return;
    const id = setTimeout(() => setScene((x) => (x + 1) % SCENES.length), 6500);
    return () => clearTimeout(id);
  }, [inView, scene, touched]);

  const moveTo = (clientX: number) => {
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  const s = SCENES[scene];
  const a = (d: number) => ({ opacity: 0, animation: inView ? `${rise} .7s cubic-bezier(.2,.8,.2,1) ${d}s both` : "none" });

  return (
    <Box component="section" sx={{ background: "#fff", px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 12 } }}>
      <Box ref={ref} sx={{ maxWidth: 1080, mx: "auto" }}>
        <Box sx={{ textAlign: "center", maxWidth: 900, mx: "auto" }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", color: "#d64545", mb: 1.5, ...a(0) }}>THE PROBLEM</Typography>
          <Typography component="h2" sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: "1.9rem", md: "2.7rem" }, lineHeight: 1.1, color: NAVY, letterSpacing: "-0.03em", ...a(0.08) }}>
            Your dashboards say you&apos;re winning.
            <Box component="span" sx={{ display: "block", color: "#8a94a6" }}>
              Your bank account disagrees.
            </Box>
          </Typography>
        </Box>

        {/* Tabs */}
        <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: { xs: 4, md: 5 }, flexWrap: "wrap", ...a(0.2) }}>
          {SCENES.map((sc, i) => (
            <Box
              key={sc.tab}
              component="button"
              type="button"
              onClick={() => {
                setTouched(true);
                setScene(i);
              }}
              sx={{
                border: "1px solid",
                borderColor: i === scene ? NAVY : "#dfe5ee",
                background: i === scene ? NAVY : "#fff",
                color: i === scene ? "#fff" : NAVY,
                fontFamily: SANS,
                fontSize: 14,
                fontWeight: 600,
                px: 2.25,
                py: 0.9,
                borderRadius: "999px",
                cursor: "pointer",
                transition: "all .25s",
              }}
            >
              {sc.tab}
            </Box>
          ))}
        </Box>

        {/* Stage */}
        <Box
          ref={stage}
          onPointerDown={(e) => {
            dragging.current = true;
            setTouched(true);
            cancelAnimationFrame(raf.current);
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            moveTo(e.clientX);
          }}
          onPointerMove={(e) => dragging.current && moveTo(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          sx={{
            position: "relative",
            mt: 3,
            height: { xs: 470, md: 340 },
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid #e3e8ef",
            boxShadow: "0 30px 70px rgba(27,43,66,0.12)",
            cursor: "ew-resize",
            touchAction: "pan-y",
            userSelect: "none",
            ...a(0.3),
          }}
        >
          <Layer d={s.lie} truth={false} />
          <Box sx={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${pos}%)` }}>
            <Layer d={s.truth} truth />
          </Box>

          {/* X-ray handle */}
          <Box sx={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, width: 0, pointerEvents: "none" }}>
            <Box sx={{ position: "absolute", top: 0, bottom: 0, left: -1, width: 2, background: MINT, boxShadow: "0 0 18px rgba(62,190,134,0.8)" }} />
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: 0,
                transform: "translate(-50%, -50%)",
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: "#fff",
                border: `2px solid ${MINT}`,
                display: "grid",
                placeItems: "center",
                fontSize: 18,
                color: NAVY,
                fontWeight: 700,
                animation: touched ? "none" : `${pulse} 1.8s ease-in-out infinite`,
              }}
            >
              ⇆
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1.5, ...a(0.4) }}>
          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK }}>← What your dashboard shows</Typography>
          <Typography sx={{ fontFamily: SANS, fontSize: 13, color: INK, textAlign: "right" }}>What&apos;s really happening →</Typography>
        </Box>
        <Typography sx={{ fontFamily: SANS, fontSize: 12, color: "#8a94a6", textAlign: "center", mt: 2, ...a(0.45) }}>
          Drag the line to compare. Example figures.
        </Typography>
      </Box>
    </Box>
  );
}
